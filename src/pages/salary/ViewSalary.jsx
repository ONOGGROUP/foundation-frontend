
import React, { useMemo, useState } from "react";

const ViewSalary = () => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // API se data aane par is array ko replace kar sakte hain
  const salaryData = [];

  const pageSize = 10;

  const filteredData = useMemo(() => {
    return salaryData.filter((item) =>
      Object.values(item).some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [salaryData, search]);

  const totalPages = Math.ceil(filteredData.length / pageSize);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const columns = [
    "S.N",
    "Emp Name",
    "Designation",
    "Mobile Number",
    "Bank Details",
    "Month",
    "Year",
    "Amount",
    "Invoice",
    "Salary Slip",
    "Paid On",
    "Status",
    "Pledge Status",
  ];

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">

      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-2 text-sm">
        <span className="text-blue-500">Home</span>
        <span className="text-gray-400">/</span>
        <span className="font-medium text-gray-700">View Salary</span>
      </div>

      {/* Main Card */}
      <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">

        {/* Header */}
        <div className="flex justify-end border-b border-gray-200 p-4">
          <button
            onClick={() => alert("Pay Salary")}
            className="rounded bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Pay Salary
          </button>
        </div>

        {/* Table Controls */}
        <div className="flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center">

          <div className="flex flex-wrap gap-1">
            {["Copy", "CSV", "Excel", "PDF", "Print", "Column visibility"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => alert(`${item} feature will be connected`)}
                  className="bg-[#6c757d] px-4 py-2 text-sm text-white hover:bg-gray-700"
                >
                  {item}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-700">Search:</label>
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search..."
              className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 md:w-48"
            />
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto px-5">
          <table className="w-full min-w-[1400px] border-collapse text-sm">
            <thead>
              <tr className="bg-white">
                {columns.map((column) => (
                  <th
                    key={column}
                    className="border border-gray-300 px-3 py-4 text-left font-semibold text-gray-800"
                  >
                    {column}
                    <span className="ml-2 text-gray-400">↕</span>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((item, index) => (
                  <tr
                    key={item.id || index}
                    className="odd:bg-gray-100 even:bg-white hover:bg-blue-50"
                  >
                    <td className="border border-gray-200 px-3 py-4">
                      {(currentPage - 1) * pageSize + index + 1}
                    </td>
                    {columns.slice(1).map((column) => (
                      <td
                        key={column}
                        className="border border-gray-200 px-3 py-4"
                      >
                        {item[column] || "-"}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="border border-gray-200 bg-gray-100 px-4 py-6 text-center text-gray-700"
                  >
                    No data available in table
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center">
          <p className="text-sm text-gray-600">
            Showing{" "}
            {filteredData.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}{" "}
            to {Math.min(currentPage * pageSize, filteredData.length)} of{" "}
            {filteredData.length} entries
          </p>

          <div className="flex items-center">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="rounded-l border border-gray-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="border-y border-gray-300 px-4 py-2 text-sm">
              {currentPage}
            </span>

            <button
              disabled={currentPage >= totalPages || totalPages === 0}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="rounded-r border border-gray-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ViewSalary;
