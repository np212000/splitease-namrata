
/**
 * Calculate who should pay whom to settle group expenses.
 *
 * @param {string[]} members - Group member names.
 * @param {Array} expenses - Group expenses with amount and paidBy.
 * @returns {Array} List of settlement payments.
 */
function calculateSettlements(members, expenses) {
  if (!Array.isArray(members) || members.length === 0) {
    return [];
  }

  if (!Array.isArray(expenses) || expenses.length === 0) {
    return [];
  }

  // Store all balances in paise (integer cents)
  // to avoid floating-point calculation problems.
  const balances = {};

  members.forEach((member) => {
    balances[member] = 0;
  });

  let totalAmount = 0;

  // Calculate how much each member has paid.
  expenses.forEach((expense) => {
    const amount = Number(expense.amount);
    const paidBy = expense.paidBy;

    if (
      Number.isFinite(amount) &&
      amount > 0 &&
      Object.prototype.hasOwnProperty.call(balances, paidBy)
    ) {
      const amountInCents = Math.round(amount * 100);

      balances[paidBy] += amountInCents;
      totalAmount += amountInCents;
    }
  });

  // Calculate the equal share for each member.
  const share = Math.round(totalAmount / members.length);

  // Calculate each member's final balance.
  const debtors = [];
  const creditors = [];

  members.forEach((member) => {
    const balance = balances[member] - share;

    if (balance < 0) {
      debtors.push({
        name: member,
        amount: Math.abs(balance),
      });
    } else if (balance > 0) {
      creditors.push({
        name: member,
        amount: balance,
      });
    }
  });

  const payments = [];

  // Match the biggest debtor with the biggest creditor.
  while (debtors.length > 0 && creditors.length > 0) {
    debtors.sort((a, b) => b.amount - a.amount);
    creditors.sort((a, b) => b.amount - a.amount);

    const debtor = debtors[0];
    const creditor = creditors[0];

    const paymentAmount = Math.min(
      debtor.amount,
      creditor.amount
    );

    if (paymentAmount < 1) {
      break;
    }

    payments.push({
      from: debtor.name,
      to: creditor.name,
      amount: Number((paymentAmount / 100).toFixed(2)),
    });

    debtor.amount -= paymentAmount;
    creditor.amount -= paymentAmount;

    if (debtor.amount === 0) {
      debtors.shift();
    }

    if (creditor.amount === 0) {
      creditors.shift();
    }
  }

  return payments;
}

module.exports = { calculateSettlements };
