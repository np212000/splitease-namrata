
import { useState } from "react";

function ExpenseForm({ members, onAddExpense }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (members.length < 2) {
      setError("Please add at least 2 group members first.");
      return;
    }

    if (!description.trim()) {
      setError("Please enter an expense description.");
      return;
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      setError("Please enter an amount greater than 0.");
      return;
    }

    const selectedPerson = members.some(
      (member) => member._id === paidBy
    );

    if (!paidBy || !selectedPerson) {
      setError("Please select who paid for this expense.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await onAddExpense({
        description: description.trim(),
        amount: Number(amount),
        paidBy,
      });

      setDescription("");
      setAmount("");
      setPaidBy("");
    } catch (error) {
      setError(error.message || "Unable to save this expense.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="app-card expense-form-card">
      <div className="section-heading">
        <div className="section-icon expense-icon">
          <i className="bi bi-wallet2"></i>
        </div>

        <div>
          <span className="section-number">02 - ADD AN EXPENSE</span>
          <h2>What did you spend ?</h2>
          <p>Record your shared travel expense here.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="description" className="form-label">
            Expense Description
          </label>

          <input
            id="description"
            type="text"
            className="form-control custom-input"
            placeholder="e.g. Hotel booking, Dinner, Taxi..."
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              setError("");
            }}
            maxLength={80}
          />
        </div>

        <div className="row g-3">
          <div className="col-md-6">
            <label htmlFor="amount" className="form-label">
              Amount (Rs.)
            </label>

            <div className="input-group">
              <span className="input-group-text currency-symbol">
                Rs.
              </span>

              <input
                id="amount"
                type="number"
                className="form-control custom-input"
                placeholder="0.00"
                value={amount}
                min="0.01"
                step="0.01"
                onChange={(event) => {
                  setAmount(event.target.value);
                  setError("");
                }}
              />
            </div>
          </div>

          <div className="col-md-6">
            <label htmlFor="paidBy" className="form-label">
              Paid By
            </label>

            <select
              id="paidBy"
              className="form-select custom-input"
              value={paidBy}
              onChange={(event) => {
                setPaidBy(event.target.value);
                setError("");
              }}
              disabled={members.length < 2 || saving}
            >
              <option value="">Select Person</option>

              {members.map((member) => (
                <option key={member._id} value={member._id}>
                  {member.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && <p className="error-message mt-3">{error}</p>}

        <button
          type="submit"
          className="btn submit-expense-btn w-100 mt-4"
          disabled={members.length < 2 || saving}
        >
          <i className="bi bi-plus-circle me-2"></i>
          {saving ? "Saving Expense..." : "Add Expense"}
        </button>

        {members.length < 2 && (
          <p className="form-hint text-center mt-2 mb-0">
            Add at least 2 people to your travel group first.
          </p>
        )}
      </form>
    </section>
  );
}

export default ExpenseForm;
