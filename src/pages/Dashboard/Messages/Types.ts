export interface ChatUser {
  id: string;
  newMessage?: number;
  name: string;
  avatar: string;
  lastMessage: string;
  isMuted?: boolean;
  isArchived?: boolean;
  classDuration: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  avatar: string;
  userName?: string;
  isRead?: boolean;
}
