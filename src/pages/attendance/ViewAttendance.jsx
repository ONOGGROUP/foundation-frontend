
import React, { useState } from "react";

const ViewAttendance = () => {
  const today = new Date();

  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [appliedFilter, setAppliedFilter] = useState({
    month: today.getMonth(),
    year: today.getFullYear(),
  });
  const [search, setSearch] = useState("");

  const months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December",
  ];

  const daysInMonth = new Date(
    appliedFilter.year,
    appliedFilter.month + 1,
    0
  ).getDate();

  const handleSubmit = () => {
    setAppliedFilter({ month, year });
  };

  const exportCSV = () => {
    const headers = [
      "S.N.",
      "Emp ID",
      "Emp Name",
      "Designation",
      "Present",
      "Absent",
      "Leave",
      "Half Day Leave",
    ];

    const csv = headers.join(",") + "\n";
    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "attendance.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const toolbarButton =
    "px-3 py-2 text-sm text-white hover:bg-gray-600 border-r border-gray-500 last:border-r-0";

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-5">

      {/* Header */}
      <div className="flex flex-wrap justify-between items-center mb-5 gap-3">
        <h1 className="text-2xl font-medium text-gray-800">
          View Attendance
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-500">Home</span>
          <span className="mx-2">/</span>
          View Attendance
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white border border-gray-200 rounded-md shadow-sm p-5">

        {/* Filter Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Select Month
            </label>

            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="w-full h-10 border border-gray-300 rounded px-4 text-gray-600 outline-none focus:border-blue-500"
            >
              {months.map((item, index) => (
                <option value={index} key={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Select Year
            </label>

            <select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full h-10 border border-gray-300 rounded px-4 text-gray-600 outline-none focus:border-blue-500"
            >
              {Array.from(
                { length: 10 },
                (_, i) => today.getFullYear() - 5 + i
              ).map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 h-10 rounded font-medium"
            >
              Submit
            </button>
          </div>
        </div>

        {/* Attendance Calendar */}
        <div className="overflow-x-auto mb-5 border-t border-gray-200 pt-5">
          <table className="min-w-max w-full border-collapse text-sm">
            <thead>
              <tr className="text-gray-800">
                <th className="border border-gray-300 px-3 py-4 bg-white">
                  S.N.
                </th>

                <th className="border border-gray-300 px-3 py-4 bg-white w-20">
                  Emp<br />Name
                </th>

                <th className="border border-gray-300 px-3 py-4 bg-white">
                  Position
                </th>

                {Array.from({ length: daysInMonth }, (_, i) => (
                  <th
                    key={i}
                    className="border border-gray-300 px-3 py-4 min-w-11"
                  >
                    {i + 1}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              <tr>
                <td
                  colSpan={daysInMonth + 3}
                  className="h-3 border-0"
                />
              </tr>
            </tbody>
          </table>
        </div>

        {/* Attendance Record Heading */}
        <h2 className="text-center text-2xl font-normal text-gray-800 mb-6">
          Total Attendance Record
        </h2>

        {/* Table Toolbar */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-2">

          <div className="flex flex-wrap bg-gray-500 rounded overflow-hidden">
            <button className={toolbarButton} onClick={() => navigator.clipboard?.writeText("No attendance records")}>
              Copy
            </button>
            <button className={toolbarButton} onClick={exportCSV}>
              CSV
            </button>
            <button className={toolbarButton} onClick={exportCSV}>
              Excel
            </button>
            <button className={toolbarButton} onClick={() => window.print()}>
              PDF
            </button>
            <button className={toolbarButton} onClick={() => window.print()}>
              Print
            </button>
            <button className={toolbarButton}>
              Column visibility ⌄
            </button>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <label className="text-gray-700">Search:</label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 rounded px-2 py-2 w-44 outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Total Attendance Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] border-collapse text-sm">

            <thead>
              <tr className="bg-white text-gray-800">
                {[
                  "S.N.",
                  "Emp ID",
                  "Emp Name",
                  "Designation",
                  "Present",
                  "Absent",
                  "Leave",
                  "Half Day Leave",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="border border-gray-300 px-3 py-4 text-left font-semibold whitespace-nowrap"
                  >
                    {heading}
                    <span className="float-right text-gray-400">↕</span>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              <tr>
                <td
                  colSpan={8}
                  className="text-center py-6 bg-gray-100 border border-gray-300 text-gray-700"
                >
                  No data available in table
                </td>
              </tr>

              <tr className="font-semibold">
                <td colSpan={4} className="border border-gray-300 p-4 text-right">
                  Total:
                </td>
                <td className="border border-gray-300 p-4">0</td>
                <td className="border border-gray-300 p-4">0</td>
                <td className="border border-gray-300 p-4">0</td>
                <td className="border border-gray-300 p-4">0</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap justify-between items-center gap-3 mt-2 text-sm text-gray-700">
          <p>Showing 0 to 0 of 0 entries</p>

          <div className="flex">
            <button
              disabled
              className="border border-gray-300 px-4 py-2 text-gray-400 rounded-l"
            >
              Previous
            </button>
            <button
              disabled
              className="border border-gray-300 px-4 py-2 text-gray-400 rounded-r"
            >
              Next
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ViewAttendance;
