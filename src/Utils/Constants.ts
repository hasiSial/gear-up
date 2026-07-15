export const TOKEN_KEY = 'sessionToken';
export const FORGOT_EMAIL_KEY = 'forgot_email';
export const FORGOT_OTP_KEY = 'forgot_otp';
export const AVATAR_KEY = 'user_avatar';
export const USER_ID_KEY = 'user_id';
export const USER_NAME_KEY = 'user_name';
export const USER_ROLE = 'user_role';

export enum WorkoutLevels {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCE = 'Advance',
}

export const MAX_Char_LENGTH = 160;

export enum PageName {
  DASHBOARD = 'dashboard',
  manageGym = 'manageGym',
  manageClasses = 'manageClasses',
  userManagement = 'userManagement',
  PAYMENTS = 'payments',
  messages = 'messages',
  teamManagement = 'teamManagement',
  SETTINGS = 'settings',
}

export const USER_ROLES = [
  { roleId: 1, name: 'User', isActive: true },
  { roleId: 2, name: 'Admin', isActive: true },
  { roleId: 3, name: 'Instructor', isActive: true },
];

export const Levels: { label: string; value: string }[] = [
  { label: 'Beginner', value: 'Beginner' },
  { label: 'Intermediate', value: 'Intermediate' },
  { label: 'Expert', value: 'Expert' },
];

export const imageTypes = ['image/png', 'image/jpg', 'image/jpeg', 'image/svg+xml'];

export const fileTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

export const CustomPaginationObj = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 0,
};

export const convertTo24HourFormat = (time12h: string) => {
  const [time, modifier] = time12h.split(' ');
  let [hours, minutes] = time.split(':');

  let h = parseInt(hours, 10);
  if (modifier === 'PM' && h !== 12) h += 12;
  if (modifier === 'AM' && h === 12) h = 0;

  return `${String(h).padStart(2, '0')}:${minutes}`;
};

// export const formatCreatedAtToDDMMYYYY = (createdAt: any): string => {
//   if (!createdAt && createdAt !== 0) return '';

//   let dateObj: Date | null = null;

//   if (typeof createdAt === 'object' && createdAt !== null) {
//     if (typeof createdAt.toDate === 'function') {
//       dateObj = createdAt.toDate();
//     } else if (typeof createdAt.seconds === 'number') {
//       dateObj = new Date(createdAt.seconds * 1000);
//     } else if (typeof createdAt.nanoseconds === 'number' && typeof createdAt.seconds === 'number') {
//       dateObj = new Date(createdAt.seconds * 1000 + Math.floor(createdAt.nanoseconds / 1e6));
//     }
//   }

//   if (!dateObj && typeof createdAt === 'number') {
//     if (String(createdAt).length === 10) {
//       dateObj = new Date(createdAt * 1000);
//     } else {
//       dateObj = new Date(createdAt);
//     }
//   }

//   if (!dateObj && typeof createdAt === 'string') {
//     let d = new Date(createdAt);
//     if (isNaN(d.getTime())) {
//       let normalized = createdAt.replace(/\bat\b/gi, ' ');
//       normalized = normalized.replace(/UTC\s*\+?(\d{1,2}(:\d{2})?)/i, (m, g1) => `GMT+${g1}`);
//       d = new Date(normalized);
//     }
//     if (!isNaN(d.getTime())) dateObj = d;
//   }

//   if (!dateObj || isNaN(dateObj.getTime())) return '';

//   const dd = String(dateObj.getDate()).padStart(2, '0');
//   const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
//   const yyyy = dateObj.getFullYear();

//   return `${dd}/${mm}/${yyyy}`;
// };

export const formatCreatedAtToDDMMYYYY = (createdAt: any, showTime: boolean = false): string => {
  if (!createdAt && createdAt !== 0) return '';

  let dateObj: Date | null = null;

  if (typeof createdAt === 'object' && createdAt !== null) {
    if (typeof createdAt.toDate === 'function') {
      dateObj = createdAt.toDate();
    } else if (typeof createdAt.seconds === 'number') {
      dateObj = new Date(createdAt.seconds * 1000);
    } else if (typeof createdAt.nanoseconds === 'number' && typeof createdAt.seconds === 'number') {
      dateObj = new Date(createdAt.seconds * 1000 + Math.floor(createdAt.nanoseconds / 1e6));
    }
  }

  if (!dateObj && typeof createdAt === 'number') {
    dateObj = new Date(createdAt.toString().length === 10 ? createdAt * 1000 : createdAt);
  }

  if (!dateObj && typeof createdAt === 'string') {
    let d = new Date(createdAt);
    if (isNaN(d.getTime())) {
      let normalized = createdAt.replace(/\bat\b/gi, ' ').replace(/UTC\s*\+?(\d{1,2}(:\d{2})?)/i, (m, g1) => `GMT+${g1}`);
      d = new Date(normalized);
    }
    if (!isNaN(d.getTime())) dateObj = d;
  }

  if (!dateObj || isNaN(dateObj.getTime())) return '';

  const dd = String(dateObj.getDate()).padStart(2, '0');
  const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
  const yyyy = dateObj.getFullYear();

  if (!showTime) return `${dd}/${mm}/${yyyy}`;

  // ✅ 12h format with AM/PM
  let hours = dateObj.getHours();
  const minutes = String(dateObj.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 => 12

  return `${dd}/${mm}/${yyyy}\n${hours}:${minutes} ${ampm}`;
};

export enum FirebaseChatType {
  PERSONAL = 'personal',
  GROUP = 'group',
}

export enum FirebaseChatCategory {
  PERSONAL = 'personal',
  GYM_CLASS = 'gymClass',
  TICKET = 'ticket',
  ERROR = 'error',
}

export enum FirebaseContentType {
  text = 'text',
  image = 'image',
  video = 'video',
  empty = 'empty',
  error = 'error',
  notification = 'notification',
}
