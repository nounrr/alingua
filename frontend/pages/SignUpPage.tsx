import React, { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/index';
import { signupAsync, clearError } from '../store/slices/simpleAuthSlice';
import InputField from '../components/InputField';
import { userService, fileService } from '../services';
import { useI18n } from '../i18n/I18nProvider';

interface FormData {
    firstName: string;
    lastName: string;
    dob: string;
    nationalId: string;
    city: string;
    email: string;
    phone: string;
    password: string;
}

const SignUpPage: React.FC = () => {
    const dispatch = useAppDispatch();
    const { loading, error } = useAppSelector(state => state.auth);
    const { t } = useI18n();
    
    const [formData, setFormData] = useState<FormData>({
        firstName: '', lastName: '', dob: '', nationalId: '', city: '', email: '', phone: '', password: ''
    });
    const [profilePicture, setProfilePicture] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [isEnrollmentFlow, setIsEnrollmentFlow] = useState(false);
    const [uploadingPhoto, setUploadingPhoto] = useState(false);
    const [errors, setErrors] = useState<Record<string,string>>({});

    const validateField = (name: string, value: string, ctx: FormData): string => {
        switch(name) {
            case 'firstName':
            case 'lastName':
                if (!value || value.trim().length < 2) return 'Minimum 2 characters';
                if (/\d/.test(value)) return 'No numbers allowed';
                return '';
            case 'dob':
                if (!value) return 'Required';
                const d = new Date(value); const now = new Date();
                const age = now.getFullYear() - d.getFullYear();
                if (age < 13 || age > 120) return 'Age must be 13–120';
                return '';
            case 'nationalId':
                if (!value) return 'Required';
                if (!/^[A-Za-z0-9]{6,20}$/.test(value)) return '6–20 alphanumeric';
                return '';
            case 'city':
                if (!value || value.trim().length < 2) return 'City too short';
                return '';
            case 'email':
                if (!value) return 'Required';
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email';
                return '';
            case 'phone':
                if (!value) return 'Required';
                const clean = value.replace(/[\s\-().]/g,'');
                if (!( /^\+[1-9]\d{7,14}$/.test(clean) || /^0[1-9]\d{7,11}$/.test(clean) || /^[1-9]\d{7,14}$/.test(clean) )) return 'Invalid phone';
                return '';
            case 'password':
                if (!value) return 'Required';
                if (value.length < 8) return 'Min 8 chars';
                if (!/[A-Z]/.test(value)) return 'Need uppercase';
                if (!/[a-z]/.test(value)) return 'Need lowercase';
                if (!/\d/.test(value)) return 'Need number';
                return '';
            default:
                return '';
        }
    };

    const validateAll = (data: FormData) => {
        const newErrors: Record<string,string> = {};
        (Object.keys(data) as (keyof FormData)[]).forEach(k => {
            const err = validateField(k, data[k], data);
            if (err) newErrors[k] = err;
        });
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    useEffect(() => {
        if (sessionStorage.getItem('enrollmentFlow') === 'true') {
            setIsEnrollmentFlow(true);
        }
        // Clear error when component mounts
        dispatch(clearError());
    }, [dispatch]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        const err = validateField(name as keyof FormData, value, { ...formData, [name]: value });
        setErrors(prev => ({ ...prev, [name]: err }));
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const err = validateField(name as keyof FormData, value, formData);
        setErrors(prev => ({ ...prev, [name]: err }));
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setProfilePicture(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(clearError());
        
        try {
            // Full validation before submit
            if (!validateAll(formData)) return;
            let profilePictureUrl = '';
            
            // Upload de la photo si une photo est sélectionnée
            if (profilePicture) {
                setUploadingPhoto(true);
                try {
                    const uploadResponse = await fileService.uploadProfilePicture(profilePicture);
                    if (uploadResponse.success && uploadResponse.url) {
                        profilePictureUrl = uploadResponse.url;
                    }
                } catch (uploadError) {
                    console.warn('Photo upload failed, using default avatar:', uploadError);
                    // Continue avec avatar par défaut si l'upload échoue
                } finally {
                    setUploadingPhoto(false);
                }
            }
            
            // Si pas de photo uploadée, générer un avatar par défaut
            if (!profilePictureUrl) {
                profilePictureUrl = userService.generateDefaultAvatar(
                    formData.firstName, 
                    formData.lastName
                );
            }
            
            // Utiliser Redux pour l'inscription
            const result = await dispatch(signupAsync({
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                password: formData.password,
                dob: formData.dob,
                nationalId: formData.nationalId,
                city: formData.city,
                phone: formData.phone,
                profilePicture: profilePictureUrl
            }));
            
            if (signupAsync.fulfilled.match(result)) {
                // Inscription réussie
                if (isEnrollmentFlow) {
                    sessionStorage.removeItem('enrollmentFlow');
                    window.location.hash = '#/confirmation';
                } else {
                    window.location.hash = '#/profile';
                }
            }
        } catch (err: any) {
            console.error('Registration error:', err);
        }
    };

    const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
      e.preventDefault();
      window.location.hash = path;
    };

    return (
        <div className="container mx-auto px-6 py-12 flex justify-center">
            <div className="w-full max-w-2xl p-8 space-y-6 bg-white rounded-xl shadow-lg">
                {isEnrollmentFlow && (
                     <div className="text-center p-4 bg-slate-100 rounded-lg">
                        <h3 className="font-semibold text-slate-800">{t('auth.signupBannerTitle')}</h3>
                        <p className="text-sm text-slate-600">
                           {t('auth.signupBannerAlt')} <a href="#/login" onClick={(e) => handleNav(e, '#/login')} className="font-medium text-pistachio-dark hover:text-lime-800">{t('auth.loginLink')}</a>
                        </p>
                    </div>
                )}
                <h2 className="text-3xl font-bold text-center text-slate-900">{t('auth.signupTitle')}</h2>
                {error && <p className="text-red-500 text-center">{error}</p>}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex flex-col items-center space-y-4">
                        <div className="w-24 h-24 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden border-2 border-slate-300">
                            {preview ? (
                                <img src={preview} alt="Profile preview" className="w-full h-full object-cover" />
                            ) : formData.firstName && formData.lastName ? (
                                <div className="w-full h-full bg-pistachio-light flex items-center justify-center text-pistachio-dark font-bold text-lg">
                                    {formData.firstName.charAt(0).toUpperCase()}{formData.lastName.charAt(0).toUpperCase()}
                                </div>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
                            )}
                        </div>
                        <label htmlFor="profilePicture" className="cursor-pointer px-4 py-2 text-sm font-semibold text-pistachio-dark border border-pistachio-dark rounded-full hover:bg-pistachio-light transition-colors">
                            {uploadingPhoto ? t('auth.uploading') : preview ? t('auth.changePhoto') : t('auth.uploadPhoto')}
                        </label>
                        <input 
                            id="profilePicture" 
                            type="file" 
                            className="hidden" 
                            accept="image/*" 
                            onChange={handleFileChange}
                            disabled={uploadingPhoto}
                        />
                        {preview && (
                            <button
                                type="button"
                                onClick={() => {
                                    setProfilePicture(null);
                                    setPreview(null);
                                }}
                                className="text-sm text-red-600 hover:text-red-800"
                            >
                                {t('auth.removePhoto')}
                            </button>
                        )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField id="firstName" label={t('auth.firstName')} type="text" value={formData.firstName} onChange={handleChange} onBlur={handleBlur} required error={errors.firstName} />
                        <InputField id="lastName" label={t('auth.lastName')} type="text" value={formData.lastName} onChange={handleChange} onBlur={handleBlur} required error={errors.lastName} />
                        <InputField id="dob" label={t('auth.dob')} type="date" value={formData.dob} onChange={handleChange} onBlur={handleBlur} required error={errors.dob} />
                        <InputField id="nationalId" label={t('auth.nationalId')} type="text" value={formData.nationalId} onChange={handleChange} onBlur={handleBlur} required error={errors.nationalId} />
                        <InputField id="city" label={t('auth.city')} type="text" value={formData.city} onChange={handleChange} onBlur={handleBlur} required error={errors.city} />
                        <InputField id="phone" label={t('auth.phone')} type="tel" value={formData.phone} onChange={handleChange} onBlur={handleBlur} required error={errors.phone} />
                    </div>
                    <div className="space-y-6">
                         <InputField id="email" label={t('auth.emailAddress')} type="email" value={formData.email} onChange={handleChange} onBlur={handleBlur} required error={errors.email} />
                         <InputField id="password" label={t('auth.password')} type="password" value={formData.password} onChange={handleChange} onBlur={handleBlur} required error={errors.password} />
                    </div>
                    <div>
                        <button 
                            type="submit" 
                            disabled={loading || uploadingPhoto || Object.values(errors).some(e => e)}
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-pistachio-dark hover:bg-lime-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pistachio-dark transition-colors disabled:opacity-60"
                        >
                           {loading ? t('auth.creatingAccount') : uploadingPhoto ? t('auth.uploadingPhoto') : t('auth.submitSignup')}
                        </button>
                    </div>
                </form>
                {!isEnrollmentFlow && (
                    <p className="text-sm text-center text-slate-600">
                        {t('auth.signupBannerAlt')} <a href="#/login" onClick={(e) => handleNav(e, '#/login')} className="font-medium text-pistachio-dark hover:text-lime-800">{t('auth.loginLink')}</a>
                    </p>
                )}
            </div>
        </div>
    );
};

export default SignUpPage;