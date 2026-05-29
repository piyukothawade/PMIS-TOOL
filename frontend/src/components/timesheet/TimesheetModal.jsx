import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function TimesheetModal({
  setOpen,
  fetchTimesheets,
  selectedTimesheet,
}) {
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    employee: "",
    project: "",
    date: "",
    hours: "",
    task: "",
    status: "Pending",
  });

  // FETCH DATA
  useEffect(() => {
    fetchEmployees();
    fetchProjects();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/employees");
      const data = await res.json();
      setEmployees(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchProjects = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/projects");
      const data = await res.json();
      setProjects(data);
    } catch (error) {
      console.log(error);
    }
  };

  // EDIT MODE
  useEffect(() => {
    if (selectedTimesheet) {
      setFormData({
        ...selectedTimesheet,
        date: selectedTimesheet.date?.split("T")[0],
      });
    }
  }, [selectedTimesheet]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    // clear error when user types
    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  // ✅ VALIDATION
  const validate = () => {
    const newErrors = {};

    if (!formData.employee) {
      newErrors.employee = "Please select employee";
    }

    if (!formData.project) {
      newErrors.project = "Please select project";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    if (!formData.hours || formData.hours <= 0) {
      newErrors.hours = "Hours must be greater than 0";
    }

    if (!formData.task.trim()) {
      newErrors.task = "Task description is required";
    } else if (formData.task.length < 5) {
      newErrors.task = "Task must be at least 5 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    // ❌ stop if invalid
    if (!validate()) return;

    try {
      if (selectedTimesheet) {
        await fetch(
          `http://localhost:5000/api/timesheet/${selectedTimesheet._id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          }
        );

        toast.success("Timesheet updated successfully");
      } else {
        await fetch("http://localhost:5000/api/timesheet", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        toast.success("Timesheet added successfully");
      }

      fetchTimesheets();
      setOpen(false);
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  const inputClass =
    "w-full border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:ring-4 focus:ring-indigo-100";

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-xl rounded-3xl p-6 shadow-2xl">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {selectedTimesheet ? "Edit Timesheet" : "Add Timesheet"}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Track employee work hours
            </p>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="w-10 h-10 rounded-xl hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* EMPLOYEE */}
          <div>
            <select
              name="employee"
              value={formData.employee}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select Employee</option>
              {employees.map((emp) => (
                <option key={emp._id} value={emp.name}>
                  {emp.name}
                </option>
              ))}
            </select>
            {errors.employee && (
              <p className="text-red-500 text-sm mt-1">
                {errors.employee}
              </p>
            )}
          </div>

          {/* PROJECT */}
          <div>
            <select
              name="project"
              value={formData.project}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select Project</option>
              {projects.map((project) => (
                <option key={project._id} value={project.title}>
                  {project.title}
                </option>
              ))}
            </select>
            {errors.project && (
              <p className="text-red-500 text-sm mt-1">
                {errors.project}
              </p>
            )}
          </div>

          {/* DATE */}
          <div>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={inputClass}
            />
            {errors.date && (
              <p className="text-red-500 text-sm mt-1">
                {errors.date}
              </p>
            )}
          </div>

          {/* HOURS */}
          <div>
            <input
              type="number"
              name="hours"
              placeholder="Hours Worked"
              value={formData.hours}
              onChange={handleChange}
              className={inputClass}
              min="1"
            />
            {errors.hours && (
              <p className="text-red-500 text-sm mt-1">
                {errors.hours}
              </p>
            )}
          </div>

          {/* TASK */}
          <div>
            <textarea
              rows="4"
              name="task"
              placeholder="Task Description"
              value={formData.task}
              onChange={handleChange}
              className={inputClass}
            />
            {errors.task && (
              <p className="text-red-500 text-sm mt-1">
                {errors.task}
              </p>
            )}
          </div>

          {/* STATUS */}
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-2xl font-medium shadow-md transition"
          >
            {selectedTimesheet ? "Update Timesheet" : "Add Timesheet"}
          </button>
        </form>
      </div>
    </div>
  );
}