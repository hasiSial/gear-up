export interface ResetPasswordFormTypes {
  newPassword: string;
  confirmPassword?: string;
}

export const ResetPasswordFormDefaultValues: ResetPasswordFormTypes = {
  newPassword: '',
  confirmPassword: '',
};
