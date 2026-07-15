// import { customToast } from '@/Common/Components/ShowToast';
// import Dropdown from '@/components/ui/dropdown/Dropdown';
// import Input from '@/components/ui/input/input';
// import { useEffect, useState, type FC } from 'react';
// import { FormProvider, useForm } from 'react-hook-form';
// import Icon from '@/components/ui/svg_icon/SvgIcon';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import NextImage from '@/components/ui/nextImage/NextImage';
// import { SettingsFormDefaultValues } from '@/Forms/Settings';
// import { Button } from '@/components/ui/button';
// import SVG from 'react-inlinesvg';
// import type { SettingDiscipline } from '@/pages/Dashboard/Settings/Types';
// import { commonFileUploadHandler } from '@/Services/Common/Common';
// import { imageTypes } from '@/Utils/Constants';
// import Loader from '@/components/ui/loader/Loader';
// import { useAppDispatch } from '@/Redux/Hooks';
// import { createAdminSettingDiscipline, deleteAdminSettingDiscipline, getAdminSettingProfileMeta } from '@/Redux/Settings/Slice';

// interface Props {
//   disciplines: SettingDiscipline[] | undefined;
// }

// const DisciplinesForm: FC<Props> = ({ disciplines }) => {
//   const [icon, setIcon] = useState<{ url: string | null; fullPath: string | null } | null>(null);
//   const [isAddNewDiscipline, setIsAddNewDiscipline] = useState(false);
//   const [isEditDiscipline, setIsEditDiscipline] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const dispatch = useAppDispatch();

//   const disciplineForm = useForm<any>({
//     defaultValues: SettingsFormDefaultValues,
//     mode: 'onSubmit',
//   });

//   const onSubmit = (data: any) => {
//     const payload = {
//       name: data.name,
//       icon: icon?.url,
//     };
//     dispatch(createAdminSettingDiscipline(payload))
//       .unwrap()
//       .then((res: { message?: string }) => {
//         customToast.success(res.message || 'Discipline created successfully');
//         dispatch(getAdminSettingProfileMeta());
//         setIsAddNewDiscipline(false);
//       });
//   };

//   const deleteDiscipline = (disciplineId: number) => {
//     if (!disciplineId) {
//       customToast.error('Invalid discipline ID');
//       return;
//     }

//     dispatch(deleteAdminSettingDiscipline(disciplineId))
//       .unwrap()
//       .then((res: { message?: string }) => {
//         customToast.success(res.message || 'Discipline deleted successfully');
//         dispatch(getAdminSettingProfileMeta());
//         setIsAddNewDiscipline(false);
//       })
//       .catch((err: any) => {
//         customToast.error(err?.message || 'Failed to delete discipline');
//       });
//   };

//   // useEffect(() => {
//   //   if (workout) {
//   //     workoutForm.reset(SetWorkoutFormDefaultValues(workout));
//   //   }
//   // }, [id, workout]);

//   const handleUploadIcon = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     e.target.value = '';

//     if (!imageTypes.includes(file.type)) {
//       customToast.error(`Invalid file type! Allowed: ${imageTypes.join(', ')}`);
//       return;
//     }

//     const sizeKB = file.size / 1024;
//     const sizeMB = file.size / 1024 / 1024;

//     if (sizeKB < 1 || sizeMB > 2) {
//       customToast.error('File size must be between 1 KB and 2 MB');
//       return;
//     }

//     try {
//       setLoading(true);
//       const formData = new FormData();
//       formData.append('file', file);

