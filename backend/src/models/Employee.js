const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  role: {
    type: String,
    required: true,
  },

  department: {
    type: String,
    required: true,
  },

  phone: {
    type: String,
  },
});

module.exports = mongoose.model(
  "Employee",
  employeeSchema
);