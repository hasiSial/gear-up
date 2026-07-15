import type { GymInstructorResponse, SingleGymResponse } from '@/pages/Dashboard/manageGym/Types';

export interface GymManagementFormTypes {
  gymId: number | null;
  gymName: string;
  email: string;
  address: string;
  //   location: {
  //     address: string;
  //     latitude: number | null;
  //     longitude: number | null;
  //   };
  phoneNumber: string;
  gymDescription: string;
}

export const GymInstructorFormDefaultValues: GymInstructorResponse = {
  gymInstructorId: null,
  name: '',
  email: '',
  level: '',
  status: '',
  image: '',
};

export const SetGymInstructorFormDefaultValues = (instructorDetail: GymInstructorResponse) => {
  return {
    instructorName: instructorDetail?.name,
    instructorEmail: instructorDetail?.email ?? '',
    instructorLevel: instructorDetail?.level ? String(instructorDetail.level) : '',
    gymInstructorId: instructorDetail?.gymInstructorId ?? null,
  };
};

export const GymManagementFormDefaultValues: GymManagementFormTypes = {
  gymId: null,
  gymName: '',
  email: '',
  address: '',
  //   location: {
  //     address: '',
  //     latitude: null,
  //     longitude: null,
  //   },
  phoneNumber: '',
  gymDescription: '',
};

export const SetGymManagementFormDefaultValues = (gymDetail: SingleGymResponse) => {
  return {
    gymId: gymDetail?.gymId,
    gymName: gymDetail?.name ?? '',
    email: gymDetail?.email ?? '',
    location: gymDetail?.location?.address ?? '',

    // location: {
    //   address: gymDetail?.location?.address ?? '',
    //   latitude: gymDetail?.location?.latitude ?? null,
    //   longitude: gymDetail?.location?.longitude ?? null,
    // },
    phoneNumber: gymDetail?.phoneNumber ?? '',
    gymDescription: gymDetail?.description ?? '',
  };
};
