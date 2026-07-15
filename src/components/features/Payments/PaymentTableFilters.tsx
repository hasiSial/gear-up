import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useEffect, useState } from 'react';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { FormProvider, useForm } from 'react-hook-form';
import Dropdown from '@/components/ui/dropdown/Dropdown';
import DateRangePicker from '@/components/ui/dateRangePicker';
import Input from '@/components/ui/input/input';
import { paymentStatuses } from '@/pages/Dashboard/Payments/Utils';
import type { ClassGymResponse } from '@/pages/Dashboard/manageClasses/Types';

interface Props {
  paymentPlans: any;
  gyms: ClassGymResponse[];
  onChange: (filters: any) => void;
}
const PaymentTableFilters = ({ gyms, paymentPlans, onChange }: Props) => {
  const paymentFilterForm = useForm();

  const [filters, setFilters] = useState<{
    gymId: number | null;
    status: string | null;
    search: string;
    startDate: Date | null;
    endDate: Date | null;
  }>({
    gymId: null,
    startDate: null,
    endDate: null,
    status: null,
    search: '',
  });

  useEffect(() => {
    onChange({
      status: filters.status ?? null,
      startDate: filters.startDate && filters.endDate ? filters.startDate : null,
      endDate: filters.startDate && filters.endDate ? filters.endDate : null,
      search: filters.search,
      gymId: filters?.gymId,
    });
  }, [filters]);

  return (
    <div>
      <FormProvider {...paymentFilterForm}>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="col-span-1">
            <DateRangePicker
              label="Select date filter"
              onDateChange={(start, end) => {
                setFilters({ ...filters, startDate: start, endDate: end });
              }}
              className="w-full border border-text-25 placeholder:text-text-50 text-text-25 rounded-full h-[56px]"
              labelClassName="bg-neutral-25 text-textLight-975"
            />
          </div>
          <div className="col-span-1">
            <Dropdown
              name="status"
              label="Select Status"
              placeholder="Select Status"
              data={paymentStatuses.map((item: any) => ({
                name: item.label,
                value: item.value,
              }))}
              onChange={(e) => setFilters({ ...filters, status: e })}
              classNames="w-full border border-text-500 placeholder:text-text-50 text-text-25 rounded-full h-[56px]"
              labelClassName="bg-neutral-25 text-textLight-975"
            />
          </div>
          <div className="col-span-1">
            <Dropdown
              name="gym"
              label="Filter By Gym"
              placeholder="Select Gym"
              data={gyms ? gyms.map((item) => ({ name: item?.gymName, value: String(item?.gymId) })) : []}
              onChange={(e) => setFilters({ ...filters, gymId: Number(e) })}
              classNames="w-full border border-text-500 placeholder:text-text-50 text-text-25 rounded-full h-[56px]"
              labelClassName="bg-neutral-25 text-textLight-975"
            />
          </div>

          <div className="col-span-1">
            <Input
              type="text"
              name="search"
              classNames="w-full border border-text-500 placeholder:text-text-50 text-text-25 rounded-full h-[56px]"
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              label="Search"
              labelClassName="bg-neutral-25 text-textLight-975"
              placeholder="Search here..."
              icon={<Icon icon="/icons/search-gray.svg" className="h-5 w-5" />}
              iconPosition="right"
            />
          </div>
        </div>
      </FormProvider>
    </div>
  );
};

export default PaymentTableFilters;
