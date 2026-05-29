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

import EmployeeModal from "../components/employee/EmployeeModal";

export default function Employees() {
  const [employees, setEmployees] = useState([]);

  const [open, setOpen] = useState(false);

  const [selectedEmployee, setSelectedEmployee] =
    useState(null);

  const [deleteEmployeeId, setDeleteEmployeeId] =
    useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/employees"
      );

      const data = await res.json();

      setEmployees(data);

    } catch (error) {
      console.log(error);
    }
  };

  // DELETE
  const handleDelete = async () => {
    try {
      await fetch(
        `http://localhost:5000/api/employees/${deleteEmployeeId}`,
        {
          method: "DELETE",
        }
      );

      toast.success(
        "Employee deleted successfully"
      );

      setDeleteEmployeeId(null);

      fetchEmployees();

    } catch (error) {
      toast.error(
        "Failed to delete employee"
      );
    }
  };

  // EDIT
  const handleEdit = (employee) => {
    setSelectedEmployee(employee);

    setOpen(true);
  };

  // ADD
  const handleAdd = () => {
    setSelectedEmployee(null);

    setOpen(true);
  };

  const columns = [
    "Employee",
    "Role",
    "Department",
    "Actions",
  ];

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
                Employees
              </h1>

              <p className="text-gray-500 mt-1">
                Manage all employees in your organization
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

              Add Employee
            </button>
          </div>

          {/* Table */}
          <Table
            columns={columns}
            data={employees}
            renderRow={(employee) => (
              <tr
                key={employee._id}
                className="
                  hover:bg-gray-50
                  transition
                "
              >

                {/* Employee */}
                <td className="px-6 py-5">

                  <div className="flex items-center gap-4">

                    <div
                      className="
                        w-12 h-12
                        rounded-2xl
                        bg-indigo-100
                        text-indigo-600
                        font-bold
                        flex items-center justify-center
                      "
                    >
                      {employee.name?.charAt(0)}
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {employee.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {employee.email}
                      </p>
                    </div>

                  </div>
                </td>

                {/* Role */}
                <td className="px-6 py-5">
                  <span
                    className="
                      bg-indigo-100
                      text-indigo-600
                      px-3 py-1
                      rounded-full
                      text-xs
                      font-medium
                    "
                  >
                    {employee.role}
                  </span>
                </td>

                {/* Department */}
                <td className="px-6 py-5 text-gray-600">
                  {employee.department}
                </td>

                {/* Actions */}
                <td className="px-6 py-5">

                  <div className="flex items-center gap-3">

                    <button
                      onClick={() =>
                        handleEdit(employee)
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
                        setDeleteEmployeeId(
                          employee._id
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

        {/* Add/Edit Modal */}
        {open && (
          <EmployeeModal
            setOpen={setOpen}
            fetchEmployees={fetchEmployees}
            selectedEmployee={selectedEmployee}
          />
        )}

        {/* Delete Confirm */}
        {deleteEmployeeId && (
          <ConfirmModal
            title="Delete Employee"
            message="Are you sure you want to delete this employee? This action cannot be undone."
            onConfirm={handleDelete}
            onCancel={() =>
              setDeleteEmployeeId(null)
            }
          />
        )}

      </div>
    </div>
  );
}