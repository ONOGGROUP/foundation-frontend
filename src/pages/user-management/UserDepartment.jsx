
import React, { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";

const UserDepartment = () => {
  const [userTypes, setUserTypes] = useState([
    { id: 1, name: "Volunteer", createdAt: "08-09-2026" },
  ]);

  const [departments, setDepartments] = useState([
    { id: 1, name: "Account", createdAt: "08-09-2026" },
  ]);

  const [modalType, setModalType] = useState("");
  const [inputValue, setInputValue] = useState("");

  const openModal = (type) => {
    setInputValue("");
    setModalType(type);
  };

  const closeModal = () => {
    setModalType("");
    setInputValue("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const value = inputValue.trim();
    if (!value) return;

    const createdAt = new Date().toLocaleDateString("en-GB");

    if (modalType === "userType") {
      setUserTypes((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: value,
          createdAt,
        },
      ]);
    }

    if (modalType === "department") {
      setDepartments((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: value,
          createdAt,
        },
      ]);
    }

    closeModal();
  };

  const deleteUserType = (id) => {
    if (window.confirm("Are you sure you want to delete this user type?")) {
      setUserTypes((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const deleteDepartment = (id) => {
    if (window.confirm("Are you sure you want to delete this department?")) {
      setDepartments((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const Table = ({ title, data, onDelete }) => (
    <div className="min-w-0 overflow-x-auto">
      <table className="w-full min-w-[420px] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-white">
            <th className="border border-slate-300 px-3 py-4 font-bold">
              S.N.
            </th>
            <th className="border border-slate-300 px-3 py-4 font-bold">
              {title}
            </th>
            <th className="border border-slate-300 px-3 py-4 font-bold">
              Created At
            </th>
            <th className="border border-slate-300 px-3 py-4 font-bold">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((item, index) => (
              <tr
                key={item.id}
                className="odd:bg-[#F1F1F1] even:bg-white hover:bg-blue-50"
              >
                <td className="border border-slate-200 px-3 py-3">
                  {index + 1}
                </td>
                <td className="border border-slate-200 px-3 py-3">
                  {item.name}
                </td>
                <td className="whitespace-nowrap border border-slate-200 px-3 py-3">
                  {item.createdAt}
                </td>
                <td className="border border-slate-200 px-3 py-3">
                  <button
                    onClick={() => onDelete(item.id)}
                    className="inline-flex items-center gap-1 rounded bg-[#DC3545] px-3 py-2 text-xs font-medium text-white hover:bg-red-700"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="4"
                className="border border-slate-200 bg-[#F1F1F1] px-3 py-6 text-center"
              >
                No data available in table
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F6F9] p-3 sm:p-4 lg:p-5">
      {/* Breadcrumb */}
      <div className="mb-7 flex items-center gap-2 text-sm">
        <span className="cursor-pointer text-blue-600">Home</span>
        <span className="text-slate-400">/</span>
        <span className="text-slate-600">User Department</span>
      </div>

      {/* Main Card */}
      <div className="rounded-md border border-[#28A745] bg-white p-4 shadow-sm sm:p-5">
        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-100 pb-4">
          <button
            onClick={() => openModal("userType")}
            className="inline-flex items-center gap-2 rounded bg-[#FFC107] px-4 py-2.5 text-sm font-medium text-slate-900 hover:bg-yellow-500"
          >
            <Plus size={17} />
            Create User Type
          </button>

          <button
            onClick={() => openModal("department")}
            className="inline-flex items-center gap-2 rounded bg-[#17A2B8] px-4 py-2.5 text-sm font-medium text-white hover:bg-cyan-700"
          >
            <Plus size={17} />
            Create Department
          </button>
        </div>

        {/* Two Tables */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Table
            title="User Type"
            data={userTypes}
            onDelete={deleteUserType}
          />

          <Table
            title="Department"
            data={departments}
            onDelete={deleteDepartment}
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-10 flex flex-col gap-2 border-t border-slate-200 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Copyright © 2026{" "}
          <span className="font-semibold text-blue-600">
            Nirmala Foundation
          </span>
          . All rights reserved.
        </p>
        <p>
          Powered By: <span className="text-blue-600">NET XPERIA</span>
        </p>
      </footer>

      {/* Create Modal */}
      {modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md overflow-hidden rounded-lg bg-white shadow-xl">
            <div className="flex items-center justify-between bg-[#087CF0] px-5 py-4">
              <h2 className="text-lg font-semibold text-white">
                {modalType === "userType"
                  ? "Create User Type"
                  : "Create Department"}
              </h2>

              <button
                onClick={closeModal}
                className="text-white hover:text-slate-200"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  {modalType === "userType" ? "User Type" : "Department"} Name
                  <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  autoFocus
                  required
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={
                    modalType === "userType"
                      ? "Enter user type"
                      : "Enter department name"
                  }
                  className="h-11 w-full rounded border border-slate-300 px-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded bg-slate-500 px-4 py-2 text-sm text-white hover:bg-slate-600"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded bg-[#28A745] px-5 py-2 text-sm text-white hover:bg-green-700"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDepartment;
