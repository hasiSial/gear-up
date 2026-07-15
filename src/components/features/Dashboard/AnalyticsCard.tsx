import ValueSkeleton from '@/Common/Components/ValueSkeleton';
import { Avatar } from '@/components/ui/avatar';
import { useEffect, useState, type FC } from 'react';
import SVG from 'react-inlinesvg';

interface Props {
  icon?: string;
  title: string;
  value: string;
  change?: string;
  date?: string;
  loading?: boolean;
}

const AnalyticsCard: FC<Props> = ({ icon, title, value, change, date, loading = false }) => {
  const [count, setCount] = useState(0);

  const targetValue = Number(value) || 0;

  const formatNumber = (num: number) => {
    return num.toLocaleString('en-IN');
  };

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      if (elapsed < duration) {
        const progress = Math.min(elapsed / duration, 1);
        setCount(Math.floor(progress * targetValue));
        requestAnimationFrame(animate);
      } else {
        setCount(targetValue);
      }
    };

    requestAnimationFrame(animate);
  }, [targetValue]);
  return (
    <div className="card-hover cursor-pointer border rounded-xl p-4 md:p-6 border-text-500 bg-text-950">
      {icon && (
        <Avatar className="w-[44px] h-[44px] rounded-[12px] bg-primary/15 flex justify-center items-center">
          <SVG src={icon} className="text-transparent" />
        </Avatar>
      )}
      <div className="mt-5 flex gap-2 items-center justify-between">
        <h2 className="text-paragraph">{title}</h2>
        {loading ? (
          <ValueSkeleton />
        ) : (
          <h2 className="text-heading">
            {title === 'Total Revenue' ? '$ ' : ''}
            {formatNumber(count)}
          </h2>
        )}
      </div>
    </div>
  );
};

export default AnalyticsCard;
