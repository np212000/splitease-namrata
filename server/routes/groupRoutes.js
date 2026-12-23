
const express = require("express");
const mongoose = require("mongoose");

const Group = require("../models/Group");
const Expense = require("../models/Expense");
const authMiddleware = require("../middleware/authMiddleware");
const {calculateSettlements} = require("../utils/settlementUtils");

const router = express.Router();

// Check whether the logged-in user owns this group.
const findUserGroup = async (groupId, userId) => {
  if (!mongoose.Types.ObjectId.isValid(groupId)) {
    return null;
  }

  return Group.findOne({
    _id: groupId,
    owner: userId,
  });
};

// GET /api/groups
// Get only the logged-in user's groups.
router.get("/", authMiddleware, async (req, res) => {
  try {
    const groups = await Group.find({
      owner: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: groups.length,
      groups,
    });
  } catch (error) {
    console.error("Get groups error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch groups.",
    });
  }
});

// POST /api/groups
// Create a new group.
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { name, members } = req.body;

    if (typeof name !== "string" || !name.trim() ||
        !Array.isArray(members)) {
      return res.status(400).json({
        success: false,
        message: "Group name and members are required.",
      });
    }

    const cleanedMembers = members
      .filter((member) => typeof member === "string")
      .map((member) => member.trim())
      .filter((member) => member.length > 0);

    const uniqueMembers = [
      ...new Set(cleanedMembers.map((member) => member.toLowerCase())),
    ];

    if (uniqueMembers.length !== cleanedMembers.length) {
      return res.status(400).json({
        success: false,
        message: "Duplicate member names are not allowed.",
      });
    }

    if (cleanedMembers.length < 2 || cleanedMembers.length > 6) {
      return res.status(400).json({
        success: false,
        message: "A group must have between 2 and 6 members.",
      });
    }

    const group = await Group.create({
      name: name.trim(),
      owner: req.user._id,
      members: cleanedMembers,
    });

    return res.status(201).json({
      success: true,
      message: "Group created successfully.",
      group,
    });
  } catch (error) {
    console.error("Create group error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create group.",
    });
  }
});

// DELETE /api/groups/:id
// Delete a group and all its expenses.
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const group = await findUserGroup(req.params.id, req.user._id);

    if (!group) {
      return res.status(404).json({
        success: false,
        message: "Group not found.",
      });
    }

    await Expense.deleteMany({ group: group._id });
    await Group.findByIdAndDelete(group._id);

    return res.status(200).json({
      success: true,
      message: "Group and its expenses deleted successfully.",
    });
  } catch (error) {
    console.error("Delete group error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete group.",
    });
  }
});


// GET /api/groups/:id/settlements
// Calculate balances and suggested payments for an owned group.
router.get("/:id/settlements", authMiddleware, async (req, res) => {
  try {
    const group = await findUserGroup(req.params.id, req.user._id);

    if (!group) {
      return res.status(404).json({
        success: false,
        message: "Group not found.",
      });
    }

    const expenses = await Expense.find({
      group: group._id,
    }).sort({ date: -1 });

    const total = expenses.reduce(
      (sum, expense) => sum + Math.round(Number(expense.amount) * 100),
      0
    ) / 100;

    const share = Number((total / group.members.length).toFixed(2));

    // Calculate how much each member paid.
    const paidAmounts = {};

    group.members.forEach((member) => {
      paidAmounts[member] = 0;
    });

    expenses.forEach((expense) => {
      if (Object.prototype.hasOwnProperty.call(paidAmounts, expense.paidBy)) {
        paidAmounts[expense.paidBy] += Math.round(
          Number(expense.amount) * 100
        );
      }
    });

    // Positive balance = receives money.
    // Negative balance = owes money.
    const balances = group.members.map((member) => {
      const balance =
        paidAmounts[member] - Math.round(total * 100 / group.members.length);

      return {
        member,
        paid: Number((paidAmounts[member] / 100).toFixed(2)),
        share,
        balance: Number((balance / 100).toFixed(2)),
      };
    });

    const payments = calculateSettlements(
      group.members,
      expenses
    );

    return res.status(200).json({
      success: true,
      data: {
        total: Number(total.toFixed(2)),
        share,
        balances,
        payments,
      },
    });
  } catch (error) {
    console.error("Get settlements error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to calculate settlements.",
    });
  }
});