//       const response = await commonFileUploadHandler(formData);
//       const data = response.data?.data;
//       if (data?.shortUrl && data?.url) {
//         setIcon({ url: data.shortUrl, fullPath: data.url });
//         customToast.success('File uploaded successfully');
//       } else {
//         customToast.error('Upload failed, try again!');
//       }
//     } catch (error: any) {
//       console.error(error);
//       customToast.error(error?.response?.data?.message || 'Upload failed');
//     } finally {
//       setLoading(false);
//     }
//   };
//   return (
//     <div>
//       {loading && <Loader />}
//       <FormProvider {...disciplineForm}>
//         <form onSubmit={disciplineForm.handleSubmit(onSubmit)}>
//           <Card className="bg-text-950 p-4 border border-text-500">
//             <CardHeader className="p-0 px-0 flex flex-row gap-2 ">
//               <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
//                 <SVG
//                   src="/icons/favourite-primary.svg"
//                   className="text-transparent"
//                   preProcessor={(code) => {
//                     return code.replaceAll(/fill=".*?"/g, 'fill="currentColor"');
//                   }}
//                 />
//               </span>
//               <CardTitle className="text-cardHeading">{isEditDiscipline ? 'Edit' : isAddNewDiscipline ? 'Add' : 'All'} Disciplines</CardTitle>
//             </CardHeader>
//             <CardContent className="p-0 space-y-6">
//               <div className="mt-8 flex flex-wrap gap-2">
//                 {Array.isArray(disciplines) &&
//                   disciplines.map((item: any, index: number) => (
//                     <div
//                       key={index}
//                       className="cursor-pointer w-[48%] 2xl:w-[185px] h-[40px] flex items-center justify-between border border-text-500 px-4 py-2 gap-4 rounded-full"
//                     >
//                       <div className="flex items-center gap-2">
//                         <span className="flex-shrink-0">
//                           <NextImage image={item?.icon ?? ''} width={16} height={16} classNames="w-[20px] h-[20px]" />
//                         </span>
//                         <span className="truncate">{item?.disciplineName}</span>
//                       </div>
//                       <div className="flex items-center gap-1">
//                         <span onClick={() => setIsEditDiscipline(true)}>
//                           <Icon icon="/icons/pencil-outline.svg" className="text-primary" stroke={true} />
//                         </span>
//                         <span onClick={() => deleteDiscipline(item?.disciplineId)}>
//                           <Icon icon="/icons/trash.svg" className="text-error-500" stroke={true} />
//                         </span>
//                       </div>
//                     </div>
//                   ))}

//                 {(isAddNewDiscipline || isEditDiscipline) && (
//                   <div className="mt-3 grid grid-cols-1 gap-4 xl:grid-cols-2 w-full">
//                     <Input
//                       type="text"
//                       name="name"
//                       label="Discipline Name"
//                       placeholder="Enter disciplines name"
//                       classNames="border border-text-500 placeholder:text-text-25"
//                       labelClassName="bg-text-950"
//                       allowAsterisk={true}
//                       rules={{ required: 'Discipline name is required' }}
//                     />
//                     <Input
//                       type="file"
//                       name="icon"
//                       onChange={handleUploadIcon}
//                       label="Discipline Icon"
//                       placeholder="Upload discipline icon"
//                       icon={<Icon icon="/icons/upload-1.svg" className="w-6 h-6" stroke={true} />}
//                       iconPosition="right"
//                       classNames="border border-text-500 placeholder:text-text-25"
//                       labelClassName="bg-text-950"
//                       allowAsterisk={true}
//                       rules={{ required: 'Icon is required' }}
//                     />
//                   </div>
//                 )}
//               </div>
//               {!isAddNewDiscipline && !isEditDiscipline ? (
//                 <Button
//                   onClick={() => setIsAddNewDiscipline(true)}
//                   type="button"
//                   className="bg-primary-800/15 hover:bg-primary-800/10 w-full h-[54px] text-center font-medium text-base text-primary-800 rounded-full"
//                 >
//                   Add New Discipline
//                 </Button>
//               ) : isAddNewDiscipline ? (
//                 <div className="flex items-center gap-2">
//                   <Button
//                     onClick={disciplineForm.handleSubmit(onSubmit)}
//                     type="submit"
//                     className="bg-primary hover:bg-primary-800 text-text-950 text-base font-medium rounded-full h-[54px] px-5 py-5"
//                   >
//                     Add Discipline
//                   </Button>
//                   <Button
//                     onClick={() => setIsAddNewDiscipline(false)}
//                     type="button"
//                     className="bg-text-700 hover:bg-text-800 text-textLight-25 text-base font-medium rounded-full w-full xl:w-fit h-[54px] px-5 py-5"
//                   >
//                     Cancel
//                   </Button>
//                 </div>
//               ) : isEditDiscipline ? (
//                 <div className="flex items-center gap-2">
//                   <Button
//                     onClick={disciplineForm.handleSubmit(onSubmit)}
//                     type="submit"
//                     className="bg-primary hover:bg-primary-800 text-text-950 text-base font-medium rounded-full h-[54px] px-5 py-5"
//                   >
//                     Edit Discipline
//                   </Button>
//                   <Button
//                     onClick={() => setIsEditDiscipline(false)}
//                     type="button"
//                     className="bg-text-700 hover:bg-text-800 text-textLight-25 text-base font-medium rounded-full w-full xl:w-fit h-[54px] px-5 py-5"
//                   >
//                     Cancel
//                   </Button>
//                 </div>
//               ) : null}
//             </CardContent>
//           </Card>
//         </form>
//       </FormProvider>
//     </div>
//   );
// };

