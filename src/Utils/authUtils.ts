import { removeToken } from '@/Redux/Auth/Slice';
import type { AppDispatch } from '@/Redux/Store';

export const handleLogout = (dispatch: AppDispatch, navigate: (path: string) => void) => {
  try {
    dispatch(removeToken());

    localStorage.removeItem('token');
    sessionStorage.clear();

    navigate('/auth/login');
  } catch (error) {
    console.error('Logout failed:', error);
  }
};
