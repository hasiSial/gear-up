'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useLoadScript, type Libraries } from '@react-google-maps/api';
import { useFormContext, useWatch, type RegisterOptions } from 'react-hook-form';
import RequiredAsterisk from '../requiredAsterisk';
import { FormMessage } from '../form';
import { get } from 'lodash';

// const libraries = ['places'];

// interface Props {
//   apiKey: string; // pass API key as prop
//   type: string;
//   placeholder: string;
//   name: string;
//   label: string;
//   icon?: React.ReactElement;
//   iconPosition?: 'left' | 'right';
//   rules?: RegisterOptions;
//   classNames?: string;
//   labelClassName?: string;
//   onLocationChange: (location: { lat: number; lng: number; city: string; state: string; country: string; countryCode: string; stateCode: string; postalCode: string }) => void;
// }

const libraries: Libraries = ['places'];

interface Props {
  type: string;
  placeholder: string;
  name: string;
  label: string;
  icon?: React.ReactElement;
  iconPosition?: 'left' | 'right';
  rules?: RegisterOptions;
  labelClassName?: string;
  allowAsterisk?: boolean;
  classNames?: string;
  onLocationChange: (location: { lat: number; lng: number; city: string; state: string; country: string; countryCode: string; stateCode: string; postalCode: string }) => void;
}

const PlacesInput: React.FC<Props> = ({
  allowAsterisk = false,
  type,
  placeholder,
  name,
  label,
  icon,
  iconPosition = 'left',
  rules = {},
  classNames = '',
  labelClassName = '',
  onLocationChange,
}) => {
  const {
    register,
    setValue,
    formState: { errors },
  } = useFormContext();
  const value = useWatch({ name }) || '';
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [locationCoords, setLocationCoords] = useState({ lat: 0, lng: 0 });

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: `${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}`,
    libraries,
  });

  const handlePlaceChanged = (autocomplete: google.maps.places.Autocomplete) => {
    const place = autocomplete.getPlace();
    if (!place || !place.geometry) {
      setValue(name, '');
      setLocationCoords({ lat: 0, lng: 0 });
      return;
    }

    const address = place.formatted_address || '';
    setValue(name, address);

    const lat = place.geometry.location!.lat();
    const lng = place.geometry.location!.lng();

    let city = '';
    let state = '';
    let country = '';
    let stateCode = '';
    let countryCode = '';
    let postalCode = '';

    place.address_components?.forEach((component) => {
      if (component.types.includes('locality')) city = component.long_name;
      if (component.types.includes('administrative_area_level_1')) state = component.long_name;
      stateCode = component.short_name;
      if (component.types.includes('country')) {
        country = component.long_name;
        countryCode = component.short_name;
      }
      if (component.types.includes('postal_code')) postalCode = component.long_name;
    });

    setLocationCoords({ lat, lng });
    onLocationChange({ lat, lng, city, state, country, stateCode, countryCode, postalCode });
  };

  useEffect(() => {
    if (!isLoaded || loadError) return;

    if (inputRef.current) {
      const autocomplete = new google.maps.places.Autocomplete(inputRef.current, {
        fields: ['formatted_address', 'geometry', 'address_components'],
      });

      autocomplete.addListener('place_changed', () => handlePlaceChanged(autocomplete));
      return () => google.maps.event.clearInstanceListeners(autocomplete);
    }
  }, [isLoaded, loadError]);

  const fieldError = get(errors, name);

  return (
    <div className="w-full mb-4">
      <div className="relative mt-2">
        <input
          id={name}
          type={type}
          placeholder={placeholder}
          value={value}
          {...register(name, rules)}
          onChange={(e) => setValue(name, e.target.value)}
          ref={(el) => {
            register(name, rules).ref(el);
            inputRef.current = el;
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
        />
        {label && (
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
        )}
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
      </div>
      {fieldError && (
        <FormMessage>
          <span className="mt-2 text-error-500">{fieldError?.message as string}</span>
        </FormMessage>
      )}

      {/* {fieldError && <p className="mt-2 text-error-500 text-sm">{fieldError?.message as string}</p>} */}
    </div>
  );
};

export default PlacesInput;
