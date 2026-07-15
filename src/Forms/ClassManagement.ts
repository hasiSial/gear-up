import type { CreateClassManagementTypes, SingleClassResponseType } from '@/pages/Dashboard/manageClasses/Types';
import { convertTo24HourFormat } from '@/Utils/Constants';

export const ClassManagementFormDefaultValues: CreateClassManagementTypes = {
  classId: null,
  gymId: null,
  classTitle: '',
  gymInstructorId: null,
  classSlots: null,
  classOccurrence: '',
  startTime: '',
  timeSlots: [
    {
      startTime: '',
      endTime: '',
    },
  ],
  classDuration: null,
  startDate: '',
  classDescription: '',
  selectedDiscipline: [],
  classPrice: null,
  repeatOn: [],
  classStatus: '',
  endDate: '',
};

export const SetClassManagementFormDefaultValues = (classDetail: SingleClassResponseType) => {
  return {
    classId: classDetail?.classId ?? null,
    gymId: String(classDetail?.gyms.find((item) => item?.isSelected)?.gymId ?? ''),
    classTitle: classDetail?.classTitle ?? '',
    gymInstructorId: String(classDetail?.instructors.find((item) => item?.isSelected)?.gymInstructorId ?? ''),
    classSlots: classDetail?.classSlots ?? null,
    classOccurrence: classDetail?.classOccurrence ?? '',
    timeSlots:
      classDetail?.timeSlots?.length > 0
        ? classDetail.timeSlots.map((item) => ({
            startTime: item?.startTime ? convertTo24HourFormat(item.startTime) : '',
            endTime: item?.endTime ? convertTo24HourFormat(item.endTime) : '',
          }))
        : [
            {
              startTime: '',
              endTime: '',
            },
          ],

    classDuration: classDetail?.classDuration ?? null,
    startDate: classDetail?.startDate ? new Date(classDetail.startDate).toISOString().split('T')[0] : '',
    classDescription: classDetail?.classDescription ?? '',
    classPrice: classDetail?.classPrice ?? null,
    classStatus: classDetail?.classStatus ?? '',
    endDate: classDetail?.endDate ? new Date(classDetail.endDate).toISOString().split('T')[0] : '',
  };
};
