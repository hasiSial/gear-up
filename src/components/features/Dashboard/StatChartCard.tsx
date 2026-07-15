import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Fragment, type FC } from 'react';
import SVG from 'react-inlinesvg';

interface Props {
  icon: string;
  title: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  iconBg?: string;
  iconTextColor?: string;
}

const StatChartCard: FC<Props> = ({ icon, title, actions, children, iconBg, iconTextColor }) => {
  return (
    <div className="border rounded-xl p-4 md:p-6 border-text-500 bg-text-950 gap-8">
      <div className="flex justify-between items-center mb-3">
        <div className="flex gap-2 items-center">
          <Avatar className={`rounded-full ${iconBg ? iconBg : 'bg-primary/15'} w-[44px] h-[44px] rounded-[12px] flex justify-center items-center`}>
            <SVG
              src={icon}
              className={iconTextColor ? iconTextColor : 'text-transparent'}
              preProcessor={(code) => {
                return code.replaceAll(/fill=".*?"/g, 'fill="currentColor"');
              }}
            />
          </Avatar>
          <h2 className="text-cardHeading">{title}</h2>
        </div>
        <div>{actions}</div>
      </div>
      {/* <Separator className="mt-3" /> */}
      <div>{children}</div>
    </div>
  );
};

export default StatChartCard;
