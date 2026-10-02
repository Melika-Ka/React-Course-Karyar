import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AddTransactionForm from './AddTransactionForm';

describe('AddTransactionForm', () => {
  it('با انصراف، فرم را بدون ثبت تراکنش می‌بندد', async () => {
    const user = userEvent.setup();

    const onClose = vi.fn();
    const onSubmitTransaction = vi.fn();

    render(
      <AddTransactionForm
        onClose={onClose}
        onSubmitTransaction={onSubmitTransaction}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'انصراف' }));

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onSubmitTransaction).not.toHaveBeenCalled();
  });
});
