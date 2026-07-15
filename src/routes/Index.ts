// Auth Routes
export const Login = () => '/auth/login';
export const ForgetPassword = () => '/auth/forgot-password';
export const verifyOtp = () => '/auth/verify-otp';
export const resetPassword = () => '/auth/reset-password';

// export const WorkoutEdit = (id: number) => `/dashboard/workouts/${id}`;

export const Dashboard = () => '/dashboard/home';

//gyms route
export const ManageGym = () => '/dashboard/manage-gym';
export const AddGym = () => `/dashboard/manage-gym/create`;
export const GymEdit = (id: number) => `/dashboard/manage-gym/${id}`;

//class
export const ManageClass = () => '/dashboard/manage-classes';
export const AddClass = () => `/dashboard/manage-classes/create`;
export const EditClass = (id: number) => `/dashboard/manage-classes/${id}`;

//team
export const ManageTeam = () => '/dashboard/team-management';
export const AddTeam = () => `/dashboard/team-management/create`;
export const EditTeam = (id: number) => `/dashboard/team-management/${id}`;

//setting
export const Settings = () => '/dashboard/settings';
