
const express = require("express");
const mongoose = require("mongoose");

const Expense = require("../models/Expense");
const Person = require("../models/Person");

const router = express.Router();

// GET /api/expenses - Get all expenses
router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.find()
      .populate("paidBy", "name")
      .sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// POST /api/expenses - Add an expense
router.post("/", async (req, res) => {
  try {
    const { description, amount, paidBy } = req.body;

    if (!description || !description.trim()) {
      return res.status(400).json({
        success: false,
        message: "Expense description is required",
      });
    }

    if (
      amount === undefined ||
      amount === null ||
      amount === "" ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Amount must be greater than zero",
      });
    }

    if (!paidBy || !mongoose.Types.ObjectId.isValid(paidBy)) {
      return res.status(400).json({
        success: false,
        message: "A valid payer is required",
      });
    }

    const person = await Person.findById(paidBy);

    if (!person) {
      return res.status(400).json({
        success: false,
        message: "Selected person does not exist",
      });
    }

    const expense = await Expense.create({
      description: description.trim(),
      amount: Number(amount),
      paidBy,
    });

    const populatedExpense = await expense.populate("paidBy", "name");

    res.status(201).json({
      success: true,
      message: "Expense added successfully",
      data: populatedExpense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// PUT /api/expenses/:id - Update an expense
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { description, amount, paidBy } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid expense ID",
      });
    }

    const expense = await Expense.findById(id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    if (description !== undefined) {
      if (typeof description !== "string" || !description.trim()) {
        return res.status(400).json({
          success: false,
          message: "Expense description cannot be empty",
        });
      }

      expense.description = description.trim();
    }

    if (amount !== undefined) {
      if (
        amount === null ||
        amount === "" ||
        !Number.isFinite(Number(amount)) ||
        Number(amount) <= 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Amount must be greater than zero",
        });
      }

      expense.amount = Number(amount);
    }

    if (paidBy !== undefined) {
      if (!mongoose.Types.ObjectId.isValid(paidBy)) {
        return res.status(400).json({
          success: false,
          message: "A valid payer is required",
        });
      }

      const person = await Person.findById(paidBy);

      if (!person) {
        return res.status(400).json({
          success: false,
          message: "Selected person does not exist",
        });
      }

      expense.paidBy = paidBy;
    }

    await expense.save();
    await expense.populate("paidBy", "name");

    res.status(200).json({
      success: true,
      message: "Expense updated successfully",
      data: expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// DELETE /api/expenses/:id - Delete an expense
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid expense ID",
      });
    }

    const expense = await Expense.findByIdAndDelete(id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Expense deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
