const router =
  require("express").Router();

const {
  createTimesheet,
  getTimesheets,
  updateTimesheet,
  deleteTimesheet,
} = require(
  "../controllers/timesheetController"
);

router.post("/", createTimesheet);

router.get("/", getTimesheets);

router.put("/:id", updateTimesheet);

router.delete("/:id", deleteTimesheet);

module.exports = router;