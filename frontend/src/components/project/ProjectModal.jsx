import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ProjectModal({
  setOpen,
  fetchProjects,
  selectedProject,
}) {
  const [formData, setFormData] = useState({
    title: "",
    client: "",
    status: "Pending",
    deadline: "",
    teamSize: 1,
    description: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (selectedProject) {
      setFormData({
        ...selectedProject,
        deadline: selectedProject.deadline
          ? selectedProject.deadline.split("T")[0]
          : "",
      });
    }
  }, [selectedProject]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    // clear error on change
    setErrors({
      ...errors,
      [name]: "",
    });
  };

  // ✅ VALIDATION FUNCTION
  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Project title is required";
    }

    if (!formData.client.trim()) {
      newErrors.client = "Client name is required";
    }

    if (!formData.deadline) {
      newErrors.deadline = "Deadline is required";
    }

    if (!formData.teamSize || formData.teamSize < 1) {
      newErrors.teamSize = "Team size must be at least 1";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    } else if (formData.description.length < 10) {
      newErrors.description =
        "Description must be at least 10 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ❌ stop API call if invalid
    if (!validate()) return;

    try {
      // UPDATE
      if (selectedProject) {
        await fetch(
          `http://localhost:5000/api/projects/${selectedProject._id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
          }
        );

        toast.success("Project updated successfully");
      }
      // CREATE
      else {
        await fetch("http://localhost:5000/api/projects", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        toast.success("Project added successfully");
      }

      fetchProjects();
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

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {selectedProject ? "Edit Project" : "Add Project"}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage project details
            </p>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="w-10 h-10 rounded-xl hover:bg-gray-100 flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* TITLE */}
          <div>
            <input
              type="text"
              name="title"
              placeholder="Project Title"
              value={formData.title}
              onChange={handleChange}
              className={inputClass}
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">
                {errors.title}
              </p>
            )}
          </div>

          {/* CLIENT */}
          <div>
            <input
              type="text"
              name="client"
              placeholder="Client Name"
              value={formData.client}
              onChange={handleChange}
              className={inputClass}
            />
            {errors.client && (
              <p className="text-red-500 text-sm mt-1">
                {errors.client}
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
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
          </select>

          {/* DEADLINE */}
          <div>
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              className={inputClass}
            />
            {errors.deadline && (
              <p className="text-red-500 text-sm mt-1">
                {errors.deadline}
              </p>
            )}
          </div>

          {/* TEAM SIZE */}
          <div>
            <input
              type="number"
              name="teamSize"
              placeholder="Team Size"
              value={formData.teamSize}
              onChange={handleChange}
              className={inputClass}
              min="1"
            />
            {errors.teamSize && (
              <p className="text-red-500 text-sm mt-1">
                {errors.teamSize}
              </p>
            )}
          </div>

          {/* DESCRIPTION */}
          <div>
            <textarea
              name="description"
              placeholder="Project Description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              className={inputClass}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description}
              </p>
            )}
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-2xl font-medium shadow-md transition"
          >
            {selectedProject ? "Update Project" : "Add Project"}
          </button>
        </form>
      </div>
    </div>
  );
}