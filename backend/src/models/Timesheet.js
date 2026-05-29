const mongoose = require("mongoose");

const timesheetSchema =
  new mongoose.Schema(
    {
      employee: {
        type: String,
        required: true,
      },

      project: {
        type: String,
        required: true,
      },

      date: {
        type: Date,
        required: true,
      },

      hours: {
        type: Number,
        required: true,
      },

      task: {
        type: String,
      },

      status: {
        type: String,

        enum: [
          "Pending",
          "Approved",
          "Rejected",
        ],

        default: "Pending",
      },
    },

    {
      timestamps: true,
    }
  );

module.exports = mongoose.model(
  "Timesheet",
  timesheetSchema
);