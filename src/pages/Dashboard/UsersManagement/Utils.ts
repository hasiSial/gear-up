export const demoUMRecords = [
  {
    id: '1',
    name: 'Tracy Predovic',
    avatar: '/images/class_1.png',
    email: 'Brannon_Schuster55@gmail.com',
    classBooked: 6,
    lastBookingDate: new Date('2025-08-25'),
    status: 'Active',
  },
  { id: '2', name: 'Maxine Monahan', avatar: '/images/class_2.png', email: 'Wilson32@gmail.com', classBooked: 4, lastBookingDate: new Date('2025-08-24'), status: 'Blocked' },
  { id: '3', name: 'Derrick Funk', avatar: '/images/class_3.png', email: 'Derrick.Funk@gmail.com', classBooked: 3, lastBookingDate: new Date('2025-08-23'), status: 'Active' },
  { id: '4', name: 'Alyssa Lynch', avatar: '/images/class_4.png', email: 'Alyssa.Lynch@gmail.com', classBooked: 7, lastBookingDate: new Date('2025-08-22'), status: 'Active' },
  { id: '5', name: 'Jamarcus Heller', avatar: '/images/class_5.png', email: 'Jamarcus.H@gmail.com', classBooked: 2, lastBookingDate: new Date('2025-08-21'), status: 'Blocked' },
  { id: '6', name: 'Shayna Mante', avatar: '/images/class_6.png', email: 'Shayna.M@gmail.com', classBooked: 5, lastBookingDate: new Date('2025-08-20'), status: 'Active' },
  { id: '7', name: "Tyshawn O'Connell", avatar: '/images/class_7.png', email: 'Tyshawn.O@gmail.com', classBooked: 1, lastBookingDate: new Date('2025-08-19'), status: 'Blocked' },
  { id: '8', name: 'Kendra Kutch', avatar: '/images/class_8.png', email: 'Kendra.K@gmail.com', classBooked: 4, lastBookingDate: new Date('2025-08-18'), status: 'Active' },
  { id: '9', name: 'Giovanni Krajcik', avatar: '/images/class_9.png', email: 'Giovanni.K@gmail.com', classBooked: 6, lastBookingDate: new Date('2025-08-17'), status: 'Active' },
  { id: '10', name: 'Aurelia Feil', avatar: '/images/class_10.png', email: 'Aurelia.F@gmail.com', classBooked: 3, lastBookingDate: new Date('2025-08-16'), status: 'Blocked' },
  { id: '11', name: 'Keegan Ratke', avatar: '/images/class_11.png', email: 'Keegan.R@gmail.com', classBooked: 5, lastBookingDate: new Date('2025-08-15'), status: 'Active' },
  { id: '12', name: 'Libby Kirlin', avatar: '/images/class_12.png', email: 'Libby.K@gmail.com', classBooked: 2, lastBookingDate: new Date('2025-08-14'), status: 'Active' },
  { id: '13', name: 'Jarred Koss', avatar: '/images/class_13.png', email: 'Jarred.K@gmail.com', classBooked: 7, lastBookingDate: new Date('2025-08-13'), status: 'Blocked' },
  { id: '14', name: 'Emery Denesik', avatar: '/images/class_14.png', email: 'Emery.D@gmail.com', classBooked: 3, lastBookingDate: new Date('2025-08-12'), status: 'Active' },
  { id: '15', name: 'Jazmyne Hirthe', avatar: '/images/class_15.png', email: 'Jazmyne.H@gmail.com', classBooked: 1, lastBookingDate: new Date('2025-08-11'), status: 'Active' },
  { id: '16', name: 'Noah Witting', avatar: '/images/class_16.png', email: 'Noah.W@gmail.com', classBooked: 4, lastBookingDate: new Date('2025-08-10'), status: 'Blocked' },
  { id: '17', name: 'Angelina Runte', avatar: '/images/class_17.png', email: 'Angelina.R@gmail.com', classBooked: 6, lastBookingDate: new Date('2025-08-09'), status: 'Active' },
  { id: '18', name: 'Kian Hansen', avatar: '/images/class_18.png', email: 'Kian.H@gmail.com', classBooked: 2, lastBookingDate: new Date('2025-08-08'), status: 'Active' },
  { id: '19', name: 'Darlene Koch', avatar: '/images/class_19.png', email: 'Darlene.K@gmail.com', classBooked: 5, lastBookingDate: new Date('2025-08-07'), status: 'Blocked' },
  { id: '20', name: 'Brenden Pagac', avatar: '/images/class_20.png', email: 'Brenden.P@gmail.com', classBooked: 3, lastBookingDate: new Date('2025-08-06'), status: 'Active' },
];

export const UMFilterStatuses = [
  { label: 'All Users', value: 'all' },
  { label: 'Active Users', value: 'active' },
  { label: 'Block Users', value: 'blocked' },
];

export const getUMStatusBadge = (status: string) => {
  const statusMap: Record<string, string> = {
    active: 'bg-success-500/15 text-success-500 hover:bg-success-500/15',
    blocked: 'bg-error-500/15 text-error-500 hover:bg-error-500/15',
  };
  return statusMap[status] || 'bg-gray-25 text-gray-800 hover:bg-gray-50';
};
