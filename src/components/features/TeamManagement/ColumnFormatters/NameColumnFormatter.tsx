import { Avatar, AvatarImage } from '@/components/ui/avatar';

export const NameFormatter = (row: any) => {
  return (
    <div className="flex gap-5 py-2 items-center">
      <Avatar className="rounded-full h-8 w-8">
        <AvatarImage src={row.avatar ? row.avatar : '/images/user-default.png'} alt="user" className="object-cover" />
      </Avatar>
      <div className="text-sm font-semibold">
        <div>
          <span className="text-textLight-25 font-bold text-nowrap">{row.firstName && row.firstName !== '' ? row.firstName + '' + row?.lastName : '---'}</span>
        </div>
      </div>
    </div>
  );
};
