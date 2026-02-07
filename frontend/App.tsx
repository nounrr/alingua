import React, { useState, useEffect, useRef } from 'react';
import { useI18n } from './i18n/I18nProvider';
import { Provider } from 'react-redux';
import { store, useAppDispatch, useAppSelector } from './store';
import { AppDispatch } from './store';
import { restoreAuthState } from './store/slices/simpleAuthSlice';
import { setupPageRefreshHandler } from './utils/pageRefreshHandler';
import { fetchCoursesAsync } from './store/slices/coursesSlice';
import { fetchRevisionsAsync } from './store/slices/revisionsSlice';
// Extra datasets to fetch when authenticated
import { fetchUsersAsync } from './store/slices/userSlice';
import { fetchAllEnrollments, fetchUserEnrollments } from './store/enrollmentsSlice';
import { fetchAllPayments, fetchUserPayments } from './store/slices/paymentsSlice';
import { fetchSessionCancellations } from './store/slices/sessionCancellationsSlice';
import { markDataAsFetched } from './utils/dataPreloader';
import Logo from './components/Logo';
import Header from './components/Header';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import ProfilePageNew from './pages/ProfilePageNew';
import CourseDetailPage from './pages/CourseDetailPage';
import CoursesListPage from './pages/CoursesListPage';
import ConfirmationPage from './pages/ConfirmationPage';
import MyCoursesPage from './pages/MyCoursesPage';
import RevisionsListPage from './pages/RevisionsListPage';
import RevisionDetailPage from './pages/RevisionDetailPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminStudentsListPage from './pages/AdminStudentsListPage';
import AdminStudentDetailPage from './pages/AdminStudentDetailPage';
import AdminProfFormPage from './pages/AdminProfFormPage';
import AdminCoursesListPage from './pages/AdminCoursesListPage';
import AdminCourseFormPage from './pages/AdminCourseFormPage';
import AdminCourseDetailsPage from './pages/AdminCourseDetailsPage';
import AdminRevisionsListPage from './pages/AdminRevisionsListPage';
import AdminRevisionFormPage from './pages/AdminRevisionFormPage';
import AdminRevisionDetailsPage from './pages/AdminRevisionDetailsPage';
import MonthlyPaymentsPage from './pages/MonthlyPaymentsPage';
import AdminPaymentsPage from './pages/AdminPaymentsPage';
import BottomNav from './components/BottomNav';
import AdminStudentFormPage from './pages/AdminStudentFormPage';
import AdminProfsListPage from './pages/AdminProfsListPage';
import ProfDashboardPage from './pages/ProfDashboardPage';
import ProfProfilePage from './pages/ProfProfilePage';
import SchedulePage from './pages/SchedulePage';
import StudentDashboardPage from './pages/StudentDashboardPage';
import AdminEmployeesListPage from './pages/AdminEmployeesListPage';
import AdminEmployeeFormPage from './pages/AdminEmployeeFormPage';
import AdminProfilePage from './pages/AdminProfilePage';
import EmployeeProfilePage from './pages/EmployeeProfilePage';
import ExamensTestDaFPage from './pages/ExamensTestDaFPage';
import AdminSettingsTestPage from './pages/AdminSettingsTestPage';
import TestFinalPage from './pages/TestFinalPage';

