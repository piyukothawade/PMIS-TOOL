const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./src/routes/authRoutes"));
app.use("/api/employees", require("./src/routes/employeeRoutes"));
app.use("/api/projects", require("./src/routes/projectRoutes"));
app.use("/api/timesheet", require("./src/routes/timeRoutes"));
// app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/dashboard",require("./src/routes/dashboardRoutes")
);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});