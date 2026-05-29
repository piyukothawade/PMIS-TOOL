import { useEffect, useState } from "react";

import {
  Pencil,
  Trash2,
  Plus,
} from "lucide-react";

import toast from "react-hot-toast";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

import Table from "../components/ui/Table";
import ConfirmModal from "../components/ui/ConfirmModal";

import ProjectModal from "../components/project/ProjectModal";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  const [open, setOpen] = useState(false);

  const [selectedProject, setSelectedProject] =
    useState(null);

  const [deleteProjectId, setDeleteProjectId] =
    useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/projects"
      );

      const data = await res.json();

      setProjects(data);

    } catch (error) {
      console.log(error);
    }
  };

  // DELETE
  const handleDelete = async () => {
    try {
      await fetch(
        `http://localhost:5000/api/projects/${deleteProjectId}`,
        {
          method: "DELETE",
        }
      );

      toast.success(
        "Project deleted successfully"
      );

      setDeleteProjectId(null);

      fetchProjects();

    } catch (error) {
      toast.error(
        "Failed to delete project"
      );
    }
  };

  // EDIT
  const handleEdit = (project) => {
    setSelectedProject(project);

    setOpen(true);
  };

  // ADD
  const handleAdd = () => {
    setSelectedProject(null);

    setOpen(true);
  };

  const columns = [
    "Project",
    "Client",
    "Status",
    "Deadline",
    "Team Size",
    "Actions",
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-600";

      case "Pending":
        return "bg-yellow-100 text-yellow-600";

      case "Completed":
        return "bg-blue-100 text-blue-600";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100">

      <Sidebar />

      <div className="flex-1 overflow-y-auto">

        <Navbar />

        <div className="p-6">

          {/* Header */}
          <div
            className="
              flex flex-col md:flex-row
              md:items-center
              md:justify-between
              gap-4
              mb-6
            "
          >
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Projects
              </h1>

              <p className="text-gray-500 mt-1">
                Manage all organization projects
              </p>
            </div>

            <button
              onClick={handleAdd}
              className="
                flex items-center gap-2
                bg-indigo-600
                hover:bg-indigo-700
                text-white
                px-5 py-3
                rounded-2xl
                shadow-md
                transition
              "
            >
              <Plus size={18} />

              Add Project
            </button>
          </div>

          {/* Table */}
          <Table
            columns={columns}
            data={projects}
            renderRow={(project) => (
              <tr
                key={project._id}
                className="
                  hover:bg-gray-50
                  transition
                "
              >

                {/* Project */}
                <td className="px-6 py-5">

                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {project.title}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {project.description}
                    </p>
                  </div>

                </td>

                {/* Client */}
                <td className="px-6 py-5 text-gray-600">
                  {project.client}
                </td>

                {/* Status */}
                <td className="px-6 py-5">

                  <span
                    className={`
                      px-3 py-1
                      rounded-full
                      text-xs
                      font-medium
                      ${getStatusColor(
                        project.status
                      )}
                    `}
                  >
                    {project.status}
                  </span>

                </td>

                {/* Deadline */}
                <td className="px-6 py-5 text-gray-600">

                  {project.deadline
                    ? new Date(
                        project.deadline
                      ).toLocaleDateString()
                    : "N/A"}

                </td>

                {/* Team */}
                <td className="px-6 py-5 text-gray-600">
                  {project.teamSize}
                </td>

                {/* Actions */}
                <td className="px-6 py-5">

                  <div className="flex items-center gap-3">

                    <button
                      onClick={() =>
                        handleEdit(project)
                      }
                      className="
                        w-10 h-10
                        rounded-xl
                        bg-blue-100
                        text-blue-600
                        hover:bg-blue-200
                        transition
                        flex items-center justify-center
                      "
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() =>
                        setDeleteProjectId(
                          project._id
                        )
                      }
                      className="
                        w-10 h-10
                        rounded-xl
                        bg-red-100
                        text-red-600
                        hover:bg-red-200
                        transition
                        flex items-center justify-center
                      "
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>
                </td>

              </tr>
            )}
          />
        </div>

        {/* Modal */}
        {open && (
          <ProjectModal
            setOpen={setOpen}
            fetchProjects={fetchProjects}
            selectedProject={selectedProject}
          />
        )}

        {/* Confirm Delete */}
        {deleteProjectId && (
          <ConfirmModal
            title="Delete Project"
            message="Are you sure you want to delete this project?"
            onConfirm={handleDelete}
            onCancel={() =>
              setDeleteProjectId(null)
            }
          />
        )}

      </div>
    </div>
  );
}