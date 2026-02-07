import React, { useState, useEffect } from 'react';
// Utilisation des slices Redux au lieu des données locales
import { fetchCoursesAsync, selectCourses, Course } from '../store/slices/coursesSlice';
import { fetchRevisionsAsync, selectRevisions } from '../store/slices/revisionsSlice';
import { BankIcon } from '../components/icons/BankIcon';
import { useAppDispatch, useAppSelector } from '../store';
import { createEnrollment } from '../store/enrollmentsSlice';
import { createPayment, fetchUserPayments, selectUserPayments } from '../store/slices/paymentsSlice';
import { getCourseImageUrl, getRevisionImageUrl } from '../services/baseApi';
import { useI18n } from '../i18n/I18nProvider';

// Types génériques simplifiés
type RevisionLike = ReturnType<typeof selectRevisions>[number];
type RevisionModalityOption = {
  type: string;
  day: string;
  time: string;
  price: number;
  instructorId?: number;
  instructorName?: string;
  meetingLink?: string | null;
  capacity?: number;
  status?: string;
  deliveryType?: string; // (Online / In-Person)
  sessionType?: string; // (Written / Oral / Both)
};

type GenericItem = (Course | RevisionLike) & { title: string }; // simplification
type GenericGroup = any; // CourseGroup ou option de modalité révision

// On récupère l'utilisateur depuis auth slice (structure backend)

const ConfirmationPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { t } = useI18n();
  const { user } = useAppSelector(state => state.auth);
  const courses = useAppSelector(selectCourses);
  const revisions = useAppSelector(selectRevisions);
  // Utiliser selectUserPayments qui retourne seulement les paiements de cet utilisateur
  // Plus efficace que de filtrer tous les paiements
  const userPayments = useAppSelector(state => 
    user ? selectUserPayments(state, user.id) : []
  );
  const [item, setItem] = useState<GenericItem | null>(null);
  const [group, setGroup] = useState<GenericGroup | null>(null);
  const [itemType, setItemType] = useState<'course' | 'revision' | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const REGISTRATION_FEE = 250;

  // Charger listes (si non présentes) et récupérer item depuis sessionStorage (temporaire pour flux)
  useEffect(() => {
    const appAlreadyFetched = sessionStorage.getItem('dataFetched') === 'true' || sessionStorage.getItem('appFetchInProgress') === '1';
    if (appAlreadyFetched) return;
    if (!courses.length) dispatch(fetchCoursesAsync(undefined));
    if (!revisions.length) dispatch(fetchRevisionsAsync(undefined));
  }, [dispatch, courses.length, revisions.length]);

  useEffect(() => {
    const type = sessionStorage.getItem('enrollmentType') as 'course' | 'revision' | null;
    const itemIdRaw = sessionStorage.getItem('enrollmentItemId');
    const groupJSON = sessionStorage.getItem('enrollmentGroup');
    if (!type || !itemIdRaw || !groupJSON) {
      window.location.hash = '#/';
      return;
    }
    setItemType(type);
    const itemId = Number(itemIdRaw);
    if (type === 'course') {
      const course = courses.find(c => c.id === itemId);
      if (course) setItem(course as GenericItem);
    } else {
      const revision = revisions.find(r => r.id === itemId);
      if (revision) setItem(revision as GenericItem);
    }
    try {
      setGroup(JSON.parse(groupJSON));
    } catch {
      setGroup(null);
    }
  }, [courses, revisions]);

  // Charger les paiements de l'utilisateur pour décider frais inscription
  useEffect(() => {
    if (user) dispatch(fetchUserPayments(user.id));
  }, [dispatch, user]);

  const handleConfirmEnrollment = async () => {
    if (!item || !group || !itemType || !user) return;

    console.log('🔍 Enrollment Debug Info:', {
      itemType,
      item,
      group,
      groupId: group.id,
      groupKeys: Object.keys(group)
    });

    setIsLoading(true);
    try {
      // 1. Create enrollment via API
      // Pour les révisions, utiliser l'ID de la modalité de révision
      // Pour les cours, utiliser l'ID du groupe de cours
      let groupId = group.id;
      
      if (!groupId) {
        console.error('❌ No group_id found in group object:', group);
  alert(t('confirmation.errorNoGroup'));
        setIsLoading(false);
        return;
      }

      const enrollmentData = {
        user_id: user.id,
        ...(itemType === 'course' ? { course_id: (item as any).id } : { revision_id: (item as any).id }),
        group_id: groupId,
        status: 'pending_payment' as const,
      };

      console.log('📊 Enrollment data to be sent:', enrollmentData);

      const enrollmentResult = await dispatch(createEnrollment(enrollmentData)).unwrap();

      // 2. Create payments
      // Vérifier si c'est le premier paiement de cet utilisateur spécifiquement
      // On utilise userPayments qui contient seulement les paiements de cet utilisateur
      const userConfirmedPayments = userPayments.filter(p => p.status === 'confirmed');
      const isUserFirstPayment = userConfirmedPayments.length === 0;
      const requiresRegistrationFee = isUserFirstPayment;

      console.log('💰 Registration fee check for user:', {
        userId: user.id,
        userConfirmedPayments: userConfirmedPayments.length,
        isUserFirstPayment,
        requiresRegistrationFee
      });

      // 2.a Course/Revision payment
      const coursePaymentData = {
        enrollment_id: enrollmentResult.id,
        amount: parseFloat((group as any).price) + (requiresRegistrationFee ? 250 : 0),
        month: 1,
        course_price: (group as any).price,
        registration_fee: requiresRegistrationFee ? 250 : 0,
        payment_method: 'Bank Transfer',
        payment_date: new Date().toISOString().slice(0,10),
        status: 'pending'
      } as any;
       await dispatch(createPayment(coursePaymentData)).unwrap();

 

      // Clean up session storage
      sessionStorage.removeItem('enrollmentType');
      sessionStorage.removeItem('enrollmentItemId');
      sessionStorage.removeItem('enrollmentGroup');
      sessionStorage.removeItem('enrollmentFlow');

      // Redirect to My Courses page
      window.location.hash = '#/my-courses';
    } catch (error) {
  console.error('Error creating enrollment:', error);
  alert(t('confirmation.errorGeneric'));
    } finally {
      setIsLoading(false);
    }
  };

  if (!item || !group || !user) {
    return <div className="text-center py-20">{t('confirmation.loadingConfirm')}</div>;
  }
  
  const isRevision = group ? 'modalityType' in group || 'deliveryType' in group : false;
  // Vérifier si c'est le premier paiement de cet utilisateur spécifiquement (même logique que dans handleConfirmEnrollment)
  // On utilise userPayments qui contient seulement les paiements de cet utilisateur
  const userConfirmedPayments = userPayments.filter(p => 
    p.status === 'confirmed'
  );
  const isUserFirstPayment = userConfirmedPayments.length === 0;
  const requiresRegistrationFee = isUserFirstPayment;
  const basePriceRaw = (group as any).price;
  const basePrice = typeof basePriceRaw === 'number' ? basePriceRaw : Number(basePriceRaw) || 0;
  const totalDueNumber = basePrice + (requiresRegistrationFee ? REGISTRATION_FEE : 0);
  const totalDue = totalDueNumber; // for semantic clarity

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-4xl mx-auto">
  <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 text-center">{t('confirmation.title')}</h1>
        
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">{t('confirmation.details')}</h2>
            {/* Display image from backend Laravel with proper functions */}
            {itemType === 'course' ? (
              <img 
                src={getCourseImageUrl((item as any).image_url)} 
                alt={item.title} 
                className="rounded-lg mb-4 aspect-video object-cover w-full" 
              />
            ) : itemType === 'revision' ? (
              <img 
                src={getRevisionImageUrl((item as any).imageUrl)} 
                alt={item.title} 
                className="rounded-lg mb-4 aspect-video object-cover w-full" 
              />
            ) : null}
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="text-slate-600 mt-2">
              {t('confirmation.enrollingIn')} <strong>
                {isRevision 
                    ? `${(group as any).modalityType} - ${(group as any).type} (${(group as any).day} at ${(group as any).time})` 
                    : `${(group as any).day} at ${(group as any).time}`
                }
              </strong>.
            </p>
            <div className="mt-6 pt-6 border-t border-slate-200 space-y-2 text-lg">
              <div className="flex justify-between items-center text-slate-600">
                <span>{t('confirmation.firstMonthPayment')}</span>
                <span>{(group as any).price?.toLocaleString('de-DE')} MAD</span>
              </div>
              {requiresRegistrationFee ? (
                <div className="flex justify-between items-center text-slate-600">
                    <span>{t('confirmation.registrationFee')}</span>
                    <span>{REGISTRATION_FEE.toLocaleString('de-DE')} MAD</span>
                </div>
              ) : (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 my-2">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-green-800">{t('confirmation.regAlreadyPaidTitle')}</p>
                      <p className="text-xs text-green-600">{t('confirmation.regAlreadyPaidBody')}</p>
                    </div>
                  </div>
                </div>
              )}
              <div className="flex justify-between items-center font-bold text-slate-900 pt-2 border-t">
                <span>{t('confirmation.totalDue')}</span>
                <span className="text-2xl text-pistachio-dark">{totalDueNumber.toLocaleString('de-DE')} MAD</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">{t('confirmation.paymentInfo')}</h2>
            <p className="text-slate-600 mb-6">{t('confirmation.paymentInfoBody')}</p>
            
            <div className="space-y-4 text-slate-700">
               <div className="flex items-start">
                  <BankIcon className="w-8 h-8 text-pistachio-dark mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">{t('confirmation.bankTransfer')}</h4>
                    <p className="text-sm">{t('confirmation.bankTransferNote')}</p>
                  </div>
               </div>
               <ul className="text-sm space-y-2 pl-12">
                  <li><strong>{t('confirmation.bank')}:</strong> BMCE</li>
                  <li><strong>{t('confirmation.rib')}:</strong> 011 640 0000372100001721 09</li>
                  <li><strong>{t('confirmation.iban')}:</strong> MA64 0116 4000 0037 2100 0017 2109</li>
                  <li><strong>{t('confirmation.beneficiary')}:</strong> ALINGUA PRIVE</li>
                  <li><strong>{t('confirmation.reference')}:</strong> {`${user.firstName} ${user.lastName} - ${item.title}`}</li>
               </ul>
               <div className="flex items-start pt-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-pistachio-dark mr-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path d="M8.433 7.418c.158-.103.346-.195.574-.277a6.213 6.213 0 014.22.613A4.21 4.21 0 0115 11.231V12.5a.5.5 0 01-1 0v-1.269a3.21 3.21 0 00-3-3.21H8.5a.5.5 0 01-.067-.982z" /><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v5.562l-2.5 2.5a1 1 0 001.414 1.414l3-3A1 1 0 0011 10.562V5z" clipRule="evenodd" /></svg>
                   <div>
                    <h4 className="font-semibold">{t('confirmation.inPersonPayment')}</h4>
                    <p className="text-sm">{t('confirmation.inPersonPaymentBody')}</p>
                  </div>
               </div>
            </div>
            
            <button 
              onClick={handleConfirmEnrollment}
              disabled={isLoading}
              className="mt-8 w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-pistachio-dark hover:bg-lime-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? t('confirmation.processing') : t('confirmation.confirmRequest')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;