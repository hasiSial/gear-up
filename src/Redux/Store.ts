import { combineReducers, configureStore } from '@reduxjs/toolkit';
import authReducer from './Auth/Slice';
import userManagementReducer from './UserManagement/Slice';
import paymentsReducer from './Payments/Slice';
import gymManagementReducer from './GymManagement/Slice';
import classManagementReducer from './ClassManagement/Slice';
import settingReducer from './Settings/Slice';
import teamManagementReducer from './TeamManagement/Slice';
import dashboardReducer from './Dashboard/Slice';

export const appReducer = combineReducers({
  authReducer,
  userManagement: userManagementReducer,
  gymManagement: gymManagementReducer,
  classManagementRecords: classManagementReducer,
  paymentRecords: paymentsReducer,
  settingRecords: settingReducer,
  teamManagementRecords: teamManagementReducer,
  dashboardRecords: dashboardReducer,
});

export const store = () => {
  return configureStore({
    reducer: appReducer,
  });
};

// Infer the type of makeStore SubscriptionSlice
export type AppStore = ReturnType<typeof store>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
