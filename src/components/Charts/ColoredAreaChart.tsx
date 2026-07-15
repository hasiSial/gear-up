// import { AreaChart, Area, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

// interface ChartProps {
//   data: any[];
//   dataKey?: string;
//   color?: string;
//   height?: number;
//   yTicks?: number[];
//   showGrid?: boolean;
//   showTooltip?: boolean;
//   gradientId?: string;
// }

// const ColoredAreaChart: React.FC<ChartProps> = ({
//   data,
//   dataKey = 'value',
//   color = 'hsl(var(--primary))',
//   height = 250,
//   yTicks = [10, 20, 30, 40, 50, 60, 70, 80],
//   showGrid = true,
//   showTooltip = true,
//   gradientId = 'areaGradient',
// }) => {
//   return (
//     <ResponsiveContainer width="100%" height={height}>
//       <AreaChart
//         data={data}
//         margin={{
//           top: 10,
//           right: 20,
//           left: -20,
//           bottom: 0,
//         }}
//       >
//         <defs>
//           <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
//             <stop offset="5%" stopColor={color} stopOpacity={0.4} />
//             <stop offset="95%" stopColor={color} stopOpacity={0} />
//           </linearGradient>
//         </defs>

//         {showGrid && <CartesianGrid strokeDasharray="3 3" />}
//         <XAxis dataKey="name" interval={0} />
//         <YAxis ticks={yTicks} tickFormatter={(value) => `$${value}`} />
//         {showTooltip && <Tooltip formatter={(value: number) => `$${value}`} />}

//         <Area type="monotone" dataKey={dataKey} stroke={color} fillOpacity={1} fill={`url(#${gradientId})`} />
//       </AreaChart>
//     </ResponsiveContainer>
//   );
// };

// export default ColoredAreaChart;
import { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ChartData {
  name: string;
  value: number;
}

interface ChartProps {
  data: any[];
  dataKey?: string;
  color?: string;
  height?: number;
  yTicks?: number[];
  showGrid?: boolean;
  showTooltip?: boolean;
  gradientId?: string;
}

const ColoredAreaChart: React.FC<ChartProps> = ({
  data,
  dataKey = 'value',
  color = 'hsl(var(--primary))',
  height = 250,
  // yTicks = [10, 20, 30, 40, 50, 60, 70, 80],
  yTicks = [0, 40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440, 480],

  showGrid = true,
  showTooltip = true,
  gradientId = 'areaGradient',
}) => {
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen width
  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 640);
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart
        data={data}
        margin={{
          top: 10,
          right: isMobile ? 10 : 20,
          left: isMobile ? -10 : -5,
          bottom: 0,
        }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.4} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>

        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#444" />}

        {/* X Axis with custom tick */}
        <XAxis
          dataKey="name"
          interval={isMobile ? 'preserveStartEnd' : 0}
          tick={({ x, y, payload }) => (
            <text x={x} y={y} dy={4} textAnchor="middle" fill="#FDFDFE" fontSize={isMobile ? 10 : 12}>
              {payload.value}
            </text>
          )}
        />

        {/* Y Axis with custom tick */}
        <YAxis
          ticks={yTicks}
          width={isMobile ? 30 : 40}
          tick={({ x, y, payload }) => (
            <text x={x} y={y} dy={4} textAnchor="end" fill="#FDFDFE" fontSize={isMobile ? 10 : 12}>
              {payload.value}
            </text>
          )}
        />

        {showTooltip && <Tooltip formatter={(value: number) => `$${value}`} />}

        {/* Area */}
        <Area type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} fillOpacity={1} fill={`url(#${gradientId})`} />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default ColoredAreaChart;
