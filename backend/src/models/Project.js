const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    client: {
      type: String,
      required: true,
    },

    status: {
      type: String,

      enum: [
        "Pending",
        "Active",
        "Completed",
      ],

      default: "Pending",
    },

    deadline: {
      type: Date,
    },

    teamSize: {
      type: Number,
      default: 1,
    },

    description: {
      type: String,
    },
  },

  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Project",
  projectSchema
);