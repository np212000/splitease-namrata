
import { useState } from "react";

import Navbar from "./components/Navbar";
import GroupSetup from "./components/GroupSetup";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

import "./App.css";

function App() {
  const [groupName, setGroupName] = useState("Goa Adventure 2026");
  const [members, setMembers] = useState(["You", "Rahul", "Priya"]);
  const [expenses, setExpenses] = useState([]);

  function handleAddMember(name) {
    setMembers((previousMembers) => [...previousMembers, name]);
  }

  function handleAddExpense(expense) {
    setExpenses((previousExpenses) => [
      expense,
      ...previousExpenses,
    ]);
  }

  // Delete an expense using its unique ID.
  function handleDeleteExpense(expenseId) {
    setExpenses((previousExpenses) =>
      previousExpenses.filter((expense) => expense.id !== expenseId)
    );
  }

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="container main-container">
        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-label">
              <i className="bi bi-compass me-2"></i>
              YOUR TRIP. YOUR CREW. YOUR EXPENSES.
            </span>

            <h1>
              Trips are better
              <span> together.</span>
            </h1>

            <p>
              Every journey creates memories. Split the expenses,
              not the fun.
            </p>
          </div>

          <div className="hero-decoration">
            <i className="bi bi-airplane-engines"></i>
          </div>
        </section>

        <div className="row g-4">
          <div className="col-lg-5">
            <GroupSetup
              groupName={groupName}
              setGroupName={setGroupName}
              members={members}
              onAddMember={handleAddMember}
            />
          </div>

          <div className="col-lg-7">
            <ExpenseForm
              members={members}
              onAddExpense={handleAddExpense}
            />

            <ExpenseList
              expenses={expenses}
              members={members}
              onDeleteExpense={handleDeleteExpense}
            />
          </div>
        </div>

        <footer className="app-footer">
          <div>
            <i className="bi bi-airplane-fill me-2"></i>
            SplitEasy
          </div>

          <p>Travel together. Spend smarter. Stay friends.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
