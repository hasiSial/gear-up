import api from '../Api';

// Login Admin Function
export const adminLoginHandler = async (email: string, password: string, rememberMe?: boolean) => {
  return api.post('/admin/auth/login', { email, password, rememberMe });
};

export const forgetPasswordHandler = async (email: string) => {
  return api.post('/admin/auth/forgot-password', { email });
};

export const otpVerifyHandler = async (email: string, otp: string) => {
  return api.post('/admin/auth/verify-otp', { email, otp });
};

export const resetPasswordHandler = async (email: string, newPassword: string) => {
  return api.post('/admin/auth/reset-password', { email, newPassword });
};
