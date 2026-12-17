
import React, { useMemo, useState } from "react";

const initialEmployees = [
  { id: 1, empId: "NIR5674626", name: "Garima Manral", mobile: "8839406746", department: "Volunteer", salarySet: false, pledge: false },
  { id: 2, empId: "NIR5674770", name: "Ritik Kumar", mobile: "9630303030", department: "Volunteer", salarySet: false, pledge: false },
  { id: 3, empId: "NIR6116031", name: "Suneel Kumar chandel", mobile: "8839406746", department: "Volunteer", salarySet: false, pledge: false },
  { id: 4, empId: "NIR6116161", name: "Garima Manral", mobile: "8839406746", department: "Volunteer", salarySet: false, pledge: false },
  { id: 5, empId: "NIR6116658", name: "Garima Manral", mobile: "8839406746", department: "Volunteer", salarySet: false, pledge: false },
  { id: 6, empId: "NIR6116974", name: "Garima Manral", mobile: "8839406746", department: "Volunteer", salarySet: false, pledge: false },
  { id: 7, empId: "NIR6117178", name: "Suneel Kumar chandel", mobile: "8839406746", department: "Volunteer", salarySet: false, pledge: false },
  { id: 8, empId: "NIR6117344", name: "Suneel Kumar chandel", mobile: "8839406746", department: "Volunteer", salarySet: false, pledge: false },
  { id: 9, empId: "NIR6117558", name: "Garima Manral", mobile: "8839406746", department: "Volunteer", salarySet: false, pledge: false },
  { id: 10, empId: "NIR6118741", name: "Amit chandel", mobile: "8839406746", department: "Volunteer", salarySet: false, pledge: false },
  { id: 11, empId: "NIR6119471", name: "Suneel Kumar chandel", mobile: "8839406746", department: "Volunteer", salarySet: false, pledge: false },
  { id: 12, empId: "NIR6119649", name: "Garima Manral", mobile: "8839406746", department: "Volunteer", salarySet: false, pledge: false },
  { id: 13, empId: "NIR6120272", name: "Garima Manral", mobile: "8839406746", department: "Volunteer", salarySet: false, pledge: false },
  { id: 14, empId: "NIR6121641", name: "Sajid", mobile: "8839406746", department: "Volunteer", salarySet: false, pledge: false },
  { id: 15, empId: "NIR6122284", name: "Rajkumar", mobile: "8839406746", department: "Volunteer", salarySet: false, pledge: false },
];