// export default DisciplinesForm;

import { customToast } from '@/Common/Components/ShowToast';
import Dropdown from '@/components/ui/dropdown/Dropdown';
import Input from '@/components/ui/input/input';
import { useEffect, useState, type FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import NextImage from '@/components/ui/nextImage/NextImage';
import { SetSettingsDisciplineFormDefaultValues, SettingsDisciplineFormDefaultValues } from '@/Forms/Settings';
import { Button } from '@/components/ui/button';
import SVG from 'react-inlinesvg';
import type { SettingDiscipline } from '@/pages/Dashboard/Settings/Types';
import { commonFileUploadHandler } from '@/Services/Common/Common';
import { imageTypes } from '@/Utils/Constants';
import Loader from '@/components/ui/loader/Loader';
import { useAppDispatch } from '@/Redux/Hooks';
import { createAdminSettingDiscipline, deleteAdminSettingDiscipline, getAdminSettingProfileMeta, updateAdminSettingDiscipline } from '@/Redux/Settings/Slice';
import { BASE_URL } from '@/Utils/Helpers';

interface Props {
  disciplines: SettingDiscipline[] | undefined;
}

const DisciplinesForm: FC<Props> = ({ disciplines }) => {
  const [icon, setIcon] = useState<{ url: string | null; fullPath: string | null } | null>(null);
  const [isAddNewDiscipline, setIsAddNewDiscipline] = useState(false);
  const [isEditDiscipline, setIsEditDiscipline] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedDiscipline, setSelectedDiscipline] = useState<SettingDiscipline | null>(null);
  const dispatch = useAppDispatch();

  const disciplineForm = useForm<any>({
    defaultValues: SettingsDisciplineFormDefaultValues,
    mode: 'onSubmit',
  });

  const handleUploadIcon = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';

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
      const data = response.data?.data;
      if (data?.shortUrl && data?.url) {
        setIcon({ url: data.shortUrl, fullPath: data.url });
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

  const onSubmit = (data: any) => {
    const payload = {
      name: data.disciplineName,
      icon: icon?.url,
    };

    if (!payload.icon) {
      customToast.error('Please upload an icon');
      return;
    }

    if (isEditDiscipline && data?.disciplineId) {
      dispatch(updateAdminSettingDiscipline({ id: data?.disciplineId, payload }))
        .unwrap()
        .then((res: { message?: string }) => {
          customToast.success(res.message || 'Discipline updated successfully');
          dispatch(getAdminSettingProfileMeta());
          setIsAddNewDiscipline(false);
          setIsEditDiscipline(false);
          disciplineForm.reset();
          setIcon(null);
        })
        .catch((err: any) => {
          customToast.error(err?.message || 'Failed to update discipline');
        });
    } else {
      dispatch(createAdminSettingDiscipline(payload))
        .unwrap()
        .then((res: { message?: string }) => {
          customToast.success(res.message || 'Discipline created successfully');
          dispatch(getAdminSettingProfileMeta());
          setIsAddNewDiscipline(false);
          disciplineForm.reset();
          setIcon(null);
        })
        .catch((err: any) => {
          customToast.error(err?.message || 'Failed to create discipline');
        });
    }
  };

  const handleEdit = (discipline: SettingDiscipline) => {
    console.log('discipline:', discipline);
    setSelectedDiscipline(discipline);

    disciplineForm.reset(SetSettingsDisciplineFormDefaultValues(discipline));
    setIsEditDiscipline(true);
    setIsAddNewDiscipline(false);
    setIcon({ url: discipline?.icon ? discipline.icon.replace(BASE_URL, '') : '', fullPath: discipline?.icon });
  };

  const handleAddNew = () => {
    disciplineForm.reset(SettingsDisciplineFormDefaultValues);
    setIcon(null);
    setIsAddNewDiscipline(true);
    setIsEditDiscipline(false);
  };

  const deleteDiscipline = (disciplineId: number) => {
    if (!disciplineId) {
      customToast.error('Invalid discipline ID');
      return;
    }

    dispatch(deleteAdminSettingDiscipline(disciplineId))
      .unwrap()
      .then((res: { message?: string }) => {
        customToast.success(res.message || 'Discipline deleted successfully');
        dispatch(getAdminSettingProfileMeta());
      })
      .catch((err: any) => {
        customToast.error(err?.message || 'Failed to delete discipline');
      });
  };

  return (
    <div>
      {loading && <Loader />}
      <FormProvider {...disciplineForm}>
        <form onSubmit={disciplineForm.handleSubmit(onSubmit)}>
          <Card className="bg-text-950 p-4 border border-text-500">
            <CardHeader className="p-0 px-0 flex flex-row gap-2">
              <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
                <SVG src="/icons/favourite-primary.svg" className="text-transparent" preProcessor={(code) => code.replaceAll(/fill=".*?"/g, 'fill="currentColor"')} />
              </span>
              <CardTitle className="text-cardHeading">{isEditDiscipline ? 'Edit' : isAddNewDiscipline ? 'Add' : 'All'} Disciplines</CardTitle>
            </CardHeader>

            <CardContent className="p-0 space-y-6">
              <div className="mt-8 flex flex-wrap gap-2">
                {Array.isArray(disciplines) &&
                  disciplines.map((item) => (
                    <div
                      key={item.disciplineId}
                      className="cursor-pointer w-[48%] 2xl:w-[185px] h-[40px] flex items-center justify-between border border-text-500 px-4 py-2 gap-4 rounded-full"
                    >
                      <div className="flex items-center gap-2">
                        <NextImage image={item?.icon ?? ''} width={16} height={16} classNames="w-[20px] h-[20px]" />
                        <span className="truncate w-[90px]">{item?.disciplineName}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span onClick={() => handleEdit(item)}>
                          <Icon icon="/icons/pencil-outline.svg" className="text-primary" stroke />
                        </span>
                        <span onClick={() => deleteDiscipline(item?.disciplineId)}>
                          <Icon icon="/icons/trash.svg" className="text-error-500" stroke />
                        </span>
                      </div>
                    </div>
                  ))}

                {(isAddNewDiscipline || isEditDiscipline) && (
                  <div className="mt-3 grid grid-cols-1 gap-4 xl:grid-cols-2 w-full">
                    <Input
                      type="text"
                      name="disciplineName"
                      label="Discipline Name"
                      placeholder="Enter discipline name"
                      classNames="border border-text-500 placeholder:text-text-25"
                      labelClassName="bg-text-950"
                      allowAsterisk
                      rules={{ required: 'Discipline name is required' }}
                    />
                    <Input
                      type="file"
                      name="icon"
                      onChange={handleUploadIcon}
                      label="Discipline Icon"
                      placeholder="Upload discipline icon"
                      icon={<Icon icon="/icons/upload-1.svg" className="w-6 h-6" stroke />}
                      iconPosition="right"
                      classNames="border border-text-500 placeholder:text-text-25"
                      labelClassName="bg-text-950"
                      allowAsterisk
                    />
                  </div>
                )}
              </div>

              {/* Buttons */}
              {!isAddNewDiscipline && !isEditDiscipline ? (
                <Button
                  onClick={handleAddNew}
                  type="button"
                  className="bg-primary-800/15 hover:bg-primary-800/10 w-full h-[54px] text-center font-medium text-base text-primary-800 rounded-full"
                >
                  Add New Discipline
                </Button>
              ) : isAddNewDiscipline ? (
                <div className="flex items-center gap-2">
                  <Button
                    onClick={disciplineForm.handleSubmit(onSubmit)}
                    type="submit"
                    className="bg-primary hover:bg-primary-800 text-text-950 text-base font-medium rounded-full h-[54px] px-5 py-5"
                  >
                    Add Discipline
                  </Button>
                  <Button
                    onClick={() => {
                      setIsAddNewDiscipline(false);
                      disciplineForm.reset();
                      setIcon(null);
                    }}
                    type="button"
                    className="bg-text-700 hover:bg-text-800 text-textLight-25 text-base font-medium rounded-full w-full xl:w-fit h-[54px] px-5 py-5"
                  >
                    Cancel
                  </Button>
                </div>
              ) : isEditDiscipline ? (
                <div className="flex items-center gap-2">
                  <Button
                    onClick={disciplineForm.handleSubmit(onSubmit)}
                    type="submit"
                    className="bg-primary hover:bg-primary-800 text-text-950 text-base font-medium rounded-full h-[54px] px-5 py-5"
                  >
                    Edit Discipline
                  </Button>
                  <Button
                    onClick={() => {
                      setIsEditDiscipline(false);
                      disciplineForm.reset();
                      setIcon(null);
                    }}
                    type="button"
                    className="bg-text-700 hover:bg-text-800 text-textLight-25 text-base font-medium rounded-full w-full xl:w-fit h-[54px] px-5 py-5"
                  >
                    Cancel
                  </Button>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </form>
      </FormProvider>
    </div>
  );
};

export default DisciplinesForm;
