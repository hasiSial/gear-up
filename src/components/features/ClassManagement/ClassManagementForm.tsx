import { customToast } from '@/Common/Components/ShowToast';
import { Button } from '@/components/ui/button';
import Dropdown from '@/components/ui/dropdown/Dropdown';
import Input from '@/components/ui/input/input';
import { useAppDispatch } from '@/Redux/Hooks';
import { useEffect, useState, type FC } from 'react';
import { Controller, FormProvider, useFieldArray, useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { useCustomAlert } from '@/Common/Components/CustomAlert';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import SVG from 'react-inlinesvg';
import Textarea from '@/components/ui/textarea/Textarea';
import { classDays, classOccurrences, classPayloadMap, timeDurations } from '@/pages/Dashboard/manageClasses/Utils';
import type {
  classGymDetailDisciplinesResponse,
  classGymDetailInstructorsResponse,
  ClassGymResponse,
  ClassStatus,
  SingleClassResponseType,
} from '@/pages/Dashboard/manageClasses/Types';
import { ClassManagementFormDefaultValues, SetClassManagementFormDefaultValues } from '@/Forms/ClassManagement';
import { X } from 'lucide-react';
import { useSelector } from 'react-redux';
import type { RootState } from '@/Redux/Store';
// import { createNewFireBaseClass } from '@/Hooks/FireBaseStore';
import MultiDisciplinesCards from '../Common/MultiDisciplinesCards';
import type { Discipline } from '@/pages/Dashboard/manageGym/Types';
import { CreateNewClass, updateSingleClass } from '@/Redux/ClassManagement/Slice';
import * as routes from '@/routes/Index';
import Loader from '@/components/ui/loader/Loader';
import { BASE_URL } from '@/Utils/Helpers';
import { createNewFireBaseClass, type FireBaseChatGroupInfoModel } from '@/Hooks/firebaseClassService';

interface Props {
  gyms: ClassGymResponse[];
  classDetail?: SingleClassResponseType;
  // classGymDetailRecord: classGymDetailResponse | null;
  gymInstructors: classGymDetailInstructorsResponse[];
  gymDisciplines: classGymDetailDisciplinesResponse[];
  getClassGymDetail: (gymId: number) => void;
  onDelete?: (id: number) => void;
  onStatusChange?: (data: { id: number; status: ClassStatus }) => void;
}

const ClassManagementForm: FC<Props> = ({ gyms, classDetail, gymInstructors, gymDisciplines, getClassGymDetail, onDelete, onStatusChange }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectGymDisciplines, setSelectedGymDisciplines] = useState<Discipline[]>([]);
  const [selectDuration, setSelectDuration] = useState(0);
  const [selectDurationDays, setSelectDurationDays] = useState<string[]>([]);
  const [selectedDisciplines, setSelectedDisciplines] = useState<number[]>([]);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { id } = useParams<{ id: any }>();
  const showAlert = useCustomAlert();

  const { userId, name, role, avatar } = useSelector((state: RootState) => state.authReducer);
  const userInfo = {
    userId,
    UserName: name,
    userRole: role,
    userAvatar: avatar,
  };

  const classForm = useForm<any>({
    defaultValues: ClassManagementFormDefaultValues,
    mode: 'onSubmit',
  });

  const { control, setValue, watch, getValues } = classForm;

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'timeSlots',
  });

  const onSubmit = async (data: any) => {
    try {
      setIsSubmitting(true);
      const payload = classPayloadMap(data, selectDuration, selectedDisciplines, selectDurationDays);

      if (data?.classId) {
        dispatch(updateSingleClass({ id: data?.classId, payload }))
          .unwrap()
          .then((res: { message: string; data: { classId: number } }) => {
            customToast.success(res.message || 'Class update successfully');
            navigate(routes.ManageClass());
          });
      } else {
        const res = await dispatch(CreateNewClass(payload)).unwrap();

        const selectedGym = gyms.find((gym) => gym.gymId == data?.gymId);

        if (res) {
          const chatGroupData = {
            id: String(res?.classId),
            image: selectedGym?.gymProfile ? selectedGym.gymProfile : '',
            className: data?.classTitle,
            gymId: String(selectedGym?.gymId),
            gymName: selectedGym?.gymName ?? '',
            classDurationTime: '',
            adminInfo: {
              id: userInfo?.userId ? String(userInfo.userId) : '',
              name: userInfo?.UserName ?? '',
              image: userInfo?.userAvatar ?? '',
            },
          };

          await createNewFireBaseClass(String(res?.classId), chatGroupData);
        }

        customToast.success(res.message || 'Class created successfully');
        navigate(routes.EditClass(res?.classId));
        classForm.reset();
      }
    } catch (error: any) {
      console.error('Error submitting form:', error);
      customToast.error(error?.message || 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteClass = (classId: number) => {
    showAlert({
      title: 'Delete Class',
      description: 'Are you sure you want to delete this class? This will notify all booked users immediately.',
      confirmText: 'Yes',
      cancelText: 'No',
      customLogo: <Icon icon="/icons/trash-2.svg" fill={true} className="text-error-25" />,
      logoClasses: 'bg-error-100 text-error',
      onConfirm: () => {
        onDelete?.(classId!);
      },
      classNames: {
        confirmButton: 'customAlterConfirmButton',
        cancelButton: 'customAlterCancelButton',
      },
    });
  };

  const handleSetDuration = (duration: number) => {
    if (selectDuration > 0) {
      showAlert({
        title: 'Reset Duration',
        description: 'Are you sure you want to reset the duration? All times will also be reset and deleted workouts will no longer be accessible.',
        confirmText: 'Yes',
        cancelText: 'No',
        customLogo: <Icon icon="/icons/tick.svg" />,
        logoClasses: 'bg-error-100 text-error',
        onConfirm: () => {
          setSelectDuration(duration);
          setValue(`timeSlots`, [{ startTime: '', endTime: '' }]);
        },
        classNames: {
          confirmButton: 'min-w-[64px] max-w-fit bg-primary hover:bg-primary-800 text-text-950 rounded-full',
          cancelButton: 'w-[64px] h-[36px] rounded-full bg-text-700 text-textLight-25 border border-text-800 hover:bg-text-800 hover:border-text-25 hover:text-white',
        },
      });
    } else {
      setSelectDuration(duration);
    }
  };

  const handleStartTimeChange = (time: string, index: number) => {
    if (selectDuration == 0) {
      customToast.error('Please select duration first!');
      return;
    }
    if (!time || !selectDuration) return;

    const [hours, minutes] = time.split(':').map(Number);

    const newStart = new Date();
    newStart.setHours(hours, minutes, 0);

    const newEnd = new Date();
    newEnd.setHours(hours + selectDuration, minutes, 0);

    const formattedEnd = newEnd.toTimeString().slice(0, 5);

    const currentStart = newStart.getTime();
    const currentEnd = newEnd.getTime();

    const allSlots = getValues('timeSlots') || [];

    const isOverlapping = allSlots.some((slot: any, i: number) => {
      if (i === index || !slot.startTime || !slot.endTime) return false;

      const [sH, sM] = slot.startTime.split(':').map(Number);
      const [eH, eM] = slot.endTime.split(':').map(Number);

      const start = new Date();
      start.setHours(sH, sM, 0);
      const end = new Date();
      end.setHours(eH, eM, 0);

      return currentStart < end.getTime() && currentEnd > start.getTime();
    });

    if (isOverlapping) {
      customToast.error('This time slot overlaps with another slot!');
      setValue(`timeSlots.${index}.startTime`, '', { shouldValidate: true });
      setValue(`timeSlots.${index}.endTime`, '', { shouldValidate: true });
      return;
    }

    setValue(`timeSlots.${index}.endTime`, formattedEnd, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const addNewTimeField = () => {
    if (!selectDuration || selectDuration <= 0) {
      customToast.error('Please select duration first!');
      return;
    }

    const totalHours = 24;
    const maxAdd = Math.floor(totalHours / selectDuration);

    if (fields.length < maxAdd) {
      append({ startTime: '', endTime: '' });
    } else {
      customToast.error(`You can add a maximum of ${maxAdd} time slots`);
    }
  };

  useEffect(() => {
    if (gymDisciplines) {
      const readjustDisciplines = gymDisciplines.map((item) => ({
        ...item,
        disciplineId: item.gymDisciplineId,
      }));
      setSelectedGymDisciplines(readjustDisciplines);
    }
  }, [gymDisciplines]);

  useEffect(() => {
    if (classDetail) {
      classForm.reset(SetClassManagementFormDefaultValues(classDetail));
      setSelectDuration(classDetail?.classDuration!);
      setSelectedDisciplines(classDetail?.disciplines?.filter((item) => item?.isSelected)?.map((item) => item.gymDisciplineId) ?? []);

      setSelectDurationDays(classDetail?.repeatOn!);
    }
  }, [id, classDetail]);

  useEffect(() => {
    if (gymInstructors) {
      setValue('gymInstructorId', String(gymInstructors.find((item) => item?.isSelected)?.gymInstructorId ?? ''));
    }
  }, [gymInstructors]);

  return (
    <div>
      {isSubmitting && <Loader />}
      <FormProvider {...classForm}>
        <form onSubmit={classForm.handleSubmit(onSubmit)}>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 lg:col-span-1 space-y-4">
              {/* basic detail */}
              <Card className="bg-text-950 p-4 border border-text-500">
                <CardHeader className="p-0 px-0 flex flex-row gap-2 ">
                  <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
                    <SVG
                      src="/icons/manage-classes-outline.svg"
                      className="text-transparent"
                      preProcessor={(code) => {
                        return code.replaceAll(/fill=".*?"/g, 'fill="currentColor"');
                      }}
                    />
                  </span>
                  <CardTitle className="text-cardHeading">Class Details</CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-8">
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <Dropdown
                        name="gymId"
                        label="Select Gym"
                        placeholder="Please Select Gym"
                        icon={<Icon icon="/icons/guidance_gym.svg" className="w-6 h-6" stroke={true} />}
                        iconPosition="left"
                        data={gyms.map((item) => ({ name: item?.gymName, value: String(item?.gymId) }))}
                        labelClassName="bg-text-950 text-textLight-975"
                        allowAsterisk={true}
                        onChange={(value) => {
                          (getClassGymDetail(Number(value)), setSelectedDisciplines([]));
                        }}
                        rules={{ required: 'Gym is required' }}
                        disabled={classDetail?.classId ? true : false}
                      />

                      <Input
                        type="text"
                        name="classTitle"
                        label="Class Title"
                        placeholder="Enter class title"
                        icon={<Icon icon="/icons/sidebar-manage-classes.svg" className="w-6 h-6" stroke={true} />}
                        iconPosition="left"
                        labelClassName="bg-text-950 text-textLight-975"
                        allowAsterisk
                        rules={{ required: 'Class title is required' }}
                      />
                    </div>

                    <Dropdown
                      name="gymInstructorId"
                      label="Select Instructor"
                      placeholder="Select Class Instructor"
                      icon={<Icon icon="/icons/user-gray.svg" className="w-6 h-6" stroke={true} />}
                      iconPosition="left"
                      data={
                        gymInstructors
                          ? gymInstructors.map((item) => ({
                              name: item.instructorName,
                              value: String(item.gymInstructorId),
                            }))
                          : []
                      }
                      labelClassName="bg-text-950 text-textLight-975"
                      allowAsterisk
                      rules={{ required: 'Instructor is required' }}
                    />
                    <Input
                      type="text"
                      name="classSlots"
                      label="Class Slots"
                      placeholder="Enter from 1 - 10"
                      icon={<Icon icon="/icons/archive-gray.svg" className="w-6 h-6" stroke={true} />}
                      iconPosition="left"
                      labelClassName="bg-text-950 text-textLight-950"
                      allowAsterisk
                      rules={{
                        required: 'Class slot is required',
                        pattern: {
                          value: /^(10|[1-9])$/,
                          message: 'Class slot must be between 1 and 10',
                        },
                      }}
                    />
                    <Dropdown
                      name="classOccurrence"
                      label="Class Occurrence"
                      placeholder="Select Class Occurrence"
                      icon={<Icon icon="/icons/repeat-light-gray.svg" className="w-6 h-6" stroke={true} />}
                      iconPosition="left"
                      data={classOccurrences.map((item: any) => ({ name: item?.label, value: item?.value }))}
                      onChange={() => 
                        Number(id) 
                          ? setSelectDurationDays([classDays[0]?.value]) 
                          : setSelectDurationDays([])
                      }                      
                      labelClassName="bg-text-950 text-textLight-975"
                      allowAsterisk
                      rules={{ required: 'Class occurrence is required' }}
                    />
                    <div className="w-full bg-text-850 p-3 gap-6 rounded-xl border border-text-25">
                      <span className="text-textLight-25 font-normal text-sm">Class Duration</span>
                      <div className="space-y-6 mt-[6px]">
                        {watch('classOccurrence') == classOccurrences[1].value && (
                          <div className="gap-2 flex flex-wrap xl:flex-nowrap">
                            {classDays.map((item: any) => {
                              const isSelected = selectDurationDays.includes(item.value);

                              return (
                                <span
                                  key={item.value}
                                  onClick={() => {
                                    if (isSelected) {
                                      setSelectDurationDays((prev) => prev.filter((val) => val !== item.value));
                                    } else {
                                      setSelectDurationDays((prev) => [...prev, item.value]);
                                    }
                                  }}
                                  className={`cursor-pointer flex items-center justify-center border rounded-full w-[31%] xl:w-[135px] h-[40px] p-3 gap-2 text-xs font-medium ${
                                    isSelected ? 'bg-[#FDFDFE14] border-primary' : 'bg-text-850 border-text-500 hover:bg-[#FDFDFE14]'
                                  } text-textLight-25`}
                                >
                                  {item.label}
                                </span>
                              );
                            })}
                          </div>
                        )}
                        <div className="gap-2 flex flex-wrap xl:flex-nowrap">
                          {timeDurations.map((item: any) => (
                            <span
                              onClick={() => handleSetDuration(item?.value)}
                              className={`${
                                selectDuration == item?.value ? 'bg-[#FDFDFE14] border-primary' : 'bg-text-850 border-text-500 hover:bg-[#FDFDFE14]'
                              } cursor-pointer flex items-center justify-center border rounded-full w-[31%] xl:w-[135px] h-[40px] p-3 gap-2 text-xs font-medium text-textLight-25`}
                            >
                              {item?.label}
                            </span>
                          ))}
                        </div>

                        <div className="space-y-4 mt-6">
                          {fields.map((field, index) => (
                            <div key={field.id} className="flex flex-col lg:flex-row gap-4 items-end">
                              {/* Start Time */}
                              <Controller
                                control={control}
                                name={`timeSlots.${index}.startTime`}
                                render={({ field }) => (
                                  <Input
                                    {...field}
                                    type="time"
                                    label="Class Start Time"
                                    icon={<Icon icon="/icons/clock-circle.svg" className="w-6 h-6" stroke={true} />}
                                    onChange={(e) => {
                                      field.onChange(e);
                                      handleStartTimeChange(e.target.value, index);
                                    }}
                                    iconPosition="left"
                                    placeholder=""
                                    classNames="border border-text-500 text-text-25"
                                    labelClassName="bg-text-850 text-textLight-975"
                                  />
                                )}
                              />

                              {/* End Time */}
                              <Input
                                type="time"
                                name={`timeSlots.${index}.endTime`}
                                readOnly
                                label="Class End Time"
                                placeholder="Enter Class End Time"
                                icon={
                                  <SVG
                                    src="/icons/clock-circle-dark-gray.svg"
                                    className="text-text-400"
                                    preProcessor={(code) => code.replace(/stroke=".*?"/g, 'stroke="currentColor"')}
                                  />
                                }
                                iconPosition="left"
                                classNames="border border-text-400 placeholder:text-text-400 text-text-400"
                                labelClassName="bg-text-850 text-text-400"
                              />
                              {/* Remove Button */}
                              {fields.length > 1 && (
                                <Button
                                  type="button"
                                  onClick={() => remove(index)}
                                  className="p-5 w-[54px] h-[54px] flex items-center justify-center rounded-full bg-error-700/10 hover:bg-error-900/10 text-red-600"
                                >
                                  <X size={20} />
                                </Button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      <Button
                        type="button"
                        onClick={addNewTimeField}
                        // onClick={() => append({ startTime: '', endTime: '' })}
                        className="mt-6 bg-primary-800/15 hover:bg-primary-800/10 w-fit h-[36px] text-center font-medium text-xs text-primary-800 rounded-full"
                      >
                        Add Another Time
                      </Button>
                    </div>
                    <div className="flex gap-4">
                      <Input
                        type="date"
                        name="startDate"
                        label="Start Date"
                        placeholder="Enter Class Start Date"
                        icon={<Icon icon="/icons/calendar-light-gray.svg" className="w-6 h-6" stroke={true} />}
                        iconPosition="left"
                        labelClassName="bg-text-950 text-textLight-950"
                        allowAsterisk={true}
                        rules={{ required: 'Start date is required' }}
                      />
                      {getValues('classOccurrence') == 'Recurring' && (
                        <Input
                          type="date"
                          name="endDate"
                          label="End Date"
                          placeholder="Enter Class End Date"
                          icon={<Icon icon="/icons/calendar-light-gray.svg" className="w-6 h-6" stroke={true} />}
                          iconPosition="left"
                          labelClassName="bg-text-950 text-textLight-950"
                          allowAsterisk={true}
                          rules={{ required: 'End date is required' }}
                        />
                      )}
                    </div>

                    <Textarea
                      placeholder="Enter class description"
                      name="classDescription"
                      label="Class Description (Optional)"
                      rows={4}
                      labelClassName="bg-text-950 text-textLight-950"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="col-span-2 lg:col-span-1 space-y-4">
              {/* disciplines */}
              <MultiDisciplinesCards disciplines={selectGymDisciplines} selectedDisciplines={selectedDisciplines} setSelectedDisciplines={setSelectedDisciplines} />

              {/* contact detail */}
              <Card className="bg-text-950 p-4 border border-text-500">
                <CardHeader className="p-0 px-0 flex flex-row gap-2 ">
                  <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
                    <SVG
                      src="/icons/wallet-outline.svg"
                      className="text-transparent"
                      preProcessor={(code) => {
                        return code.replaceAll(/fill=".*?"/g, 'fill="currentColor"');
                      }}
                    />
                  </span>
                  <CardTitle className="text-cardHeading">Class Price</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="space-y-6 mt-8">
                    <Input
                      type="text"
                      name="classPrice"
                      label="Price"
                      placeholder="Enter price"
                      icon={<Icon icon="/icons/wallet-outline.svg" className="w-6 h-6" stroke={true} />}
                      iconPosition="left"
                      labelClassName="bg-text-950 text-textLight-950"
                      allowAsterisk={true}
                      rules={{ required: 'Class price is required' }}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
          <div className="mt-4">
            {!id ? (
              <div className="flex gap-3">
                <Button
                  type="button"
                  onClick={classForm.handleSubmit(onSubmit)}
                  className="bg-primary hover:bg-primary-800 text-text-950 text-base font-medium rounded-full h-[54px] px-5 py-5"
                >
                  Add Class
                </Button>
                <Button
                  onClick={() => navigate(routes.ManageClass())}
                  className="bg-text-700 hover:bg-text-800 text-textLight-25 text-base font-medium rounded-full h-[54px] px-5 py-5"
                  type="button"
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <div className="mt-4 flex justify-start items-center gap-2">
                <Button className="bg-primary hover:bg-primary-800 text-text-950 text-base font-medium rounded-full h-[54px] px-5 py-5" type="submit">
                  Update Class
                </Button>
                <Button
                  onClick={() => onStatusChange?.({ id: classDetail?.classId!, status: classDetail?.classStatus == 'Published' ? 'Unpublished' : 'Published' })}
                  className="bg-primary-800/15 hover:bg-primary-800/10 text-primary-800 text-base font-medium rounded-full h-[54px] px-5 py-5"
                  type="button"
                >
                  {classDetail?.classStatus == 'Published' ? 'Unpublished' : 'Published'} Class
                </Button>
                <Button
                  onClick={() => deleteClass(classDetail?.classId!)}
                  className="bg-error-500/15 hover:bg-error-800/15 text-error-700 text-base font-medium rounded-full h-[54px] px-5 py-5"
                  type="button"
                >
                  Delete
                </Button>
                <Button
                  onClick={() => navigate(routes.ManageClass())}
                  className="bg-text-700 hover:bg-text-800 text-textLight-25 text-base font-medium rounded-full h-[54px] px-5 py-5"
                  type="button"
                >
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default ClassManagementForm;
