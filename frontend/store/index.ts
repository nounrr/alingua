import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import authReducer from './slices/simpleAuthSlice';
import userReducer from './slices/userSlice';
import uiReducer from './slices/uiSlice';
import coursesReducer from './slices/coursesSlice';
import revisionsReducer from './slices/revisionsSlice';
import enrollmentsReducer from './enrollmentsSlice';
import paymentsReducer from './slices/paymentsSlice';
import sessionStatusReducer from './slices/sessionStatusSlice';
import sessionCancellationsReducer from './slices/sessionCancellationsSlice';
import examButtonsReducer from './examButtonsSlice';

// Configuration du store Redux
export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    ui: uiReducer,
    courses: coursesReducer,
    revisions: revisionsReducer,
    enrollments: enrollmentsReducer,
    payments: paymentsReducer,
    sessionStatus: sessionStatusReducer,
    sessionCancellations: sessionCancellationsReducer,
    examButtons: examButtonsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Hooks typés pour l'utilisation dans les composants
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;