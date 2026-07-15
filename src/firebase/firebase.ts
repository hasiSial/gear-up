// firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore, serverTimestamp } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import type { FireBaseChatGroupModal } from './Types';
import { FirebaseChatCategory, FirebaseChatType } from '@/Utils/Constants';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const apiKey = import.meta.env.VITE_FIRE_BASE_API_KEY;
const authDomain = import.meta.env.VITE_FIRE_BASE_AUTH_DOMAIN;
const projectId = import.meta.env.VITE_FIRE_BASE_PROJECT_ID;
const storageBucket = import.meta.env.VITE_FIRE_BASE_STORAGE_BUCKET;
const messagingSenderId = import.meta.env.VITE_FIRE_BASE_MESSAGING_SENDER_ID;
const appId = import.meta.env.VITE_FIRE_BASE_API_ID;

const firebaseConfig = {
  apiKey,
  authDomain,
  projectId,
  storageBucket,
  messagingSenderId,
  appId,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const now = () => serverTimestamp();
export { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile };

export const convertFireBasePayload = (data: any) => {
  return {
    id: data.id,
    chatType: FirebaseChatCategory.GYM_CLASS,
    chatCategory: FirebaseChatType.GROUP,
    classDurationTime: data.classDurationTime ?? null,

    groupInfo: {
      className: data.className,
      coverImage: '',
      image: data.image,
      description: '',
      groupAdmins: data.adminInfo.id ?? [],
      gymId: data.gymId,
      gymName: data.gymName,
    },

    users: data.adminInfo ? [data.adminInfo.id] : [],

    usersInfo: data.adminInfo
      ? [
          {
            id: data.adminInfo.id,
            name: data.adminInfo.name,
            image: data.adminInfo.image,
            count: 0,
            unRead: false,
            hasDelivered: false,
            isDeleted: false,
          },
        ]
      : [],

    lastMessage: data.lastMessage ?? {
      docId: '',
      hasSeen: false,
      message: '',
      fromId: '',
      toIds: [],
      timeStamp: Date.now(),
      contentType: 'text',
    },

    deleteByAt: [],

    createdAt: serverTimestamp(),

    pinnedBy: [],
    mutedBy: [],
    blockStatus: null,
  };
};

export const getClassGroupUserInfo = (selectedClass: any, selectedUserId: any) => {
  if (!selectedClass || !selectedClass.usersInfo) return null;

  return selectedClass.usersInfo.find((u: any) => u.id == selectedUserId) || null;
};

export const uploadChatFile = async (file: File) => {
  const fileRef = ref(storage, `chat-files/${Date.now()}-${file.name}`);
  await uploadBytes(fileRef, file);
  return await getDownloadURL(fileRef);
};
