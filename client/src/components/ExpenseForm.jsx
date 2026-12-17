
import { useEffect, useState } from "react";

function ExpenseForm({ members, onAddExpense }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (members.length > 0 && !members.includes(paidBy)) {
      setPaidBy(members[0]);
    }
  }, [members, paidBy]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (members.length < 2) {
      setError("This group needs at least 2 members.");
      return;
    }

    if (!description.trim()) {
      setError("Please enter an expense description.");
      return;
    }

    const numericAmount = Number(amount);

    if (!amount || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    if (!members.includes(paidBy)) {
      setError("Please select a valid group member.");
      return;
    }

    setSaving(true);

    try {
      const success = await onAddExpense({
        description: description.trim(),
        amount: numericAmount,
        paidBy,
      });

      if (success) {
        setDescription("");
        setAmount("");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="app-card">
      <h4 className="section-heading">
        <i className="bi bi-plus-circle-fill section-icon expense-icon"></i>
        Add New Expense
      </h4>

      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Expense Description</label>
            <input
              type="text"
              className="form-control custom-input"
              placeholder="e.g. Hotel booking"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Amount (₹)</label>
            <input
              type="number"
              className="form-control custom-input"
              placeholder="Enter amount"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Paid By</label>
            <select
              className="form-select custom-input"
              value={paidBy}
              onChange={(event) => setPaidBy(event.target.value)}
            >
              {members.map((member) => (
                <option key={member} value={member}>
                  {member}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="alert alert-danger py-2">{error}</div>
        )}

        <button
          type="submit"
          className="btn submit-expense-btn"
          disabled={saving || members.length < 2}
        >
          {saving ? "Adding..." : "Add Expense"}
        </button>
      </form>
    </section>
  );
}

export default ExpenseForm;
