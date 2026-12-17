
import React, { useMemo, useState } from "react";
import {
  Search,
  RotateCcw,
  FileSpreadsheet,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
} from "lucide-react";

const campaignExpenses = [
  {
    id: 1,
    expenseId: "EXP-20261209-001",
    programName: "Education Support Program",
    programType: "Education",
    expenseDate: "2026-12-09",
    description: "School stationery distribution",
    expenseDescription: "Books, notebooks and stationery",
    expenseCategory: "Educational Material",
  },
  {
    id: 2,
    expenseId: "EXP-20261208-002",
    programName: "Health Awareness Camp",
    programType: "Health",
    expenseDate: "2026-12-08",
    description: "Medical camp arrangement",
    expenseDescription: "Medicines and medical equipment",
    expenseCategory: "Medical Expense",
  },
  {
    id: 3,
    expenseId: "EXP-20261207-003",
    programName: "Women Empowerment",
    programType: "Social Welfare",
    expenseDate: "2026-12-07",
    description: "Training program expenses",
    expenseDescription: "Training material and refreshments",
    expenseCategory: "Program Expense",
  },
  {
    id: 4,
    expenseId: "EXP-20261206-004",
    programName: "Rural Development",
    programType: "Development",
    expenseDate: "2026-12-06",
    description: "Village development activity",
    expenseDescription: "Transportation and other expenses",
    expenseCategory: "Travel Expense",
  },
  {
    id: 5,
    expenseId: "EXP-20261205-005",
    programName: "Food Distribution",
    programType: "Social Welfare",
    expenseDate: "2026-12-05",
    description: "Food distribution activity",
    expenseDescription: "Food packets and distribution",
    expenseCategory: "Food Expense",
  },
];

const columns = [
  { key: "expenseId", label: "Expense ID" },
  { key: "programName", label: "Program Name" },
  { key: "programType", label: "Program Type" },
  { key: "expenseDate", label: "Expense Date" },
  { key: "description", label: "Description" },
  { key: "expenseDescription", label: "Expense Description" },
  { key: "expenseCategory", label: "Expense Category" },
];

