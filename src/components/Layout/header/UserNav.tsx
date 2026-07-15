import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAppSelector } from '@/Redux/Hooks';
import type { RootState } from '@/Redux/Store';
import { getInitials } from '@/Utils/Helpers';
import { useEffect, useRef, useState } from 'react';
import SVG from 'react-inlinesvg';
import { useNavigate } from 'react-router-dom';
import PortNotification from './PortNotification';

const UserNav = () => {
  const navigate = useNavigate();
  const { avatar, name, role } = useAppSelector((state: RootState) => state.authReducer);

  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex items-center gap-2">
      <div
        onClick={() => navigate('/dashboard/messages')}
        className="cursor-pointer relative w-[44px] h-[44px] rounded-[12px] bg-text-700 border border-text-500 flex items-center justify-center"
      >
        <SVG src="/icons/sidebar-message.svg" style={{ width: '24px', height: '24px' }} />

        <span className="absolute -top-0.5 right-0 h-2 w-2 rounded-full bg-primary" />
      </div>
      <div ref={notificationRef} className="relative">
        <div
          onClick={() => setShowNotifications(!showNotifications)}
          className="cursor-pointer relative w-[44px] h-[44px] rounded-[12px] bg-text-700 border border-text-500 flex items-center justify-center"
        >
          <SVG src="/icons/notification-ringing.svg" style={{ width: '24px', height: '24px' }} />
          <span className="absolute -top-0.5 right-0 h-2 w-2 rounded-full bg-primary" />
        </div>

        {/* Notification Dropdown */}
        {showNotifications && <PortNotification />}
      </div>
      {/* <div className="cursor-pointer relative w-[44px] h-[44px] rounded-[12px] bg-text-700 border border-text-500 flex items-center justify-center">
        <SVG src="/icons/notification-ringing.svg" style={{ width: '24px', height: '24px' }} />

        <span className="absolute -top-0.5 right-0 h-2 w-2 rounded-full bg-primary" />
      </div> */}

      <div className="flex items-center gap-2">
        <span className="cursor-pointer">
          {/* <Avatar className="rounded-lg">
            <AvatarImage src={avatar == null ? '/images/deme-admin.svg' : avatar} alt="user" className="object-cover" />
          </Avatar> */}
          <Avatar className="rounded-[12px] w-[44px] h-[44px]">
            {avatar && avatar !== 'null' ? (
              <AvatarImage src={avatar} alt="user" className="object-cover rounded-full" />
            ) : (
              <AvatarFallback className="rounded-[12px] bg-text-700 text-text-25 border border-text-500">{getInitials(name ?? '')}</AvatarFallback>
            )}
          </Avatar>
        </span>
        <div className="hidden sm:block">
          <p className="text-sm font-semibold">{name}</p>
          <p className="text-xs text-paragraph">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default UserNav;
