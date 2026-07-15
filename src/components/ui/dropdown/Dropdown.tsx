// 'use client';

// import React, { useState } from 'react';
// import { Controller, useFormContext } from 'react-hook-form';
// import clsx from 'clsx';
// import { get } from 'lodash';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import RequiredAsterisk from '../requiredAsterisk';
// import { FormMessage } from '../form';

// interface Props {
//   name: string;
//   label: string;
//   data: Array<Data>;
//   value?: string | number;
//   rules?: any;
//   classNames?: string;
//   labelClassName?: string;
//   contentWidth?: string;
//   placeholder?: string;
//   allowAsterisk?: boolean;
//   disabled?: boolean;
//   isSearchAble?: boolean;
//   onChange?: (val: string) => void;
//   icon?: React.ReactElement;
//   iconPosition?: 'left' | 'right';
// }

// interface Data {
//   name: string;
//   value: string | number;
//   icon?: React.ReactElement;
// }

// const Dropdown: React.FC<Props> = ({
//   name,
//   label,
//   data,
//   value = '',
//   rules = {},
//   classNames = '',
//   labelClassName = '',
//   contentWidth = '',
//   placeholder = 'Select...',
//   allowAsterisk = false,
//   disabled = false,
//   isSearchAble = false,
//   onChange,
//   icon,
//   iconPosition = 'left',
// }) => {
//   const {
//     control,
//     formState: { errors },
//   } = useFormContext();

//   const fieldError = get(errors, name);
//   const [searchQuery, setSearchQuery] = useState('');
//   const filteredData = data?.filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()));

//   return (
//     <div className="w-full">
//       <div className="mt-2 relative">
//         <Controller
//           name={name}
//           control={control}
//           rules={rules}
//           render={({ field }) => (
//             <Select
//               disabled={disabled}
//               value={field.value ?? ''}
//               onValueChange={(newVal) => {
//                 field.onChange(newVal);
//                 onChange?.(newVal);
//               }}
//             >
//               <SelectTrigger
//                 className={clsx(
//                   `peer h-[56px] w-full text-text-25 flex items-center appearance-none rounded-[50px]
//                    bg-transparent py-[10px] px-4 border border-text-25
//                    placeholder:text-text-25 hover:placeholder:text-textLight-975
//                    hover:border-primary focus:border-primary
//                    focus:outline-none ring-0 focus:ring-0
//                    sm:text-sm sm:leading-6
//                    ${fieldError ? '!border-error-500 !focus:border-error-500' : ''}
//                    ${!icon ? 'pl-4 pr-4' : iconPosition === 'left' ? 'pl-12' : 'pr-12'}
//                    ${classNames}`,
//                 )}
//               >
//                 <SelectValue placeholder={placeholder} className="text-text-25 peer-hover:text-textLight-975 peer-focus:text-textLight-975" />
//               </SelectTrigger>

//               {/* Label */}
//               <label
//                 htmlFor={name}
//                 className={`
//                   absolute -top-3 left-4 text-sm bg-text-850 px-1 transition-colors duration-200
//                   text-text-25
//                   peer-hover:text-primary-700
//                   peer-focus:text-textLight-975
//                   ${errors[name] ? '!text-error-500' : ''}
//                   ${labelClassName}
//                 `}
//               >
//                 {label}
//                 {allowAsterisk && (
//                   <span className="ms-[2px]">
//                     <RequiredAsterisk />
//                   </span>
//                 )}
//               </label>

//               {/* Icon (only render if provided) */}
//               {icon && (
//                 <div
//                   className={`absolute inset-y-0 flex items-center ${
//                     iconPosition === 'left' ? 'left-3' : 'right-3'
//                   } text-text-25 peer-hover:text-textLight-975 peer-focus:text-textLight-975 transition-colors duration-200`}
//                 >
//                   {icon}
//                 </div>
//               )}

//               {/* Dropdown Menu */}
//               <SelectContent className={`${contentWidth || 'w-full'} bg-text-800 rounded-2xl py-1 border border-text-500`}>
//                 {/* Search Bar */}
//                 {isSearchAble && (
//                   <div className="p-2">
//                     <input
//                       type="text"
//                       placeholder="Search..."
//                       value={searchQuery}
//                       onChange={(e) => setSearchQuery(e.target.value)}
//                       className="w-full px-2 py-1 border border-gray-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
//                     />
//                   </div>
//                 )}

//                 {/* Options */}
//                 {filteredData?.length ? (
//                   filteredData.map((item, idx) => (
//                     <SelectItem
//                       value={String(item.value)}
//                       key={idx}
//                       className={clsx(
//                         `text-sm 2xl:text-base font-medium p-3 rounded-[8px] cursor-pointer flex items-center gap-2`,
//                         'text-text-25 hover:text-textLight-975 hover:bg-[#5B4100] data-[state=checked]:bg-[#5B4100]',
//                       )}
//                     >
//                       {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
//                       <span>{item.name}</span>
//                     </SelectItem>
//                   ))
//                 ) : (
//                   <div className="p-2 text-sm text-gray-500">No options found</div>
//                 )}
//               </SelectContent>
//             </Select>
//           )}
//         />

