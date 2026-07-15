import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { customToast } from '@/Common/Components/ShowToast';
import { useCustomAlert } from '@/Common/Components/CustomAlert';
import { deleteClassChat, listenToClassMessages, toggleMuteClassChat, togglePinClassChat, sendMessageToFireBase, getUserClassChats } from '@/Hooks/firebaseClassService';
import { FirebaseContentType } from '@/Utils/Constants';
import { markMessagesAsRead } from '@/Hooks/FireBaseStore';
import { uploadChatFile } from '@/firebase/firebase';

interface UseMessageActionManagerProps {
  selectedClass: any;
  setSelectedClass: (v: any) => void;
  messages: any[];
  setMessages: (v: any[]) => void;
  currentText: string | undefined;
  setCurrentText: (v: string) => void;
  userInfo: any;
}

export const useMessageActionManager = ({ selectedClass, setSelectedClass, messages, setMessages, currentText, setCurrentText, userInfo }: UseMessageActionManagerProps) => {
  const [loading, setLoading] = useState(false);
  const showAlert = useCustomAlert();
  const [userClasses, setUserClasses] = useState<any[]>([]);

  // ---------------------------
  // LISTEN MESSAGES (useEffect)
  // ---------------------------
  useEffect(() => {
    if (!selectedClass?.id || !userInfo?.userId) return;

    const unsubscribe = listenToClassMessages(selectedClass.id, async (msgs: any[]) => {
      setMessages(msgs);

      const unread = msgs.filter((m) => m.sender?.id !== userInfo.userId && !m.isRead);

      if (unread.length) {
        await markMessagesAsRead(selectedClass.id, userInfo.userId.toString());
      }
    });

    return () => unsubscribe();
  }, [selectedClass?.id, userInfo?.userId]);

  // ---------------------------
  // DELETE CHAT
  // ---------------------------
  const handleDeleteChat = () => {
    if (!selectedClass) return;

    if (userInfo?.userRole !== 'Admin') {
      customToast.error('Only admins can delete chats.');
      return;
    }

    showAlert({
      title: 'Delete Chat',
      description: 'Are you sure you want to delete this chat?',
      confirmText: 'Yes, Delete',
      cancelText: 'No',
      onConfirm: async () => {
        try {
          const res = await deleteClassChat(selectedClass.id, userInfo.userRole);

          if (res.success) {
            customToast.success(res.message);
            setMessages([]);
            setSelectedClass(null);
          } else {
            customToast.error(res.message);
          }
        } catch {
          customToast.error('Failed to delete chat');
        }
      },
    });
  };

  // ---------------------------
  // MUTE / UNMUTE
  // ---------------------------
  const handleToggleMute = () => {
    if (!selectedClass) return;

    const userId = userInfo.userId.toString();
    const isMuted = selectedClass.mutedBy?.includes(userId);

    showAlert({
      title: `${isMuted ? 'Unmute' : 'Mute'} Chat`,
      description: `Are you sure?`,
      confirmText: 'Yes',
      cancelText: 'No',
      onConfirm: async () => {
        try {
          const res = await toggleMuteClassChat(selectedClass.id, userId);
          customToast.success(res.message);

          setSelectedClass((prev: any) => ({
            ...prev,
            mutedBy: isMuted ? prev.mutedBy.filter((id: string) => id !== userId) : [...(prev.mutedBy ?? []), userId],
          }));
        } catch {
          customToast.error('Failed to toggle mute');
        }
      },
    });
  };

  // ---------------------------
  // PIN CHAT
  // ---------------------------
  const handleTogglePin = async () => {
    if (!selectedClass) return;

    const res = await togglePinClassChat(selectedClass.id, userInfo.userId.toString());

    res.success ? customToast.success(res.message) : customToast.error(res.message);
  };

  // ---------------------------
  // SEND MESSAGE
  // ---------------------------
  const sendMessage = async () => {
    if (!selectedClass?.id || !currentText?.trim()) return;

    const receivers = selectedClass.usersInfo?.filter((u: any) => u.userId !== userInfo.userId)?.map((u: any) => u.id.toString()) ?? [];

    await sendMessageToFireBase(selectedClass.id, userInfo.userId.toString(), receivers, currentText.trim(), FirebaseContentType.text);

    setCurrentText('');
  };

  const sendFileMessage = async (file: File) => {
    if (!selectedClass?.id) return;

    const url = await uploadChatFile(file);

    const receivers = selectedClass.usersInfo?.filter((u: any) => u.userId !== userInfo.userId)?.map((u: any) => u.id.toString()) ?? [];

    await sendMessageToFireBase(selectedClass.id, userInfo.userId.toString(), receivers, url, FirebaseContentType.image);
  };

  const fetchUserClasses = async (userId: string) => {
    if (userId) return;

    const data = await getUserClassChats(userId.toString());
    setUserClasses(data);
  };

  return {
    loading,
    handleDeleteChat,
    handleToggleMute,
    handleTogglePin,
    sendMessage,
    sendFileMessage,
    userClasses,
    fetchUserClasses,
  };
};
