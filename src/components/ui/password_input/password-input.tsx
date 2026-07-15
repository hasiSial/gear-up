import React, { useState } from 'react';
import type { RegisterOptions } from 'react-hook-form';
import { useFormContext } from 'react-hook-form';
import SVG from 'react-inlinesvg';
import RequiredAsterisk from '../requiredAsterisk';
import Icon from '@/components/ui/svg_icon/SvgIcon';

interface Props {
  type: string;
  placeholder: string;
  name: string;
  label: string;
  icon?: React.ReactElement;
  iconPosition?: 'left' | 'right';
  rules?: RegisterOptions;
  classNames?: string;
  onChange?: (e: any) => void;
  minDate?: boolean | Date;
  maxDate?: string;
  allowAsterisk?: boolean;
  labelClassName?: string;
}

const PasswordInput: React.FC<Props> = ({
  allowAsterisk,
  type,
  placeholder,
  name,
  label,
  icon,
  iconPosition = null,
  rules = {},
  classNames = '',
  onChange,
  minDate,
  maxDate,
  labelClassName = '',
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    formState: { errors },
  } = useFormContext();

  const getFormattedDate = (d: any) => {
    const date = d ? new Date(d) : new Date();

    date.setHours(0, 0, 0, 0);
    const isoString = date.toISOString();
    const formattedDate = isoString.slice(0, 19);
    return formattedDate;
  };

  const minFormattedDate = minDate ? getFormattedDate(minDate === true ? new Date() : minDate) : undefined;
  const maxFormattedDate = maxDate ? getFormattedDate(maxDate) : undefined;

  const togglePasswordVisibility = () => {
    setShowPassword((prevState) => !prevState);
  };

  return (
    <div className="mb-3 w-[100%]">
      {/* <label htmlFor={name} className="block whitespace-nowrap text-sm font-medium leading-6 text-gray-900">
        {label}
      </label> */}
      <div className="mt-2 relative">
        <input
          id={name}
          {...register(name, rules)}
          type={showPassword && type === 'password' ? 'text' : type}
          placeholder={placeholder}
          // className={`peer h-[56px] bg-transparent block w-full py-[10px] px-4 rounded-[50px] border placeholder:text-textLight-975 hover:border-primary-700 shadow-none focus:border-primary-700 focus:outline-none sm:text-sm sm:leading-6${
          //   errors[name] ? '!border-error-500 !focus:border-error-500' : ''
          // }
          // ${iconPosition === 'left' ? 'pl-12' : ''} ${iconPosition === 'right' ? 'pr-12' : ''} ${classNames}`}
          className={`peer h-[56px] bg-transparent block w-full py-[10px] px-4 rounded-[50px] 
            border shadow-none focus:outline-none 
            placeholder:text-text-25 placeholder:font-medium
            hover:placeholder:text-textLight-975 focus:placeholder:text-textLight-975
            hover:border-primary-700 focus:border-textLight-975
            sm:text-sm sm:leading-6
            ${errors[name] ? '!border-error-500 !focus:border-error-500' : ''}
            ${iconPosition === 'left' ? 'pl-12' : ''}
            ${iconPosition === 'right' ? 'pr-12' : ''}
            ${classNames}
        `}
          // onChange={onChange}
          min={minDate ? minFormattedDate : undefined}
          max={maxDate ? maxFormattedDate : undefined}
        />
        <label
          htmlFor={name}
          className={`
            absolute -top-3 left-4 text-sm bg-text-850 px-1 transition-colors duration-200
            text-text-25
            peer-hover:text-primary-700
            peer-focus:text-textLight-975
            ${errors[name] ? '!text-error-500' : ''}
            ${labelClassName}
          `}
        >
          {label}
          {allowAsterisk && (
            <span className="ms-[2px]">
              <RequiredAsterisk />
            </span>
          )}
        </label>
        {icon && (
          <div
            className={`absolute inset-y-0 flex items-center ${
              iconPosition === 'left' ? 'left-3' : 'right-3'
            } text-text-25 peer-focus:text-textLight-975 peer-hover:text-textLight-975 transition-colors duration-200`}
          >
            {icon}
          </div>
        )}
        {/* {icon && <div className={`absolute inset-y-0 flex text-textLight-975 items-center ${iconPosition === 'left' ? 'left-3' : 'right-3'}`}>{icon}</div>} */}
        {/* Eye icon for password visibility toggle */}
        {type === 'password' && (
          <div onClick={togglePasswordVisibility} className="absolute inset-y-0 right-3 text-gray-400 flex items-center cursor-pointer">
            {showPassword ? (
              <SVG
                src="/icons/eye-white.svg"
                className="w-5 h-5 text-text-25 peer-focus:text-textLight-975 peer-hover:text-textLight-975 transition-colors duration-200"
                preProcessor={(code) => code.replace(/stroke=".*?"/g, 'stroke="currentColor"')}
              />
            ) : (
              <Icon
                icon="/icons/eye-disable-gray.svg"
                className="w-5 h-5 text-text-25 peer-focus:text-textLight-975 peer-hover:text-textLight-975 transition-colors duration-200"
                stroke={true}
              />
              // <SVG
              //   src="/icons/eye-disable-white.svg"
              //   className="w-5 h-5 text-text-25 peer-focus:text-textLight-975 peer-hover:text-textLight-975 transition-colors duration-200"
              //   preProcessor={(code) => code.replace(/stroke=".*?"/g, 'stroke="currentColor"')}
              // />
            )}
          </div>
        )}
      </div>
      {errors[name] && <span className="text-error-500 text-sm">{errors[name]?.message as string}</span>}
    </div>
  );
};

export default PasswordInput;
