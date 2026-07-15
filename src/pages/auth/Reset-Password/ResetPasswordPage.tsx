import ResetPasswordForm from '@/components/features/Auth/ResetPassword';
import NextImage from '@/components/ui/nextImage/NextImage';

const ResetPasswordPage = () => {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gray-100"
      style={{
        backgroundImage: 'url("/images/auth-bg.svg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="shadow-xl shadow-white/10 bg-text-850 w-[440px] h-auto rounded-[24px] border border-text-500 px-6 py-8 gap-8">
        <NextImage image="/images/reset-password.svg" width={392} height={40} classNames="w-[392px] h-[40px] m-0 p-0" />
        <p className="mt-3 text-text-25 font-normal text-base text-center">For your security, choose a new password that’s different from your old one.</p>
        <div className="mt-8">
          <ResetPasswordForm />
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
