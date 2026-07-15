// 'use client';

// import React from 'react';
// import { useFormContext, type RegisterOptions } from 'react-hook-form';
// import { FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
// import { Textarea as ShadTextarea } from '@/components/ui/textarea';
// import RequiredAsterisk from '../requiredAsterisk';

// type Props = {
//   placeholder: string;
//   name: string;
//   label: string;
//   rows: string;
//   cols?: string;
//   rules?: RegisterOptions;
//   className?: string;
//   allowAsterisk?: boolean;
// };

// const Textarea: React.FC<Props> = ({ placeholder, name, label, rows, cols, className, rules = {}, allowAsterisk = false }) => {
//   const {
//     register,
//     formState: { errors },
//   } = useFormContext();

//   return (
//     <FormItem>
//       {/* <FormLabel htmlFor={name} className="block whitespace-nowrap font-semibold text-sm leading-6 text-gray-900">
//         {label}
//       </FormLabel> */}
//       <FormControl>
//         <div className="mt-2 relative">
//           <ShadTextarea id={name} {...register(name, rules)} rows={+rows} placeholder={placeholder} className={`bg-white rounded-[8px] border-input-border ${className}`} />
//         </div>
//         <label
//           htmlFor={name}
//           className={`
//                     absolute -top-3 left-4 text-sm bg-text-850 px-1 transition-colors duration-200
//                     ${errors[name] ? 'text-error-500' : 'text-textLight-975'}
//                     peer-hover:text-primary-700
//                     peer-focus:text-primary-700
//                     peer-placeholder-shown:text-textLight-975
//                   `}
//         >
//           {label}
//           {allowAsterisk && (
//             <span className="ms-[2px]">
//               <RequiredAsterisk />
//             </span>
//           )}
//         </label>
//       </FormControl>
//       {errors[name] && (
//         <FormMessage>
//           <span className="text-red-500 text-sm">{errors[name]?.message as string}</span>
//         </FormMessage>
//       )}
//     </FormItem>
//   );
// };

// export default Textarea;

'use client';

import React from 'react';
import type { RegisterOptions } from 'react-hook-form';
import { useFormContext, useWatch } from 'react-hook-form';
import { get } from 'lodash';
import RequiredAsterisk from '../requiredAsterisk';
import { FormMessage } from '../form';
import { Textarea as ShadTextarea } from '@/components/ui/textarea';

interface Props {
  name: string;
  label: string;
  placeholder?: string;
  rules?: RegisterOptions;
  classNames?: string;
  labelClassName?: string;
  allowAsterisk?: boolean;
  maxLength?: number;
  rows?: number;
  cols?: number;
  disabled?: boolean;
  readOnly?: boolean;
}

const Textarea: React.FC<Props> = ({
  name,
  label,
  placeholder,
  rules = {},
  classNames = '',
  labelClassName = '',
  allowAsterisk = false,
  maxLength,
  rows = 4,
  cols,
  disabled = false,
  readOnly = false,
}) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const value = useWatch({ name }) || '';
  const remainingChars = maxLength ? maxLength - value.length : null;

  const fieldError = get(errors, name);

  return (
    <div className="w-full">
      <div className="mt-2 relative">
        <ShadTextarea
          id={name}
          {...register(name, rules)}
          rows={rows}
          cols={cols}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          maxLength={maxLength}
          className={`peer bg-transparent block w-full py-[10px] px-4 rounded-[12px]
            border border-text-500 shadow-none focus:outline-none
            placeholder:text-text-25 placeholder:font-medium
            hover:placeholder:text-textLight-975 focus:placeholder:text-textLight-975
            hover:border-primary-700 focus:border-textLight-975
            sm:text-sm sm:leading-6 resize-none
            disabled:text-textLight-975
            ${fieldError ? '!border-error-500 !focus:border-error-500' : ''}
            ${classNames}
          `}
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

export default Textarea;
