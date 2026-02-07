import React, { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/index';
import { loginAsync, clearError } from '../store/slices/simpleAuthSlice';
import { forceRefreshAllData } from '../utils/dataPreloader';
import InputField from '../components/InputField';
import AlertManager from '../utils/AlertManager';
import { useI18n } from '../i18n/I18nProvider';

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector(state => state.auth);
  const { t } = useI18n();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isForgotPasswordModalOpen, setIsForgotPasswordModalOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [modalMessage, setModalMessage] = useState('');
  const [isPreloading, setIsPreloading] = useState(false);

  // Handle error display with SweetAlert2
  useEffect(() => {
    if (error) {
      let errorMessage = getErrorMessage(error);
      
      // Utiliser la nouvelle fonction spécifique à l'authentification
      AlertManager.auth.loginFailed(errorMessage);
      
      // Log pour le debugging (à supprimer en production)
      console.log('Erreur originale:', error);
      
      dispatch(clearError());
    }
  }, [error, dispatch]);
  
  // Function to translate error messages to user-friendly messages
  const getErrorMessage = (errorMessage: string): string => {
    // Message d'erreur pour identifiants incorrects - cas le plus courant
    if (errorMessage.toLowerCase().includes('incorrect') || 
        errorMessage.toLowerCase().includes('invalid credentials') || 
        errorMessage.toLowerCase().includes('identifiants') ||
        errorMessage.toLowerCase().includes('the provided credentials')) {
  return 'Incorrect login information. Please check your email and password.';
    } 
    // Message pour compte non trouvé
    else if (errorMessage.toLowerCase().includes('user not found') ||
             errorMessage.toLowerCase().includes('utilisateur non trouvé')) {
      return 'No account exists with this email.';
    } 
    // Message spécifique pour problème de mot de passe
    else if (errorMessage.toLowerCase().includes('password') ||
             errorMessage.toLowerCase().includes('mot de passe')) {
      return 'The password you entered is incorrect.';
    } 
    // Message pour problèmes de connexion réseau
    else if (errorMessage.toLowerCase().includes('network') ||
             errorMessage.toLowerCase().includes('réseau')) {
      return 'Unable to connect to the server. Please check your internet connection.';
    }
    // Message par défaut plus convivial
    return 'Unable to log in. Please verify your information and try again.';
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    dispatch(clearError());
    
    // Validate form
    if (!email || !password) {
      AlertManager.showError({
        title: 'Required Fields',
        message: 'Please fill in all fields',
        details: 'Email and password are required'
      });
      return;
    }
    
    try {
      const result = await dispatch(loginAsync({ email, password })).unwrap();
      const userRole = result.user.role;
      const userId = result.user.id;
      console.log('🔑 Login successful, preloading data silently...');

      // Start inline preloading indicator (no popup)
      setIsPreloading(true);

      // Forcer le chargement de toutes les données à chaque connexion
      const dataLoaded = await forceRefreshAllData(dispatch, userRole, userId);

      // Stop inline preloading indicator
      setIsPreloading(false);
      
      if (!dataLoaded) {
        console.warn('⚠️ Some data failed to preload, but continuing with navigation');
      } else {
        console.log('✅ Data preloaded successfully');

        // Attendre un court délai pour que Redux traite les données
        await new Promise(resolve => setTimeout(resolve, 800));
      }
      
      // Connexion réussie - redirection basée sur le rôle
      switch (userRole) {
        case 'admin':
          window.location.hash = '#/admin/dashboard';
          break;
        case 'employee':
          window.location.hash = '#/admin/dashboard';
          break;
        case 'prof':
          window.location.hash = '#/prof/dashboard';
          break;
        default:
          window.location.hash = '#/profile';
      }
    } catch (err) {
      // Error is handled by the useEffect watching the error state
    }
  }

  function handleNav(e: React.MouseEvent<HTMLAnchorElement>, path: string) {
    e.preventDefault();
    window.location.hash = path;
  }

  async function handlePasswordResetRequest(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    
    if (!resetEmail) {
      AlertManager.showError({
        title: 'Required Field',
        message: 'Please enter your email address',
        confirmText: 'OK'
      });
      return;
    }
    
    try {
      // Show loading indicator
  AlertManager.showLoading('Processing your request...');
      
      // TODO: appelle ton endpoint de reset mot de passe ici
      // Simulation d'un appel API pour l'exemple
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      AlertManager.close();
      
      // Fermer le modal
      setIsForgotPasswordModalOpen(false);
      setResetEmail('');
      
      // Afficher un message de succès
      AlertManager.showInfo({
        title: 'Instructions Sent',
        message: `If an account exists with the email ${resetEmail}, you will receive an email with instructions to reset your password.`,
        details: 'Please check your inbox and spam folder',
        autoClose: true,
        duration: 5000
      });
    } catch (error) {
      AlertManager.showError({
        title: 'Send Failed',
        message: 'We were unable to send reset instructions',
        details: 'Please try again later',
        confirmText: 'OK'
      });
    }
  }

  return (
    <div className="container mx-auto px-6 py-12 flex justify-center">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
  <h2 className="text-3xl font-bold text-center text-slate-900">{t('auth.loginTitle')}</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <InputField
            id="email"
            label={t('auth.email')}
            type="email"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            required
          />

          <div>
            <div className="flex justify-between items-center mb-1">
              <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                {t('auth.password')}
              </label>
              {/* <button
                type="button"
                onClick={() => setIsForgotPasswordModalOpen(true)}
                className="text-sm font-medium text-pistachio-dark hover:text-lime-800"
              >
                Forgot password?
              </button> */}
            </div>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-pistachio-dark focus:border-pistachio-dark sm:text-sm"
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              aria-live="polite"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-pistachio-dark hover:bg-lime-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pistachio-dark transition-colors disabled:opacity-60"
            >
              {loading ? t('auth.submittingLogin') : t('auth.submitLogin')}
            </button>
            {loading && 
              <p className="text-xs text-center mt-2 text-slate-500">
                {t('auth.waitLogin')}
              </p>
            }
            {isPreloading && (
              <p className="text-xs text-center mt-2 text-slate-500">{t('auth.preloading')}</p>
            )}
          </div>
        </form>

        <p className="text-sm text-center text-slate-600">
          {t('auth.noAccount')}{' '}
          <a
            href="#/signup"
            onClick={(e) => handleNav(e, '#/signup')}
            className="font-medium text-pistachio-dark hover:text-lime-800"
          >
            {t('auth.signUp')}
          </a>
        </p>
      </div>

      {isForgotPasswordModalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          style={{ animationDuration: '0.3s' }}
        >
          <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md m-4">
            <h3 className="text-2xl font-bold text-slate-800 mb-4">{t('auth.resetTitle')}</h3>
            {modalMessage ? (
              <p className="text-center text-slate-600">{modalMessage}</p>
            ) : (
              <form onSubmit={handlePasswordResetRequest}>
                <p className="text-slate-600 mb-6">
                  {t('auth.resetIntro')}
                </p>
                <InputField
                  id="reset-email"
                  label={t('auth.email')}
                  type="email"
                  value={resetEmail}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setResetEmail(e.target.value)}
                  required
                  placeholder={t('auth.emailPlaceholder')}
                />
                <div className="flex justify-end gap-4 pt-6">
                  <button
                    type="button"
                    onClick={() => setIsForgotPasswordModalOpen(false)}
                    className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 rounded-full hover:bg-slate-200"
                  >
                    {t('auth.cancel')}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-sm font-semibold text-white bg-pistachio-dark rounded-full hover:bg-lime-900"
                  >
                    {t('auth.sendInstructions')}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