// GET /api/groups/:id/expenses
// Get expenses belonging to an owned group.
router.get("/:id/expenses", authMiddleware, async (req, res) => {
  try {
    const group = await findUserGroup(req.params.id, req.user._id);

    if (!group) {
      return res.status(404).json({
        success: false,
        message: "Group not found.",
      });
    }

    const expenses = await Expense.find({
      group: group._id,
    }).sort({ date: -1 });

    return res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses,
    });
  } catch (error) {
    console.error("Get expenses error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch expenses.",
    });
  }
});

// POST /api/groups/:id/expenses
// Add an expense to an owned group.
router.post("/:id/expenses", authMiddleware, async (req, res) => {
  try {
    const group = await findUserGroup(req.params.id, req.user._id);

    if (!group) {
      return res.status(404).json({
        success: false,
        message: "Group not found.",
      });
    }

    const { description, amount, paidBy } = req.body;

    if (typeof description !== "string" || !description.trim()) {
      return res.status(400).json({
        success: false,
        message: "Expense description is required.",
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
        message: "Amount must be greater than zero.",
      });
    }

    if (typeof paidBy !== "string" ||
        !group.members.some(
          (member) => member.toLowerCase() === paidBy.trim().toLowerCase()
        )) {
      return res.status(400).json({
        success: false,
        message: "Payer must be a member of this group.",
      });
    }

    const expense = await Expense.create({
      description: description.trim(),
      amount: Number(amount),
      paidBy: group.members.find(
        (member) => member.toLowerCase() === paidBy.trim().toLowerCase()
      ),
      group: group._id,
    });

    return res.status(201).json({
      success: true,
      message: "Expense added successfully.",
      data: expense,
    });
  } catch (error) {
    console.error("Add expense error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to add expense.",
    });
  }
});

// PUT /api/groups/:id/expenses/:expenseId
// Update an expense belonging to an owned group.
router.put("/:id/expenses/:expenseId", authMiddleware, async (req, res) => {
  try {
    const group = await findUserGroup(req.params.id, req.user._id);

    if (!group) {
      return res.status(404).json({
        success: false,
        message: "Group not found.",
      });
    }

    const { expenseId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(expenseId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid expense ID.",
      });
    }

    const expense = await Expense.findOne({
      _id: expenseId,
      group: group._id,
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found.",
      });
    }

    const { description, amount, paidBy } = req.body;

    if (description !== undefined) {
      if (typeof description !== "string" || !description.trim()) {
        return res.status(400).json({
          success: false,
          message: "Expense description cannot be empty.",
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
          message: "Amount must be greater than zero.",
        });
      }

      expense.amount = Number(amount);
    }

    if (paidBy !== undefined) {
      if (
        typeof paidBy !== "string" ||
        !group.members.some(
          (member) => member.toLowerCase() === paidBy.trim().toLowerCase()
        )
      ) {
        return res.status(400).json({
          success: false,
          message: "Payer must be a member of this group.",
        });
      }

      expense.paidBy = group.members.find(
        (member) => member.toLowerCase() === paidBy.trim().toLowerCase()
      );
    }

    await expense.save();

    return res.status(200).json({
      success: true,
      message: "Expense updated successfully.",
      data: expense,
    });
  } catch (error) {
    console.error("Update expense error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update expense.",
    });
  }
});

// DELETE /api/groups/:id/expenses/:expenseId
// Delete an expense belonging to an owned group.
router.delete("/:id/expenses/:expenseId", authMiddleware, async (req, res) => {
  try {
    const group = await findUserGroup(req.params.id, req.user._id);

    if (!group) {
      return res.status(404).json({
        success: false,
        message: "Group not found.",
      });
    }

    const { expenseId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(expenseId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid expense ID.",
      });
    }

    const expense = await Expense.findOneAndDelete({
      _id: expenseId,
      group: group._id,
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Expense deleted successfully.",
    });
  } catch (error) {
    console.error("Delete expense error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete expense.",
    });
  }
});

module.exports = router;
