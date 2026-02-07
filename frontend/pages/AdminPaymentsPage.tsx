import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/admin/AdminLayout';
import AlertManager from '../utils/AlertManager';
// Les anciennes données locales (courses/revisions) ne doivent plus être lues via localStorage.
// On utilise maintenant le store Redux (coursesSlice / revisionsSlice).
import { selectCourses, fetchCoursesAsync, Course } from '../store/slices/coursesSlice';
import { selectRevisions, fetchRevisionsAsync } from '../store/slices/revisionsSlice';
import { CheckCircleIcon } from '../components/icons/CheckCircleIcon';
import { XCircleIcon } from '../components/icons/XCircleIcon';
import { UndoIcon } from '../components/icons/UndoIcon';
import { useAppDispatch, useAppSelector } from '../store';
import { 
  fetchAllPayments, 
  confirmPayment, 
  rejectPayment, 
  createPayment,
    updatePayment,
  selectAllPayments,
  selectPaymentsLoading,
  selectPaymentsError,
  Payment
} from '../store/slices/paymentsSlice';
import { 
  fetchAllEnrollments,
  selectAllEnrollments 
} from '../store/enrollmentsSlice';
import { 
  fetchUsersAsync, 
  selectUsers 
} from '../store/slices/userSlice';
import { Enrollment } from '../services/enrollmentService';

interface FlatPayment extends Payment {
  userName: string;
  itemTitle: string;
  month: number;
}

