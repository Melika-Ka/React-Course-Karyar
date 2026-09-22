import './TransactionCards.css';

export default function TransactionCards({ transactions }) {
  return (
    <ul className="transaction-cards" aria-labelledby="transactions-title">
      {transactions.map((transaction) => (
        <li className="transaction-mobile-card" key={transaction.id}>
          <div className="transaction-mobile-top">
            <bdi className="transaction-mobile-date" dir="ltr">
              {transaction.date}
            </bdi>

            <span
              className={`transaction-mobile-amount ${
                transaction.type === 'income'
                  ? 'amount-income'
                  : 'amount-expense'
              }`}
            >
              <bdi dir="ltr">
                {transaction.type === 'income' ? '+' : '-'}
                {transaction.amount.toLocaleString('fa-IR')}
              </bdi>{' '}
              تومان
            </span>
          </div>

          <p className="transaction-mobile-description">
            {transaction.description}
          </p>
        </li>
      ))}
    </ul>
  );
}
