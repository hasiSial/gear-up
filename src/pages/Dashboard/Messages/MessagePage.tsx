'use client';

import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import NextImage from '@/components/ui/nextImage/NextImage';
import { FaArrowLeftLong } from 'react-icons/fa6';
import Spinner from '@/components/ui/spinner';
import { useSelector } from 'react-redux';
import type { RootState } from '@/Redux/Store';
import { customToast } from '@/Common/Components/ShowToast';
import { listenToFireBaseClasses, sendMessageToFireBase, uploadFileToFirebase } from '@/Hooks/firebaseClassService';
import { FirebaseContentType, formatCreatedAtToDDMMYYYY } from '@/Utils/Constants';
import { getClassGroupUserInfo } from '@/firebase/firebase';
import { useMessageActionManager } from './useMessageActionManager';

const MessagePage = () => {
  const [searchText, setSearchText] = useState('');
  const [selectedClass, setSelectedClass] = useState<any>(null);
  const [classesChatRoom, setClassesChatRoom] = useState<any>();
  const [messages, setMessages] = useState<any>();
  const [currentText, setCurrentText] = useState<string>();

  const { userId, name, role, avatar } = useSelector((state: RootState) => state.authReducer);
  const userInfo = {
    userId,
    UserName: name,
    userRole: role,
    userAvatar: avatar,
  };

  const { handleDeleteChat, handleToggleMute, handleTogglePin, sendMessage, sendFileMessage } = useMessageActionManager({
    selectedClass,
    setSelectedClass,
    messages,
    setMessages,
    currentText,
    setCurrentText,
    userInfo,
  });

  const filteredClasses = (classesChatRoom || [])
    .filter((classGroup: any) => {
      const q = searchText.toLowerCase();
      return classGroup?.groupInfo?.className?.toLowerCase().includes(q) || classGroup?.groupInfo?.gymName?.toLowerCase().includes(q);
    })
    .sort((a: any, b: any) => {
      const userId = userInfo?.userId?.toString();

      const aPinned = a.pinnedBy?.includes(userId);
      const bPinned = b.pinnedBy?.includes(userId);

      // ✅ pinned first
      if (aPinned && !bPinned) return -1;
      if (!aPinned && bPinned) return 1;

      // ✅ both pinned → latest pinned on top
      if (aPinned && bPinned) {
        return (b.pinnedAt || 0) - (a.pinnedAt || 0);
      }

      // ✅ both unpinned → latest message on top
      return (b.lastMessage?.timeStamp || 0) - (a.lastMessage?.timeStamp || 0);
    });

  const handleFileUpload = async (e: any) => {
    const file = e.target.files[0];
    if (!file || !selectedClass) return;

    try {
      const url = await uploadFileToFirebase(file, selectedClass.id);

      await sendMessageToFireBase(
        selectedClass.id,
        userId!.toString(),
        selectedClass.usersInfo?.filter((u: any) => u.userId !== userInfo.userId)?.map((u: any) => u.id.toString()) ?? [],
        url,
        'image',
      );
    } catch (error) {
      console.error('Upload/send failed:', error);
    } finally {
      e.target.value = '';
    }
  };

  useEffect(() => {
    const unsubscribe = listenToFireBaseClasses(setClassesChatRoom);

    return () => unsubscribe();
  }, []);

  return (
    <div className="grid grid-cols-9 h-[calc(100vh-7rem)] gap-2">
      {/* Users List - Left Sidebar */}
      <Card className={cn('col-span-9 xl:col-span-3 flex flex-col overflow-hidden bg-text-950 rounded-2xl border border-text-500', selectedClass ? 'hidden xl:flex' : 'flex')}>
        <CardContent className="flex flex-col gap-2 p-3 h-full">
          {/* Search */}
          <div className="flex gap-2">
            <Input
              className="w-full h-[54px] rounded-xl border border-text-500"
              placeholder="Search Here"
              icon={<Icon icon="/icons/search-gray.svg" stroke className="text-text-25" />}
              iconPosition="right"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          {/* User List */}
          <div className="flex-1 pt-2 overflow-y-auto custom-scroll scroll-smooth">
            <div className="flex flex-col space-y-3 mb-3">
              {filteredClasses ? (
                (filteredClasses || []).map((classGroup: any) => (
                  <div
                    key={classGroup.id}
                    className={cn(
                      'relative bg-text-850 border border-text-500 hover:border-primary-800 flex items-center justify-between gap-3 rounded-xl cursor-pointer transition',
                      selectedClass?.id === classGroup.id && 'shadow bg-primary-800/10 border-primary-800',
                    )}
                    onClick={() => setSelectedClass(classGroup)}
                  >
                    {classGroup.pinnedBy.includes(userInfo?.userId?.toString()) && (
                      <span className="absolute -top-2 left-0 flex h-6 w-6 items-center justify-center rounded-full bg-red-700 shadow">
                        <Icon icon="/icons/pin.svg" stroke={true} className="w-3.5 h-3.5 text-textLight-25" />
                      </span>
                    )}

                    {/* Gym Image + Info */}
                    <div className="flex items-center gap-3">
                      <NextImage image={classGroup.groupInfo?.image} width={62} height={64} classNames="w-[62px] h-[64px] rounded-xl object-cover" />
                      <div>
                        <p className="font-bold text-textLight-25 text-sm truncate w-48">{classGroup?.groupInfo.className}</p>
                        <p className="mt-1 text-xs text-text-25 truncate w-48">{classGroup?.groupInfo.gymName}</p>
                      </div>
                    </div>

                    {/* Right Side Info */}
                    <div className="flex flex-col items-end pe-3">
                      <span>{classGroup.mutedBy.includes(userInfo?.userId?.toString()) && <Icon icon="/icons/notification-off.svg" fill={true} className="text-text-25" />}</span>
                      <p className="text-xs text-text-25 whitespace-pre-line">{formatCreatedAtToDDMMYYYY(classGroup?.lastMessageAt ?? classGroup?.createdAt, true)}</p>
                    </div>
                  </div>
                ))
              ) : (
                <>
                  <Spinner />
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Chat Box */}
      <Card className={cn('col-span-9 xl:col-span-6 flex flex-col overflow-hidden bg-text-950 rounded-2xl border border-text-500', !selectedClass ? 'hidden xl:flex' : 'flex')}>
        {selectedClass ? (
          <CardContent className="flex flex-col h-full p-3">
            {/* Header */}
            <div className="hidden xl:flex items-center justify-between border-b border-text-800  pb-2 mb-2">
              <div className="flex items-center gap-3">
                <img src={selectedClass.groupInfo?.image} className="w-10 h-10 rounded-full" alt="gym-image" />
                <p className="font-medium">{selectedClass.groupInfo?.className}</p>
              </div>
              <div className="flex gap-3">
                <Button
                  className="border border-text-500 bg-text-700 hover:bg-text-500/15 w-[40px] h-[40px] rounded-xl"
                  variant="ghost"
                  size="icon"
                  onClick={handleTogglePin}
                  title={selectedClass.isArchived ? 'Unarchive' : 'Archive'}
                >
                  <Icon icon="/icons/pin.svg" stroke={true} className="w-5 h-5 text-textLight-25" />
                </Button>
                <Button
                  variant="ghost"
                  className="border border-error-500 bg-error-500/15 hover:bg-error-950/15 w-[40px] h-[40px] rounded-xl"
                  size="icon"
                  onClick={handleDeleteChat}
                  title="Delete Chat"
                >
                  <Icon icon="/icons/trash.svg" stroke={true} className="text-error-500" />
                </Button>
                <Button
                  variant="ghost"
                  className="border border-text-500 bg-text-700 hover:bg-text-500/15 w-[40px] h-[40px] rounded-xl"
                  size="icon"
                  onClick={handleToggleMute}
                  title={selectedClass?.mutedBy?.includes(userInfo?.userId?.toString()) ? 'Unmute' : 'Mute'}
                >
                  {selectedClass?.mutedBy?.includes(userInfo?.userId?.toString()) ? (
                    <Icon icon="/icons/notification-off.svg" stroke={true} className="text-textLight-25" />
                  ) : (
                    <Icon icon="/icons/notification.svg" stroke={true} className="text-textLight-25" />
                  )}
                </Button>
              </div>
            </div>
            <div className="xl:hidden flex items-center gap-3 border-b border-text-800 pb-2 mb-2">
              <button className="bg-text-700 border border-text-500 w-[40px] h-[40px] rounded-xl flex items-center justify-center" onClick={() => setSelectedClass(null)}>
                <FaArrowLeftLong size={18} />
              </button>
              <img src={selectedClass.groupInfo?.image} className="w-10 h-10 rounded-full" alt="gym-image" />
              <p className="font-medium">{selectedClass.groupInfo?.className}</p>
            </div>

            {/* Messages */}
            <div className="flex-1 mt-2 overflow-y-auto custom-scroll scroll-smooth">
              {selectedClass && (
                <div className="text-center text-xs text-text-500 my-3">
                  Class created on {selectedClass?.createdAt ? new Date(selectedClass.createdAt.seconds * 1000).toLocaleString() : ''}
                </div>
              )}

              <div className="flex flex-col gap-2">
                {Array.isArray(messages) && messages.length > 0 ? (
                  messages.map((msg: any, index: number) => {
                    const isMe = msg?.idFrom === userInfo?.userId?.toString();
                    const prevMsg = messages[index - 1];
                    const showDateDivider = !prevMsg || new Date(msg.createdAt * 1000).toDateString() !== new Date(prevMsg.createdAt * 1000).toDateString();

                    // ✅ Detect special notification (like user joined)
                    const isNotification = msg?.contentType === 'notification';

                    // ✅ Convert timestamp to readable format
                    const timeString = msg.timeStamp
                      ? new Date(msg.timeStamp * 1000).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : '';

                    return (
                      <div key={msg.id || Math.random()}>
                        {/* ✅ Date separator */}
                        {showDateDivider && (
                          <div className="flex justify-center my-2">
                            <div className="flex justify-center my-2">
                              <div className="flex items-center py-1 px-3 h-[22px] w-fit rounded-full bg-text-700 text-center text-xs text-textLight-25">
                                {(() => {
                                  if (!msg.timeStamp) return '';

                                  const msgDate = msg.timeStamp.seconds ? new Date(msg.timeStamp.seconds * 1000) : new Date(); // fallback if timestamp missing

                                  const today = new Date();
                                  const yesterday = new Date();
                                  yesterday.setDate(today.getDate() - 1);

                                  if (msgDate.toDateString() === today.toDateString()) return 'Today';
                                  if (msgDate.toDateString() === yesterday.toDateString()) return 'Yesterday';
                                  return msgDate.toLocaleDateString();
                                })()}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* ✅ Notification (centered) */}
                        {isNotification ? (
                          <div className="text-center text-xs text-text-400 my-3">{msg.message}</div>
                        ) : (
                          <div className={cn('flex items-start gap-2 my-1', isMe ? 'justify-end' : 'justify-start')}>
                            {!isMe && (
                              <img src={getClassGroupUserInfo(selectedClass, msg?.idFrom)?.image || '/images/user-default.png'} alt="avatar" className="w-8 h-8 rounded-full" />
                            )}

                            <div className={cn('flex w-full my-1', isMe ? 'justify-end' : 'justify-start')}>
                              <div className="flex flex-col">
                                <div
                                  className={cn(
                                    'p-2 text-sm text-textLight-25',
                                    isMe
                                      ? 'bg-[#DAC0681F] rounded-tl-xl rounded-br-xl rounded-bl-xl self-end'
                                      : 'bg-[#FDFDFE14] rounded-tr-xl rounded-bl-xl rounded-br-xl self-start',
                                  )}
                                >
                                  {!isMe && msg?.idsTo && <p className="text-base font-bold">{getClassGroupUserInfo(selectedClass, msg?.idFrom)?.name}</p>}
                                  {/* <p className="mt-1 text-sm">{msg.message || '[No message]'}</p> */}
                                  {msg.contentType === 'image' ? (
                                    <img src={msg.content} alt="chat-image" className="max-w-[200px] rounded-lg mt-1" />
                                  ) : (
                                    <p className="mt-1 text-sm">{msg.content || '---'}</p>
                                  )}
                                </div>

                                <div className={cn('text-[10px] text-text-25 mt-1 flex items-center gap-1', isMe ? 'self-end' : 'self-start')}>
                                  {msg.isRead ? (
                                    <Icon icon="/icons/double-checks.svg" className="text-success-500" />
                                  ) : (
                                    <Icon icon="/icons/double-checks.svg" className="text-text-500" />
                                  )}
                                  <span>
                                    {/* {msg.timeStamp
                                      ? new Date(msg.timeStamp * 1000).toLocaleTimeString([], {
                                          hour: '2-digit',
                                          minute: '2-digit',
                                        })
                                      : ''} */}
                                    {/* {msg.timeStamp
                                      ? `${String(new Date(msg.timeStamp * 1000).getHours()).padStart(2, '0')}:${String(new Date(msg.timeStamp * 1000).getMinutes()).padStart(
                                          2,
                                          '0',
                                        )}`
                                      : ''} */}
                                    {timeString ?? ''}
                                  </span>
                                </div>
                              </div>
                            </div>
                            {isMe && (
                              <img src={getClassGroupUserInfo(selectedClass, msg?.idFrom)?.image || '/images/user-default.png'} alt="avatar" className="w-8 h-8 rounded-full" />
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <p className="text-center text-sm text-muted-foreground">No messages</p>
                )}
              </div>
            </div>

            {/* Input */}
            <div className="flex gap-2 mt-2 relative">
              <input type="file" id="chat-file-upload" className="hidden" onChange={(e) => handleFileUpload(e)} />
              <Input
                value={currentText}
                className="w-full h-[52px] rounded-full border border-text-500"
                placeholder="Write message..."
                onChange={(e) => setCurrentText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
              />
              <span onClick={() => document.getElementById('chat-file-upload')?.click()} className="absolute right-[70px] top-[14px] cursor-pointer">
                <Icon icon="/icons/image-upload.svg" stroke className="text-text-25" />
              </span>{' '}
              <Button onClick={sendMessage} type="button" className="rounded-full h-[52px] w-[52px] flex items-center justify-center">
                <Icon icon="/icons/sent-fast.svg" />
              </Button>
            </div>
          </CardContent>
        ) : (
          <div className="hidden xl:flex items-center justify-center h-full text-textLight-25 font-semibold text-base">Select a user to start chatting</div>
        )}
      </Card>
    </div>
  );
};

export default MessagePage;
