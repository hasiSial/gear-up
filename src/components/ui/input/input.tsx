import React from 'react';
import type { RegisterOptions } from 'react-hook-form';
import { useFormContext, useWatch } from 'react-hook-form';
import RequiredAsterisk from '../requiredAsterisk';
import { get } from 'lodash';
import { FormMessage } from '../form';

interface Props {
  type: string;
  placeholder: string;
  name: string;
  label: string;
  icon?: React.ReactElement;
  iconPosition?: 'left' | 'right';
  rules?: RegisterOptions;
  classNames?: string;
  labelClassName?: string;
  onChange?: (e: any) => void;
  onBlur?: (e: any) => void;
  minDate?: boolean | Date;
  maxDate?: string;
  readOnly?: boolean;
  allowAsterisk?: boolean;
  maxLength?: number;
  disabled?: boolean;
}

const Input: React.FC<Props> = ({
  type,
  placeholder,
  name,
  label,
  icon,
  iconPosition = null,
  rules = {},
  classNames = '',
  labelClassName = '',
  onChange,
  onBlur,
  minDate,
  maxDate,
  readOnly,
  allowAsterisk = false,
  maxLength,
  disabled = false,
}) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const value = useWatch({ name }) || '';
  const remainingChars = maxLength ? maxLength - value.length : null;

  const getFormattedDate = (d: any) => {
    const date = d ? new Date(d) : new Date();

    date.setHours(0, 0, 0, 0);
    const isoString = date.toISOString();
    const formattedDate = isoString.slice(0, 19);
    return formattedDate;
  };

  const fieldError = get(errors, name);

  const minFormattedDate = minDate ? getFormattedDate(minDate === true ? new Date() : minDate) : undefined;
  const maxFormattedDate = maxDate ? getFormattedDate(maxDate) : undefined;

  return (
    <div className="w-[100%] ">
      <div className="mt-2 relative">
        <input
          id={name}
          disabled={disabled}
          {...register(name, rules)}
          type={type}
          placeholder={placeholder}
          maxLength={maxLength}
          onChange={(e) => {
            register(name, rules).onChange(e);
            onChange?.(e);
          }}
          onBlur={(e) => {
            register(name, rules).onChange(e);
            onChange?.(e);
          }}
          onKeyDown={(e) => {
            if (type === 'number' && (e.key === '-' || e.key === 'e' || e.key === 'E')) {
              e.preventDefault();
            }
          }}
          className={`peer h-[56px] bg-transparent block w-full py-[10px] px-4 rounded-[50px] 
            border border-text-500 shadow-none focus:outline-none 
            placeholder:text-text-25 placeholder:font-medium
            hover:placeholder:text-textLight-975 focus:placeholder:text-textLight-975
            hover:border-primary-700 focus:border-textLight-975
            sm:text-sm sm:leading-6
            ${errors[name] ? '!border-error-500 !focus:border-error-500' : ''}
            ${iconPosition === 'left' ? 'pl-12' : ''}
            ${iconPosition === 'right' ? 'pr-12' : ''}
            ${classNames}

        `}
          min={type == 'number' ? 1 : minDate ? minFormattedDate : undefined}
          max={maxDate ? maxFormattedDate : undefined}
          readOnly={readOnly}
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
            className={`absolute inset-y-0 flex items-center 
            ${iconPosition === 'left' ? 'left-3' : 'right-3'} 
            ${value ? 'text-textLight-25' : 'text-text-25'} 
            peer-focus:text-textLight-975 peer-hover:text-textLight-975 
            transition-colors duration-200`}
          >
            {icon}
          </div>
        )}

        {/* {icon && <div className={`absolute inset-y-0 flex items-center text-textLight-975 ${iconPosition === 'left' ? 'left-3' : 'right-3'}`}>{icon}</div>} */}
      </div>

      {maxLength && (
        <div className="flex justify-end">
          <span className={`mt-1 text-xs font-medium ${remainingChars === 0 ? 'text-error-500' : 'text-gray-800'}`}>{remainingChars} Char</span>
        </div>
      )}
      {fieldError && (
        <FormMessage>
          <span className="mt-2 text-error-500">{fieldError?.message as string}</span>
        </FormMessage>
      )}
    </div>
  );
};

export default Input;
