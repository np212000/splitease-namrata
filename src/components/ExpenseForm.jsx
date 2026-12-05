import { useState } from "react";

function ExpenceForm({members, onAddExpense})
{
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event)
  {
    event.preventDefault();

    if(members.length < 2)
    {
      setError("Please add at least 2 group members first.");
      return;
    }

    if(!description.trim())
    {
      setError("Please enter an expense description");
      return;
    }

    //Number.isFinite() prevents invalid numeric values.
    //Number(amount) converts the input string into a number.
    if(!Number.isFinite(Number(amount)) || Number(amount) <= 0)
    {
      setError("Please enter an amount greater than 0");
      return;
    }

    if(!paidBy || !members.includes(paidBy))
    {
      setError("Please select who paid for this expense.");
      return;
    }

    // sends the new expense to the parent component.
    onAddExpense({id : crypto.randomUUID(), description : description.trim(),
      amount : Number(amount), paidBy});

      // After submitting, the form clears its fields.
      setDescription("");
      setAmount("");
      setPaidBy("");
      setError("");
  }

  return(
    <section className="app-card expense-form-card">
      <div className="section-heading">

        <div className="section-icon expense-icon"><i className="bi bi-wallet2"></i></div>

        <div>
          <span className="section-number">02 - ADD AN EXPENSE</span>
          <h2>What did you spend ?</h2>
          <p>Record your shared travel expense here.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="description" className="form-label">Expence Description</label>

          <input id = "description" type="text" className="form-control custom-input"
          placeholder="e.g. Hotel booking, Dinner, Taxi..." value={description}
          onChange={(event) => {setDescription(event.target.value); setError("");}}
          maxLength={80}/>
        </div>

        <div className="row g-3">
          <div className="col-md-6">
            <label htmlFor="amount" className="form-label">Amount (Rs.)</label>

            <div className="input-group">
              <span className="input-group-text currency-symbol">Rs.</span>

              <input id = "amount" type="number" className="form-control custom-input"
              placeholder="0.00" value={amount} min="0.01" step = "0.01"
             onChange={(event) => {setAmount(event.target.value); setError("");}}/>
            </div>
          </div>

          <div className="col-md-6">
            <label htmlFor="paidBy" className="form-label">Paid By</label>

            <select id = "paidBy" className="form-select custom-input" value={paidBy}
            onChange={(event) => {setPaidBy(event.target.value); setError("");}}
            disabled = {members.length < 2}>

              <option value="">Select Person</option>

              {/*creates the payer dropdown dynamically.*/}
              {members.map((member)=>(
                <option key={member} value={member}>{member}</option>
              ))}
            </select>
          </div>
        </div>

        {error && <p className="error-message mt-3">{error}</p>}

        <button type="submit" className="btn submit-expense-btn w-100 mt-4"
        disabled = {members.length < 2}>
          <i className="bi bi-plus-circle me-2">Add Expense</i>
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

export default ExpenceForm;

