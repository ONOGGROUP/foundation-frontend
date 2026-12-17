
import React, { useMemo, useState } from "react";
import { Search, RotateCcw, FileSpreadsheet } from "lucide-react";

const columns = [
  "S.No.",
  "Expense ID",
  "Project ID",
  "Product Name",
  "Beneficiary ID",
  "Beneficiary Name",
  "Expense Title",
  "Expense Date",
  "Description",
  "Expense Category",
  "Amount",
];

const initialData = [
  // API se data aane par yahan records add honge.
  // Example:
  // {
  //   id: 1,
  //   expenseId: "EXP-001",
  //   projectId: "PRJ-001",
  //   productName: "Food Kit",
  //   beneficiaryId: "BEN-001",
  //   beneficiaryName: "Rahul Kumar",
  //   expenseTitle: "Food Distribution",
  //   expenseDate: "2026-12-09",
  //   description: "Food kit distributed",
  //   expenseCategory: "Food",
  //   amount: 2500,
  //   status: "Approved",
  // },
];

const BeneficiaryExpenseReports = () => {
  const [data] = useState(initialData);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const itemDate = item.expenseDate || "";

      const dateMatch =
        (!startDate || itemDate >= startDate) &&
        (!endDate || itemDate <= endDate);

      const statusMatch =
        filter === "All" ||
        (item.status || "").toLowerCase() === filter.toLowerCase();

      const searchMatch = Object.values(item).some((value) =>
        String(value ?? "").toLowerCase().includes(search.toLowerCase())
      );

      return dateMatch && statusMatch && searchMatch;
    });
  }, [data, startDate, endDate, filter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / entries));

  const paginatedData = filteredData.slice(
    (currentPage - 1) * entries,
    currentPage * entries
  );

  const handleReset = () => {
    setStartDate("");
    setEndDate("");
    setFilter("All");
    setSearch("");
    setCurrentPage(1);
  };

  const handleSearch = () => {
    setCurrentPage(1);
  };

  const exportExcel = () => {
    const rows = [
      columns,
      ...filteredData.map((item, index) => [
        index + 1,
        item.expenseId,
        item.projectId,
        item.productName,
        item.beneficiaryId,
        item.beneficiaryName,
        item.expenseTitle,
        item.expenseDate,
        item.description,
        item.expenseCategory,
        item.amount,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Project_Beneficiary_Expense_Report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const firstEntry = filteredData.length
    ? (currentPage - 1) * entries + 1
    : 0;

  const lastEntry = Math.min(currentPage * entries, filteredData.length);

  return (
    <div className="min-h-screen bg-[#F4F6F9] p-3 sm:p-4 lg:p-5">
      {/* Page Heading */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl sm:text-3xl font-normal text-slate-800">
          Project Beneficiary Expense Report
        </h1>

        <div className="flex items-center gap-2 text-sm">
          <span className="cursor-pointer text-blue-600">Home</span>
          <span className="text-slate-400">/</span>
          <span className="text-slate-700">
            Project Beneficiary Expense Report
          </span>
        </div>
      </div>

      {/* Main Report Card */}
      <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
        {/* Blue Header */}
        <div className="bg-[#087CF0] px-5 py-4">
          <h2 className="text-xl sm:text-2xl font-normal text-white">
            Project Beneficiary Expense List
          </h2>
        </div>

        <div className="p-4 sm:p-5">
          {/* Filters */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12 xl:items-end">
            <div className="xl:col-span-3">
              <label className="mb-2 block text-base font-semibold text-slate-800">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="h-[42px] w-full rounded border border-slate-300 px-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="xl:col-span-3">
              <label className="mb-2 block text-base font-semibold text-slate-800">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="h-[42px] w-full rounded border border-slate-300 px-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="xl:col-span-2">
              <label className="mb-2 block text-base font-semibold text-slate-800">
                Filter
              </label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="h-[42px] w-full rounded border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All</option>
                <option value="Approved">Approved</option>
                <option value="Pending">Pending</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-2 xl:col-span-4">
              <button
                onClick={handleSearch}
                className="flex h-[42px] items-center justify-center gap-2 rounded bg-[#087CF0] px-4 text-sm font-medium text-white hover:bg-blue-700"
              >
                <Search size={17} />
                Search
              </button>

              <button
                onClick={handleReset}
                className="flex h-[42px] items-center justify-center gap-2 rounded bg-[#6C757D] px-4 text-sm font-medium text-white hover:bg-slate-700"
              >
                <RotateCcw size={17} />
                Reset
              </button>
            </div>
          </div>

          {/* Export Excel */}
          <div className="mt-8">
            <button
              onClick={exportExcel}
              className="flex items-center gap-2 rounded bg-[#28A745] px-3 py-2.5 text-sm font-medium text-white hover:bg-green-700"
            >
              <FileSpreadsheet size={17} />
              Export Excel
            </button>
          </div>

          <div className="my-4 border-t border-slate-200" />

          {/* Table Controls */}
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-slate-700">
              Show
              <select
                value={entries}
                onChange={(e) => {
                  setEntries(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="rounded border border-slate-300 bg-white px-2 py-1.5 outline-none"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
              entries
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-700">
              <label htmlFor="tableSearch">Search:</label>
              <input
                id="tableSearch"
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-[35px] w-full rounded border border-slate-300 px-2 outline-none focus:border-blue-500 sm:w-[190px]"
              />
            </div>
          </div>

          {/* Responsive Table */}
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1250px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-white">
                  {columns.map((column) => (
                    <th
                      key={column}
                      className="whitespace-nowrap border border-slate-300 px-3 py-4 font-bold text-slate-800"
                    >
                      <div className="flex items-center justify-between gap-2">
                        {column}
                        <span className="text-slate-400">↕</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {paginatedData.length > 0 ? (
                  paginatedData.map((item, index) => (
                    <tr
                      key={item.id || index}
                      className="odd:bg-[#F1F1F1] even:bg-white hover:bg-blue-50"
                    >
                      <td className="border border-slate-200 px-3 py-4">
                        {firstEntry + index}
                      </td>
                      <td className="border border-slate-200 px-3 py-4">{item.expenseId}</td>
                      <td className="border border-slate-200 px-3 py-4">{item.projectId}</td>
                      <td className="border border-slate-200 px-3 py-4">{item.productName}</td>
                      <td className="border border-slate-200 px-3 py-4">{item.beneficiaryId}</td>
                      <td className="border border-slate-200 px-3 py-4">{item.beneficiaryName}</td>
                      <td className="border border-slate-200 px-3 py-4">{item.expenseTitle}</td>
                      <td className="border border-slate-200 px-3 py-4">{item.expenseDate}</td>
                      <td className="border border-slate-200 px-3 py-4">{item.description}</td>
                      <td className="border border-slate-200 px-3 py-4">{item.expenseCategory}</td>
                      <td className="border border-slate-200 px-3 py-4">
                        ₹ {Number(item.amount || 0).toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="border border-slate-200 bg-[#F1F1F1] px-3 py-6 text-center text-slate-700"
                    >
                      No data available in table
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-700">
              Showing {firstEntry} to {lastEntry} of {filteredData.length} entries
            </p>

            <div className="flex items-center justify-end">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => page - 1)}
                className="rounded-l border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>

              <button
                disabled={currentPage >= totalPages || filteredData.length === 0}
                onClick={() => setCurrentPage((page) => page + 1)}
                className="rounded-r border border-l-0 border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-10 flex flex-col gap-2 border-t border-slate-200 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Copyright © 2026 <span className="font-semibold text-blue-600">Nirmala Foundation</span>. All rights reserved.
        </p>
        <p>
          Powered By: <span className="text-blue-600">NET XPERIA</span>
        </p>
      </footer>
    </div>
  );
};

export default BeneficiaryExpenseReports;
