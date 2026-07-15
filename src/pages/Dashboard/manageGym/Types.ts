import type { Pagination } from '@/Utils/Types';

export interface gymManagementResponse {
  users: gymManagementUser[];
  meta: Pagination;
}

export interface gymManagementUser {
  id: string;
  name: string;
  email?: string;
  location?: string;
  phone: string;
  phoneCountryCode?: string;
  classList: number | string;
  addedDate: Date;
  priceRange?: string;
  status: boolean;
}

export interface gymManagement {
  gymId: number;
  gymName: string;
  email?: string;
  address?: string;
  phoneNumber: string;
  profile: string;
  classListed: number;
  dateAdded: Date;
  status: 'active' | 'inactive';
  priceRange?: string;
}

export interface GymInstructorFormTypes {
  gymInstructorId?: number | null;
  instructorName: string;
  instructorEmail: string;
  instructorLevel: string;
}

export interface CreateGymInstructorFormTypes {
  instructorImage: string;
  instructorName: string;
  instructorEmail: string;
  instructorLevel: string;
  gymId: number;
}

export interface GymInstructorResponse {
  gymInstructorId: number | null;
  name: string;
  level: string;
  status: string;
  image: string | null;
  email: string;
}
export interface createGym {
  gymName: string;
  email: string;
  location: {
    address: string;
    latitude: number;
    longitude: number;
  };
  phoneNumber: string;
  gymProfile: string | null | undefined;
  gymDescription: string;
  disciplineIds: number[];
  gymCovers: string[];
}

export interface SingleGymResponse {
  gymId: number;
  name: string;
  email: string;
  // location: string;
  location: {
    address: string;
    latitude: number;
    longitude: number;
  };
  phoneNumber: string;
  status: 'Active' | 'Inactive' | string;
  profile: string;
  description: string;
  gymCovers: GymCover[];
  disciplines: Discipline[];
}

export interface GymCover {
  id: number;
  path: string;
}

export interface Discipline {
  disciplineId?: number;
  gymDisciplineId?: number;
  disciplineName: string;
  icon: string;
  isSelected?: boolean;
  isActive?: boolean;
}
