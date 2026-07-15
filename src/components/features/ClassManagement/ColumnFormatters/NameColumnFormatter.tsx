import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { BASE_URL } from '@/Utils/Helpers';

export const ClassesManagementNameFormatter = (row: any) => {
  return (
    <div className="flex gap-5 py-2 items-center">
      <Avatar className="rounded-full h-8 w-8">
        <AvatarImage
          // src="/images/user-default.png"
          src={row.gymProfile ? row.gymProfile : '/images/user-default.png'}
          alt="user"
          className="object-cover"
        />
      </Avatar>
      <div className="text-sm font-semibold">
        <div>
          <span className="text-textLight-25 font-bold text-nowrap">{row.classTitle && row.classTitle !== '' ? row.classTitle : '---'}</span>
        </div>
      </div>
    </div>
  );
};