//         {/* Error Message */}
//         {fieldError && (
//           <FormMessage>
//             <span className="mt-2 text-error-500">{fieldError?.message as string}</span>
//           </FormMessage>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Dropdown;

'use client';

import React, { useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import clsx from 'clsx';
import { get } from 'lodash';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import RequiredAsterisk from '../requiredAsterisk';
import { FormMessage } from '../form';

interface Props {
  name: string;
  label: string;
  data: Array<Data>;
  value?: string | number;
  rules?: any;
  classNames?: string;
  labelClassName?: string;
  contentWidth?: string;
  placeholder?: string;
  allowAsterisk?: boolean;
  disabled?: boolean;
  isSearchAble?: boolean;
  onChange?: (val: string) => void;
  icon?: React.ReactElement;
  iconPosition?: 'left' | 'right';
}

interface Data {
  name: string;
  value: string | number;
  icon?: React.ReactElement;
}

const Dropdown: React.FC<Props> = ({
  name,
  label,
  data,
  value = '',
  rules = {},
  classNames = '',
  labelClassName = '',
  contentWidth = '',
  placeholder = 'Select...',
  allowAsterisk = false,
  disabled = false,
  isSearchAble = false,
  onChange,
  icon,
  iconPosition = 'left',
}) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  const fieldError = get(errors, name);
  const [searchQuery, setSearchQuery] = useState('');
  const filteredData = data?.filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="w-full">
      <div className="mt-2 relative">
        <Controller
          name={name}
          control={control}
          defaultValue={value ?? ''}
          rules={rules}
          render={({ field }) => (
            <Select
              disabled={disabled}
              value={field.value ?? ''}
              onValueChange={(newVal) => {
                field.onChange(newVal);
                onChange?.(newVal);
              }}
            >
              {/* Trigger */}
              <SelectTrigger
                className={clsx(
                  `peer h-[56px] w-full bg-transparent flex items-center justify-between appearance-none rounded-[50px]
                   border border-text-500 placeholder:text-text-25 placeholder:font-medium
                   hover:border-primary-700 focus:border-textLight-975
                   hover:placeholder:text-textLight-975 focus:placeholder:text-textLight-975
                   focus:outline-none ring-0 focus:ring-0
                   sm:text-sm sm:leading-6
                   transition-colors duration-200
                   ${fieldError ? '!border-error-500 !focus:border-error-500' : ''}`,
                  iconPosition === 'left' ? 'pl-12' : iconPosition === 'right' ? 'pr-12' : 'px-4',
                  classNames,
                )}
              >
                <SelectValue
                  placeholder={placeholder}
                  className={clsx(
                    'transition-colors duration-200',
                    field.value ? 'text-textLight-975' : 'text-text-25 peer-hover:text-textLight-975 peer-focus:text-textLight-975',
                  )}
                />
              </SelectTrigger>

              {/* Floating Label */}
              <label
                htmlFor={name}
                className={clsx(
                  `absolute -top-3 left-4 text-sm bg-text-850 px-1 transition-colors duration-200
                   text-text-25 peer-hover:text-primary-700 peer-focus:text-textLight-975`,
                  fieldError && '!text-error-500',
                  labelClassName,
                )}
              >
                {label}
                {allowAsterisk && (
                  <span className="ms-[2px]">
                    <RequiredAsterisk />
                  </span>
                )}
              </label>

              {/* Icon */}
              {icon && (
                <div
                  className={clsx(
                    `absolute inset-y-0 flex items-center transition-colors duration-200`,
                    iconPosition === 'left' ? 'left-3' : 'right-3',
                    field.value ? 'text-textLight-25' : 'text-text-25',
                    fieldError ? 'bottom-4' : '',
                    'peer-hover:text-textLight-975 peer-focus:text-textLight-975',
                  )}
                >
                  {icon}
                </div>
              )}

              {/* Dropdown Menu */}
              <SelectContent className={`${contentWidth || 'w-full'} bg-text-800 rounded-2xl py-1 border border-text-500`}>
                {isSearchAble && (
                  <div className="p-2">
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full px-2 py-1 border border-gray-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                )}

                {filteredData?.length ? (
                  filteredData.map((item, idx) => (
                    <SelectItem
                      value={String(item.value)}
                      key={idx}
                      className={clsx(
                        `text-sm 2xl:text-base font-medium p-3 rounded-[8px] cursor-pointer flex items-center gap-2
                         text-text-25 hover:text-textLight-975 hover:bg-[#5B4100]
                         data-[state=checked]:text-textLight-975 data-[state=checked]:bg-[#5B4100]`,
                      )}
                    >
                      {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
                      <span>{item.name}</span>
                    </SelectItem>
                  ))
                ) : (
                  <div className="p-2 text-sm text-gray-500">No options found</div>
                )}
              </SelectContent>
            </Select>
          )}
        />

        {/* Error Message */}
        {fieldError && (
          <FormMessage>
            <span className="mt-2 text-error-500">{fieldError?.message as string}</span>

            {/* <span className="text-error-500 text-sm block mt-2">{fieldError?.message as string}</span> */}
          </FormMessage>
        )}
      </div>
    </div>
  );
};

export default Dropdown;
