import { customToast } from '@/Common/Components/ShowToast';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import Input from '@/components/ui/input/input';
import Loader from '@/components/ui/loader/Loader';
import PasswordInput from '@/components/ui/password_input/password-input';
import RequiredAsterisk from '@/components/ui/requiredAsterisk';
import type { LoginFormTypes } from '@/Forms/Login';
import { useAuth } from '@/Hooks/firebaseUseAuth';
import { adminLogin, setToken, setUserInfo } from '@/Redux/Auth/Slice';
import { useAppDispatch } from '@/Redux/Hooks';
import React, { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import SVG from 'react-inlinesvg';
import { Link, useNavigate } from 'react-router-dom';

const LoginForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isRemainderMe, setIsRemainderMe] = useState(false);

  const loginForm = useForm<LoginFormTypes>({
    mode: 'onChange',
  });

  // const {
  //   formState: { isSubmitting },
  // } = loginForm;

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { firebaseLogin } = useAuth();

  const onSubmit = (data: LoginFormTypes) => {
    setIsSubmitting(true);
    dispatch(adminLogin(data))
      .unwrap()
      .then(async (response) => {
        const { tokens } = response;
        dispatch(setToken(tokens?.accessToken));
        dispatch(
          setUserInfo({
            avatar: response.user.avatar,
            userId: response.user.userId,
            name: response.user.name,
            role: response.user.role,
          }),
        );

        try {
          await firebaseLogin();
        } catch (err) {
          setIsSubmitting(false);
          console.error('Firebase login error', err);
        }

        navigate('/dashboard/home');
        customToast.success(response.message || 'Login successful!');
      })
      .catch((error) => {
        setIsSubmitting(false);
        customToast.error(error || 'Login failed. Please try again.');
      });
  };

  return (
    <FormProvider {...loginForm}>
      {isSubmitting && <Loader />}
      <form onSubmit={loginForm.handleSubmit(onSubmit)} className="space-y-4">
        <div className="">
          <Input
            type="text"
            placeholder="Enter your email address"
            label="Email"
            classNames="w-full h-[56px] border border-text-25"
            name="email"
            icon={<SVG src="/icons/envelop.svg" preProcessor={(code) => code.replace(/stroke=".*?"/g, 'stroke="currentColor"')} />}
            iconPosition="left"
            allowAsterisk={true}
            rules={{
              required: 'Email is not correct, please check.',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Email is not correct, please check.',
              },
            }}
            onBlur={(e) => e.target.reportValidity()}
            // onInput={(e) => e.target.reportValidity()}
          />
        </div>

        <div className="mb-6">
          <PasswordInput
            type="password"
            name="password"
            placeholder="Enter your password here"
            label="Password"
            classNames="w-full h-[56px] border border-text-25"
            icon={<SVG src="/icons/lock-white.svg" preProcessor={(code) => code.replace(/stroke=".*?"/g, 'stroke="currentColor"')} />}
            iconPosition="left"
            allowAsterisk={true}
            rules={{
              required: 'Password is required',
            }}
          />
        </div>
        <div className="flex items-center justify-between">
          <div className="gap-3 flex items-center">
            <Checkbox checked={isRemainderMe} onCheckedChange={(value) => setIsRemainderMe(value === true)} />
            <span className="text-textLight-25 text-sm font-medium cursor-pointer">Remember me</span>
          </div>
          <div>
            <Link to="/auth/forgot-password" className="text-primary-700 text-sm font-medium cursor-pointer">
              Forgot Password?
            </Link>
          </div>
        </div>

        <Button type="submit" className="w-full h-[54px] rounded-full bg-primary hover:bg-primary-600 text-center font-semibold text-[14px] 2xl:text-[18px] text-text-950">
          Sign in
        </Button>
      </form>
    </FormProvider>
  );
};

export default LoginForm;
