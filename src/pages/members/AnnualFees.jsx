
import React, { useMemo, useState } from "react";

const feeData = [
  {
    id: 1,
    member: "TEST",
    memberId: "MEM-2026-04",
    designation: "Executive Member",
    type: "Executive",
    validity: "09-02-2026 to 31-03-2026",
    financialYear: "FY 2025-2026",
    feeStatus: "Pending",
    pending: 500,
    pendingFY: "1 FY",
    committee: "Delhi Committee",
    startDate: "2026-02-09",
  },
];

const initialFilters = {
  committee: "All",
  designation: "All",
  feeStatus: "All",
  pendingFY: "All",
  fy: "All",
  startFrom: "",
  startTo: "",
};

const selectStyle =
  "w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white focus:outline-none focus:border-blue-500";

export default function AnnualFees() {
  const [data, setData] = useState(feeData);
  const [activeTab, setActiveTab] = useState("pending");
  const [filters, setFilters] = useState(initialFilters);
  const [search, setSearch] = useState("");
  const [selectedMember, setSelectedMember] = useState(null);
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    setSearch("");
    setPage(1);
  };

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const tabMatch =
        activeTab === "all" || item.feeStatus === "Pending";

      const searchMatch = [
        item.member,
        item.memberId,
        item.designation,
        item.committee,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const committeeMatch =
        filters.committee === "All" ||
        item.committee === filters.committee;

      const designationMatch =
        filters.designation === "All" ||
        item.designation === filters.designation;

      const statusMatch =
        filters.feeStatus === "All" ||
        item.feeStatus === filters.feeStatus;

      const fyMatch =
        filters.fy === "All" ||
        item.financialYear === filters.fy;

      const pendingMatch =
        filters.pendingFY === "All" ||
        item.pendingFY === filters.pendingFY;

      const fromMatch =
        !filters.startFrom || item.startDate >= filters.startFrom;

      const toMatch =
        !filters.startTo || item.startDate <= filters.startTo;

      return (
        tabMatch &&
        searchMatch &&
        committeeMatch &&
        designationMatch &&
        statusMatch &&
        fyMatch &&
        pendingMatch &&
        fromMatch &&
        toMatch
      );
    });
  }, [data, activeTab, filters, search]);

  const totalPending = filteredData.reduce(
    (total, item) => total + item.pending,
    0
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredData.length / rowsPerPage)
  );

  const currentData = filteredData.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const handleRecordFee = (id) => {
    const confirmed = window.confirm("Are you sure you want to record this fee?");
    if (!confirmed) return;

    setData((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, pending: 0, feeStatus: "Paid", pendingFY: "0 FY" }
          : item
      )
    );
  };

  const exportCSV = () => {
    const headers = [
      "S.N.",
      "Member",
      "Member ID",
      "Designation",
      "Validity",
      "Financial Year",
      "Pending Amount",
    ];

    const rows = filteredData.map((item, index) => [
      index + 1,
      item.member,
      item.memberId,
      item.designation,
      item.validity,
      item.financialYear,
      item.pending,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${value}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "executive-annual-fees.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9]">
      {/* Breadcrumb */}
      <div className="px-5 py-6 text-sm text-gray-500">
        <span className="text-blue-600">Home</span>
        <span className="mx-2">/</span>
        Executive Annual Fees
      </div>

      <div className="mx-4 rounded-md border-t-[3px] border-green-600 bg-white shadow-sm">
        {/* Tabs */}
        <div className="flex flex-wrap gap-1 border-b border-gray-200 px-5 py-3">
          <button
            onClick={() => {
              setActiveTab("pending");
              setPage(1);
            }}
            className={`rounded px-3 py-2 text-sm ${
              activeTab === "pending"
                ? "bg-[#dc3545] text-white"
                : "border border-[#17a2b8] text-[#17a2b8]"
            }`}
          >
            Pending Only
          </button>

          <button
            onClick={() => {
              setActiveTab("all");
              setPage(1);
            }}
            className={`rounded px-3 py-2 text-sm ${
              activeTab === "all"
                ? "bg-[#17a2b8] text-white"
                : "border border-[#17a2b8] text-[#17a2b8]"
            }`}
          >
            All Executive Members
          </button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 gap-x-4 gap-y-4 border-b p-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <div>
            <label className="mb-1 block text-xs font-bold">Committee</label>
            <select
              className={selectStyle}
              value={filters.committee}
              onChange={(e) => updateFilter("committee", e.target.value)}
            >
              <option>All</option>
              <option>Delhi Committee</option>
              <option>Mumbai Committee</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">Designation</label>
            <select
              className={selectStyle}
              value={filters.designation}
              onChange={(e) => updateFilter("designation", e.target.value)}
            >
              <option>All</option>
              <option>Executive Member</option>
              <option>Secretary</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">Fee Status</label>
            <select
              className={selectStyle}
              value={filters.feeStatus}
              onChange={(e) => updateFilter("feeStatus", e.target.value)}
            >
              <option>All</option>
              <option>Pending</option>
              <option>Paid</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">Pending FY</label>
            <select
              className={selectStyle}
              value={filters.pendingFY}
              onChange={(e) => updateFilter("pendingFY", e.target.value)}
            >
              <option>All</option>
              <option>1 FY</option>
              <option>2 FY</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">FY</label>
            <select
              className={selectStyle}
              value={filters.fy}
              onChange={(e) => updateFilter("fy", e.target.value)}
            >
              <option>All</option>
              <option>FY 2025-2026</option>
              <option>FY 2026-2027</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">
              Start Date From
            </label>
            <input
              type="date"
              className={selectStyle}
              value={filters.startFrom}
              onChange={(e) => updateFilter("startFrom", e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold">
              Start Date To
            </label>
            <input
              type="date"
              className={selectStyle}
              value={filters.startTo}
              onChange={(e) => updateFilter("startTo", e.target.value)}
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={resetFilters}
              className="rounded border border-gray-400 px-5 py-2 text-sm text-gray-600 hover:bg-gray-100"
            >
              ↻ Reset
            </button>
          </div>
        </div>

        {/* Export and Search */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
          <div className="flex flex-wrap overflow-hidden rounded">
            {["Copy", "CSV", "Excel", "PDF", "Print", "Column visibility"].map(
              (item) => (
                <button
                  key={item}
                  onClick={item === "CSV" ? exportCSV : undefined}
                  className="bg-[#6c757d] px-3 py-2 text-sm text-white hover:bg-gray-600"
                >
                  {item}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-2 text-sm">
            Search:
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-48 rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto px-5">
          <table className="w-full min-w-[1050px] border-collapse text-sm">
            <thead>
              <tr className="bg-white text-left">
                {[
                  "S.N.",
                  "Member",
                  "Designation / Type",
                  "Validity",
                  "Annual Fee (per FY)",
                  "Pending",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="border border-gray-300 px-3 py-4 font-bold"
                  >
                    {heading}
                    <span className="float-right text-gray-400">↕</span>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {currentData.length ? (
                currentData.map((item, index) => (
                  <tr
                    key={item.id}
                    className="odd:bg-[#f1f1f1] hover:bg-blue-50"
                  >
                    <td className="border border-gray-300 px-3 py-5">
                      {(page - 1) * rowsPerPage + index + 1}
                    </td>

                    <td className="border border-gray-300 px-3 py-5">
                      <div>{item.member}</div>
                      <small className="text-gray-500">
                        {item.memberId}
                      </small>
                    </td>

                    <td className="border border-gray-300 px-3 py-5">
                      {item.designation}
                      <small className="mt-1 block text-gray-500">
                        {item.type}
                      </small>
                    </td>

                    <td className="border border-gray-300 px-3 py-5">
                      {item.validity}
                    </td>

                    <td className="border border-gray-300 px-3 py-5">
                      {item.financialYear}:{" "}
                      <span
                        className={`rounded px-1.5 py-1 text-xs text-white ${
                          item.feeStatus === "Pending"
                            ? "bg-[#dc3545]"
                            : "bg-green-600"
                        }`}
                      >
                        {item.feeStatus}
                      </span>
                    </td>

                    <td className="border border-gray-300 px-3 py-5">
                      <strong className="text-red-600">
                        ₹ {item.pending.toFixed(2)}
                      </strong>
                      <small className="mt-1 block text-gray-600">
                        {item.pendingFY}
                      </small>
                    </td>

                    <td className="border border-gray-300 px-3 py-5">
                      <div className="flex gap-1">
                        {item.pending > 0 && (
                          <button
                            onClick={() => handleRecordFee(item.id)}
                            className="rounded bg-yellow-400 px-3 py-2 text-xs hover:bg-yellow-500"
                          >
                            Record Fee
                          </button>
                        )}

                        <button
                          onClick={() => setSelectedMember(item)}
                          className="rounded bg-green-600 px-3 py-2 text-xs text-white hover:bg-green-700"
                        >
                          View
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="border p-6 text-center text-gray-500"
                  >
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <p className="text-sm text-gray-600">
            Showing {filteredData.length ? (page - 1) * rowsPerPage + 1 : 0} to{" "}
            {Math.min(page * rowsPerPage, filteredData.length)} of{" "}
            {filteredData.length} entries
          </p>

          <div className="flex">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded-l border px-3 py-2 text-sm disabled:opacity-40"
            >
              Previous
            </button>
            <span className="bg-blue-600 px-4 py-2 text-sm text-white">
              {page}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-r border px-3 py-2 text-sm disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* View Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-lg bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-4">
              <h2 className="font-semibold">Annual Fee Details</h2>
              <button
                onClick={() => setSelectedMember(null)}
                className="text-xl text-gray-500"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 p-5 text-sm">
              <div>
                <p className="text-gray-500">Member</p>
                <strong>{selectedMember.member}</strong>
              </div>
              <div>
                <p className="text-gray-500">Member ID</p>
                <strong>{selectedMember.memberId}</strong>
              </div>
              <div>
                <p className="text-gray-500">Designation</p>
                <strong>{selectedMember.designation}</strong>
              </div>
              <div>
                <p className="text-gray-500">Committee</p>
                <strong>{selectedMember.committee}</strong>
              </div>
              <div>
                <p className="text-gray-500">Financial Year</p>
                <strong>{selectedMember.financialYear}</strong>
              </div>
              <div>
                <p className="text-gray-500">Pending Amount</p>
                <strong className="text-red-600">
                  ₹ {selectedMember.pending.toFixed(2)}
                </strong>
              </div>
            </div>

            <div className="flex justify-end border-t p-4">
              <button
                onClick={() => setSelectedMember(null)}
                className="rounded bg-gray-600 px-4 py-2 text-sm text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
