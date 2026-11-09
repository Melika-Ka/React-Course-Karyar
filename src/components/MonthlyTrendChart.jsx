import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

function formatMonth(month) {
  return month.replace(/[0-9]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)]);
}

export default function MonthlyTrendChart({ data }) {
  if (data.length === 0) {
    return (
      <p className="dashboard-chart-empty">
        برای نمایش روند ماهانه، تراکنشی با تاریخ معتبر لازم است.
      </p>
    );
  }

  return (
    <div className="monthly-trend-scroll">
      <div
        className="dashboard-chart"
        style={{ minWidth: Math.max(320, data.length * 110) }}
        dir="ltr"
      >
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 16, right: 24, bottom: 8, left: 8 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis
              dataKey="month"
              tickFormatter={formatMonth}
              tick={{ fontSize: 12 }}
              interval={0}
            />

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
              labelFormatter={formatMonth}
              formatter={(value) =>
                `${Number(value).toLocaleString('fa-IR')} تومان`
              }
              contentStyle={{
                direction: 'rtl',
                textAlign: 'right',
              }}
            />

            <Legend />

            <ReferenceLine y={0} stroke="#667085" />

            <Bar dataKey="income" name="درآمد" fill="#00865a" maxBarSize={32} />

            <Bar
              dataKey="expense"
              name="هزینه"
              fill="#d62f45"
              maxBarSize={32}
            />

            <Line
              dataKey="balance"
              name="تراز"
              stroke="#2037ff"
              strokeWidth={3}
              dot={{ r: 4 }}
              type="linear"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