// Composant pour initialiser l'application et restaurer l'état d'authentification
const AppInitializer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useAppDispatch();
  const [isInitialized, setIsInitialized] = useState(false);
  const refreshHandlerRef = useRef<any>(null);
  // De-dup/throttle concurrent or rapid successive fetches
  const fetchInFlightRef = useRef(false);
  const lastFetchTsRef = useRef<number>(0);
  const FETCH_COOLDOWN_MS = 2500; // avoid spam from focus/visibility/auth-change
  
  // Écouter les changements d'authentification
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);
  const userRole = useAppSelector(state => state.auth.user?.role);
  
  const fetchAppData = async () => {
    try {
      console.log('🔄 Fetching app data...');
      sessionStorage.setItem('appFetchInProgress', '1');
      // Throttle protection
      const now = Date.now();
      if (fetchInFlightRef.current) {
        console.log('⏳ Fetch already in flight, skipping');
        return;
      }
      if (now - lastFetchTsRef.current < FETCH_COOLDOWN_MS) {
        console.log('🧯 Throttled duplicate fetch within cooldown, skipping');
        return;
      }
      fetchInFlightRef.current = true;

      // Détecter si l'utilisateur est authentifié et son rôle
      const token = localStorage.getItem('auth_token') || localStorage.getItem('token');
      const userJson = localStorage.getItem('user');
      const userRole = localStorage.getItem('userRole');
      const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
      const user = userJson ? JSON.parse(userJson) : null;
      const isAdmin = isAuthenticated && (userRole === 'admin' || userRole === 'employee');
      const isProf = isAuthenticated && (userRole === 'prof');
      const isStudent = isAuthenticated && (userRole === 'student');

      console.log('📊 Auth status:', { isAuthenticated, userRole, isAdmin, isProf, isStudent });

      const promises: any[] = [];

      // Toujours charger les contenus publics (ou admin si admin)
      if (isAdmin || isProf) {
        console.log('👑 Fetching courses/revisions as admin-like...');
        promises.push(dispatch(fetchCoursesAsync({ isAdminRequest: true })));
        promises.push(dispatch(fetchRevisionsAsync({ isAdminRequest: true })));
      } else {
        console.log('👤 Fetching courses/revisions as public user...');
        promises.push(dispatch(fetchCoursesAsync({})));
        promises.push(dispatch(fetchRevisionsAsync({})));
      }

      // Données additionnelles selon rôle
      if (isAdmin || isProf) {
        // Admin/Employee/Prof: charger référentiels globaux
        promises.push(dispatch(fetchUsersAsync()));
        promises.push(dispatch(fetchAllEnrollments()));
        promises.push(dispatch(fetchAllPayments()));
        // Session cancellations can be fetched without params
        promises.push((dispatch as AppDispatch)(fetchSessionCancellations({} as any)));
      } else if (isStudent && user?.id) {
        // Student: charger données ciblées
        promises.push(dispatch(fetchUserEnrollments(user.id)));
        promises.push(dispatch(fetchUserPayments(user.id)));
      }

      await Promise.all(promises);
      console.log('✅ App data fetched successfully');
      lastFetchTsRef.current = Date.now();
      // Mark as fetched for the session so pages can skip redundant fetches
      try { markDataAsFetched(); } catch {}
    } catch (error) {
      console.error('❌ Error fetching app data:', error);
    } finally {
      fetchInFlightRef.current = false;
      sessionStorage.removeItem('appFetchInProgress');
    }
  };
  
  useEffect(() => {
    const initializeApp = async () => {
      // Restaurer l'état d'authentification depuis localStorage
      const token = localStorage.getItem('auth_token') || localStorage.getItem('token');
      const userJson = localStorage.getItem('user');
      
      if (token && userJson) {
        try {
          const user = JSON.parse(userJson);
          dispatch(restoreAuthState({ user, token }));
          
          // Setup page refresh handler (keep, but fetch calls are throttled)
          try {
            refreshHandlerRef.current = setupPageRefreshHandler(dispatch);
            console.log('📱 Page refresh handler initialized');
          } catch (e) {
            console.warn('Page refresh handler init skipped:', e);
          }

          // Fetch data when user is authenticated
          await fetchAppData();
        } catch (error) {
          console.error('Error restoring authentication state:', error);
          // Nettoyer localStorage en cas d'erreur
          localStorage.removeItem('auth_token');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          localStorage.removeItem('isAuthenticated');
          localStorage.removeItem('userRole');
        }
      } else {
        // Fetch public data even when not authenticated (courses and revisions might be public)
        await fetchAppData();
      }
      
      setIsInitialized(true);
    };

    initializeApp();

    // Listen for app focus/visibility change (important for PWA)
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        console.log('📱 App became visible, refreshing data...');
        fetchAppData();
      }
    };

    const handleFocus = () => {
      console.log('📱 App gained focus, refreshing data...');
      fetchAppData();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleFocus);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleFocus);
    };
  }, [dispatch]);

  // Écouter les changements d'authentification et re-fetch (throttled)
  useEffect(() => {
    if (isInitialized) {
      console.log('🔄 Auth status changed, re-fetching data...', { isAuthenticated, userRole });
      fetchAppData();
    }
  }, [isAuthenticated, userRole, isInitialized]);

  // Afficher un écran de chargement pendant l'initialisation
  if (!isInitialized) {
    const { t } = useI18n();
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pistachio-dark mx-auto mb-4"></div>
          <p className="text-slate-600">{t('loading.loading')}</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

// A simple hash-based router
const useHashNavigation = () => {
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#/');
  
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return currentPath;
};

const App: React.FC = () => {
  const { isAuthenticated, user } = useAppSelector(state => state.auth);
  const userRole = user?.role;
  const [loading, setLoading] = useState(true);
  const currentPath = useHashNavigation();

  // Safety guard: if the user is already authenticated and opened the app at root,
  // prevent any immediate automatic redirect to dashboards triggered by other code during startup.
  // This listener is short-lived (2s) and will revert dashboard redirects back to root.
  React.useEffect(() => {
    if (!isAuthenticated) return;
    const initialHashes = ['', '#/'];
    const startHash = window.location.hash || '#/';
    if (!initialHashes.includes(startHash)) return;

    const onHashChange = () => {
      const h = window.location.hash || '#/';
      // If some code tried to send the user to a dashboard immediately, revert to root
      if (h !== '#/' && (h === '#/dashboard' || h.startsWith('#/admin') || h.startsWith('#/prof'))) {
        window.location.hash = '#/';
      }
    };

    window.addEventListener('hashchange', onHashChange);
    const timer = window.setTimeout(() => {
      window.removeEventListener('hashchange', onHashChange);
    }, 2000);

    return () => {
      window.removeEventListener('hashchange', onHashChange);
      clearTimeout(timer);
    };
  }, [isAuthenticated]);

  // Guard navigation centrally
  useEffect(() => {
    // If user is NOT authenticated and tries to access a protected route -> redirect login
    const protectedPrefixes = [
      '#/dashboard', '#/profile', '#/my-courses', '#/monthly-payments', '#/confirmation', '#/schedule',
      '#/prof/', '#/employee/', '#/admin/'
    ];
    const isProtected = protectedPrefixes.some(p => currentPath.startsWith(p));
    if (!isAuthenticated && isProtected && currentPath !== '#/login') {
      window.location.hash = '#/login';
      return;
    }

    // If authenticated and on login or signup, DO NOT auto-redirect here.
    // Let the login/signup flow decide where to navigate after successful authentication.
  }, [isAuthenticated, currentPath, userRole]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);

    // Cleanup previously seeded fake users if they still exist
    try {
      const raw = localStorage.getItem('users');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const blacklist = new Set(['test@example.com', 'jane@example.com']);
          const filtered = parsed.filter(u => !blacklist.has(u.email));
          if (filtered.length !== parsed.length) {
            localStorage.setItem('users', JSON.stringify(filtered));
          }
        }
      }
    } catch { /* ignore JSON errors */ }

    return () => clearTimeout(timer);
  }, []);

  const renderPage = () => {
    const canManageContent = isAuthenticated && (userRole === 'admin' || userRole === 'employee');
    const canManagePeople = isAuthenticated && (userRole === 'admin' || userRole === 'employee');

    // Courses listing page: accept '#/courses', '#/courses/', '#/courses/in-person', '#/courses/online'
    if (currentPath === '#/courses' || currentPath === '#/courses/' || currentPath.startsWith('#/courses/')) {
      return <CoursesListPage />;
    }
    if (currentPath.startsWith('#/course/')) {
      return <CourseDetailPage key={currentPath} />; // Use path as key to force re-render
    }

    // Admin routes first (more specific)
    if (currentPath.startsWith('#/admin/student/')) {
      return canManagePeople ? <AdminStudentDetailPage /> : <LoginPage />;
    }
    if (currentPath.startsWith('#/admin/students/edit/')) {
      return canManagePeople ? <AdminStudentFormPage key={currentPath} /> : <LoginPage />;
    }
    if (currentPath.startsWith('#/admin/profs/edit/')) {
      return canManagePeople ? <AdminProfFormPage key={currentPath} /> : <LoginPage />;
    }
    if (currentPath.startsWith('#/admin/employees/edit/')) {
      return isAuthenticated && userRole === 'admin' ? <AdminEmployeeFormPage key={currentPath} /> : <LoginPage />;
    }
    if (currentPath.startsWith('#/admin/courses/edit/')) {
      return canManageContent ? <AdminCourseFormPage key={currentPath} /> : <LoginPage />;
    }
    if (currentPath.startsWith('#/admin/courses/details/')) {
      return canManageContent ? <AdminCourseDetailsPage key={currentPath} /> : <LoginPage />;
    }
    if (currentPath.startsWith('#/admin/revisions/edit/')) {
      return canManageContent ? <AdminRevisionFormPage key={currentPath} /> : <LoginPage />;
    }
    if (currentPath.startsWith('#/admin/revisions/details/')) {
      return canManageContent ? <AdminRevisionDetailsPage key={currentPath} /> : <LoginPage />;
    }
    // Settings page for admin/employee
    if (currentPath === '#/admin/settings-test') {
      return isAuthenticated && (userRole === 'admin' || userRole === 'employee') ? <AdminSettingsTestPage /> : <LoginPage />;
    }

    // General routes (less specific)
    if (currentPath.startsWith('#/revisions')) {
      return <RevisionsListPage />;
    }
    if (currentPath.startsWith('#/revision/')) {
      return <RevisionDetailPage key={currentPath} />;
    }

    switch (currentPath) {
      case '#/login':
        return <LoginPage />;
      case '#/signup':
        return <SignUpPage />;
      case '#/test-final':
        return <TestFinalPage />;
      case '#/examens-testdaf':
        return <TestFinalPage />;
      case '#/dashboard':
        return isAuthenticated && userRole === 'student' ? <StudentDashboardPage /> : <LoginPage />;
      case '#/profile':
        return isAuthenticated && userRole === 'student' ? <ProfilePageNew /> : <LoginPage />;
      case '#/my-courses':
        return isAuthenticated && userRole === 'student' ? <MyCoursesPage /> : <LoginPage />;
      case '#/monthly-payments':
        return isAuthenticated && userRole === 'student' ? <MonthlyPaymentsPage /> : <LoginPage />;
      case '#/confirmation':
        return isAuthenticated ? <ConfirmationPage /> : <LoginPage />;
      case '#/schedule':
        return isAuthenticated ? <SchedulePage /> : <LoginPage />;
      case '#/prof/dashboard':
        return isAuthenticated && userRole === 'prof' ? <ProfDashboardPage /> : <LoginPage />;
      case '#/prof/profile':
        return isAuthenticated && userRole === 'prof' ? <ProfProfilePage /> : <LoginPage />;
      case '#/employee/profile':
        return isAuthenticated && userRole === 'employee' ? <EmployeeProfilePage /> : <LoginPage />;
      case '#/admin/dashboard':
        return isAuthenticated && (userRole === 'admin' || userRole === 'employee') ? <AdminDashboardPage /> : <LoginPage />;
      case '#/admin/profile':
        return isAuthenticated && userRole === 'admin' ? <AdminProfilePage /> : <LoginPage />;
      case '#/admin/students':
        return canManagePeople ? <AdminStudentsListPage /> : <LoginPage />;
      case '#/admin/students/new':
        return canManagePeople ? <AdminStudentFormPage /> : <LoginPage />;
      case '#/admin/profs':
        return canManagePeople ? <AdminProfsListPage /> : <LoginPage />;
      case '#/admin/profs/new':
        return canManagePeople ? <AdminProfFormPage /> : <LoginPage />;
      case '#/admin/employees':
        return isAuthenticated && userRole === 'admin' ? <AdminEmployeesListPage /> : <LoginPage />;
      case '#/admin/employees/new':
        return isAuthenticated && userRole === 'admin' ? <AdminEmployeeFormPage /> : <LoginPage />;
      case '#/admin/courses':
        return canManageContent ? <AdminCoursesListPage /> : <LoginPage />;
      case '#/admin/courses/new':
        return canManageContent ? <AdminCourseFormPage /> : <LoginPage />;
      case '#/admin/revisions':
        return canManageContent ? <AdminRevisionsListPage /> : <LoginPage />;
      case '#/admin/revisions/new':
        return canManageContent ? <AdminRevisionFormPage /> : <LoginPage />;
      case '#/admin/payments':
        return canManageContent ? <AdminPaymentsPage /> : <LoginPage />;
      case '#/':
      default:
        return <LandingPage />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-pistachio-light">
        <div className="">
          <Logo className="h-24 w-24 text-pistachio-dark" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Header />
      <main className="pb-24 md:pb-0">
        {renderPage()}
      </main>
  <BottomNav />
    </div>
  );
};

// Wrapper App avec Redux Provider
const AppWithRedux: React.FC = () => {
  return (
    <Provider store={store}>
      <AppInitializer>
        <App />
      </AppInitializer>
    </Provider>
  );
};

export default AppWithRedux;
