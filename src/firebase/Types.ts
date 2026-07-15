// src/types.ts
import type { FirebaseChatCategory, FirebaseChatType, FirebaseContentType } from '@/Utils/Constants';
import { Timestamp } from 'firebase/firestore';

export interface FBUser {
  uid: string;
  displayName?: string;
  email?: string;
  photoURL?: string;
  roles?: { admin?: boolean };
}

export interface ChatRoom {
  id: string;
  type: 'class' | 'group' | 'system';
  classId?: string;
  title?: string;
  lastMessage?: string;
  updatedAt?: Timestamp;
}

export interface Attachment {
  name: string;
  url: string;
  contentType?: string;
  size?: number;
}

export interface Message {
  id?: string;
  senderId: string;
  senderName?: string;
  text?: string;
  createdAt: Timestamp | any;
  attachment?: Attachment;
  system?: boolean;
}

export interface ClassChatRoom {
  id: string;
  name: string;
  gymName: string;
  avatar: string;
  classDuration: any;
  userIds: string[];
  userInfo: any;
  createdAt: string;
  isArchived: { userId: string; archive: boolean }[];
  isMuted: { userId: string; muted: boolean }[];
  lastMessageAt: string;
}

export interface FirebaseClassDurationTime {
  startDateTime: number;
  endDateTime: number;
}

export interface FirebaseLastMessage {
  docId: string;
  hasSeen: boolean;
  message: string;
  fromId: string;
  toIds: string[];
  timeStamp: number;
  contentType: FirebaseContentType;
}

export interface FirebaseUsersInfo {
  id: string;
  name: string;
  image: string;
  count: number;
  unRead: boolean;
  hasDelivered: boolean;
  isDeleted: boolean;
}

export interface FirebaseChatDeleteByAtModel {
  userId?: string | null;
  deletedAtTimeStamp?: number | null;
}

export interface FirebaseGroupInfoModel {
  image: string;
  coverImage: string;
  className: string;
  gymId: string;
  gymName: string;
  description: string;
  groupAdmins: string[];
}

export interface FireBaseChatGroupModal {
  id: string;
  chatType: FirebaseChatType;
  chatCategory: FirebaseChatCategory;
  lastMessage: FirebaseLastMessage;
  users: string[];
  classDurationTime?: FirebaseClassDurationTime | null;
  deleteByAt: FirebaseChatDeleteByAtModel[];
  usersInfo: FirebaseUsersInfo[];
  createdAt?: Date | null;
  pinnedBy: string[];
  mutedBy: string[];
  groupInfo: FirebaseGroupInfoModel;
  blockStatus?: Record<string, boolean> | null;
}