const AdminPaymentsPage: React.FC = () => {
    const dispatch = useAppDispatch();
    const payments = useAppSelector(selectAllPayments);
    const enrollments = useAppSelector(selectAllEnrollments);
    const users = useAppSelector(selectUsers);
    const courses = useAppSelector(selectCourses);
    const revisions = useAppSelector(selectRevisions);
    const paymentsLoading = useAppSelector(selectPaymentsLoading);
    const paymentsError = useAppSelector(selectPaymentsError);
    
    const [flatPayments, setFlatPayments] = useState<FlatPayment[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const REGISTRATION_FEE = 250;
    
    // Form state
    const [selectedUserId, setSelectedUserId] = useState<number>(0);
    const [selectedEnrollmentId, setSelectedEnrollmentId] = useState<number>(0);
    const [paymentMonth, setPaymentMonth] = useState('');

    // Plus besoin de fetch - les données sont préchargées au login
    // useEffect(() => {
    //     dispatch(fetchAllPayments());
    //     dispatch(fetchAllEnrollments());
    //     dispatch(fetchUsersAsync());
    //     dispatch(fetchCoursesAsync(undefined));
    //     dispatch(fetchRevisionsAsync(undefined));
    // }, [dispatch]);

    useEffect(() => {
        // Créer les paiements "plats" pour l'affichage
        const flatPaymentsData: FlatPayment[] = payments.map(payment => {
            const enrollment = enrollments.find(e => e.id === payment.enrollment_id);
            
            let userName = 'Unknown User';
            let itemTitle = 'Unknown Item';

            if (enrollment) {
                const userEntity: any = enrollment.user || users.find(u => u.id === enrollment.user_id);
                if (userEntity) {
                  const fn = userEntity.first_name || userEntity.firstName || '';
                  const ln = userEntity.last_name || userEntity.lastName || '';
                  userName = `${fn} ${ln}`.trim();
                }
            }

            if (enrollment?.course) {
                itemTitle = enrollment.course.title;
            } else if (enrollment?.revision) {
                itemTitle = enrollment.revision.title;
            } else if (enrollment) {
                const course = courses.find(c => String(c.id) === String(enrollment.course_id));
                const revision = revisions.find(r => String(r.id) === String(enrollment.revision_id));
                itemTitle = course?.title || revision?.title || 'Unknown Item';
            }

            return {
                ...payment,
                userName,
                itemTitle,
            };
        });

        setFlatPayments(flatPaymentsData.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));
    }, [payments, enrollments, users, courses, revisions]);

    const handleConfirm = async (payment: FlatPayment) => {
        try {
            AlertManager.operations.loading('Confirming payment');
            await dispatch(confirmPayment(payment.id)).unwrap();
            // Recharger les paiements ET les enrollments pour obtenir les données mises à jour
            // car la confirmation d'un paiement peut changer le statut de l'enrollment
            dispatch(fetchAllPayments());
            dispatch(fetchAllEnrollments());
            AlertManager.payments.paymentConfirmed(payment.amount, payment.userName);
        } catch (error: any) {
            console.error('Error confirming payment:', error);
            const errorMessage = error?.message || 'Unknown error occurred';
            AlertManager.operations.failed('Payment Confirmation', errorMessage);
        }
    };

    const handleReject = async (payment: FlatPayment) => {
        const result = await AlertManager.payments.rejectPayment(payment.amount, payment.userName);
        if (!result.isConfirmed) return;
        
        try {
            AlertManager.operations.loading('Rejecting payment');
            await dispatch(rejectPayment(payment.id)).unwrap();
            // Recharger les paiements ET les enrollments pour obtenir les données mises à jour
            // car le rejet d'un paiement peut changer le statut de l'enrollment
            dispatch(fetchAllPayments());
            dispatch(fetchAllEnrollments());
            AlertManager.payments.paymentRejected(payment.amount);
        } catch (error: any) {
            console.error('Error rejecting payment:', error);
            const errorMessage = error?.message || 'Unknown error occurred';
            AlertManager.operations.failed('Payment Rejection', errorMessage);
        }
    };

    const handleRevertToPending = async (payment: FlatPayment) => {
        const result = await AlertManager.payments.revertToPending(payment.amount, payment.userName);
        if (!result.isConfirmed) return;
        
        try {
            AlertManager.operations.loading('Reverting payment');
            await dispatch(updatePayment({ id: payment.id, data: { status: 'pending' } as any })).unwrap();
            dispatch(fetchAllPayments());
            dispatch(fetchAllEnrollments());
            AlertManager.operations.succeeded('Payment Revert', 'Payment reverted to pending');
        } catch (error: any) {
            console.error('Error reverting payment:', error);
            const errorMessage = error?.message || 'Unknown error occurred';
            AlertManager.operations.failed('Payment Revert', errorMessage);
        }
    };

    // Fonction pour vérifier si payment_proof est un fichier (a une extension) ou juste du texte
    const isFileProof = (proof: string): boolean => {
        if (!proof) return false;
        
        // Vérifier si c'est un fichier avec extension
        const fileExtensions = /\.(jpg|jpeg|png|gif|webp|pdf|doc|docx|txt|csv|xls|xlsx)$/i;
        
        // Si ça contient une extension de fichier, c'est probablement un fichier
        if (fileExtensions.test(proof)) return true;
        
        // Si ça ressemble à un nom de fichier (contient un point et pas d'espaces multiples)
        if (proof.includes('.') && !proof.includes(' ') && proof.length < 100) return true;
        
        // Sinon, c'est probablement du texte comme "Manually Confirmed by Admin"
        return false;
    };

    const handleViewProof = (payment: FlatPayment, event?: React.MouseEvent) => {
        // Empêcher le comportement par défaut et la propagation
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        
        if (!payment.payment_proof) return;
        
        // Ouvrir directement la preuve dans un nouvel onglet - pas de setTimeout
        const proofUrl = `${process.env.REACT_APP_API_URL || 'http://localhost:8000'}/storage/${payment.payment_proof}`;
        window.open(proofUrl, '_blank', 'noopener,noreferrer');
    };

    const handleManualPaymentSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!selectedUserId || !selectedEnrollmentId || !paymentMonth) {
            AlertManager.payments.invalidPaymentData();
            return;
        }

        const enrollmentToUpdate = enrollments.find(en => en.id === selectedEnrollmentId);
        const user = users.find(u => u.id === selectedUserId);

        if (!enrollmentToUpdate || !user) {
            AlertManager.payments.invalidSelection();
            return;
        }
        
        // Calculer le montant de la même manière que dans Mark Paid
        let coursePrice = 0;
        
        // Récupérer le prix depuis les données du cours ou de la révision
        if (enrollmentToUpdate.course_id) {
            const course = courses.find(c => c.id === enrollmentToUpdate.course_id);
            if (course?.groups && course.groups.length > 0) {
                const group = course.groups.find(g => g.id === (enrollmentToUpdate as any).group_id);
                coursePrice = group?.price || course.groups[0].price || 0;
            }
        } else if (enrollmentToUpdate.revision_id) {
            const revision = revisions.find(r => r.id === enrollmentToUpdate.revision_id);
            if (revision?.modalities && revision.modalities.length > 0) {
                const options = revision.modalities.flatMap(m => m.options);
                const option = options.find(o => {
                    const opt = o as any;
                    const enrollment = enrollmentToUpdate as any;
                    return opt && (opt.id === enrollment.group_id || 
                                  opt.group_id === enrollment.group_id ||
                                  opt.instructorId === enrollment.instructor_id);
                });
                coursePrice = option?.price || (options[0] as any)?.price || 0;
            }
        }

        console.log('💰 Course/Revision price found:', coursePrice);
        
        // Vérifier si l'étudiant a déjà payé les frais d'inscription (même logique que Mark Paid)
        const userAny = user as any;
        const requiresFee = !(userAny.hasPaidRegistrationFee === true || userAny.has_paid_registration_fee === true) && parseInt(paymentMonth) === 1;
        const paymentAmount = coursePrice + (requiresFee ? REGISTRATION_FEE : 0);
        
        console.log('📋 Registration fee required:', requiresFee);
        console.log('📊 Final payment amount:', paymentAmount);

        try {
            AlertManager.operations.loading('Creating manual payment');
            await dispatch(createPayment({
                enrollment_id: selectedEnrollmentId,
                amount: paymentAmount,
                month: parseInt(paymentMonth),
                course_price: coursePrice,
                registration_fee: requiresFee ? REGISTRATION_FEE : 0,
                payment_method: 'Manual Admin Confirmation',
                payment_proof: 'Manually Confirmed by Admin',
                payment_date: new Date().toISOString().split('T')[0], // Format YYYY-MM-DD
                status: 'confirmed'
            } as any)).unwrap();

            const userName = `${(user as any).first_name || (user as any).firstName || ''} ${(user as any).last_name || (user as any).lastName || ''}`.trim();
            AlertManager.payments.paymentCreated(paymentAmount, userName, parseInt(paymentMonth));
            setIsModalOpen(false);
            resetForm();
            
            // Recharger les données
            dispatch(fetchAllPayments());
        } catch (error: any) {
            console.error('Error creating manual payment:', error);
            
            // Gestion spécifique de l'erreur "Payment already exists"
            if (error?.message?.includes('already exists') || error?.error?.includes('already exists')) {
                AlertManager.payments.paymentAlreadyExists(parseInt(paymentMonth));
            } else {
                // Autres erreurs génériques
                const errorMessage = error?.message || error?.error || 'Unknown error occurred';
                AlertManager.operations.failed('Payment Creation', errorMessage);
            }
        }
    };

    const resetForm = () => {
        setSelectedUserId(0);
        setSelectedEnrollmentId(0);
        setPaymentMonth('');
    };
    
        const filteredPayments = flatPayments
            .filter(p => statusFilter === 'All' || p.status === statusFilter.toLowerCase())
            .filter(p => p.userName.toLowerCase().includes(searchQuery.toLowerCase()) || p.itemTitle.toLowerCase().includes(searchQuery.toLowerCase()));

    const userEnrollments = enrollments.filter(e => e.user_id === selectedUserId);

    if (paymentsLoading) {
        return (
            <AdminLayout>
                <div className="bg-white p-8 rounded-xl shadow-lg">
                    <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pistachio-dark mx-auto mb-4"></div>
                        <p className="text-slate-600">Loading payments...</p>
                    </div>
                </div>
            </AdminLayout>
        );
    }

    // Ne pas bloquer l'affichage en cas d'erreur, juste montrer un message d'avertissement
    const hasLoadingError = paymentsError && paymentsError.trim() !== '';

    return (
        <AdminLayout>
            <div className="space-y-4">
                {/* Error Banner - Ne bloque pas l'affichage */}
                {hasLoadingError && (
                    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-yellow-700">
                                    <strong>Warning:</strong> {paymentsError}
                                </p>
                                <p className="text-xs text-yellow-600 mt-1">
                                    Some data might not be up to date. Try refreshing the page.
                                </p>
                            </div>
                            <div className="ml-auto pl-3">
                                <button 
                                    onClick={() => window.location.reload()} 
                                    className="text-yellow-600 hover:text-yellow-500 text-sm font-medium"
                                >
                                    Refresh
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <div className="bg-white p-4 md:p-8 rounded-xl shadow-lg">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                    <h2 className="text-2xl font-bold text-slate-800">All Payments</h2>
                    <button onClick={() => setIsModalOpen(true)} className="px-4 py-2 text-sm font-semibold text-white bg-pistachio-dark rounded-full hover:bg-lime-900">+ Add Manual Payment</button>
                </div>

                {/* Filters and Search */}
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                    <input
                        type="text"
                        placeholder="Search by student or item..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full sm:w-auto flex-grow px-4 py-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-pistachio-dark"
                    />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full sm:w-auto px-4 py-2 border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-pistachio-dark"
                    >
                        <option value="All">All Statuses</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="pending">Pending</option>
                        <option value="rejected">Rejected</option>
                    </select>
                </div>

                {filteredPayments.length > 0 ? (
                    <>
                        {/* Desktop Table */}
                        <div className="overflow-x-auto hidden md:block">
                            <table className="w-full text-sm text-left text-slate-600">
                                <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                                    <tr>
                                        <th className="px-6 py-3">Student</th>
                                        <th className="px-6 py-3">Item (Month)</th>
                                        <th className="px-6 py-3">Amount</th>
                                        <th className="px-6 py-3">Date</th>
                                        <th className="px-6 py-3">Status</th>
                                        <th className="px-6 py-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredPayments.map((p, index) => (
                                        <tr key={`${p.id}-${index}`} className="bg-white border-b hover:bg-slate-50">
                                            <td className="px-6 py-4 font-medium text-slate-900">{p.userName}</td>
                                            <td className="px-6 py-4">{p.itemTitle} (Month {p.month})</td>
                                            <td className="px-6 py-4">{p.amount.toLocaleString('de-DE')} MAD</td>
                                            <td className="px-6 py-4">{new Date(p.created_at).toLocaleDateString()}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                                    p.status === 'confirmed' ? 'bg-green-100 text-green-800' : 
                                                    p.status === 'pending' ? 'bg-blue-100 text-blue-800' : 
                                                    'bg-red-100 text-red-800'
                                                }`}>
                                                    {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-2">
                                                    {/* Bouton pour voir la preuve - seulement si c'est un fichier */}
                                                    {p.payment_proof && isFileProof(p.payment_proof) && (
                                                        <button 
                                                            type="button"
                                                            onClick={(e) => handleViewProof(p, e)} 
                                                            className="p-2 text-blue-600 hover:bg-blue-100 rounded-full" 
                                                            title="View Proof"
                                                        >
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                            </svg>
                                                        </button>
                                                    )}
                                                    
                                                    {p.status === 'pending' && (
                                                        <>
                                                            <button onClick={() => handleConfirm(p)} className="p-2 text-green-600 hover:bg-green-100 rounded-full" title="Confirm"><CheckCircleIcon className="w-5 h-5"/></button>
                                                            <button onClick={() => handleReject(p)} className="p-2 text-red-600 hover:bg-red-100 rounded-full" title="Reject"><XCircleIcon className="w-5 h-5"/></button>
                                                        </>
                                                    )}
                                                    {p.status === 'confirmed' && (
                                                        <>
                                                            <button onClick={() => handleReject(p)} className="p-2 text-red-600 hover:bg-red-100 rounded-full" title="Reject (mark as rejected)"><XCircleIcon className="w-5 h-5"/></button>
                                                            <button onClick={() => handleRevertToPending(p)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-full" title="Revert to Pending"><UndoIcon className="w-5 h-5"/></button>
                                                        </>
                                                    )}
                                                    {p.status === 'rejected' && (
                                                        <>
                                                            <button onClick={() => handleConfirm(p)} className="p-2 text-green-600 hover:bg-green-100 rounded-full" title="Confirm (mark as confirmed)"><CheckCircleIcon className="w-5 h-5"/></button>
                                                            <button onClick={() => handleRevertToPending(p)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-full" title="Revert to Pending"><UndoIcon className="w-5 h-5"/></button>
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile Cards */}
                        <div className="md:hidden space-y-4">
                            {filteredPayments.map((p, index) => (
                                <div key={`${p.id}-${index}`} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-slate-800">{p.userName}</h3>
                                            <p className="text-sm text-slate-600">{p.itemTitle} (Month {p.month})</p>
                                        </div>
                                        <span className={`flex-shrink-0 ml-2 px-2 py-1 text-xs font-semibold rounded-full ${
                                            p.status === 'confirmed' ? 'bg-green-100 text-green-800' : 
                                            p.status === 'pending' ? 'bg-blue-100 text-blue-800' : 
                                            'bg-red-100 text-red-800'
                                        }`}>
                                            {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                                        </span>
                                    </div>
                                    <div className="text-sm space-y-1 mt-2 mb-4">
                                        <p><strong className="font-semibold text-slate-500">Amount:</strong> {p.amount.toLocaleString('de-DE')} MAD</p>
                                        <p><strong className="font-semibold text-slate-500">Date:</strong> {new Date(p.created_at).toLocaleDateString()}</p>
                                    </div>
                                    <div className="flex gap-2 justify-end pt-2 border-t border-slate-200">
                                        {/* Bouton pour voir la preuve en mobile - seulement si c'est un fichier */}
                                        {p.payment_proof && isFileProof(p.payment_proof) && (
                                            <button 
                                                type="button"
                                                onClick={(e) => handleViewProof(p, e)} 
                                                className="px-3 py-1 text-xs font-semibold text-blue-600 bg-blue-100 rounded-full"
                                            >
                                                View Proof
                                            </button>
                                        )}
                                        
                                        {p.status === 'pending' && (
                                            <>
                                                <button onClick={() => handleReject(p)} className="px-3 py-1 text-xs font-semibold text-red-600 bg-red-100 rounded-full">Reject</button>
                                                <button onClick={() => handleConfirm(p)} className="px-3 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">Confirm</button>
                                            </>
                                        )}
                                        {p.status === 'confirmed' && (
                                            <>
                                                <button onClick={() => handleReject(p)} className="px-3 py-1 text-xs font-semibold text-red-600 bg-red-100 rounded-full">Reject</button>
                                                <button onClick={() => handleRevertToPending(p)} className="px-3 py-1 text-xs font-semibold text-blue-700 bg-blue-100 rounded-full">Revert</button>
                                            </>
                                        )}
                                        {p.status === 'rejected' && (
                                            <>
                                                <button onClick={() => handleConfirm(p)} className="px-3 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">Confirm</button>
                                                <button onClick={() => handleRevertToPending(p)} className="px-3 py-1 text-xs font-semibold text-blue-700 bg-blue-100 rounded-full">Revert</button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <p className="text-center text-slate-500 py-8">No payments found for the current filter.</p>
                )}
            </div>

            {/* Manual Payment Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg">
                        <h3 className="text-xl font-bold text-slate-800 mb-6">Add Manual Payment</h3>
                        <form onSubmit={handleManualPaymentSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="student" className="block text-sm font-medium text-slate-700 mb-1">Select Student</label>
                                <select id="student" value={selectedUserId} onChange={e => setSelectedUserId(Number(e.target.value))} required className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md">
                                    <option value={0} disabled>-- Select a student --</option>
                                    {users
                                        .filter(u => {
                                            // Accept user objects where role is 'student' or roles array contains 'student'
                                            const r: any = (u as any).role || (u as any).roles;
                                            if (!r) return false;
                                            if (Array.isArray(r)) return r.includes('student');
                                            return String(r) === 'student';
                                        })
                                        .map(u => {
                                            const fn: any = (u as any).first_name || (u as any).firstName || '';
                                            const ln: any = (u as any).last_name || (u as any).lastName || '';
                                            return <option key={u.id} value={u.id}>{`${fn} ${ln}`.trim()}</option>;
                                        })}
                                </select>
                            </div>
                            {selectedUserId > 0 && (
                                <div>
                                    <label htmlFor="enrollment" className="block text-sm font-medium text-slate-700 mb-1">Select Enrollment</label>
                                    <select id="enrollment" value={selectedEnrollmentId} onChange={e => setSelectedEnrollmentId(Number(e.target.value))} required className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md">
                                        <option value={0} disabled>-- Select an enrollment --</option>
                                        {userEnrollments.map(en => {
                                            const course = courses.find(c => String(c.id) === String(en.course_id));
                                            const revision = revisions.find(r => String(r.id) === String(en.revision_id));
                                            const title = course?.title || revision?.title || 'Unknown';
                                            return <option key={en.id} value={en.id}>{title}</option>;
                                        })}
                                    </select>
                                </div>
                            )}
                            {selectedEnrollmentId > 0 && (
                                 <div>
                                    <label htmlFor="month" className="block text-sm font-medium text-slate-700 mb-1">Payment for Month #</label>
                                    <input type="number" id="month" value={paymentMonth} onChange={e => setPaymentMonth(e.target.value)} required min="1" className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md" />
                                 </div>
                            )}
                            <div className="flex justify-end gap-4 pt-4">
                                <button type="button" onClick={() => { setIsModalOpen(false); resetForm(); }} className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 rounded-full">Cancel</button>
                                <button type="submit" className="px-5 py-2 text-sm font-semibold text-white bg-pistachio-dark rounded-full">Add Payment</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            </div>
        </AdminLayout>
    );
};

export default AdminPaymentsPage;