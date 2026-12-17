
import React, { useMemo, useState } from "react";
import {
  Search,
  RotateCcw,
  FileSpreadsheet,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import * as XLSX from "xlsx";

const initialData = [
  // Screenshot mein table empty hai, isliye initial data empty rakha hai.
];

const AdministrationExpenseReport = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({
    key: "",
    direction: "asc",
  });

  const columns = [
    { key: "id", label: "S.No." },
    { key: "expenseId", label: "Expense ID" },
    { key: "expenseDate", label: "Expense Date" },
    { key: "category", label: "Expense Category" },
    { key: "amount", label: "Amount" },
    { key: "paymentMethod", label: "Payment Method" },
    { key: "vendor", label: "Vendor Name" },
    { key: "invoice", label: "Invoice Number" },
    { key: "createdAt", label: "Created At" },
  ];

  const [data] = useState(initialData);

  const filteredData = useMemo(() => {
    let result = [...data];

    if (startDate) {
      result = result.filter(
        (item) => item.expenseDate >= startDate
      );
    }

    if (endDate) {
      result = result.filter(
        (item) => item.expenseDate <= endDate
      );
    }

    if (filter !== "All") {
      result = result.filter(
        (item) => item.paymentMethod === filter
      );
    }

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((item) =>
        Object.values(item).some((value) =>
          String(value).toLowerCase().includes(query)
        )
      );
    }

    if (sortConfig.key) {
      result.sort((a, b) => {
        const first = String(a[sortConfig.key] ?? "");
        const second = String(b[sortConfig.key] ?? "");

        const comparison = first.localeCompare(second, undefined, {
          numeric: true,
        });

        return sortConfig.direction === "asc"
          ? comparison
          : -comparison;
      });
    }

    return result;
  }, [data, startDate, endDate, filter, search, sortConfig]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredData.length / entries)
  );

  const currentData = filteredData.slice(
    (currentPage - 1) * entries,
    currentPage * entries
  );

  const resetFilters = () => {
    setStartDate("");
    setEndDate("");
    setFilter("All");
    setSearch("");
    setCurrentPage(1);
  };

  const handleSearch = () => {
    setCurrentPage(1);
  };

  const handleSort = (key) => {
    setSortConfig((previous) => ({
      key,
      direction:
        previous.key === key && previous.direction === "asc"
          ? "desc"
          : "asc",
    }));
  };

  const exportExcel = () => {
    const exportData = filteredData.map((item) => ({
      "S.No.": item.id,
      "Expense ID": item.expenseId,
      "Expense Date": item.expenseDate,
      "Expense Category": item.category,
      Amount: item.amount,
      "Payment Method": item.paymentMethod,
      "Vendor Name": item.vendor,
      "Invoice Number": item.invoice,
      "Created At": item.createdAt,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Administration Expense"
    );

    XLSX.writeFile(
      workbook,
      "Administration_Expense_Report.xlsx"
    );
  };

  const startEntry =
    filteredData.length === 0
      ? 0
      : (currentPage - 1) * entries + 1;

  const endEntry = Math.min(
    currentPage * entries,
    filteredData.length
  );

  return (
    <div className="min-h-screen bg-[#F4F6F9] p-3 sm:p-4 lg:p-5">

      {/* Page Heading */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl sm:text-3xl font-normal text-gray-800">
          Administration Expense Report
        </h1>

        <div className="flex items-center gap-2 text-sm">
          <span className="cursor-pointer text-blue-600">Home</span>
          <span className="text-gray-400">/</span>
          <span className="text-gray-700">
            Administration Expense Report
          </span>
        </div>
      </div>

      {/* Main Report Card */}
      <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">

        {/* Blue Header */}
        <div className="bg-[#087CF0] px-5 py-4">
          <h2 className="text-xl sm:text-2xl font-normal text-white">
            Administration Expense List
          </h2>
        </div>

        <div className="p-4 sm:p-5">

          {/* Filters */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12 xl:items-end">

            <div className="xl:col-span-3">
              <label className="mb-2 block text-base font-semibold text-gray-800">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="xl:col-span-3">
              <label className="mb-2 block text-base font-semibold text-gray-800">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                min={startDate || undefined}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="xl:col-span-2">
              <label className="mb-2 block text-base font-semibold text-gray-800">
                Filter
              </label>
              <select
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All</option>
                <option value="Cash">Cash</option>
                <option value="Online">Online</option>
                <option value="Cheque">Cheque</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-2 xl:col-span-4">
              <button
                onClick={handleSearch}
                className="flex items-center justify-center gap-2 rounded bg-[#087CF0] px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
              >
                <Search size={17} />
                Search
              </button>

              <button
                onClick={resetFilters}
                className="flex items-center justify-center gap-2 rounded bg-[#6C757D] px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-700"
              >
                <RotateCcw size={17} />
                Reset
              </button>
            </div>
          </div>

          {/* Export Excel */}
          <div className="mt-8 border-b border-gray-200 pb-4">
            <button
              onClick={exportExcel}
              className="flex items-center gap-2 rounded bg-[#28A745] px-3 py-2.5 text-sm font-medium text-white hover:bg-green-700"
            >
              <FileSpreadsheet size={18} />
              Export Excel
            </button>
          </div>

          {/* Table Controls */}
          <div className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-2 text-sm text-gray-700">
              <span>Show</span>
              <select
                value={entries}
                onChange={(e) => {
                  setEntries(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="rounded border border-gray-300 bg-white px-2 py-1.5 outline-none"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
              <span>entries</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-700">
              <label htmlFor="table-search">Search:</label>
              <input
                id="table-search"
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 sm:w-48"
              />
            </div>
          </div>

          {/* Responsive Table */}
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse text-left text-sm">

              <thead>
                <tr className="bg-white">
                  {columns.map((column) => (
                    <th
                      key={column.key}
                      onClick={() => handleSort(column.key)}
                      className="cursor-pointer whitespace-nowrap border border-gray-300 px-3 py-4 font-bold text-gray-800"
                    >
                      <div className="flex items-center justify-between gap-2">
                        {column.label}
                        <span className="text-gray-400">
                          {sortConfig.key === column.key ? (
                            sortConfig.direction === "asc" ? (
                              <ChevronUp size={15} />
                            ) : (
                              <ChevronDown size={15} />
                            )
                          ) : (
                            <span className="text-xs">↕</span>
                          )}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {currentData.length > 0 ? (
                  currentData.map((item, index) => (
                    <tr
                      key={item.id || index}
                      className="hover:bg-blue-50"
                    >
                      {columns.map((column) => (
                        <td
                          key={column.key}
                          className="whitespace-nowrap border border-gray-300 px-3 py-4 text-gray-700"
                        >
                          {column.key === "amount"
                            ? `₹ ${Number(item.amount || 0).toLocaleString("en-IN", {
                                minimumFractionDigits: 2,
                              })}`
                            : item[column.key] || "-"}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="border border-gray-300 bg-[#F1F1F1] px-3 py-5 text-center text-gray-700"
                    >
                      No data available in table
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-sm text-gray-700">
              Showing {startEntry} to {endEntry} of{" "}
              {filteredData.length} entries
            </p>

            <div className="flex items-center justify-end">
              <button
                disabled={currentPage <= 1}
                onClick={() =>
                  setCurrentPage((page) => Math.max(1, page - 1))
                }
                className="rounded-l border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>

              <button
                disabled={currentPage >= totalPages || filteredData.length === 0}
                onClick={() =>
                  setCurrentPage((page) =>
                    Math.min(totalPages, page + 1)
                  )
                }
                className="rounded-r border-y border-r border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <footer className="mt-10 flex flex-col gap-2 border-t border-gray-200 py-5 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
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

    </div>
  );
};

export default AdministrationExpenseReport;
