
import React, { useMemo, useState } from "react";

const paymentData = [
  {
    id: 1,
    date: "11-12-2026",
    receipt: "MRC-2026-07",
    member: "test today",
    memberId: "MEM-2026-05",
    paymentFor: "Membership Fee",
    mode: "Online",
    amount: 1000,
    reference: "pay_UAiNbz02KEcBOD",
  },
  {
    id: 2,
    date: "09-12-2026",
    receipt: "MRC-2026-06",
    member: "TEST",
    memberId: "MEM-2026-04",
    paymentFor: "Executive Annual Fee (FY 2026-2027)",
    mode: "Online",
    amount: 500,
    reference: "pay_U9pmA0faj0p36T",
  },
  {
    id: 3,
    date: "09-12-2026",
    receipt: "MRC-2026-05",
    member: "TEST",
    memberId: "MEM-2026-04",
    paymentFor: "Renewal Fee",
    mode: "Online",
    amount: 1000,
    reference: "pay_U9pfeuls3013tO",
  },
  {
    id: 4,
    date: "09-12-2026",
    receipt: "MRC-2026-04",
    member: "TEST",
    memberId: "MEM-2026-04",
    paymentFor: "Membership Fee",
    mode: "Online",
    amount: 1000,
    reference: "pay_U9pZjAk0HHsG6R",
  },
  {
    id: 5,
    date: "09-12-2026",
    receipt: "-",
    member: "TEST",
    memberId: "MEM-2026-04",
    paymentFor: "Membership Fee",
    mode: "Online",
    amount: 1000,
    reference: "pay_U9pWwAE6sDapco",
  },
  {
    id: 6,
    date: "09-12-2026",
    receipt: "-",
    member: "TEST",
    memberId: "MEM-2026-04",
    paymentFor: "Membership Fee",
    mode: "Online",
    amount: 1000,
    reference: "pay_U9pTey7RpUESuw",
  },
  {
    id: 7,
    date: "09-12-2026",
    receipt: "MRC-2026-03",
    member: "Garima Manral",
    memberId: "MEM-2026-03",
    paymentFor: "Executive Annual Fee (FY 2026-2027)",
    mode: "Cash",
    amount: 500,
    reference: "-",
  },
  {
    id: 8,
    date: "09-12-2026",
    receipt: "-",
    member: "Garima Manral",
    memberId: "MEM-2026-03",
    paymentFor: "Membership Fee",
    mode: "Online",
    amount: 1000,
    reference: "pay_U9omzC3ewpwnk7",
  },
  {
    id: 9,
    date: "09-12-2026",
    receipt: "MRC-2026-02",
    member: "Rahul Sharma",
    memberId: "MEM-2026-02",
    paymentFor: "Executive Annual Fee (FY 2026-2027)",
    mode: "Cash",
    amount: 500,
    reference: "-",
  },
  {
    id: 10,
    date: "09-12-2026",
    receipt: "MRC-2026-01",
    member: "Rahul Sharma",
    memberId: "MEM-2026-02",
    paymentFor: "Membership Fee",
    mode: "Cash",
    amount: 1000,
    reference: "-",
  },
  {
    id: 11,
    date: "08-12-2026",
    receipt: "MRC-2026-00",
    member: "Rahul Sharma",
    memberId: "MEM-2026-01",
    paymentFor: "Membership Fee",
    mode: "Online",
    amount: 1000,
    reference: "pay_example123",
  },
];

