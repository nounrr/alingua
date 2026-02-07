import React, { useState, useEffect } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import { useAppDispatch, useAppSelector } from '../store';
import { updateProfileAsync } from '../store/slices/userSlice';
import { selectCurrentUser, logoutAsync } from '../store/slices/simpleAuthSlice';
import { showSuccess, showError } from '../store/slices/uiSlice';
import { getProfileImageUrl } from '../services/baseApi';
import InputField from '../components/InputField';
import ChangeEmailModal from '../components/ChangeEmailModal';
import ChangePasswordModal from '../components/ChangePasswordModal';
import ProfilePictureUpload from '../components/ProfilePictureUpload';
import { CreditCardIcon } from '../components/icons/CreditCardIcon';
import { LogoutIcon } from '../components/icons/LogoutIcon';
import { fetchUserPayments, selectUserPayments } from '../store/slices/paymentsSlice';

interface UserFormData {
    firstName: string;
    lastName: string;
    dob: string;
    nationalId: string;
    city: string;
    email: string;
    phone: string;
}

const ProfilePage: React.FC = () => {
    const dispatch = useAppDispatch();
    const { t } = useI18n();
    const currentUser = useAppSelector(selectCurrentUser);
    const isUpdating = useAppSelector(state => state.user.isUpdatingProfile);
    const profileError = useAppSelector(state => state.user.profileError);
    const userPayments = useAppSelector(state => currentUser ? selectUserPayments(state as any, currentUser.id) : []);
    
    // Previous: only confirmed payments. Now include pending + confirmed.
    const confirmedPayments = (userPayments || []).filter(p => p.status === 'confirmed');
    const pendingPayments = (userPayments || []).filter(p => p.status === 'pending');
    const recentDisplayPayments = [...confirmedPayments, ...pendingPayments]
        .sort((a: any, b: any) => new Date(b.created_at || b.payment_date || b.date).getTime() - new Date(a.created_at || a.payment_date || a.date).getTime())
        .slice(0, 10); // show up to 10 mixed payments
    
    const [isEditing, setIsEditing] = useState(false);
    const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
    const [isProfilePictureModalOpen, setIsProfilePictureModalOpen] = useState(false);
    const [formData, setFormData] = useState<UserFormData>({
        firstName: '',
        lastName: '',
        dob: '',
        nationalId: '',
        city: '',
        email: '',
        phone: '',
    });

    useEffect(() => {
        if (!currentUser) {
            window.location.hash = '#/login';
            return;
        }
        setFormData({
            firstName: currentUser.firstName || '',
            lastName: currentUser.lastName || '',
            dob: currentUser.dob || '',
            nationalId: currentUser.nationalId || '',
            city: currentUser.city || '',
            email: currentUser.email || '',
            phone: currentUser.phone || '',
        });
        if (currentUser.id) {
            dispatch(fetchUserPayments(currentUser.id));
        }
    }, [currentUser, dispatch]);

    useEffect(() => {
        if (profileError) {
            dispatch(showError({
                title: t('common.error'),
                message: profileError
            }));
        }
    }, [profileError, dispatch]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ 
            ...formData, 
            [e.target.name]: e.target.value 
        });
    };

    const handleSave = async () => {
        try {
            const updateData = {
                firstName: formData.firstName,
                lastName: formData.lastName,
                dob: formData.dob,
                nationalId: formData.nationalId,
                city: formData.city,
                phone: formData.phone,
            };
            
            await dispatch(updateProfileAsync(updateData)).unwrap();
            
            dispatch(showSuccess({
                title: t('profile.updateSuccess'),
                message: ''
            }));
            
            setIsEditing(false);
        } catch (error: any) {
            dispatch(showError({
                title: t('common.error'),
                message: error.message || ''
            }));
        }
    };
    
    const handleLogout = async () => {
        try {
            await dispatch(logoutAsync()).unwrap();
            window.location.hash = '#/login';
        } catch (error) {
            console.error('Erreur lors de la déconnexion:', error);
            window.location.hash = '#/login';
        }
    };

    const handleCancel = () => {
        if (currentUser) {
            setFormData({
                firstName: currentUser.firstName || '',
                lastName: currentUser.lastName || '',
                dob: currentUser.dob || '',
                nationalId: currentUser.nationalId || '',
                city: currentUser.city || '',
                email: currentUser.email || '',
                phone: currentUser.phone || '',
            });
        }
        setIsEditing(false);
    };
    
    const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
        e.preventDefault();
        window.location.hash = path;
    };

    if (!currentUser) {
        return <div className="text-center py-20">{t('profile.loading')}</div>;
    }

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="flex flex-col sm:flex-row items-center sm:items-start sm:space-x-8 mb-12 max-w-5xl mx-auto">
                <div className="relative">
                    <img 
                        src={getProfileImageUrl(currentUser.profilePicture)} 
                        alt="Profile" 
                        className="w-32 h-32 rounded-full object-cover mb-4 sm:mb-0 border-4 border-pistachio-light shadow-md" 
                    />
                    <button
                        onClick={() => setIsProfilePictureModalOpen(true)}
                        className="absolute bottom-0 right-0 w-8 h-8 bg-pistachio-dark text-white rounded-full hover:bg-lime-900 transition-colors flex items-center justify-center text-sm"
                        title={t('auth.changePhoto')}
                    >
                        ✏️
                    </button>
                </div>
                <div className="text-center sm:text-left flex-grow">
                    <h1 className="text-4xl font-bold text-slate-900">{t('profile.welcomeBack', { name: currentUser.firstName })}</h1>
                    <p className="text-slate-600 mt-1">{t('profile.subtitle')}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {/* Left Column: Profile Info */}
                <div className="lg:col-span-1">
                     <div className="bg-white rounded-xl shadow-lg p-8 h-full flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                           <h2 className="text-2xl font-bold text-slate-800">{t('profile.personalInfo')}</h2>
                           {!isEditing && (
                                <button 
                                    onClick={() => setIsEditing(true)} 
                                    className="text-sm font-semibold text-pistachio-dark hover:text-lime-800"
                                    disabled={isUpdating}
                                >
                                    {t('profile.edit')}
                                </button>
                            )}
                        </div>
                        <div className="space-y-4 flex-grow">
                            <InputField 
                                id="firstName" 
                                label={t('auth.firstName')}
                                type="text" 
                                value={formData.firstName} 
                                onChange={handleInputChange} 
                                required 
                                disabled={!isEditing || isUpdating} 
                            />
                            <InputField 
                                id="lastName" 
                                label={t('auth.lastName')}
                                type="text" 
                                value={formData.lastName} 
                                onChange={handleInputChange} 
                                required 
                                disabled={!isEditing || isUpdating} 
                            />
                            <InputField 
                                id="dob" 
                                label={t('auth.dob')}
                                type="date" 
                                value={formData.dob} 
                                onChange={handleInputChange} 
                                required 
                                disabled={!isEditing || isUpdating} 
                            />
                            <InputField 
                                id="nationalId" 
                                label={t('auth.nationalId')}
                                type="text" 
                                value={formData.nationalId} 
                                onChange={handleInputChange} 
                                required 
                                disabled={!isEditing || isUpdating} 
                            />
                            <InputField 
                                id="city" 
                                label={t('auth.city')}
                                type="text" 
                                value={formData.city} 
                                onChange={handleInputChange} 
                                required 
                                disabled={!isEditing || isUpdating} 
                            />
                            <InputField 
                                id="phone" 
                                label={t('auth.phone')}
                                type="tel" 
                                value={formData.phone} 
                                onChange={handleInputChange} 
                                required 
                                disabled={!isEditing || isUpdating} 
                            />
                            <InputField 
                                id="email" 
                                label={t('auth.emailAddress')}
                                type="email" 
                                value={formData.email} 
                                onChange={handleInputChange} 
                                required 
                                disabled={true} // Email n'est jamais modifiable ici
                            />

                            {/* Boutons pour actions sécurisées */}
                            {!isEditing && (
                                <div className="space-y-2 pt-4">
                                    <button
                                        onClick={() => setIsEmailModalOpen(true)}
                                        className="w-full text-left px-3 py-2 text-sm text-pistachio-dark hover:bg-pistachio-light/20 rounded-lg transition-colors"
                                        disabled={isUpdating}
                                    >
                                        🔧 {t('profile.changeEmail')}
                                    </button>
                                    <button
                                        onClick={() => setIsPasswordModalOpen(true)}
                                        className="w-full text-left px-3 py-2 text-sm text-pistachio-dark hover:bg-pistachio-light/20 rounded-lg transition-colors"
                                        disabled={isUpdating}
                                    >
                                        🔒 {t('profile.changePassword')}
                                    </button>
                                </div>
                            )}

                            {isEditing && (
                                 <div className="flex justify-end gap-2 pt-4">
                                     <button 
                                         onClick={handleCancel} 
                                         className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 rounded-full hover:bg-slate-200"
                                         disabled={isUpdating}
                                     >
                                         {t('auth.cancel')}
                                     </button>
                                     <button 
                                         onClick={handleSave} 
                                         className="px-4 py-2 text-sm font-semibold text-white bg-pistachio-dark rounded-full hover:bg-lime-900 disabled:opacity-50"
                                         disabled={isUpdating}
                                     >
                                         {isUpdating ? t('profile.saving') : t('profile.save')}
                                     </button>
                                 </div>
                            )}
                        </div>
                         <div className="mt-6 pt-6 border-t border-slate-200">
                           <button 
                               onClick={handleLogout}
                               className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-red-700 bg-red-100 rounded-full hover:bg-red-200 transition-colors"
                               disabled={isUpdating}
                           >
                               <LogoutIcon className="w-5 h-5" />
                               <span>{t('nav.logout')}</span>
                           </button>
                        </div>
                    </div>
                </div>

                {/* Right Column: Dashboard Widgets */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white rounded-xl shadow-lg p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <CreditCardIcon className="w-6 h-6 text-slate-500" />
                            <h2 className="text-2xl font-bold text-slate-800">{t('profile.payments.title')}</h2>
                            <span className="ml-auto text-xs font-medium text-slate-500">{confirmedPayments.length} {t('monthlyPayments.status.paid')} · {pendingPayments.length} {t('monthlyPayments.status.pending')}</span>
                        </div>
                        {recentDisplayPayments.length > 0 ? (
                            <div className="space-y-4">
                                {recentDisplayPayments.map((payment: any, index: number) => {
                                    const dateStr = new Date(payment.payment_date || payment.created_at || payment.date).toLocaleDateString();
                                    const isConfirmed = payment.status === 'confirmed';
                                    const statusClasses = isConfirmed
                                        ? 'bg-green-100 text-green-700'
                                        : payment.status === 'pending'
                                            ? 'bg-yellow-100 text-yellow-700'
                                            : 'bg-slate-200 text-slate-600';
                                    const statusLabel = payment.status?.toUpperCase();
                                    const enrollment = payment.enrollment || {};
                                    const isCourse = !!enrollment.course_id && enrollment.course;
                                    const isRevision = !!enrollment.revision_id && enrollment.revision;
                                    const sessionLabel = isCourse
                                        ? `${t('profile.payments.course')}: ${enrollment.course?.title || 'N/A'}`
                                        : isRevision
                                            ? `${t('profile.payments.revision')}: ${enrollment.revision?.title || 'N/A'}`
                                            : t('profile.payments.enrollment');
                                    return (
                                        <div key={`payment-${payment.id || index}`} className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
                                            <div className="flex flex-col">
                                                <p className="font-semibold text-slate-800 flex items-center gap-2">
                                                    {payment.month ? t('monthlyPayments.monthN', { n: payment.month }) : t('profile.payments.paymentNumber', { n: index + 1 })}
                                                    <span className="text-xs font-medium text-slate-500">{sessionLabel}</span>
                                                </p>
                                                <p className="text-sm text-slate-500">{dateStr}</p>
                                                <div className="mt-1 flex items-center gap-2">
                                                    <span className={`inline-block px-2 py-0.5 text-xs rounded-full font-medium ${statusClasses}`}>{statusLabel}</span>
                                                    {enrollment.group_data && (
                                                        <span className="inline-block px-2 py-0.5 text-xs rounded-full bg-slate-100 text-slate-600">
                                                            {enrollment.group_data?.type || enrollment.group_data?.modality_type || t('profile.payments.group')}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-green-600">{Number(payment.amount).toLocaleString('de-DE')} MAD</p>
                                                {payment.month && (
                                                    <p className="text-[11px] text-slate-500 mt-1">{isCourse ? t('profile.payments.course') : isRevision ? t('profile.payments.revision') : ''}</p>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="text-center text-slate-500 py-4">{t('profile.payments.none')}</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Modals */}
            <ChangeEmailModal 
                isOpen={isEmailModalOpen} 
                onClose={() => setIsEmailModalOpen(false)} 
            />
            <ChangePasswordModal 
                isOpen={isPasswordModalOpen} 
                onClose={() => setIsPasswordModalOpen(false)} 
            />
            <ProfilePictureUpload 
                isOpen={isProfilePictureModalOpen} 
                onClose={() => setIsProfilePictureModalOpen(false)}
                currentProfilePicture={getProfileImageUrl(currentUser.profilePicture)}
            />
        </div>
    );
};

export default ProfilePage;