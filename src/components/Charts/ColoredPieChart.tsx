import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface PieData {
  name: string;
  value: number;
  color: string; // now we expect color inside data
}

interface PieChartProps {
  data: PieData[];
  height?: number;
  innerRadius?: number;
  outerRadius?: number;
  showLabel?: boolean;
}

const RADIAN = Math.PI / 180;

const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-(midAngle ?? 0) * RADIAN);
  const y = cy + radius * Math.sin(-(midAngle ?? 0) * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const ColoredPieChart: React.FC<PieChartProps> = ({
  data,
  height = 250,
  innerRadius = 50,
  outerRadius = 100,
  showLabel = false, // keep % inside slices optional
}) => {
  // total for percentage calculation
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="w-full flex flex-col items-center">
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            dataKey="value"
            labelLine={false}
            label={showLabel ? renderCustomizedLabel : false}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${entry.name}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* Custom legend */}
      <div className="mt-4 flex flex-wrap justify-center gap-4">
        {data.map((entry) => {
          const percent = ((entry.value / total) * 100).toFixed(0);
          return (
            <div key={entry.name} className="flex items-center space-x-2">
              <span className="inline-block w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></span>
              <span className="text-sm font-medium">
                {entry.name}: {percent}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ColoredPieChart;
