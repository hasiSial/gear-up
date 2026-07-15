'use client';
import React, { useState } from 'react';
import { HiOutlineTrash } from 'react-icons/hi';
import Spinner from '@/components/ui/spinner';
import NextImage from '@/components/ui/nextImage/NextImage';
import SVG from 'react-inlinesvg';
import { imageTypes } from '@/Utils/Constants';
import { customToast } from '@/Common/Components/ShowToast';
import { commonFileUploadHandler } from '@/Services/Common/Common';

interface FileUploaderProps {
  value?: { url: string | null; fullPath: string | null } | null;
  onChange?: (value: { url: string | null; fullPath: string | null }) => void;
  onDelete?: () => void;
  className?: string;
  imageClassName?: string;
}

const ProfileUpload: React.FC<FileUploaderProps> = ({ value, onChange, onDelete, className = 'w-[130px] h-[130px]', imageClassName = 'rounded-[32px]' }) => {
  const [loading, setLoading] = useState(false);
  const [hover, setHover] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!imageTypes.includes(file.type)) {
      customToast.error(`Invalid file type! Allowed: ${imageTypes.join(', ')}`);
      return;
    }

    const sizeKB = file.size / 1024;
    const sizeMB = file.size / 1024 / 1024;

    if (sizeKB < 1 || sizeMB > 2) {
      customToast.error('File size must be between 1 KB and 2 MB');
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('file', file);

      const response = await commonFileUploadHandler(formData);
      if (response.data?.data.shortUrl && response.data?.data.url) {
        onChange?.({
          url: response.data.data.shortUrl,
          fullPath: response.data.data.url,
        });
        customToast.success('File uploaded successfully');
      } else {
        customToast.error('Upload failed, try again!');
      }
    } catch (error: any) {
      console.error(error);
      customToast.error(error?.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    onChange?.({ url: null, fullPath: null });
    onDelete?.();
  };

  return (
    <>
      {loading ? (
        <div className={`${className} ${imageClassName} w-[130px] h-[130px] rounded-[32px] bg-primary-800/15 flex justify-center items-center`}>
          <Spinner />
        </div>
      ) : value?.fullPath ? (
        <div className={`relative ${className} group`} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          {/* Image */}
          <div className={`overflow-hidden ${imageClassName}`}>
            <NextImage image={value.fullPath} width={130} height={130} classNames={`w-[130px] h-[130px] object-cover ${imageClassName}`} />
          </div>

          {/* Delete Button */}
          {hover && (
            <button
              type="button"
              onClick={handleDelete}
              className="absolute top-2 right-2 bg-red-500 text-white w-8 h-8 flex items-center justify-center rounded-full shadow-md hover:bg-red-600 transition"
            >
              <HiOutlineTrash className="text-lg" />
            </button>
          )}
        </div>
      ) : (
        <label htmlFor="upload-image" className="cursor-pointer">
          <div className="w-[130px] h-[130px] rounded-[32px] bg-primary-800/15 flex justify-center items-center">
            <SVG src="/icons/plus.svg" className="w-8 h-8 text-primary-500" preProcessor={(code) => code.replaceAll(/fill=".*?"/g, 'fill="currentColor"')} />
          </div>
          <input id="upload-image" type="file" onChange={handleUpload} className="hidden" />
        </label>
      )}
    </>
  );
};

export default ProfileUpload;
