import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { getUMStatusBadge } from '@/pages/Dashboard/UsersManagement/Utils';
import { useEffect, useState, type FC } from 'react';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import NextImage from '@/components/ui/nextImage/NextImage';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { Messages, userMessages } from '@/pages/Dashboard/Messages/Utils';
import MessageComponent from '../Messages/MessageComponent';
import { capitalizeFirstLetter, formatTo12Hour } from '@/Utils/Helpers';
import { formatCreatedAtToDDMMYYYY } from '@/Utils/Constants';
import { useMessageActionManager } from '@/pages/Dashboard/Messages/useMessageActionManager';
import { useSelector } from 'react-redux';
import type { RootState } from '@/Redux/Store';

interface Props {
  disciplines: any;
  bookingHistory: any;
  userRecord?: any;
  chatsData: any;
  onUpdate?: (user: any) => void;
}

const ViewUMPageComponent: FC<Props> = ({ disciplines, bookingHistory, chatsData, userRecord, onUpdate }) => {
  const [selectedClass, setSelectedClass] = useState<any>(null);
  const [classesChatRoom, setClassesChatRoom] = useState<any>();
  const [messages, setMessages] = useState<any>();
  const [currentText, setCurrentText] = useState<string>();

  const bookingTabs = [
    { label: 'Upcoming', value: 'upcoming' },
    { label: 'Past', value: 'past' },
  ];

  const [activeBookingTab, setActiveBookingTab] = useState<any>(bookingTabs[0].value);

  const filteredHistory = bookingHistory.filter((item: any) => item.status === activeBookingTab);
  const { userId, name, role, avatar } = useSelector((state: RootState) => state.authReducer);

  const userInfo = {
    userId,
    UserName: name,
    userRole: role,
    userAvatar: avatar,
  };

  const { handleDeleteChat, handleToggleMute, handleTogglePin, sendMessage, sendFileMessage, fetchUserClasses } = useMessageActionManager({
    selectedClass,
    setSelectedClass,
    messages,
    setMessages,
    currentText,
    setCurrentText,
    userInfo,
  });

  useEffect(() => {
    fetchUserClasses(userInfo?.userId!?.toString());
  }, []);

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="col-span-2 lg:col-span-1 space-y-4">
        {/* user info */}
        <Card className="bg-text-950 p-4 border border-text-500">
          <CardHeader className="p-0 px-0 flex flex-row justify-between items-center gap-2">
            <div className="flex items-center gap-2">
              <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
                <Icon icon="/icons/user-gray.svg" className="text-primary" stroke />
              </span>
              <CardTitle className="text-cardHeading">User Identity</CardTitle>
            </div>
            <span className={`py-[2px] px-[10px] rounded-full ${getUMStatusBadge(userRecord?.status)}`}>{capitalizeFirstLetter(userRecord?.status) ?? ''}</span>
          </CardHeader>

          <CardContent className="p-0 mt-8">
            <div className="grid grid-cols-3">
              <Avatar className="col-span-3 2xl:col-span-1 rounded-[40px] h-[164px] w-[164px]">
                <AvatarImage src={userRecord?.userImage ? userRecord?.userImage : '/images/user-default.png'} alt="user" className="object-cover" />
              </Avatar>
              <div className="col-span-3 2xl:col-span-2 space-y-1 2xl:space-y-0 py-4 flex flex-col justify-between">
                <div className="flex flex-col space-y-1">
                  <span className="font-normal text-text-25 text-sm">Full Name:</span>
                  <span className="font-bold text-textLight-25 text-base">{userRecord?.fullName ?? ''}</span>
                </div>

                <div className="flex flex-col space-y-1">
                  <span className="font-normal text-text-25 text-sm">Email:</span>
                  <span className="font-bold text-textLight-25 text-base">{userRecord?.email ?? ''}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        {/* chat */}
        <MessageComponent cardTitle="Chat Participation" chatsData={userMessages} messages={Messages} />

        <Button
          type="button"
          onClick={() => {
            onUpdate?.(userRecord);
          }}
          className="w-full border border-error-500/15 bg-error-500/15 hover:bg-error-800/15 text-error-700 text-base font-medium rounded-full h-[54px] px-5 py-5"
        >
          {userRecord?.status == 'active' ? 'Block' : 'Unblock'} User
        </Button>
      </div>
      <div className="col-span-2 lg:col-span-1 space-y-4">
        {/* disciplines */}
        <Card className="bg-text-950 p-4 border border-text-500">
          <CardHeader className="p-0 px-0 flex flex-row gap-2 ">
            <div className="flex items-center gap-2">
              <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
                <Icon icon="/icons/favourite-primary.svg" className="text-primary" stroke />
              </span>
              <CardTitle className="text-cardHeading">Select Disciplines</CardTitle>{' '}
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="mt-8 flex flex-wrap 2xl:flex-nowrap gap-2">
              {disciplines.map((item: any, index: number) => (
                <div key={index} className="w-[48%] 2xl:min-w-[130px] 2xl:max-w-auto h-[40px] flex items-center justify-center border border-text-500 px-4 py-2 gap-2 rounded-full">
                  <span className="flex-shrink-0">
                    <NextImage image={item?.icon ?? ''} width={16} height={16} classNames="w-[20px] h-[20px]" />
                  </span>
                  <span>{item?.label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        {/* booking history */}
        <Card className="bg-text-950 p-4 border border-text-500">
          <CardHeader className="p-0 px-0 flex flex-row gap-2 ">
            <div className="flex items-center gap-2">
              <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
                <Icon icon="/icons/calendar-light-gray.svg" className="text-primary" stroke />
              </span>
              <CardTitle className="text-cardHeading">Booking History</CardTitle>{' '}
            </div>
          </CardHeader>
          <CardContent className="p-0 mt-8">
            {/* Tabs */}
            <Tabs value={activeBookingTab} onValueChange={setActiveBookingTab} className="w-full">
              <TabsList className="bg-text-25/25 gap-1 w-full h-[56px] rounded-full p-1 flex items-center justify-center">
                {bookingTabs.map((item) => (
                  <TabsTrigger
                    key={item.value}
                    value={item.value}
                    className={cn(
                      'h-[48px] flex-1 bg-transparent gap-2 rounded-full text-text-25 font-medium text-sm px-3 py-2 transition-colors',
                      'data-[state=active]:text-textLight-25 data-[state=active]:bg-text-800 data-[state=active]:hover:text-textLight-500',
                    )}
                  >
                    {item.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {/* Filtered cards */}
              <div className="w-full grid grid-cols-2 gap-4 mt-4">
                {filteredHistory.map((item: any, index: number) => (
                  <div key={index} className="col-span-2 2xl:col-span-1 pb-4 h-auto border border-text-500 bg-text-800 rounded-3xl">
                    {/* Top image section */}
                    <div className="relative h-[172px] rounded-3xl overflow-hidden bg-center bg-cover" style={{ backgroundImage: `url(/gym/gym-1.svg)` }}>
                      {/* Text top-left */}
                      <div className="absolute bottom-4 left-4 text-white">
                        <p className="text-lg font-bold font-condensed">{item.gymName}</p>
                        <p className="text-sm opacity-80">{item.user}</p>
                      </div>
                    </div>

                    {/* Bottom info boxes */}
                    <div className="flex gap-4 pt-4 px-4">
                      <div className="flex-1 rounded-2xl bg-text-700 p-3 flex flex-col justify-center">
                        <span className="text-text-25 font-normal text-xs">Class Time</span>
                        <span className="text-textLight-25 font-bold text-xs">{formatTo12Hour(item?.classTime)}</span>
                        <span className="mt-4 flex justify-end">
                          <Icon icon="/icons/tick-primary.svg" className="text-primary" />
                        </span>
                      </div>
                      <div className="flex-1 rounded-2xl bg-text-700 p-3 flex flex-col justify-center">
                        <span className="text-text-25 font-normal text-xs">Class Date</span>
                        <span className="text-textLight-25 font-bold text-xs">{formatCreatedAtToDDMMYYYY(item?.classDate)}</span>
                        <span className="mt-4 flex justify-end">
                          <Icon icon="/icons/tick-primary.svg" className="text-primary" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ViewUMPageComponent;
