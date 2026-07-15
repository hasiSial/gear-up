export interface gymManagement {
  gymId: string;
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

export const demoGymManagementRecords: gymManagement[] = [
  {
    gymId: '1',
    gymName: 'PowerHouse Gym',
    email: 'info@powerhouse.com',
    address: 'New York, USA',
    phoneNumber: '+1 212-555-1010',
    profile: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=600&q=80',
    classListed: 6,
    dateAdded: new Date(2024, 0, 12),
    priceRange: '$50 - $120',
    status: 'active',
  },
  {
    gymId: '2',
    gymName: 'Iron Temple',
    email: 'contact@irontemple.com',
    address: 'Los Angeles, USA',
    phoneNumber: '+1 310-555-2020',
    profile: 'https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=600&q=80',
    classListed: 4,
    dateAdded: new Date(2024, 1, 5),
    priceRange: '$40 - $100',
    status: 'inactive',
  },
  {
    gymId: '3',
    gymName: 'Flex Fitness',
    email: 'support@flexfitness.com',
    address: 'Chicago, USA',
    phoneNumber: '+1 773-555-3030',
    profile: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=600&q=80',
    classListed: 3,
    dateAdded: new Date(2024, 2, 18),
    priceRange: '$35 - $90',
    status: 'active',
  },
  {
    gymId: '4',
    gymName: 'Beast Mode Gym',
    email: 'hello@beastmode.com',
    address: 'Houston, USA',
    phoneNumber: '+1 832-555-4040',
    profile: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=600&q=80',
    classListed: 5,
    dateAdded: new Date(2024, 3, 22),
    priceRange: '$60 - $150',
    status: 'active',
  },
  {
    gymId: '5',
    gymName: 'Urban Fitness Hub',
    email: 'urbanfit@hub.com',
    address: 'San Francisco, USA',
    phoneNumber: '+1 415-555-5050',
    profile: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=600&q=80',
    classListed: 2,
    dateAdded: new Date(2024, 4, 8),
    priceRange: '$45 - $110',
    status: 'inactive',
  },
  {
    gymId: '6',
    gymName: 'Gold Standard Gym',
    email: 'gold@gym.com',
    address: 'Miami, USA',
    phoneNumber: '+1 305-555-6060',
    profile: 'https://images.unsplash.com/photo-1583454110558-4ecbba4c88e9?auto=format&fit=crop&w=600&q=80',
    classListed: 5,
    dateAdded: new Date(2024, 5, 15),
    priceRange: '$55 - $130',
    status: 'active',
  },
  {
    gymId: '7',
    gymName: 'Warrior Fitness',
    email: 'warrior@fit.com',
    address: 'Dallas, USA',
    phoneNumber: '+1 469-555-7070',
    profile: 'https://images.unsplash.com/photo-1594737625785-c3b8f8d1b7c3?auto=format&fit=crop&w=600&q=80',
    classListed: 4,
    dateAdded: new Date(2024, 6, 10),
    priceRange: '$50 - $125',
    status: 'active',
  },
  {
    gymId: '8',
    gymName: 'Titan Training',
    email: 'titan@training.com',
    address: 'Seattle, USA',
    phoneNumber: '+1 206-555-8080',
    profile: 'https://images.unsplash.com/photo-1594737625785-c3b8f8d1b7c3?auto=format&fit=crop&w=600&q=80',
    classListed: 3,
    dateAdded: new Date(2024, 7, 2),
    priceRange: '$40 - $95',
    status: 'inactive',
  },
  {
    gymId: '9',
    gymName: 'Pulse Gym',
    email: 'pulse@gym.com',
    address: 'Denver, USA',
    phoneNumber: '+1 303-555-9090',
    profile: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=600&q=80',
    classListed: 2,
    dateAdded: new Date(2024, 7, 25),
    priceRange: '$35 - $85',
    status: 'active',
  },
  {
    gymId: '10',
    gymName: 'Alpha Fitness Club',
    email: 'alpha@fitness.com',
    address: 'Boston, USA',
    phoneNumber: '+1 617-555-1111',
    profile: 'https://images.unsplash.com/photo-1583454110558-4ecbba4c88e9?auto=format&fit=crop&w=600&q=80',
    classListed: 6,
    dateAdded: new Date(2024, 8, 1),
    priceRange: '$60 - $140',
    status: 'active',
  },
  {
    gymId: '11',
    gymName: 'Core Strength Gym',
    email: 'core@gym.com',
    address: 'San Diego, USA',
    phoneNumber: '+1 619-555-1212',
    profile: 'https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=600&q=80',
    classListed: 3,
    dateAdded: new Date(2024, 8, 6),
    priceRange: '$45 - $95',
    status: 'inactive',
  },
  {
    gymId: '12',
    gymName: 'Gladiator Fitness',
    email: 'gladiator@fitness.com',
    address: 'Las Vegas, USA',
    phoneNumber: '+1 702-555-1313',
    profile: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=600&q=80',
    classListed: 7,
    dateAdded: new Date(2024, 8, 10),
    priceRange: '$70 - $160',
    status: 'active',
  },
  {
    gymId: '13',
    gymName: 'The Fit Lab',
    email: 'lab@fit.com',
    address: 'Austin, USA',
    phoneNumber: '+1 512-555-1414',
    profile: 'https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=600&q=80',
    classListed: 3,
    dateAdded: new Date(2024, 8, 15),
    priceRange: '$30 - $80',
    status: 'inactive',
  },
  {
    gymId: '14',
    gymName: 'Iron Warriors',
    email: 'iron@warriors.com',
    address: 'Atlanta, USA',
    phoneNumber: '+1 404-555-1515',
    profile: 'https://images.unsplash.com/photo-1583454110558-4ecbba4c88e9?auto=format&fit=crop&w=600&q=80',
    classListed: 5,
    dateAdded: new Date(2024, 8, 20),
    priceRange: '$50 - $120',
    status: 'active',
  },
  {
    gymId: '15',
    gymName: 'ZenFit Studio',
    email: 'zenfit@studio.com',
    address: 'Portland, USA',
    phoneNumber: '+1 503-555-1616',
    profile: 'https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=600&q=80',
    classListed: 2,
    dateAdded: new Date(2024, 8, 25),
    priceRange: '$40 - $100',
    status: 'active',
  },
  {
    gymId: '16',
    gymName: 'The Grind Gym',
    email: 'grind@gym.com',
    address: 'Detroit, USA',
    phoneNumber: '+1 313-555-1717',
    profile: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=600&q=80',
    classListed: 5,
    dateAdded: new Date(2024, 8, 27),
    priceRange: '$55 - $135',
    status: 'inactive',
  },
  {
    gymId: '17',
    gymName: 'MaxOut Fitness',
    email: 'maxout@fitness.com',
    address: 'Phoenix, USA',
    phoneNumber: '+1 602-555-1818',
    profile: 'https://images.unsplash.com/photo-1583454110558-4ecbba4c88e9?auto=format&fit=crop&w=600&q=80',
    classListed: 6,
    dateAdded: new Date(2024, 8, 29),
    priceRange: '$50 - $120',
    status: 'active',
  },
  {
    gymId: '18',
    gymName: 'Ripped Nation',
    email: 'ripped@nation.com',
    address: 'Philadelphia, USA',
    phoneNumber: '+1 215-555-1919',
    profile: 'https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=600&q=80',
    classListed: 4,
    dateAdded: new Date(2024, 8, 30),
    priceRange: '$45 - $105',
    status: 'inactive',
  },
  {
    gymId: '19',
    gymName: 'Stronghold Gym',
    email: 'stronghold@gym.com',
    address: 'Orlando, USA',
    phoneNumber: '+1 407-555-2021',
    profile: 'https://images.unsplash.com/photo-1583454110558-4ecbba4c88e9?auto=format&fit=crop&w=600&q=80',
    classListed: 5,
    dateAdded: new Date(2024, 8, 31),
    priceRange: '$50 - $125',
    status: 'active',
  },
  {
    gymId: '20',
    gymName: 'Next Level Fitness',
    email: 'next@level.com',
    address: 'Minneapolis, USA',
    phoneNumber: '+1 612-555-2121',
    profile: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=600&q=80',
    classListed: 3,
    dateAdded: new Date(2024, 8, 31),
    priceRange: '$40 - $110',
    status: 'active',
  },
];

// export const getGymManagementStatusBadge = (isactive: boolean) => {
//   const statusMap: Record<string, string> = {
//     active: 'bg-success-500/15 text-success-500 hover:bg-success-500/15',
//     inactive: 'bg-error-500/15 text-error-500 hover:bg-error-500/15',
//   };
//   const statusClass = statusMap[isactive ? 'active' : 'inactive'] || 'bg-gray-25 text-gray-800 hover:bg-gray-50';
//   return statusClass;
// };

export const getGymManagementStatusBadge = (status: string) => {
  const statusMap: Record<string, string> = {
    active: 'bg-success-500/15 text-success-500 hover:bg-success-500/15',
    inactive: 'bg-error-500/15 text-error-500 hover:bg-error-500/15',
  };
  return statusMap[status] || 'bg-white text-gray-800 hover:bg-gray-50';
};

export const getGymInstructorStatusBadge = (status: string) => {
  const statusMap: Record<string, string> = {
    active: 'bg-success-500/15 text-success-500 hover:bg-success-500/15',
    inactive: 'bg-error-500/15 text-error-500 hover:bg-error-500/15',
    pending_invitation: 'bg-violet-500/15 text-violet-500 hover:bg-violet-500/15',
  };
  return statusMap[status] || 'bg-white text-gray-800 hover:bg-gray-50';
};

export const gymFilterStatuses = [
  { label: 'All Gyms', value: 'all' },
  { label: 'Active Gyms', value: 'active' },
  { label: 'Inactive Gyms', value: 'inactive' },
];
