const Employee = require("../models/Employee");
const Project = require("../models/Project");
const Timesheet = require("../models/Timesheet");

exports.getDashboardStats = async (req, res) => {
  try {
    const totalEmployees =
      await Employee.countDocuments();

    const totalProjects =
      await Project.countDocuments();

    const activeProjects =
      await Project.countDocuments({
        status: "Active",
      });

    const timesheets =
      await Timesheet.find();

    const totalHours =
      timesheets.reduce(
        (acc, item) =>
          acc + Number(item.hours || 0),
        0
      );

    res.json({
      totalEmployees,
      totalProjects,
      activeProjects,
      totalHours,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};