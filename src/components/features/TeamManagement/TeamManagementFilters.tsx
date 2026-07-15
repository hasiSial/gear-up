import { Input } from '@/components/ui/input';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { useEffect, useRef, useState } from 'react';

interface Props {
  onChange: (filters: any) => void;
}

const TeamManagementFilters = ({ onChange }: Props) => {
  const [filters, setFilters] = useState({
    search: '',
  });

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const delay = setTimeout(() => {
      onChange({
        search: filters.search,
      });
    }, 400);

    return () => clearTimeout(delay);
  }, [filters]);

  return (
    <div className="w-full xl:w-auto flex">
      <Input
        className="w-full xl:w-[264px] h-[54px] rounded-full border border-text-500"
        value={filters.search}
        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        placeholder="Search Here"
        icon={<Icon icon="/icons/search-gray.svg" stroke={true} className="text-text-25" />}
        iconPosition="left"
      />
    </div>
  );
};

export default TeamManagementFilters;
