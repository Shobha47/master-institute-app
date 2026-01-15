import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import customerReducer from './slices/customerSlice';
import followupReducer from './slices/followUpSlice';
import studentReducer from './slices/studentSlice';
import studentCourseReducer from './slices/studentCourseSlice';
import paymentReducer from './slices/paymentSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    customer: customerReducer,
    followUp: followupReducer, // ⬅️ Register it here
    student: studentReducer,
    studentCourse: studentCourseReducer,
    payment: paymentReducer
    // add more reducers here (notifications, enquiry etc)
  },
});
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;