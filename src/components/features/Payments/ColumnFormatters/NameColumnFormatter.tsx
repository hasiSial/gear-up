import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { capitalizeFirstLetter } from '@/Utils/Helpers';

export const NameFormatter = (row: any) => {
  if (!row) return 'N/A';

  const userName = row.userName || row.username || '---';
  const avatar = row.avatar || '/images/user-default.png';

  return (
    <div className="flex gap-3 py-2 items-center">
      <Avatar className="rounded-full h-8 w-8">
        <AvatarImage src={avatar} alt={userName} className="object-cover" />
      </Avatar>

      <div className="text-sm font-semibold text-table text-nowrap">{capitalizeFirstLetter(userName)}</div>
    </div>
  );
};