export default function AddSalary() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const pageSize = 10;

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) =>
      `${employee.empId} ${employee.name} ${employee.mobile} ${employee.department}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [employees, search]);

  const totalPages = Math.ceil(filteredEmployees.length / pageSize);
  const currentPage = Math.min(page, Math.max(totalPages, 1));

  const visibleEmployees = filteredEmployees.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const openSalaryModal = (employee) => {
    setSelectedEmployee(employee);
    setShowModal(true);
  };

  const saveSalary = (event) => {
    event.preventDefault();

    setEmployees((prev) =>
      prev.map((employee) =>
        employee.id === selectedEmployee.id
          ? { ...employee, salarySet: true }
          : employee
      )
    );

    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">
      {/* Page Heading */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-normal text-gray-700">
          Salary Management
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-500">Home</span> / Add Salary
        </div>
      </div>

      {/* Main Card */}
      <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
        <div className="border-b-2 border-green-600 px-5 py-4">
          <h2 className="text-base font-medium text-gray-700">Add Salary</h2>
        </div>

        <div className="p-5">
          {/* Table Toolbar */}
          <div className="mb-2 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap overflow-hidden rounded">
              {["Copy", "CSV", "Excel", "PDF", "Print", "Column visibility"].map(
                (item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      if (item === "Copy") {
                        navigator.clipboard?.writeText(
                          filteredEmployees
                            .map((e) => `${e.empId}, ${e.name}, ${e.mobile}`)
                            .join("\n")
                        );
                      } else if (item === "Print") {
                        window.print();
                      } else {
                        alert(`${item} export ke liye export library/API integrate karein.`);
                      }
                    }}
                    className="bg-[#6c757d] px-3 py-2 text-sm text-white hover:bg-gray-600"
                  >
                    {item}
                  </button>
                )
              )}
            </div>

            <div className="flex items-center gap-2 text-sm">
              <label htmlFor="salary-search">Search:</label>
              <input
                id="salary-search"
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-44 rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Employee Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-white text-gray-800">
                  {[
                    "S.N",
                    "Emp Id",
                    "Emp Name",
                    "Mobile Number",
                    "Department",
                    "Is Salary Set",
                    "Pledge Status",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="border border-gray-200 px-3 py-4 font-bold"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {visibleEmployees.map((employee, index) => (
                  <tr
                    key={employee.id}
                    className="even:bg-white odd:bg-[#f1f1f1] hover:bg-blue-50"
                  >
                    <td className="border border-gray-200 px-3 py-4">
                      {(currentPage - 1) * pageSize + index + 1}
                    </td>
                    <td className="border border-gray-200 px-3 py-4">
                      {employee.empId}
                    </td>
                    <td className="border border-gray-200 px-3 py-4">
                      {employee.name}
                    </td>
                    <td className="border border-gray-200 px-3 py-4">
                      {employee.mobile}
                    </td>
                    <td className="border border-gray-200 px-3 py-4">
                      {employee.department}
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      {employee.salarySet ? (
                        <span className="rounded bg-green-600 px-2 py-1 text-xs font-semibold text-white">
                          Yes
                        </span>
                      ) : (
                        <>
                          <span className="mr-1 rounded bg-red-500 px-2 py-1 text-xs font-semibold text-white">
                            No
                          </span>
                          <button
                            onClick={() => openSalaryModal(employee)}
                            className="rounded bg-yellow-400 px-2 py-1 text-xs font-semibold text-gray-900 hover:bg-yellow-500"
                          >
                            Add Salary
                          </button>
                        </>
                      )}
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      <span
                        className={`rounded px-2 py-1 text-xs font-semibold text-gray-900 ${
                          employee.pledge ? "bg-green-400" : "bg-yellow-400"
                        }`}
                      >
                        {employee.pledge ? "Yes" : "No"}
                      </span>
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      <div className="flex gap-1">
                        <button
                          onClick={() => {
                            setSelectedEmployee(employee);
                            setShowModal(true);
                          }}
                          className="rounded bg-blue-500 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-600"
                        >
                          ◉ View
                        </button>

                        <button
                          onClick={() => openSalaryModal(employee)}
                          className="rounded bg-green-600 px-3 py-2 text-xs font-semibold text-white hover:bg-green-700"
                        >
                          ✎ Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {visibleEmployees.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="border border-gray-200 py-8 text-center text-gray-500"
                    >
                      No matching records found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-sm text-gray-600">
            <p>
              Showing{" "}
              {filteredEmployees.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}{" "}
              to {Math.min(currentPage * pageSize, filteredEmployees.length)} of{" "}
              {filteredEmployees.length} entries
            </p>

            <div className="flex">
              <button
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-l border border-gray-300 px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (number) => (
                  <button
                    key={number}
                    onClick={() => setPage(number)}
                    className={`border-y border-r border-gray-300 px-4 py-2 ${
                      currentPage === number
                        ? "bg-blue-500 text-white"
                        : "bg-white hover:bg-gray-100"
                    }`}
                  >
                    {number}
                  </button>
                )
              )}

              <button
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-r border-y border-r border-gray-300 px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Salary Modal */}
      {showModal && selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-lg bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <h2 className="text-lg font-semibold text-gray-800">
                {selectedEmployee.salarySet ? "View / Edit Salary" : "Add Salary"}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-2xl text-gray-500 hover:text-red-500"
              >
                ×
              </button>
            </div>

            <form onSubmit={saveSalary} className="space-y-4 p-5">
              <div>
                <label className="mb-1 block text-sm font-medium">
                  Employee Name
                </label>
                <input
                  value={selectedEmployee.name}
                  readOnly
                  className="w-full rounded border bg-gray-100 px-3 py-2"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Employee ID
                </label>
                <input
                  value={selectedEmployee.empId}
                  readOnly
                  className="w-full rounded border bg-gray-100 px-3 py-2"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Monthly Salary
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  placeholder="Enter monthly salary"
                  className="w-full rounded border px-3 py-2 outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded bg-gray-500 px-4 py-2 text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                >
                  Save Salary
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
