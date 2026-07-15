import type { Pagination } from '@/Utils/Types';

export interface classManagementResponse {
  classes: ClassManagementTypes[];
  meta: Pagination;
}

// export interface ClassStatus = 'Draft' | 'Published' | 'Unpublished';
export type ClassStatus = 'Draft' | 'Published' | 'Unpublished';

export enum ClassManagementStatus {
  Published = 'Published',
  Draft = 'Draft',
  Unpublished = 'Unpublished',
}

export enum ClassManagementBookingStatus {
  PartialBooked = 'Partial Booked',
  FullBooked = 'Full Booked',
  NoBooked = 'No Booked',
}

export interface TimeSlot {
  startTime: string;
  endTime: string;
}

export interface ClassManagementTypes {
  classId: number;
  gymProfile: string;
  classTitle: string;
  dateTime: Date;
  gymAssociation?: string;
  totalSpots: number;
  bookedSpots: number;
  classPrice: number | null;
  classStatus: ClassManagementStatus;
  bookingStatus: ClassManagementBookingStatus;
}

export interface CreateClassManagementTypes {
  classId?: number | null;
  gymId: number | null;
  classTitle: string;
  gymInstructorId: number | null | string;
  classSlots: number | null;
  classOccurrence: string;
  startTime?: string | null;
  timeSlots: TimeSlot[];
  classDuration: number | null;
  startDate: string;
  classDescription: string;
  selectedDiscipline: number[];
  classPrice: number | null;
  repeatOn?: string[] | null;
  classStatus?: string;
  endDate?: string | null;
}

export interface SingleClassResponseType {
  gyms: ClassGymResponse[];
  instructors: classGymDetailInstructorsResponse[];
  disciplines: classGymDetailDisciplinesResponse[];
  classTitle: string;
  classId?: number | null;
  classDuration: number | null;
  startDate: string | null;
  endDate?: Date | null;
  classPrice: number | null;
  classDescription: string;
  classSlots: number | null;
  timeSlots: TimeSlot[];
  classOccurrence: string;
  classDays?: string[];
  classStatus?: string;
  repeatOn?: string[];
}

export interface ClassGymResponse {
  gymId: number;
  gymName: string;
  gymProfile: string;
  isSelected?: boolean;
}

export interface classGymDetailInstructorsResponse {
  gymInstructorId: number;
  instructorName: string;
  isSelected?: boolean;
}
export interface classGymDetailDisciplinesResponse {
  gymDisciplineId: number;
  disciplineName: string;
  icon: string;
  isSelected?: boolean;
}

export interface classGymDetailResponse {
  instructors: classGymDetailInstructorsResponse[];
  disciplines: classGymDetailDisciplinesResponse[];
}
