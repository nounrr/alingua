
import React from 'react';
import { SearchIcon } from './icons/SearchIcon';
import { useAppDispatch } from '../store';
import { logoutAsync } from '../store/slices/simpleAuthSlice';
import { useI18n } from '../i18n/I18nProvider';

interface AuthButtonsProps {
  onSearchClick: () => void;
}

const AuthButtons: React.FC<AuthButtonsProps> = ({ onSearchClick }) => {
  const { t } = useI18n();
  const dispatch = useAppDispatch();
  const [isAuthenticated, setIsAuthenticated] = React.useState(localStorage.getItem('isAuthenticated') === 'true');
  const [userRole, setUserRole] = React.useState(localStorage.getItem('userRole'));
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);

  React.useEffect(() => {
    const handleStorageChange = () => {
        setIsAuthenticated(localStorage.getItem('isAuthenticated') === 'true');
        setUserRole(localStorage.getItem('userRole'));
    };
    
    window.addEventListener('storage_change', handleStorageChange);
    window.addEventListener('hashchange', handleStorageChange); // Also check on navigation
    
    return () => {
      window.removeEventListener('storage_change', handleStorageChange);
      window.removeEventListener('hashchange', handleStorageChange);
    };
  }, []);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      // Use Redux action to handle logout properly
      await dispatch(logoutAsync()).unwrap();
      // Navigate after Redux has successfully processed the logout
      window.location.hash = '#/login';
    } catch (error) {
      console.error('Logout failed:', error);
      // Fallback in case the API call fails
      localStorage.removeItem('auth_token');
      localStorage.removeItem('token');
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('user');
      localStorage.removeItem('userRole');
      setIsAuthenticated(false);
      setUserRole(null);
      window.dispatchEvent(new Event('storage_change'));
      window.location.hash = '#/login';
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    window.location.hash = path;
  };
  
  const searchButton = (
    <button onClick={onSearchClick} className="p-2 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors" aria-label="Search (Ctrl+K)">
      <SearchIcon className="w-5 h-5" />
    </button>
  );

  // Common logout button with loading state
  const logoutButton = (
    <button 
      onClick={handleLogout}
      disabled={isLoggingOut}
      className="px-5 py-2 text-sm font-semibold text-pistachio-dark bg-pistachio-DEFAULT rounded-full hover:bg-lime-500 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
    >
      {isLoggingOut ? t('nav.loggingOut') : t('nav.logout')}
    </button>
  );

  if (isAuthenticated) {
    if (userRole === 'admin') {
      return (
        <div className="hidden md:flex items-center gap-4">
          {searchButton}
          <div className="h-6 w-px bg-slate-200"></div>
          <a href="#/admin/dashboard" onClick={(e) => handleNav(e, '#/admin/dashboard')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors duration-300">
            {t('nav.dashboard')}
          </a>
          <a href="#/schedule" onClick={(e) => handleNav(e, '#/schedule')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors duration-300">
            {t('nav.schedule')}
          </a>
          {logoutButton}
        </div>
      );
    }
    if (userRole === 'employee') {
      return (
        <div className="hidden md:flex items-center gap-4">
          {searchButton}
          <div className="h-6 w-px bg-slate-200"></div>
          <a href="#/admin/dashboard" onClick={(e) => handleNav(e, '#/admin/dashboard')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors duration-300">
            {t('nav.dashboard')}
          </a>
          <a href="#/schedule" onClick={(e) => handleNav(e, '#/schedule')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors duration-300">
            {t('nav.schedule')}
          </a>
          <a href="#/employee/profile" onClick={(e) => handleNav(e, '#/employee/profile')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors duration-300">
            {t('nav.profile')}
          </a>
          {logoutButton}
        </div>
      );
    }
    if (userRole === 'prof') {
      return (
        <div className="hidden md:flex items-center gap-4">
          {searchButton}
          <div className="h-6 w-px bg-slate-200"></div>
          <a href="#/prof/dashboard" onClick={(e) => handleNav(e, '#/prof/dashboard')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors duration-300">
            {t('nav.dashboard')}
          </a>
          <a href="#/schedule" onClick={(e) => handleNav(e, '#/schedule')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors duration-300">
            {t('nav.schedule')}
          </a>
          <a href="#/prof/profile" onClick={(e) => handleNav(e, '#/prof/profile')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors duration-300">
            {t('nav.profile')}
          </a>
          {logoutButton}
        </div>
      );
    }
    return (
      <div className="hidden md:flex items-center gap-4">
        {searchButton}
        <div className="h-6 w-px bg-slate-200"></div>
        <a href="#/dashboard" onClick={(e) => handleNav(e, '#/dashboard')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors duration-300">
          {t('nav.dashboard')}
        </a>
        <a href="#/my-courses" onClick={(e) => handleNav(e, '#/my-courses')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors duration-300">
          {t('nav.myEnrollments')}
        </a>
        <a href="#/monthly-payments" onClick={(e) => handleNav(e, '#/monthly-payments')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors duration-300">
          {t('nav.monthlyPayments')}
        </a>
        <a href="#/schedule" onClick={(e) => handleNav(e, '#/schedule')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors duration-300">
          {t('nav.schedule')}
        </a>
        <a href="#/profile" onClick={(e) => handleNav(e, '#/profile')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors duration-300">
          {t('nav.profile')}
        </a>
        {logoutButton}
      </div>
    );
  }

  return (
    <div className="hidden md:flex items-center gap-4">
      {searchButton}
      <div className="h-6 w-px bg-slate-200"></div>
      <a href="#/login" onClick={(e) => handleNav(e, '#/login')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors duration-300">
        {t('nav.login')}
      </a>
      <a href="#/signup" onClick={(e) => handleNav(e, '#/signup')} className="px-5 py-2 text-sm font-semibold text-pistachio-dark bg-pistachio-DEFAULT rounded-full hover:bg-lime-500 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5">
        {t('nav.signup')}
      </a>
    </div>
  );
};

export default AuthButtons;