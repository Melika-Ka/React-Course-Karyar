import { getTransactionMonth } from './transactionDate';

export function getMonthlySummary(transactions) {
  const groupedMonths = transactions.reduce((months, transaction) => {
    const month = getTransactionMonth(transaction.date);

    if (month === null) {
      return months;
    }

    if (!months[month]) {
      months[month] = {
        month,
        income: 0,
        expense: 0,
      };
    }

    if (transaction.type === 'income') {
      months[month].income += transaction.amount;
    } else if (transaction.type === 'expense') {
      months[month].expense += transaction.amount;
    }

    return months;
  }, {});

  return Object.values(groupedMonths)
    .sort((first, second) => first.month.localeCompare(second.month))
    .map((item) => ({
      ...item,
      balance: item.income - item.expense,
    }));
}
