import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export default function IncomeExpenseChart({ income, expense }) {
  const chartData = [
    {
      name: 'بازهٔ انتخاب‌شده',
      income,
      expense,
    },
  ];

  if (income === 0 && expense === 0) {
    return (
      <p className="dashboard-chart-empty">
        برای این بازه مبلغی برای نمایش وجود ندارد.
      </p>
    );
  }

  return (
    <div className="dashboard-chart" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 16, right: 16, bottom: 8, left: 8 }}
          barGap={16}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis dataKey="name" tick={{ fontSize: 12 }} />

          <YAxis
            width={80}
            tick={{ fontSize: 12 }}
            tickFormatter={(value) =>
              Number(value).toLocaleString('fa-IR', {
                notation: 'compact',
              })
            }
          />

          <Tooltip
            formatter={(value) =>
              `${Number(value).toLocaleString('fa-IR')} تومان`
            }
            contentStyle={{
              direction: 'rtl',
              textAlign: 'right',
            }}
          />

          <Legend />

          <Bar
            dataKey="income"
            name="درآمد"
            fill="#00865a"
            radius={[6, 6, 0, 0]}
            maxBarSize={72}
          />

          <Bar
            dataKey="expense"
            name="هزینه"
            fill="#d62f45"
            radius={[6, 6, 0, 0]}
            maxBarSize={72}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
