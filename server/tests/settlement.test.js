
const test = require("node:test");
const assert = require("node:assert/strict");

const {
  calculateSettlements,
} = require("../utils/settlementUtils");

// Test 1: Three people
test("Three people: calculate correct payments", () => {
  const members = ["Aman", "Riya", "Karan"];

  const expenses = [
    { paidBy: "Aman", amount: 900 },
    { paidBy: "Riya", amount: 300 },
  ];

  const result = calculateSettlements(members, expenses);

  assert.deepEqual(result, [
    { from: "Karan", to: "Aman", amount: 400 },
    { from: "Riya", to: "Aman", amount: 100 },
  ]);
});

// Test 2: Four people

// Test 2: Four people
test("Four people: calculate three payments", () => {
  const members = ["A", "B", "C", "D"];

  const expenses = [
    { paidBy: "A", amount: 1000 },
    { paidBy: "B", amount: 600 },
  ];

  const result = calculateSettlements(members, expenses);

  assert.equal(result.length, 3);

  const totalPayments = result.reduce(
    (total, payment) => total + payment.amount,
    0
  );

  assert.equal(totalPayments, 800);
});


// Test 3: Everyone paid equally
test("Already even: no payments required", () => {
  const members = ["A", "B", "C"];

  const expenses = [
    { paidBy: "A", amount: 300 },
    { paidBy: "B", amount: 300 },
    { paidBy: "C", amount: 300 },
  ];

  const result = calculateSettlements(members, expenses);

  assert.deepEqual(result, []);
});

// Test 4: No expenses
test("No expenses: return an empty payment list", () => {
  const members = ["A", "B", "C"];

  const result = calculateSettlements(members, []);

  assert.deepEqual(result, []);
});
