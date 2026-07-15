import { Input } from '@/components/ui/input';
import { useEffect, useRef, useState } from 'react';
import SVG from 'react-inlinesvg';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { UMFilterStatuses } from '@/pages/Dashboard/UsersManagement/Utils';

interface Props {
  onChange: (filters: any) => void;
}

const UMTableFilters = ({ onChange }: Props) => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    status: 'all',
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
        status: filters.status === 'all' ? null : filters.status,
        search: filters.search,
      });
    }, 400);

    return () => clearTimeout(delay);
  }, [filters]);

  return (
    <div className="w-full flex flex-wrap items-center justify-between space-y-3">
      <div className="w-full xl:w-auto">
        <Tabs defaultValue="all" value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })} className="bg-transparent w-full">
          <TabsList className="bg-transparent gap-2 md:gap-3 w-full h-auto grid grid-cols-3">
            {UMFilterStatuses.map((item) => (
              <TabsTrigger
                key={item.value}
                value={item.value ?? ''}
                className={cn(
                  'bg-text-600 hover:bg-text-700 gap-2 rounded-full text-text-25 hover:text-textLight-500 font-medium text-sm px-3 py-2 transition-colors whitespace-nowrap',
                  'data-[state=active]:text-text-950 data-[state=active]:bg-primary data-[state=active]:hover:bg-primary-800 data-[state=active]:hover:text-textLight-500',
                )}
              >
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="flex flex-col lg:flex-row xl:items-center gap-3 w-full xl:w-auto">
        <div className="w-full xl:w-auto flex">
          <Input
            className="w-full xl:w-[264px] h-[54px] rounded-full border border-text-500"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            placeholder="Search user..."
            icon={<SVG src="/icons/search-gray.svg" />}
            iconPosition="left"
          />
        </div>
      </div>
    </div>
  );
};

export default UMTableFilters;
