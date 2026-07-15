import AuthGuard from '@/Layouts/AuthGuard';
import LayoutWrapper from '@/Layouts/LayoutsWrapper';
import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Auth Pages
const LoginPage = lazy(() => import('@/pages/auth/login/login'));
const ForgotPasswordPage = lazy(() => import('@/pages/auth/forgot-password/ForgotPassword'));
const OtpVerificationPage = lazy(() => import('@/pages/auth/Otp-Verification/OtpVerificationPage'));
const ResetPasswordPage = lazy(() => import('@/pages/auth/Reset-Password/ResetPasswordPage'));

// Dashboard Pages
const HomePage = lazy(() => import('@/pages/Dashboard/Home/Homepage'));

//manage gym
const ManagementGymPage = lazy(() => import('@/pages/Dashboard/manageGym/GymManagement'));
const CreateManagementGymPage = lazy(() => import('@/pages/Dashboard/manageGym/CreateGym/CreateGymPage'));
const GymViewAndEditPage = lazy(() => import('@/pages/Dashboard/manageGym/GymViewAndEdit/GymViewAndEditPage'));

//manage classes
const ManagementClassPage = lazy(() => import('@/pages/Dashboard/manageClasses/ClassManagement'));
const CreateManagementClassPage = lazy(() => import('@/pages/Dashboard/manageClasses/CreateClass/CreateClassPage'));
const ClassViewAndEditPage = lazy(() => import('@/pages/Dashboard/manageClasses/ClassViewAndEdit/ClassViewAndEditPage'));

//User Management
const UsersManagement = lazy(() => import('@/pages/Dashboard/UsersManagement/UsersManagement'));
const ViewUMPage = lazy(() => import('@/pages/Dashboard/UsersManagement/ViewUserManagement/ViewUserManagementPage'));

//team management
const TeamManagement = lazy(() => import('@/pages/Dashboard/manageTeam/TeamManagement'));
const CreateNewTeamMember = lazy(() => import('@/pages/Dashboard/manageTeam/CreateTeamMember/AddNewTeamMember'));
const EditTeamMember = lazy(() => import('@/pages/Dashboard/manageTeam/EditAndUpdateTeamMember/EditAndUpdateTeamMember'));

//payments
const PaymentPage = lazy(() => import('@/pages/Dashboard/Payments/Payment'));
const ViewPaymentDetailPage = lazy(() => import('@/pages/Dashboard/Payments/ViewPayment/ViewPaymentPage'));

//messages
const Messages = lazy(() => import('@/pages/Dashboard/Messages/MessagePage'));
// const Messages = lazy(() => import('@/pages/Dashboard/RoomChat/InnerAppChat'));

// Settings
const SettingsPage = lazy(() => import('@/pages/Dashboard/Settings/SettingsPage'));

const RoutesComponent: React.FC = () => {
  return (
    <Suspense fallback={<div></div>}>
      <Routes>
        {/* Redirect / to /dashboard/home */}
        <Route path="/" element={<Navigate to="/dashboard/home" replace />} />

        <Route
          path="/auth"
          element={
            <AuthGuard>
              <LayoutWrapper type="auth" />
            </AuthGuard>
          }
        >
          {/* Redirect /auth to /auth/login */}
          <Route index element={<Navigate to="login" replace />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="forgot-password" element={<ForgotPasswordPage />} />
          <Route path="verify-otp" element={<OtpVerificationPage />} />
          <Route path="reset-password" element={<ResetPasswordPage />} />
        </Route>

        {/* Dashboard Routes */}
        <Route
          path="/dashboard"
          element={
            <AuthGuard>
              <LayoutWrapper type="dashboard" />
            </AuthGuard>
          }
        >
          {/* Redirect /dashboard to /dashboard/home */}

          <Route index element={<Navigate to="home" replace />} />
          <Route path="home" element={<HomePage />} />

          {/* Gym Management */}
          <Route path="manage-gym" element={<ManagementGymPage />} />
          <Route path="manage-gym/create" element={<CreateManagementGymPage />} />
          <Route path="manage-gym/:id" element={<GymViewAndEditPage />} />

          {/* class Management */}
          <Route path="manage-classes" element={<ManagementClassPage />} />
          <Route path="manage-classes/create" element={<CreateManagementClassPage />} />
          <Route path="manage-classes/:id" element={<ClassViewAndEditPage />} />

          {/* User Management */}
          <Route path="user-management" element={<UsersManagement />} />
          <Route path="user-management/:id" element={<ViewUMPage />} />
          {/* <Route path="profile/:id" element={<UserProfilePage />} /> */}

          {/* messages */}
          <Route path="messages" element={<Messages />} />

          {/* Team Management */}
          <Route path="team-management" element={<TeamManagement />} />
          <Route path="team-management/create" element={<CreateNewTeamMember />} />
          <Route path="team-management/:id" element={<EditTeamMember />} />

          {/* payments */}
          <Route path="payments" element={<PaymentPage />} />
          <Route path="payments/:id" element={<ViewPaymentDetailPage />} />

          {/* Settings */}
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default RoutesComponent;
