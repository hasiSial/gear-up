import { formatTo12Hour } from '@/Utils/Helpers';
import { ClassManagementBookingStatus, ClassManagementStatus, type ClassManagementTypes, type CreateClassManagementTypes } from './Types';

export const classOccurrences = [
  {
    label: 'One Time',
    value: 'One-Time',
  },
  {
    label: 'Recurring',
    value: 'Recurring',
  },
];

export const classDays = [
  { label: 'Mon', value: 'Mon' },
  { label: 'Tue', value: 'Tue' },
  { label: 'Wed', value: 'Wed' },
  { label: 'Thu', value: 'Thu' },
  { label: 'Fri', value: 'Fri' },
  { label: 'Sat', value: 'Sat' },
  { label: 'Sun', value: 'Sun' },
];

export const getClassesStatusBadge = (status: 'Draft' | 'Published' | 'Unpublished') => {
  const statusMap: Record<string, string> = {
    Draft: 'bg-[#56C2F826] text-blue-500 hover:bg-blue-500/15',
    Published: 'bg-success-500/15 text-success-500 hover:bg-success-500/15',
    Unpublished: 'bg-error-500/15 text-error-500 hover:bg-error-500/15',
  };

  return statusMap[status] || 'bg-white text-gray-800 hover:bg-gray-50';
};

export const getClassBookingStatusBadge = (status: string) => {
  const statusMap: Record<string, string> = {
    'No Booked': 'bg-[#56C2F826] text-blue-500 hover:bg-blue-500/15',
    'Full Booked': 'bg-success-500/15 text-success-500 hover:bg-success-500/15',
    'Partial Booked': 'bg-orange-500/15 text-orange-500 hover:bg-orange-500/15',
  };

  return statusMap[status] || 'bg-white text-gray-800 hover:bg-gray-50';
};

export const classesFilterStatuses = [
  { label: 'All Classes', value: 'all' },
  { label: 'Published Classes', value: 'Published' },
  { label: 'Unpublished Classes', value: 'Unpublished' },
  { label: 'Draft Classes', value: 'Draft' },
];

export const timeDurations = [
  {
    label: '1 hour',
    value: 1,
  },
  {
    label: '2 hours',
    value: 2,
  },
  {
    label: '3 hours',
    value: 3,
  },
  {
    label: '4 hours',
    value: 4,
  },
  {
    label: '5 hours',
    value: 5,
  },
];

export const classPayloadMap = (data: CreateClassManagementTypes, selectDuration: number, selectedDisciplines: number[], selectDurationDays: string[]) => {
  return {
    gymId: Number(data.gymId) ?? null,
    // classId:Number(data.classId) ?? null,
    classTitle: data?.classTitle ?? '',
    gymInstructorId: Number(data?.gymInstructorId) ?? null,
    classSlots: Number(data?.classSlots) ?? null,
    classOccurrence: data?.classOccurrence ?? '',
    timeSlots:
      data?.timeSlots.map((item: any) => ({
        ...item,
        startTime: formatTo12Hour(item?.startTime),
        endTime: formatTo12Hour(item?.endTime),
      })) ?? null,
    classDuration: selectDuration ?? null,
    classDescription: data.classDescription ?? '',
    selectedDiscipline: selectedDisciplines ?? null,
    classPrice: Number(data.classPrice) ?? null,
    repeatOn: data?.classOccurrence === 'Recurring' && selectDurationDays.length > 0 ? selectDurationDays : null,
    startDate: data?.startDate ?? null,
    endDate: data?.classOccurrence==classOccurrences[0]?.value ? null :data?.endDate,
  };
};
