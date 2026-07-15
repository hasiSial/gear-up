import { customToast } from '@/Common/Components/ShowToast';
import { Button } from '@/components/ui/button';
import Dropdown from '@/components/ui/dropdown/Dropdown';
import Input from '@/components/ui/input/input';
import { useAppDispatch, useAppSelector } from '@/Redux/Hooks';
import { useEffect, useState, type FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { useCustomAlert } from '@/Common/Components/CustomAlert';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import SVG from 'react-inlinesvg';
import Textarea from '@/components/ui/textarea/Textarea';
import Loader from '@/components/ui/loader/Loader';
import { CreateNewGym, createNewInstructor, setEditInstructor, setInstructorRecord, updateSingleInstructor } from '@/Redux/GymManagement/Slice';
import ProfileUpload from '@/components/ui/profileUpload';
import CoverUpload from '@/components/ui/coverUpload';
import type { Discipline, GymInstructorFormTypes, GymInstructorResponse, SingleGymResponse } from '@/pages/Dashboard/manageGym/Types';
import { GymInstructorFormDefaultValues, GymManagementFormDefaultValues, SetGymInstructorFormDefaultValues, SetGymManagementFormDefaultValues } from '@/Forms/GymManagement';
import GymManagementAction from './GymManagementAction';
import { BASE_URL, capitalizeFirstLetter, capitalizeLastLetter } from '@/Utils/Helpers';
import { CustomPaginationObj, Levels } from '@/Utils/Constants';
import type { Pagination } from '@/Utils/Types';
import GymInstructorTable from '../GymInstructors/GymInstructorTable';
import MultiDisciplinesCards from '../Common/MultiDisciplinesCards';
import { getGymManagementStatusBadge } from '@/pages/Dashboard/manageGym/Utils';
import ClassManagementTable from '../ClassManagement/ClassManagementTable';
import type { ClassManagementTypes } from '@/pages/Dashboard/manageClasses/Types';
import PlacesInput from '@/components/ui/PlacesInput/PlacesInput';
import { CiLocationOn } from 'react-icons/ci';

interface Props {
  getInstructor?: (gymId: number, filters: { page: number; limit: number }) => void;
  gymInstructors?: GymInstructorResponse[];
  instructorTableLoading?: boolean;
  instructorTablePagination?: Pagination;
  gymClasses?: ClassManagementTypes[];
  classTableLoading?: boolean;
  classTablePagination?: Pagination;
  disciplines: Discipline[];
  gymDetail?: SingleGymResponse;
  onDelete?: (params: { id: number; isNavigate?: boolean }) => void;
  onUpdate?: (id: number, payload: any) => void;
  onCoverImageDelete?: (params: { gymId: number; coverId?: number }) => void;
  onCoverImageUpload?: (params: { gymId: number; coverImagePath: string }) => void;
  onGetGymInstructors?: (gymId: number, params: { page: number; limit: number; search: string; statusFilter: string }) => void;
  onStatusChange?: (data: { id: number; status: string }) => void;
}

const GymManagementForm: FC<Props> = ({
  getInstructor,
  gymInstructors,
  instructorTableLoading,
  instructorTablePagination,
  classTableLoading = false,
  gymClasses,
  classTablePagination = {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
  gymDetail,
  disciplines,
  onDelete,
  onUpdate,
  onCoverImageDelete,
  onCoverImageUpload,
  onGetGymInstructors,
  onStatusChange,
}) => {
  const { isEditInstructor, instructorRecord } = useAppSelector((state) => state.gymManagement);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isInstructorSubmitting, setIsInstructorSubmitting] = useState(false);
  const [profileImage, setProfileImage] = useState<{ url: string | null; fullPath: string | null } | null>(null);
  const [coverImages, setCoverImages] = useState<{ id?: number; url: string; fullPath: string }[]>([]);
  const [instructorImage, setInstructorImage] = useState<{ url: string | null; fullPath: string | null } | null>(null);
  const [selectedDisciplines, setSelectedDisciplines] = useState<number[]>([]);
  const [isAddInstructor, setIsAddInstructor] = useState(false);
  const [editing, setEditing] = useState(false);
  const [location, setLocation] = useState<any>(null);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { id } = useParams<{ id: any }>();
  const showAlert = useCustomAlert();

  const instructorForm = useForm<any>({
    defaultValues: GymInstructorFormDefaultValues,
    mode: 'onSubmit',
  });

  const { setValue } = instructorForm;

  const gymForm = useForm<any>({
    defaultValues: GymManagementFormDefaultValues,
    mode: 'onChange',
  });

  const onSubmitInstructor = async (data: GymInstructorFormTypes) => {
    setIsInstructorSubmitting(true);
    if (!id) {
      customToast.error('Gym ID not found');
      return;
    }

    const payload = {
      instructorName: data?.instructorName ?? '',
      instructorImage: instructorImage?.url ?? '',
      instructorEmail: data?.instructorEmail ?? '',
      instructorLevel: data?.instructorLevel ?? '',
      gymId: +id,
    };

    try {
      if (data?.gymInstructorId) {
        const res: any = await dispatch(updateSingleInstructor({ id: data?.gymInstructorId, payload })).unwrap();
        customToast.success(res?.message || 'Instructor update successfully');
        handleResetEditInstructorForm();
      } else {
        const res: any = await dispatch(createNewInstructor(payload)).unwrap();
        customToast.success(res?.message || 'Instructor created successfully');
      }

      getInstructor?.(id, { page: 1, limit: 10 });

      // instructorForm.reset();
      setInstructorImage({ url: null, fullPath: null });
    } catch (err: any) {
      console.error('Create instructor error:', err);
      customToast.error(err?.message || 'Failed to create instructor');
    } finally {
      setIsAddInstructor(false);
      setIsInstructorSubmitting(false);
    }
  };

  const handleResetEditInstructorForm = () => {
    dispatch(setEditInstructor(false));
    dispatch(setInstructorRecord(null));
  };

  const onSubmit = async (data: any) => {
    if (!profileImage || !coverImages?.length) {
      customToast.error('Profile image and cover image are required');
      return;
    }

    setIsSubmitting(true);
    const payload = {
      gymName: data?.gymName ?? '',
      email: data?.email ?? '',
      phoneNumber: data?.phoneNumber ?? '',
      gymProfile: profileImage?.url,
      gymCovers: coverImages && coverImages.length > 0 ? coverImages.map((item) => item?.url ?? null) : [],
      disciplineIds: selectedDisciplines,
      gymDescription: data?.gymDescription ?? '',
      location: {
        address: data?.location ?? '',
        latitude: location?.lat ?? '',
        longitude: location?.lng ?? '',
      },
    };

    dispatch(CreateNewGym(payload))
      .unwrap()
      .then((res: { message?: string; data?: { gymId?: number } }) => {
        customToast.success(res?.message || 'Gym created successfully');

        const gymId = res?.data?.gymId ?? 1;
        // navigate(`/dashboard/manage-gym`);
        navigate(`/dashboard/manage-gym/${gymId}`);
      })
      .catch((err: any) => {
        console.error('Create gym error:', err);
        customToast.error(err?.message || 'Failed to create gym');
        gymForm.reset();
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const updateGym = () => {
    if (!profileImage || !coverImages?.length) {
      customToast.error('Profile image and cover image are required');
      return;
    }
    const data = gymForm.getValues();
    const payload = {
      gymName: data?.gymName ?? '',
      email: data?.email ?? '',
      phoneNumber: data?.phoneNumber ?? '',
      gymProfile: profileImage?.url,
      gymCovers: coverImages && coverImages.length > 0 ? coverImages.map((item) => item?.url ?? null) : [],
      disciplineIds: selectedDisciplines,
      gymDescription: data?.gymDescription ?? '',
      location: {
        address: data?.location ?? '',
        latitude: location?.lat ?? '',
        longitude: location?.lng ?? '',
      },
    };

    if (id) {
      onUpdate?.(+id, payload);
      setEditing(false);
    }
  };

  const deleteGym = () => {
    showAlert({
      title: 'Delete Selected Gyms',
      description: 'Are you sure you want to delete selected gym permanently?',
      confirmText: 'Yes',
      cancelText: 'No',
      customLogo: <Icon icon="/icons/trash-2.svg" fill={true} className="text-error-25" />,
      logoClasses: 'bg-error-100 text-error',
      onConfirm: () => {
        if (id) {
          onDelete?.({ id: +id, isNavigate: true });
        }
      },
      classNames: {
        confirmButton: 'customAlterConfirmButton',
        cancelButton: 'customAlterCancelButton',
      },
    });
  };

  useEffect(() => {
    if (gymDetail) {
      gymForm.reset(SetGymManagementFormDefaultValues(gymDetail));

      setProfileImage({
        url: gymDetail?.profile ? gymDetail.profile.replace(BASE_URL, '') : '',
        fullPath: gymDetail?.profile ?? '',
      });

      setCoverImages(
        gymDetail?.gymCovers
          ? gymDetail.gymCovers.map((item) => ({
              id: item?.id ?? undefined,
              url: item?.path ? item.path.replace(BASE_URL, '') : '',
              fullPath: item?.path || '',
            }))
          : [],
      );

      setLocation({ lat: gymDetail?.location?.latitude ?? null, lng: gymDetail?.location?.longitude ?? null });

      const selected = gymDetail.disciplines
        .filter((item) => item.isSelected)
        .map((item) => item.disciplineId)
        .filter(Boolean) as number[];

      setSelectedDisciplines(selected);
    }
  }, [id, gymDetail]);

  useEffect(() => {
    if (isEditInstructor && instructorRecord) {
      instructorForm.reset(SetGymInstructorFormDefaultValues(instructorRecord));
      setInstructorImage({
        url: instructorRecord?.image ? instructorRecord.image.replace(BASE_URL, '') : '',
        fullPath: instructorRecord?.image ?? '',
      });
    }
  }, [isEditInstructor, instructorRecord]);

  return (
    <div>
      {isSubmitting && <Loader />}
      <FormProvider {...gymForm}>
        <form onSubmit={gymForm.handleSubmit(onSubmit)}>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 lg:col-span-1 space-y-4">
              {/* basic detail */}
              <Card className="bg-text-950 p-4 border border-text-500">
                <CardHeader className="p-0 px-0 flex flex-row items-center justify-between gap-2 ">
                  <div className="flex items-center gap-2">
                    <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
                      <SVG
                        src="/icons/file.svg"
                        className="text-transparent"
                        preProcessor={(code) => {
                          return code.replaceAll(/fill=".*?"/g, 'fill="currentColor"');
                        }}
                      />
                    </span>
                    <CardTitle className="text-cardHeading">Basic Details</CardTitle>
                  </div>
                  {id && (
                    <select
                      className={`cursor-pointer p-1 text-center shadow-none rounded-full ${getGymManagementStatusBadge(capitalizeLastLetter(gymDetail?.status || ''))}`}
                      value={capitalizeFirstLetter(gymDetail?.status || '')}
                      onChange={() => onStatusChange?.({ id: gymDetail?.gymId!, status: gymDetail?.status == 'Active' ? 'Inactive' : 'Active' })}
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  )}
                </CardHeader>
                <CardContent className="p-0">
                  <div className="flex justify-center">
                    <ProfileUpload onChange={(data) => setProfileImage(data)} value={profileImage} />
                  </div>
                  <div className="space-y-6 mt-8">
                    <Input
                      type="text"
                      name="gymName"
                      label="Gym Name"
                      placeholder="Enter gym name"
                      icon={<Icon icon="/icons/guidance_gym.svg" className="w-6 h-6" stroke={true} />}
                      iconPosition="left"
                      classNames=""
                      labelClassName="bg-text-950 text-textLight-950"
                      rules={{ required: 'Gym name is required' }}
                      allowAsterisk
                    />
                    <PlacesInput
                      type="text"
                      name="location"
                      label="Gym Location"
                      icon={<Icon icon="/icons/location.svg" className="w-6 h-6" stroke={true} />}
                      iconPosition="left"
                      placeholder="Enter gym location"
                      onLocationChange={(loc) => setLocation(loc)}
                      classNames=""
                      labelClassName="bg-text-950 text-textLight-950"
                      rules={{ required: 'Gym location is required' }}
                      allowAsterisk
                    />

                    {/* <Input
                      type="text"
                      name="address"
                      label="Gym Location"
                      placeholder="Enter gym location"
                      icon={<Icon icon="/icons/location.svg" className="w-6 h-6" stroke={true} />}
                      iconPosition="left"
                      classNames=""
                      labelClassName="bg-text-950 text-textLight-950"
                      rules={{ required: 'Gym location is required' }}
                      allowAsterisk
                    /> */}
                    <Textarea
                      // disabled={id && !editing}
                      placeholder="Add basic description"
                      name="gymDescription"
                      label="Description (Optional)"
                      rows={4}
                      labelClassName="bg-text-950 text-textLight-950"
                    />
                  </div>
                </CardContent>
              </Card>
              {/* cover image */}
              <Card className="bg-text-950 p-4 border border-text-500">
                <CardHeader className="p-0 px-0 flex flex-row gap-2 ">
                  <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
                    <SVG
                      src="/icons/cover-upload-primary.svg"
                      className="text-transparent"
                      preProcessor={(code) => {
                        return code.replaceAll(/fill=".*?"/g, 'fill="currentColor"');
                      }}
                    />
                  </span>
                  <CardTitle className="text-cardHeading">Gym Covers</CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-8 h-auto">
                  <CoverUpload onUpdate={onCoverImageUpload} onDelete={onCoverImageDelete} gymId={gymDetail?.gymId} onChange={(data) => setCoverImages(data)} value={coverImages} />
                </CardContent>
              </Card>

              {/* action */}
              <div className="mt-4 hidden lg:flex">
                <GymManagementAction
                  gymStatus={gymDetail?.status}
                  id={id}
                  editing={editing}
                  setEditing={setEditing}
                  onSubmit={gymForm.handleSubmit(onSubmit)}
                  onDelete={deleteGym}
                  onUpdate={updateGym}
                />
              </div>
            </div>
            <div className="col-span-2 lg:col-span-1 space-y-4">
              {/* contact detail */}
              <Card className="bg-text-950 p-4 border border-text-500">
                <CardHeader className="p-0 px-0 flex flex-row gap-2 ">
                  <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
                    <SVG
                      src="/icons/gmail-primary.svg"
                      className="text-transparent"
                      preProcessor={(code) => {
                        return code.replaceAll(/fill=".*?"/g, 'fill="currentColor"');
                      }}
                    />
                  </span>
                  <CardTitle className="text-cardHeading">Contact Details</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="space-y-6 mt-8">
                    <Input
                      // disabled={id && !editing}
                      type="text"
                      name="phoneNumber"
                      label="Gym Number"
                      placeholder="Enter gym number"
                      icon={<Icon icon="/icons/calling-gray.svg" className="w-6 h-6" stroke={true} />}
                      iconPosition="left"
                      classNames=""
                      labelClassName="bg-text-950 text-textLight-950"
                      rules={{ required: 'Phone number is required' }}
                      allowAsterisk
                    />
                    <Input
                      // disabled={id && !editing}
                      type="email"
                      name="email"
                      label="Email"
                      placeholder="Enter gym email"
                      icon={<Icon icon="/icons/gmail-gray.svg" className="w-6 h-6" stroke={true} />}
                      iconPosition="left"
                      classNames=""
                      labelClassName="bg-text-950 text-textLight-950"
                      rules={{ required: 'Email is required' }}
                      allowAsterisk
                    />
                  </div>
                </CardContent>
              </Card>
              {/* disciplines */}
              <MultiDisciplinesCards disciplines={disciplines} selectedDisciplines={selectedDisciplines} setSelectedDisciplines={setSelectedDisciplines} />

              {id && (
                <>
                  {/* Gym Instructors */}
                  <Card className="bg-text-950 p-4 border border-text-500">
                    <CardHeader className="p-0 px-0 flex flex-row justify-between gap-2">
                      <div className="flex gap-2 items-center">
                        <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
                          <SVG
                            src="/icons/user-primary.svg"
                            className="text-transparent"
                            preProcessor={(code) => {
                              return code.replaceAll(/fill=".*?"/g, 'fill="currentColor"');
                            }}
                          />
                        </span>
                        <CardTitle className="text-cardHeading">Gym Instructors</CardTitle>
                      </div>
                      {isAddInstructor || instructorRecord ? (
                        <div className="flex items-center gap-3">
                          <Button
                            // onClick={instructorForm.handleSubmit((data) => {
                            //   onSubmitInstructor(data);
                            // })}
                            onClick={instructorForm.handleSubmit(onSubmitInstructor)}
                            type="button"
                            disabled={isInstructorSubmitting}
                            className={`w-fit h-[36px] text-center font-medium text-xs rounded-full 
                              ${isInstructorSubmitting ? 'bg-primary-800/30 text-textLight-25 cursor-not-allowed' : 'bg-primary-800/15 hover:bg-primary-800/10 text-primary-800'}
                            `}
                          >
                            {isInstructorSubmitting ? (
                              <div className="flex items-center gap-2">
                                <span className="loader border-2 border-t-transparent border-primary-800 rounded-full w-4 h-4 animate-spin"></span>
                                Saving...
                              </div>
                            ) : (
                              'Save'
                            )}
                          </Button>

                          <Button
                            onClick={() => {
                              setIsAddInstructor(false);
                              handleResetEditInstructorForm();
                            }}
                            className="bg-text-700 hover:bg-text-800 text-textLight-25 text-xs font-medium rounded-full w-fit h-[36px]"
                            type="button"
                          >
                            Cancel
                          </Button>
                        </div>
                      ) : (
                        <Button
                          onClick={() => {
                            setIsAddInstructor(true);
                            instructorForm.reset({
                              instructorName: '',
                              instructorEmail: '',
                              instructorLevel: '',
                            });
                            setInstructorImage({ url: '', fullPath: '' });
                          }}
                          type="button"
                          className="bg-primary-800/15 hover:bg-primary-800/10 w-fit h-[36px] text-center font-medium text-xs text-primary-800 rounded-full"
                        >
                          Add Instructor
                        </Button>
                      )}
                    </CardHeader>
                    <CardContent className="p-0">
                      {isAddInstructor || instructorRecord ? (
                        <FormProvider {...instructorForm}>
                          <div className="flex justify-center">
                            <ProfileUpload onChange={(data) => setInstructorImage(data)} value={instructorImage} />
                          </div>
                          <div className="space-y-6 mt-8">
                            <div className="flex flex-col xl:flex-row gap-4">
                              <Input
                                type="text"
                                name="instructorName"
                                label="Name"
                                placeholder="Enter instructor name"
                                icon={<Icon icon="/icons/user-gray.svg" className="w-6 h-6" stroke={true} />}
                                iconPosition="left"
                                labelClassName="bg-text-950 text-textLight-950"
                                allowAsterisk={true}
                                rules={{ required: 'Instructor name is required' }}
                              />
                              <Dropdown
                                key={instructorRecord?.level}
                                name="instructorLevel"
                                label="Level"
                                placeholder="Please Select Level"
                                icon={<Icon icon="/icons/guidance_gym.svg" className="w-6 h-6" stroke={true} />}
                                iconPosition="left"
                                data={Levels.map((item) => ({
                                  name: item.label,
                                  value: item.value,
                                }))}
                                // data={Levels.map((item: any) => ({
                                //   name: item?.label,
                                //   value: String(item?.value),
                                // }))}
                                labelClassName="bg-text-950 text-textLight-975"
                                allowAsterisk={true}
                                rules={{ required: 'Instructor level is required' }}
                              />
                            </div>
                            <Input
                              type="text"
                              name="instructorEmail"
                              label="Email"
                              placeholder="Enter instructor email"
                              icon={<Icon icon="/icons/gmail-gray.svg" className="w-6 h-6" stroke={true} />}
                              iconPosition="left"
                              labelClassName="bg-text-950 text-textLight-950"
                              allowAsterisk={true}
                              rules={{ required: 'Instructor email is required' }}
                            />
                          </div>
                        </FormProvider>
                      ) : (
                        <div className="mt-5">
                          <GymInstructorTable
                            loading={instructorTableLoading ?? false}
                            records={gymInstructors ?? []}
                            pagination={instructorTablePagination ?? CustomPaginationObj}
                          />
                        </div>
                      )}
                    </CardContent>
                  </Card>
                  {/* classes */}
                  <Card className="bg-text-950 p-4 border border-text-500">
                    <CardHeader className="p-0 px-0 flex flex-row gap-2">
                      <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
                        <SVG
                          src="/icons/user-primary.svg"
                          className="text-transparent"
                          preProcessor={(code) => {
                            return code.replaceAll(/fill=".*?"/g, 'fill="currentColor"');
                          }}
                        />
                      </span>
                      <CardTitle className="text-cardHeading">Classes Added</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 mt-6">
                      <ClassManagementTable loading={classTableLoading} isAllColumnShow={false} records={gymClasses ?? []} pagination={classTablePagination} />
                    </CardContent>
                  </Card>
                  {/* add new class  */}
                  <Button
                    type="button"
                    onClick={() => navigate('/dashboard/manage-classes/create')}
                    className="bg-primary-800/15 hover:bg-primary-800/10 w-full h-[54px] text-center font-medium text-base text-primary-800 rounded-full"
                  >
                    Add Class
                  </Button>
                </>
              )}
            </div>
            {/* action */}
            <div className="mt-4 flex lg:hidden">
              <GymManagementAction
                gymStatus={gymDetail?.status}
                id={id}
                editing={editing}
                setEditing={setEditing}
                onSubmit={gymForm.handleSubmit(onSubmit)}
                onDelete={deleteGym}
                onUpdate={updateGym}
              />
            </div>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default GymManagementForm;
