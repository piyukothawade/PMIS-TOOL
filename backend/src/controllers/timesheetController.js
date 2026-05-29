const Timesheet =
  require("../models/Timesheet");


// CREATE
exports.createTimesheet = async (
  req,
  res
) => {
  try {
    const timesheet =
      await Timesheet.create(req.body);

    res.json(timesheet);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET
exports.getTimesheets = async (
  req,
  res
) => {
  try {
    const timesheets =
      await Timesheet.find();

    res.json(timesheets);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// UPDATE
exports.updateTimesheet = async (
  req,
  res
) => {
  try {
    const timesheet =
      await Timesheet.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(timesheet);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// DELETE
exports.deleteTimesheet = async (
  req,
  res
) => {
  try {
    await Timesheet.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "Timesheet deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};