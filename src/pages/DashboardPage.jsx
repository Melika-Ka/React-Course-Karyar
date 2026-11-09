import { getMonthlySummary } from '../utils/monthlySummary';
import MonthlyTrendChart from '../components/MonthlyTrendChart';
import './DashboardPage.css';
import { TransactionContext } from '../context/TransactionContext';
import { useContext, useMemo, useState } from 'react';
import { getTransactionMonth } from '../utils/transactionDate';
import IncomeExpenseChart from '../components/IncomeExpenseChart';
export default function DashboardPage() {
  const { transactions } = useContext(TransactionContext);
  const [selectedMonth, setSelectedMonth] = useState('all');

  const availableMonths = [
    ...new Set(
      transactions
        .map((transaction) => getTransactionMonth(transaction.date))
        .filter((month) => month !== null),
    ),
  ]
    .sort()
    .reverse();

  const activeMonth = availableMonths.includes(selectedMonth)
    ? selectedMonth
    : 'all';

  const filteredTransactions =
    activeMonth === 'all'
      ? transactions
      : transactions.filter(
          (transaction) =>
            getTransactionMonth(transaction.date) === activeMonth,
        );
  const totalIncome = filteredTransactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((total, transaction) => total + transaction.amount, 0);

  const totalExpense = filteredTransactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((total, transaction) => total + transaction.amount, 0);

  const balance = totalIncome - totalExpense;
  const monthlySummary = useMemo(
    () => getMonthlySummary(transactions),
    [transactions],
  );
  return (
    <section className="dashboard-page">
      <header className="dashboard-heading">
        <h1>داشبورد</h1>
        <p>
          {activeMonth === 'all'
            ? 'خلاصهٔ تمام تراکنش‌های ثبت‌شده'
            : 'خلاصهٔ تراکنش‌های ماه انتخاب‌شده'}
        </p>{' '}
      </header>
      <div className="dashboard-filter">
        <label htmlFor="dashboard-month">بازهٔ گزارش</label>

        <select
          id="dashboard-month"
          value={activeMonth}
          onChange={(event) => setSelectedMonth(event.target.value)}
        >
          <option value="all">همهٔ زمان‌ها</option>

          {availableMonths.map((month) => (
            <option key={month} value={month}>
              {month.replace(/[0-9]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)])}
            </option>
          ))}
        </select>
      </div>
      {transactions.length === 0 ? (
        <div className="dashboard-empty" role="status">
          برای نمایش آمار، ابتدا یک تراکنش ثبت کن.
        </div>
      ) : (
        <dl className="dashboard-summary">
          <div className="summary-card summary-card--income">
            <dt>مجموع درآمدها</dt>
            <dd>
              <bdi>{totalIncome.toLocaleString('fa-IR')}</bdi>
              <span className="summary-unit">تومان</span>
            </dd>
          </div>

          <div className="summary-card summary-card--expense">
            <dt>مجموع هزینه‌ها</dt>
            <dd>
              <bdi>{totalExpense.toLocaleString('fa-IR')}</bdi>
              <span className="summary-unit">تومان</span>
            </dd>
          </div>

          <div
            className={`summary-card ${
              balance < 0 ? 'summary-card--negative' : 'summary-card--balance'
            }`}
          >
            <dt>تراز</dt>
            <dd>
              <bdi dir="ltr">{balance.toLocaleString('fa-IR')}</bdi>
              <span className="summary-unit">تومان</span>
            </dd>
            <p className="summary-note">
              {balance < 0
                ? 'هزینه‌ها از درآمدها بیشتر است.'
                : balance > 0
                  ? 'درآمدها از هزینه‌ها بیشتر است.'
                  : 'درآمد و هزینه برابر است.'}
            </p>
          </div>
        </dl>
      )}
      {transactions.length > 0 && (
        <section
          className="dashboard-chart-panel"
          aria-labelledby="income-expense-chart-title"
        >
          <h2 id="income-expense-chart-title">مقایسهٔ درآمد و هزینه</h2>

          <IncomeExpenseChart income={totalIncome} expense={totalExpense} />
        </section>
      )}
      {transactions.length > 0 && (
        <section
          className="dashboard-chart-panel"
          aria-labelledby="monthly-trend-title"
        >
          <h2 id="monthly-trend-title">روند ماهانه</h2>

          <p className="monthly-trend-description">
            درآمد، هزینه و تراز همهٔ ماه‌های دارای تراکنش؛ مستقل از بازهٔ
            انتخاب‌شدهٔ بالا
          </p>

          <MonthlyTrendChart data={monthlySummary} />
        </section>
      )}
    </section>
  );
}
