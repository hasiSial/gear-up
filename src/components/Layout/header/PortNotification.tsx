import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { notificationTabs } from '@/Utils/Data';

const PortNotification = () => {
  return (
    <div className="rounded-2xl w-[440px] absolute right-0 mt-2 bg-text-950 border border-text-500 shadow z-50">
      {/* header */}
      <div className="flex items-center justify-between p-4">
        <p className="text-textLight-25 text-2xl font-medium">Notifications</p>
        <span className="cursor-pointer text-primary-800 text-sm font-medium">Mark all as read</span>
      </div>

      <Tabs defaultValue="all" className="p-0 px-4 w-full flex justify-between bg-transparent shadow-none">
        <TabsList className="bg-transparent shadow-none border-b border-text-500 w-full">
          {notificationTabs.map((item) => (
            <TabsTrigger
              key={item.value}
              value={item.value ?? ''}
              className={cn(
                'bg-transparent text-text-25 font-medium text-sm rounded-none px-3 py-2 transition-colors',
                'border-b-2 border-transparent',
                'data-[state=active]:text-primary data-[state=active]:border-primary data-[state=active]:bg-transparent',
              )}
              // Uncomment if you want to handle tab changes manually
              // onClick={() => handleFilterChange(item.value)}
            >
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <span className="my-4 flex items-center justify-center cursor-pointer text-textLight-25 text-sm font-medium">No Notification Yet!</span>
    </div>
  );
};

export default PortNotification;