const MembershipPayments = () => {
  const [type, setType] = useState("All Types");
  const [mode, setMode] = useState("All Modes");
  const [fy, setFy] = useState("All FY (Annual Fee)");
  const [committee, setCommittee] = useState("All Committees");
  const [designation, setDesignation] = useState("All Designations");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedPayment, setSelectedPayment] = useState(null);

  const pageSize = 10;

  const filteredData = useMemo(() => {
    return paymentData.filter((item) => {
      const matchesType =
        type === "All Types" ||
        (type === "Membership Fee" && item.paymentFor === "Membership Fee") ||
        (type === "Annual Fee" && item.paymentFor.includes("Annual Fee")) ||
        (type === "Renewal Fee" && item.paymentFor === "Renewal Fee");

      const matchesMode =
        mode === "All Modes" || item.mode === mode;

      const matchesSearch = [
        item.member,
        item.memberId,
        item.receipt,
        item.paymentFor,
        item.reference,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const [day, month, year] = item.date.split("-");
      const itemDate = new Date(`${year}-${month}-${day}`);

      const start = fromDate ? new Date(fromDate) : null;
      const end = toDate ? new Date(toDate) : null;

      return (
        matchesType &&
        matchesMode &&
        matchesSearch &&
        (!start || itemDate >= start) &&
        (!end || itemDate <= end)
      );
    });
  }, [type, mode, search, fromDate, toDate]);

  const totalAmount = filteredData.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const totalPages = Math.ceil(filteredData.length / pageSize);

  const currentData = filteredData.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const resetFilters = () => {
    setType("All Types");
    setMode("All Modes");
    setFy("All FY (Annual Fee)");
    setCommittee("All Committees");
    setDesignation("All Designations");
    setFromDate("");
    setToDate("");
    setSearch("");
    setPage(1);
  };

  const formatAmount = (amount) =>
    `₹ ${amount.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
    })}`;

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-sm">
        <span className="text-blue-600">Home</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">Membership Payments</span>
      </div>

      {/* Main Card */}
      <div className="overflow-hidden rounded-md border-t-[3px] border-green-600 bg-white shadow-sm">

        {/* Filters */}
        <div className="border-b border-gray-200 p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">

            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value);
                setPage(1);
              }}
              className="rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            >
              <option>All Types</option>
              <option>Membership Fee</option>
              <option>Annual Fee</option>
              <option>Renewal Fee</option>
            </select>

            <select
              value={mode}
              onChange={(e) => {
                setMode(e.target.value);
                setPage(1);
              }}
              className="rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            >
              <option>All Modes</option>
              <option>Online</option>
              <option>Cash</option>
            </select>

            <select
              value={fy}
              onChange={(e) => setFy(e.target.value)}
              className="rounded border border-gray-300 px-3 py-2 text-sm outline-none"
            >
              <option>All FY (Annual Fee)</option>
              <option>FY 2026-2027</option>
              <option>FY 2025-2026</option>
            </select>

            <select
              value={committee}
              onChange={(e) => setCommittee(e.target.value)}
              className="rounded border border-gray-300 px-3 py-2 text-sm outline-none"
            >
              <option>All Committees</option>
              <option>Delhi Committee</option>
              <option>Mumbai Committee</option>
            </select>

            <select
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="rounded border border-gray-300 px-3 py-2 text-sm outline-none"
            >
              <option>All Designations</option>
              <option>Secretary</option>
              <option>Executive Member</option>
            </select>

            <input
              type="date"
              value={fromDate}
              onChange={(e) => {
                setFromDate(e.target.value);
                setPage(1);
              }}
              className="rounded border border-gray-300 px-3 py-2 text-sm outline-none"
            />

          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <input
              type="date"
              value={toDate}
              onChange={(e) => {
                setToDate(e.target.value);
                setPage(1);
              }}
              className="rounded border border-gray-300 px-3 py-2 text-sm outline-none"
            />

            <button
              onClick={resetFilters}
              className="rounded bg-gray-500 px-4 py-2 text-sm text-white hover:bg-gray-600"
            >
              ↻ Reset
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-5">
          <div>
            <button className="mb-2 rounded border border-red-400 px-2 py-1 text-xs text-red-500 hover:bg-red-50">
              View Pending Annual Fees
            </button>

            <p className="text-base text-gray-800">
              <strong>Total: {formatAmount(totalAmount)}</strong>
              <span className="ml-1 text-sm">
                ({filteredData.length} payments)
              </span>
            </p>
          </div>
        </div>

        {/* Table Controls */}
        <div className="flex flex-col justify-between gap-3 px-5 pb-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-1">
            {["Copy", "CSV", "Excel", "PDF", "Print", "Column visibility"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => {
                    if (item === "Copy") {
                      navigator.clipboard?.writeText(
                        filteredData
                          .map((row) =>
                            [
                              row.date,
                              row.receipt,
                              row.member,
                              row.paymentFor,
                              row.mode,
                              row.amount,
                              row.reference,
                            ].join("\t")
                          )
                          .join("\n")
                      );
                    } else if (item === "Print") {
                      window.print();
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
            <label>Search:</label>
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

        {/* Payment Table */}
        <div className="overflow-x-auto px-5 pb-4">
          <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-white">
                {[
                  "S.N.",
                  "Date",
                  "Receipt No.",
                  "Member",
                  "Payment For",
                  "Mode",
                  "Amount",
                  "Reference",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="border border-gray-300 px-3 py-4 font-semibold text-gray-800"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {currentData.map((item, index) => (
                <tr
                  key={item.id}
                  className="even:bg-[#f1f1f1] hover:bg-blue-50"
                >
                  <td className="border border-gray-200 px-3 py-4">
                    {(page - 1) * pageSize + index + 1}
                  </td>

                  <td className="border border-gray-200 px-3 py-4">
                    {item.date}
                  </td>

                  <td className="border border-gray-200 px-3 py-4">
                    {item.receipt}
                  </td>

                  <td className="border border-gray-200 px-3 py-4">
                    <div className="font-medium">{item.member}</div>
                    <div className="mt-1 text-xs text-gray-500">
                      {item.memberId}
                    </div>
                  </td>

                  <td className="border border-gray-200 px-3 py-4">
                    {item.paymentFor}
                  </td>

                  <td className="border border-gray-200 px-3 py-4">
                    {item.mode}
                  </td>

                  <td className="border border-gray-200 px-3 py-4 font-medium">
                    {formatAmount(item.amount)}
                  </td>

                  <td className="border border-gray-200 px-3 py-4">
                    {item.reference}
                  </td>

                  <td className="border border-gray-200 px-3 py-4">
                    <div className="flex gap-1">
                      <button
                        onClick={() => window.print()}
                        className="whitespace-nowrap rounded bg-[#17a2b8] px-2 py-2 text-xs text-white hover:bg-cyan-700"
                      >
                        ↓ Receipt
                      </button>

                      <button
                        onClick={() => setSelectedPayment(item)}
                        className="rounded bg-[#28a745] px-3 py-2 text-xs text-white hover:bg-green-700"
                      >
                        View
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {currentData.length === 0 && (
                <tr>
                  <td
                    colSpan="9"
                    className="border border-gray-200 py-8 text-center text-gray-500"
                  >
                    No matching payments found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 border-t border-gray-200 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-sm text-gray-600">
            Showing{" "}
            {filteredData.length === 0 ? 0 : (page - 1) * pageSize + 1}
            {" "}to{" "}
            {Math.min(page * pageSize, filteredData.length)}
            {" "}of {filteredData.length} entries
          </p>

          <div className="flex items-center gap-1">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded border px-3 py-2 text-sm disabled:opacity-40"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (number) => (
                <button
                  key={number}
                  onClick={() => setPage(number)}
                  className={`rounded border px-3 py-2 text-sm ${
                    page === number
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {number}
                </button>
              )
            )}

            <button
              disabled={page >= totalPages || totalPages === 0}
              onClick={() => setPage((p) => p + 1)}
              className="rounded border px-3 py-2 text-sm disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* View Payment Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-lg bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-4">
              <h2 className="text-lg font-semibold">Payment Details</h2>
              <button
                onClick={() => setSelectedPayment(null)}
                className="text-2xl text-gray-500"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 p-5 text-sm">
              <p><strong>Member:</strong> {selectedPayment.member}</p>
              <p><strong>Member ID:</strong> {selectedPayment.memberId}</p>
              <p><strong>Date:</strong> {selectedPayment.date}</p>
              <p><strong>Receipt:</strong> {selectedPayment.receipt}</p>
              <p><strong>Payment Mode:</strong> {selectedPayment.mode}</p>
              <p><strong>Amount:</strong> {formatAmount(selectedPayment.amount)}</p>
              <p className="col-span-2">
                <strong>Payment For:</strong> {selectedPayment.paymentFor}
              </p>
              <p className="col-span-2 break-all">
                <strong>Reference:</strong> {selectedPayment.reference}
              </p>
            </div>

            <div className="flex justify-end border-t p-4">
              <button
                onClick={() => setSelectedPayment(null)}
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
};

export default MembershipPayments;
