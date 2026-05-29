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

import TimesheetModal from "../components/timesheet/TimesheetModal";

export default function Timesheet() {
  const [timesheets, setTimesheets] =
    useState([]);

  const [open, setOpen] =
    useState(false);

  const [selectedTimesheet,
    setSelectedTimesheet] =
    useState(null);

  const [deleteId, setDeleteId] =
    useState(null);

  useEffect(() => {
    fetchTimesheets();
  }, []);

  const fetchTimesheets = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/timesheet"
      );

      const data = await res.json();

      setTimesheets(data);

    } catch (error) {
      console.log(error);
    }
  };

  // DELETE
  const handleDelete = async () => {
    try {
      await fetch(
        `http://localhost:5000/api/timesheet/${deleteId}`,
        {
          method: "DELETE",
        }
      );

      toast.success(
        "Timesheet deleted successfully"
      );

      setDeleteId(null);

      fetchTimesheets();

    } catch (error) {
      toast.error(
        "Failed to delete entry"
      );
    }
  };

  // EDIT
  const handleEdit = (item) => {
    setSelectedTimesheet(item);

    setOpen(true);
  };

  // ADD
  const handleAdd = () => {
    setSelectedTimesheet(null);

    setOpen(true);
  };

  const columns = [
    "Employee",
    "Project",
    "Date",
    "Hours",
    "Status",
    "Actions",
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-600";

      case "Pending":
        return "bg-yellow-100 text-yellow-600";

      case "Rejected":
        return "bg-red-100 text-red-600";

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
                Timesheets
              </h1>

              <p className="text-gray-500 mt-1">
                Track employee work hours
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

              Add Entry
            </button>
          </div>

          {/* Table */}
          <Table
            columns={columns}
            data={timesheets}
            renderRow={(item) => (
              <tr
                key={item._id}
                className="
                  hover:bg-gray-50
                  transition
                "
              >

                <td className="px-6 py-5">
                  {item.employee}
                </td>

                <td className="px-6 py-5">
                  {item.project}
                </td>

                <td className="px-6 py-5">
                  {new Date(
                    item.date
                  ).toLocaleDateString()}
                </td>

                <td className="px-6 py-5">
                  {item.hours} hrs
                </td>

                <td className="px-6 py-5">

                  <span
                    className={`
                      px-3 py-1
                      rounded-full
                      text-xs
                      font-medium
                      ${getStatusColor(
                        item.status
                      )}
                    `}
                  >
                    {item.status}
                  </span>

                </td>

                <td className="px-6 py-5">

                  <div className="flex gap-3">

                    <button
                      onClick={() =>
                        handleEdit(item)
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
                        setDeleteId(item._id)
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
          <TimesheetModal
            setOpen={setOpen}
            fetchTimesheets={
              fetchTimesheets
            }
            selectedTimesheet={
              selectedTimesheet
            }
          />
        )}

        {/* Confirm */}
        {deleteId && (
          <ConfirmModal
            title="Delete Entry"
            message="Are you sure you want to delete this timesheet entry?"
            onConfirm={handleDelete}
            onCancel={() =>
              setDeleteId(null)
            }
          />
        )}

      </div>
    </div>
  );
}