export default function CampaignExpenseReport() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(10);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState({
    key: "expenseId",
    direction: "asc",
  });

  const filteredData = useMemo(() => {
    let data = [...campaignExpenses];

    if (startDate) {
      data = data.filter((item) => item.expenseDate >= startDate);
    }

    if (endDate) {
      data = data.filter((item) => item.expenseDate <= endDate);
    }

    if (filter !== "All") {
      data = data.filter((item) => item.programType === filter);
    }

    if (search.trim()) {
      const value = search.toLowerCase();

      data = data.filter((item) =>
        Object.values(item).some((field) =>
          String(field).toLowerCase().includes(value)
        )
      );
    }

    data.sort((a, b) => {
      const first = String(a[sort.key] || "").toLowerCase();
      const second = String(b[sort.key] || "").toLowerCase();

      return sort.direction === "asc"
        ? first.localeCompare(second)
        : second.localeCompare(first);
    });

    return data;
  }, [startDate, endDate, filter, search, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / entries));

  const currentData = filteredData.slice(
    (page - 1) * entries,
    page * entries
  );

  const handleSearch = () => setPage(1);

  const handleReset = () => {
    setStartDate("");
    setEndDate("");
    setFilter("All");
    setSearch("");
    setPage(1);
  };

  const handleSort = (key) => {
    setSort((previous) => ({
      key,
      direction:
        previous.key === key && previous.direction === "asc"
          ? "desc"
          : "asc",
    }));
  };

  const exportCSV = () => {
    const headers = ["S.No.", ...columns.map((col) => col.label)];

    const rows = filteredData.map((item, index) => [
      index + 1,
      ...columns.map((col) => item[col.key]),
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Campaign_Expense_Report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] p-3 sm:p-4 lg:p-5">
      {/* Page Heading */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl sm:text-3xl font-normal text-[#212529]">
          Campaign Expense Report
        </h1>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-blue-600">Home</span>
          <span className="text-gray-400">/</span>
          <span className="text-gray-700">
            Campaign Expense Report
          </span>
        </div>
      </div>

      {/* Main Report Card */}
      <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
        {/* Blue Header */}
        <div className="bg-[#087CF0] px-5 py-4 sm:px-7">
          <h2 className="text-xl sm:text-2xl text-white">
            Campaign Expense List
          </h2>
        </div>

        <div className="p-4 sm:p-5">
          {/* Filters */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12 xl:items-end">
            <div className="xl:col-span-3">
              <label className="mb-2 block text-sm font-bold text-gray-800">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="h-[42px] w-full rounded border border-gray-300 px-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="xl:col-span-3">
              <label className="mb-2 block text-sm font-bold text-gray-800">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="h-[42px] w-full rounded border border-gray-300 px-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="xl:col-span-2">
              <label className="mb-2 block text-sm font-bold text-gray-800">
                Filter
              </label>
              <select
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setPage(1);
                }}
                className="h-[42px] w-full rounded border border-gray-300 bg-white px-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All</option>
                <option value="Education">Education</option>
                <option value="Health">Health</option>
                <option value="Social Welfare">Social Welfare</option>
                <option value="Development">Development</option>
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
                className="flex h-[42px] items-center justify-center gap-2 rounded bg-[#6C757D] px-4 text-sm font-medium text-white hover:bg-gray-700"
              >
                <RotateCcw size={17} />
                Reset
              </button>
            </div>
          </div>

          {/* Export */}
          <div className="mt-8 border-b border-gray-200 pb-4">
            <button
              onClick={exportCSV}
              className="flex items-center gap-2 rounded bg-[#28A745] px-3 py-2 text-sm font-medium text-white hover:bg-green-700"
            >
              <FileSpreadsheet size={17} />
              Export Excel
            </button>
          </div>

          {/* Table Controls */}
          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              Show
              <select
                value={entries}
                onChange={(e) => {
                  setEntries(Number(e.target.value));
                  setPage(1);
                }}
                className="rounded border border-gray-300 bg-white px-2 py-1.5 outline-none"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
              entries
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-700">
              <label htmlFor="table-search">Search:</label>
              <input
                id="table-search"
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="h-[35px] w-full rounded border border-gray-300 px-2 outline-none focus:border-blue-500 sm:w-[190px]"
              />
            </div>
          </div>

          {/* Responsive Table */}
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1150px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-white">
                  <th className="border border-gray-300 px-3 py-4 font-bold">
                    S.No.
                  </th>

                  {columns.map((col) => (
                    <th
                      key={col.key}
                      onClick={() => handleSort(col.key)}
                      className="cursor-pointer whitespace-nowrap border border-gray-300 px-3 py-4 font-bold hover:bg-gray-50"
                    >
                      <div className="flex items-center justify-between gap-2">
                        {col.label}
                        {sort.key === col.key ? (
                          sort.direction === "asc" ? (
                            <ChevronUp size={15} className="text-gray-500" />
                          ) : (
                            <ChevronDown size={15} className="text-gray-500" />
                          )
                        ) : (
                          <ChevronsUpDown size={15} className="text-gray-400" />
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {currentData.length > 0 ? (
                  currentData.map((item, index) => (
                    <tr
                      key={item.id}
                      className="odd:bg-[#F1F1F1] even:bg-white hover:bg-blue-50"
                    >
                      <td className="border border-gray-300 px-3 py-4">
                        {(page - 1) * entries + index + 1}
                      </td>

                      {columns.map((col) => (
                        <td
                          key={col.key}
                          className="whitespace-nowrap border border-gray-300 px-3 py-4"
                        >
                          {item[col.key]}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={columns.length + 1}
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
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-700">
              Showing{" "}
              {filteredData.length === 0 ? 0 : (page - 1) * entries + 1}
              {" "}to{" "}
              {Math.min(page * entries, filteredData.length)}
              {" "}of {filteredData.length} entries
            </p>

            <div className="flex items-center justify-end">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded-l border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages || filteredData.length === 0}
                className="rounded-r border border-l-0 border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
