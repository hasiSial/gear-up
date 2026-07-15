import { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ChartData {
  name: string;
  value: number;
}

interface Props {
  data: any[];
  color?: string;
  dataKey?: string;
  height?: number;
  yTicks?: number[];
  showGrid?: boolean;
  showTooltip?: boolean;
  gradientId?: string;
}

const ColoredLineChart = ({
  data,
  color = 'hsl(var(--primary))',
  dataKey = 'value',
  height = 250,
  yTicks = [10, 20, 30, 40, 50, 60, 70, 80],
  showGrid = true,
  showTooltip = true,
  gradientId = 'colorGradient',
}: Props) => {
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen width
  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 640); // sm breakpoint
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
          left: isMobile ? -10 : -15,
          bottom: 0,
        }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.2} />
            <stop offset="80%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>

        {showGrid && <CartesianGrid strokeDasharray="3 3" />}
        <XAxis
          dataKey="name"
          interval={isMobile ? 'preserveStartEnd' : 0}
          tick={({ x, y, payload }) => (
            <text x={x} y={y} dy={4} textAnchor="middle" fill={'#FDFDFE'} fontSize={isMobile ? 10 : 12}>
              {payload.value}
            </text>
          )}
        />

        <YAxis
          ticks={yTicks}
          width={isMobile ? 30 : 40}
          tick={({ x, y, payload }) => {
            const value = payload.value;
            return (
              <text x={x} y={y} dy={4} textAnchor="end" fill={'#FDFDFE'} fontSize={isMobile ? 10 : 12}>
                {value}
              </text>
            );
          }}
        />
        {showTooltip && <Tooltip />}
        <Area type="linear" strokeWidth={2} dataKey={dataKey} stroke={color} fillOpacity={1} fill={`url(#${gradientId})`} />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default ColoredLineChart;
