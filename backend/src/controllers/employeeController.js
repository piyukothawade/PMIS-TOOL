const Employee = require("../models/Employee");


// CREATE
exports.createEmployee = async (req, res) => {
  const emp = await Employee.create(req.body);

  res.json(emp);
};


// GET ALL
exports.getEmployees = async (req, res) => {
  const employees = await Employee.find();

  res.json(employees);
};


// UPDATE
exports.updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(employee);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// DELETE
exports.deleteEmployee = async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);

    res.json({
      message: "Employee deleted",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};