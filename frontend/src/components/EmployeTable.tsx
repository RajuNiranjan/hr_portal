import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  useGetEmployeesQuery,
  useDeleteEmployeeMutation,
} from "../redux/features/employe/employeApi";
import type { Employee } from "../redux/types/employe";
import toast from "react-hot-toast";

export const EmployeeTable: React.FC = () => {
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const limit = 5;

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    const delay = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(delay);
  }, [search]);

  const { data, isLoading, isFetching } = useGetEmployeesQuery({
    page,
    limit,
    search: debouncedSearch,
    role: roleFilter,
    status: statusFilter,
  });

  const [deleteEmployee] = useDeleteEmployeeMutation();
  const [showModal, setShowModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );

  const employees = data?.employees ?? [];
  const totalPages = data?.totalPages ?? 1;

  const memoizedEmployees = useMemo(() => employees, [employees]);

  const user = { name: "John Admin", role: "Admin" };
  const hasPermission = (action: "create" | "update" | "delete") => {
    if (user.role === "Admin") return true;
    if (user.role === "Editor" && action !== "delete") return true;
    return false;
  };

  const handleEdit = (employee: Employee) => {
    if (!hasPermission("update")) {
      toast.error("You do not have permission to edit employees");
      return;
    }
    navigate(`/employees/${employee._id}/edit`, { state: { employee } });
  };

  const handleDelete = (employee: Employee) => {
    if (!hasPermission("delete")) {
      toast.error("You do not have permission to delete employees");
      return;
    }
    setSelectedEmployee(employee);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    if (selectedEmployee) {
      try {
        await deleteEmployee(selectedEmployee._id!).unwrap();
        toast.success(`Employee ${selectedEmployee.name} deleted successfully`);
      } catch {
        toast.error("Failed to delete employee");
      }
    }
    setShowModal(false);
    setSelectedEmployee(null);
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "Admin":
        return "bg-red-100 text-red-700";
      case "Editor":
        return "bg-yellow-100 text-yellow-700";
      case "Viewer":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (isLoading || isFetching) {
    return <p className="text-center py-10">Loading employees...</p>;
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6 border">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold mb-1">
              Welcome back, {user.name}!
            </h2>
            <p className="text-sm text-gray-500">
              Role:{" "}
              <span
                className={`inline-block px-2 py-1 text-xs rounded-md ${getRoleBadge(
                  user.role
                )}`}
              >
                {user.role}
              </span>
            </p>
          </div>
          {hasPermission("create") && (
            <button
              onClick={() => navigate("/employees/new")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium"
            >
              + Add Employee
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 bg-white border rounded-lg p-4 shadow">
        <input
          type="text"
          placeholder="Search by name or email..."
          autoFocus
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="border rounded-md px-3 py-2 text-sm flex-1 min-w-[200px]"
        />
        <select
          value={roleFilter}
          onChange={(e) => {
            setRoleFilter(e.target.value);
            setPage(1);
          }}
          className="border rounded-md px-3 py-2 text-sm"
        >
          <option value="">All Roles</option>
          <option value="Admin">Admin</option>
          <option value="Editor">Editor</option>
          <option value="Viewer">Viewer</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="border rounded-md px-3 py-2 text-sm"
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Employee Table */}
      <div className="bg-white rounded-lg shadow border overflow-hidden">
        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold">Employee Management</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3 border-b">Name</th>
                <th className="p-3 border-b">Email</th>
                <th className="p-3 border-b">Role</th>
                <th className="p-3 border-b">Company</th>
                <th className="p-3 border-b">Status</th>
                <th className="p-3 border-b">Skills</th>
                <th className="p-3 border-b text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {memoizedEmployees.map((emp) => (
                <tr key={emp._id} className="hover:bg-gray-50">
                  <td className="p-3 border-b">
                    <div>
                      <div className="font-medium">{emp.name}</div>
                      <div className="text-xs text-gray-500">
                        @{emp.username}
                      </div>
                    </div>
                  </td>
                  <td className="p-3 border-b">{emp.email}</td>
                  <td className="p-3 border-b">
                    <span
                      className={`px-2 py-1 text-xs rounded-md ${getRoleBadge(
                        emp.role
                      )}`}
                    >
                      {emp.role}
                    </span>
                  </td>
                  <td className="p-3 border-b">{emp.company?.name}</td>
                  <td className="p-3 border-b">
                    <span
                      className={`px-2 py-1 text-xs rounded-md ${
                        emp.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {emp.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="p-3 border-b">
                    <div className="flex flex-wrap gap-1">
                      {emp.skills.slice(0, 2).map((s, i) => (
                        <span
                          key={i}
                          className="bg-blue-100 text-blue-700 px-2 py-0.5 text-xs rounded"
                        >
                          {s}
                        </span>
                      ))}
                      {emp.skills.length > 2 && (
                        <span className="text-xs text-gray-500">
                          +{emp.skills.length - 2}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-3 border-b text-right">
                    <div className="flex justify-end gap-2">
                      {hasPermission("update") && (
                        <button
                          onClick={() => handleEdit(emp)}
                          className="px-3 py-1 text-xs bg-gray-200 rounded hover:bg-gray-300"
                        >
                          Edit
                        </button>
                      )}
                      {hasPermission("delete") && (
                        <button
                          onClick={() => handleDelete(emp)}
                          className="px-3 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex justify-end items-center gap-3 p-4 border-t text-sm">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Prev
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm">
            <h3 className="text-lg font-semibold mb-3">Confirm Delete</h3>
            <p className="text-sm text-gray-600 mb-4">
              Are you sure you want to delete{" "}
              <strong>{selectedEmployee?.name}</strong>? This action cannot be
              undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
