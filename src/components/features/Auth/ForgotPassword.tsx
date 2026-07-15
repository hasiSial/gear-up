import { customToast } from '@/Common/Components/ShowToast';
import { Button } from '@/components/ui/button';
import Input from '@/components/ui/input/input';
import { Label } from '@/components/ui/label';
import Loader from '@/components/ui/loader/Loader';
import RequiredAsterisk from '@/components/ui/requiredAsterisk';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { ForgotPasswordFormDefaultValues, type ForgotPasswordFormTypes } from '@/Forms/ForgotPassword';
import { forgetPassword, setForgetPasswordEmail } from '@/Redux/Auth/Slice';
import { useAppDispatch } from '@/Redux/Hooks';
import React, { use, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import SVG from 'react-inlinesvg';
import { Link, useNavigate } from 'react-router-dom';

const ForgotPasswordForm: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const dispatch = useAppDispatch();

  const forgotPasswordForm = useForm<ForgotPasswordFormTypes>({
    defaultValues: ForgotPasswordFormDefaultValues,
    mode: 'onChange',
  });

  // const onSubmit = (data: ForgotPasswordFormTypes) => {
  //   navigate('/auth/verify-otp', { state: { email: data.email } });
  // };
  const onSubmit = (data: ForgotPasswordFormTypes) => {
    setIsSubmitting(true);
    dispatch(forgetPassword(data))
      .unwrap()
      .then((res: any) => {
        customToast.success(res?.message || 'Email has been sent to your given email address.');
        dispatch(setForgetPasswordEmail(data));
        navigate('/auth/verify-otp');
        forgotPasswordForm.reset();
      })
      .catch((err: any) => {
        customToast.error(err || 'Something went wrong');
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <FormProvider {...forgotPasswordForm}>
      {isSubmitting && <Loader />}
      <form onSubmit={forgotPasswordForm.handleSubmit(onSubmit)} className="space-y-8">
        <div className="">
          <Input
            type="text"
            placeholder="Enter your email address"
            label="Email"
            classNames="w-full h-[56px] border-text-25"
            name="email"
            icon={<Icon icon="/icons/envelop.svg" stroke={true} />}
            iconPosition="left"
            allowAsterisk={true}
            rules={{
              required: 'Email is not correct, please check.',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Email is not correct, please check.',
              },
            }}
          />
        </div>

        <Button
          onClick={forgotPasswordForm.handleSubmit(onSubmit)}
          type="button"
          className="w-full h-[54px] rounded-full bg-primary hover:bg-primary-600 text-center font-semibold text-[14px] 2xl:text-[18px] text-text-950"
        >
          Send
        </Button>
      </form>
    </FormProvider>
  );
};

export default ForgotPasswordForm;
