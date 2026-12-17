
const mongoose = require("mongoose");

const groupSchema = new mongoose.Schema(
  {
    // Group name
    name: {
      type: String,
      required: [true, "Group name is required"],
      trim: true,
    },

    // User who created and owns this group
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Names of people in the group
    members: {
      type: [
        {
          type: String,
          trim: true,
        },
      ],
      required: true,
      validate: {
        validator: function (members) {
          return members.length >= 2 && members.length <= 6;
        },
        message: "A group must have between 2 and 6 members.",
      },
    },
  },
  { timestamps: true }
);

const Group = mongoose.model("Group", groupSchema);

module.exports = Group;
