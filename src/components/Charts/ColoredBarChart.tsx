// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList } from 'recharts';

// interface ChartProps {
//   data: any[];
//   dataKey?: string;
//   color?: string;
//   height?: number;
//   yTicks?: number[];
//   showGrid?: boolean;
//   showTooltip?: boolean;
//   showLabel?: boolean;
//   gradientId?: string;
// }

// const ColoredBarChart: React.FC<ChartProps> = ({
//   data,
//   dataKey = 'value',
//   color = 'hsl(var(--primary))',
//   height = 300,
//   yTicks = [5, 10, 20, 30, 40, 60, 80, 100],
//   showGrid = true,
//   showTooltip = true,
//   showLabel = true,
//   gradientId = 'barGradient',
// }) => {
//   return (
//     <ResponsiveContainer width="100%" height={height}>
//       <BarChart
//         data={data}
//         margin={{
//           top: 10,
//           right: 0,
//           left: -10,
//           bottom: 0,
//         }}
//       >
//         {/* gradient for bar fill */}
//         <defs>
//           <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
//             <stop offset="5%" stopColor={color} stopOpacity={1} />
//             <stop offset="95%" stopColor={color} stopOpacity={0.4} />
//           </linearGradient>
//         </defs>

//         {showGrid && <CartesianGrid strokeDasharray="3 3" />}
//         <XAxis dataKey="name" />
//         <YAxis ticks={yTicks} domain={[0, 100]} tickFormatter={(value) => `${value}%`} />

//         {/* Custom Tooltip without background */}
//         {showTooltip && (
//           <Tooltip
//             formatter={(value: number) => `${value}%`}
//             contentStyle={{
//               backgroundColor: 'transparent',
//               border: 'none',
//               boxShadow: 'none',
//             }}
//             cursor={{ fill: 'transparent' }}
//           />
//         )}

//         <Bar dataKey={dataKey} fill={`url(#${gradientId})`}>
//           {showLabel && <LabelList dataKey={dataKey} position="top" fill="#333" formatter={(value: number) => `${value}%`} />}
//         </Bar>
//       </BarChart>
//     </ResponsiveContainer>
//   );
// };

// export default ColoredBarChart;
import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList } from 'recharts';

interface ChartProps {
  data: any[];
  dataKey?: string;
  color?: string;
  height?: number;
  yTicks?: number[];
  showGrid?: boolean;
  showTooltip?: boolean;
  showLabel?: boolean;
  gradientId?: string;
}

const ColoredBarChart: React.FC<ChartProps> = ({
  data,
  dataKey = 'value',
  color = 'hsl(var(--primary))',
  height = 300,
  yTicks = [5, 10, 20, 30, 40, 60, 80, 100],
  showGrid = true,
  showTooltip = true,
  showLabel = true,
  gradientId = 'barGradient',
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 640);
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  // Custom X tick
  const renderCustomXTick = ({ x, y, payload }: any) => (
    <text x={x} y={y} dy={4} textAnchor="middle" fill="#FDFDFE" fontSize={isMobile ? 10 : 12}>
      {payload.value}
    </text>
  );

  // Custom Y tick
  const renderCustomYTick = ({ x, y, payload }: any) => {
    const value = payload.value;
    return (
      <text x={x} y={y} dy={4} textAnchor="end" fill={yTicks.includes(value) ? '#FDFDFE' : '#999'} fontSize={isMobile ? 10 : 12}>
        {value}%
      </text>
    );
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data}
        margin={{
          top: 10,
          right: isMobile ? 10 : 0,
          left: isMobile ? 0 : 0,
          bottom: 0,
        }}
      >
        {/* gradient for bar fill */}
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={1} />
            <stop offset="95%" stopColor={color} stopOpacity={0.4} />
          </linearGradient>
        </defs>

        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#555" />}

        <XAxis dataKey="name" tick={renderCustomXTick} />
        <YAxis ticks={yTicks} width={isMobile ? 30 : 40} tick={renderCustomYTick} domain={[0, 100]} />

        {showTooltip && (
          <Tooltip
            formatter={(value: number) => `${value}%`}
            contentStyle={{
              backgroundColor: 'transparent',
              border: 'none',
              boxShadow: 'none',
            }}
            cursor={{ fill: 'transparent' }}
          />
        )}

        <Bar dataKey={dataKey} fill={`url(#${gradientId})`}>
          {showLabel && <LabelList dataKey={dataKey} position="top" fill="#FDFDFE" fontSize={isMobile ? 10 : 12} formatter={(value: number) => `${value}%`} />}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ColoredBarChart;
