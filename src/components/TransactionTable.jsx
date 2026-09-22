import './TransactionTable.css';

export default function TransactionTable({ transactions }) {
  return (
    <section className="transactions-card">
      <h1 id="transactions-title">تراکنش‌ها</h1>

      <div className="table-scroll">
        <table
          className="transactions-table"
          aria-labelledby="transactions-title"
        >
          <thead>
            <tr>
              <th scope="col">تاریخ</th>
              <th scope="col">درآمد (تومان)</th>
              <th scope="col">هزینه (تومان)</th>
              <th scope="col">شرح</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>
                  <bdi dir="ltr">{transaction.date}</bdi>
                </td>

                <td className="amount-income">
                  {transaction.type === 'income' ? (
                    <bdi dir="ltr">
                      +{transaction.amount.toLocaleString('fa-IR')}
                    </bdi>
                  ) : null}
                </td>

                <td className="amount-expense">
                  {transaction.type === 'expense' ? (
                    <bdi dir="ltr">
                      -{transaction.amount.toLocaleString('fa-IR')}
                    </bdi>
                  ) : null}
                </td>

                <td>{transaction.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
