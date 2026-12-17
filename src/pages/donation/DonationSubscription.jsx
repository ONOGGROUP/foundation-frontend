
import React, { useMemo, useState } from "react";

const subscriptionData = [
  {
    id: 1,
    subscriptionId: "SUB-1796122849-9DEF7712",
    planId: "plan_U6I5DoENIIKYVc",
    gateway: "razorpay",
    customerId: "—",
    nextDue: "—",
    createdAt: "Dec 01, 2026, 04:30 PM",
    status: "Created",
  },
  {
    id: 2,
    subscriptionId: "SUB-1796122382-932DA489",
    planId: "—",
    gateway: "razorpay",
    customerId: "—",
    nextDue: "—",
    createdAt: "Dec 01, 2026, 03:33 PM",
    status: "Created",
  },
  {
    id: 3,
    subscriptionId: "SUB-1796118805-A9419B31",
    planId: "—",
    gateway: "razorpay",
    customerId: "—",
    nextDue: "—",
    createdAt: "Dec 01, 2026, 03:23 PM",
    status: "Created",
  },
  {
    id: 4,
    subscriptionId: "SUB-1796118799-8F0341BE",
    planId: "—",
    gateway: "razorpay",
    customerId: "—",
    nextDue: "—",
    createdAt: "Dec 01, 2026, 03:23 PM",
    status: "Created",
  },
  {
    id: 5,
    subscriptionId: "SUB-1796118797-B3BD6255",
    planId: "—",
    gateway: "razorpay",
    customerId: "—",
    nextDue: "—",
    createdAt: "Dec 01, 2026, 03:22 PM",
    status: "Created",
  },
  {
    id: 6,
    subscriptionId: "SUB-1796118761-28F4828B",
    planId: "—",
    gateway: "razorpay",
    customerId: "—",
    nextDue: "—",
    createdAt: "Dec 01, 2026, 03:22 PM",
    status: "Created",
  },
  {
    id: 7,
    subscriptionId: "SUB-1795678249-D7B92970",
    planId: "plan_U4ipn0XWbxbrmk",
    gateway: "razorpay",
    customerId: "—",
    nextDue: "—",
    createdAt: "Nov 26, 2026, 07:30 AM",
    status: "Created",
  },
  {
    id: 8,
    subscriptionId: "SUB-1796122349-94A4ADCE",
    planId: "plan_U6kwQ3U6vEsoAY",
    gateway: "razorpay",
    customerId: "pay_U6kwpZs1gmev5",
    nextDue: "Jan 01, 2027",
    createdAt: "Dec 01, 2026, 04:22 PM",
    status: "Active",
  },
  {
    id: 9,
    subscriptionId: "SUB-1796121665-89304FFE",
    planId: "plan_U6kkNedP6V7a4p",
    gateway: "razorpay",
    customerId: "pay_U6kkW6RVq4rrU",
    nextDue: "Jan 01, 2027",
    createdAt: "Dec 01, 2026, 04:11 PM",
    status: "Active",
  },
  {
    id: 10,
    subscriptionId: "SUB-1796120292-4E8D3BDD",
    planId: "plan_U6kMD4R25G6xyh",
    gateway: "razorpay",
    customerId: "pay_U6kMU5MIQIstmp",
    nextDue: "Jan 01, 2027",
    createdAt: "Dec 01, 2026, 03:48 PM",
    status: "Active",
  },
  {
    id: 11,
    subscriptionId: "SUB-1796120293-4E8D3BDE",
    planId: "plan_U6kMD4R25G6xyh",
    gateway: "razorpay",
    customerId: "pay_U6kMU5MIQIstmp",
    nextDue: "Jan 01, 2027",
    createdAt: "Dec 01, 2026, 03:40 PM",
    status: "Active",
  },
  {
    id: 12,
    subscriptionId: "SUB-1796120294-4E8D3BDF",
    planId: "plan_U6kMD4R25G6xyh",
    gateway: "razorpay",
    customerId: "pay_U6kMU5MIQIstmp",
    nextDue: "Jan 01, 2027",
    createdAt: "Dec 01, 2026, 03:35 PM",
    status: "Active",
  },
  {
    id: 13,
    subscriptionId: "SUB-1796120295-4E8D3BE0",
    planId: "plan_U6kMD4R25G6xyh",
    gateway: "razorpay",
    customerId: "pay_U6kMU5MIQIstmp",
    nextDue: "Jan 01, 2027",
    createdAt: "Dec 01, 2026, 03:30 PM",
    status: "Active",
  },
];

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const chartValues = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 10];

export default function DonationSubscription() {
  const [planId, setPlanId] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [appliedFilters, setAppliedFilters] = useState({
    planId: "",
    fromDate: "",
    toDate: "",
  });

  const filteredData = useMemo(() => {
    return subscriptionData.filter((item) => {
      const matchesSearch = Object.values(item).some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase())
      );

      const matchesPlan =
        !appliedFilters.planId ||
        item.planId.toLowerCase().includes(appliedFilters.planId.toLowerCase());

      const itemDate = new Date(item.createdAt);
      const matchesFrom =
        !appliedFilters.fromDate ||
        itemDate >= new Date(appliedFilters.fromDate);

      const matchesTo =
        !appliedFilters.toDate ||
        itemDate <= new Date(`${appliedFilters.toDate}T23:59:59`);

      return matchesSearch && matchesPlan && matchesFrom && matchesTo;
    });
  }, [search, appliedFilters]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / entries));

  const paginatedData = filteredData.slice(
    (currentPage - 1) * entries,
    currentPage * entries
  );

  const applyFilters = () => {
    setAppliedFilters({ planId, fromDate, toDate });
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setPlanId("");
    setFromDate("");
    setToDate("");
    setSearch("");
    setAppliedFilters({ planId: "", fromDate: "", toDate: "" });
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-[#eaf5fc] p-4 md:p-6">
      {/* Page Heading */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="flex items-center gap-3 text-2xl font-bold text-slate-800">
          <span className="text-blue-600">♥</span>
          All Subscriptions
        </h1>

        <div className="text-sm text-slate-500">
          <span className="text-blue-600">Home</span>
          <span className="mx-2">/</span>
          All Subscriptions
        </div>
      </div>

      {/* Filter Section */}
      <section className="mb-7 rounded-lg bg-white p-5 shadow-md">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Plan ID
            </label>
            <input
              type="text"
              value={planId}
              onChange={(e) => setPlanId(e.target.value)}
              placeholder="Enter Plan ID"
              className="w-full rounded-full border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              From Date
            </label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-full rounded-full border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              To Date
            </label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="w-full rounded-full border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Show Entries
            </label>
            <select
              value={entries}
              onChange={(e) => {
                setEntries(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="w-full rounded-full border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500"
            >
              {[10, 25, 50, 100].map((number) => (
                <option key={number} value={number}>
                  {number}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap justify-end gap-3">
          <button
            onClick={applyFilters}
            className="rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            🔍 Apply Filters
          </button>

          <button
            onClick={resetFilters}
            className="rounded-full bg-slate-500 px-7 py-3 text-sm font-semibold text-white hover:bg-slate-600"
          >
            ↻ Reset
          </button>
        </div>
      </section>

      {/* Chart Section */}
      <section className="mb-7 overflow-hidden rounded-lg bg-white shadow-md">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-5 py-3">
          <h2 className="font-bold text-white">
            ▥ Subscriptions Created in 2026
          </h2>
        </div>

        <div className="p-5">
          <div className="mb-4 flex items-center justify-center gap-2 text-sm text-slate-500">
            <span className="h-3 w-8 border border-blue-400 bg-blue-300" />
            Subscriptions Created
          </div>

          <div className="flex h-48 items-end border-b border-l border-slate-300 px-2">
            {months.map((month, index) => (
              <div
                key={month}
                className="flex h-full flex-1 flex-col items-center justify-end"
              >
                <div className="flex h-full w-full items-end justify-center border-b border-dashed border-slate-200">
                  {chartValues[index] > 0 && (
                    <div
                      title={`${chartValues[index]} subscriptions`}
                      style={{ height: `${chartValues[index] * 10}%` }}
                      className="w-2/3 max-w-16 border border-blue-500 bg-blue-300/80"
                    />
                  )}
                </div>
                <span className="mt-2 text-xs text-slate-500">{month}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-slate-400">
            Monthly subscription count
          </p>
        </div>
      </section>

      {/* Subscription Table */}
      <section className="overflow-hidden rounded-lg bg-white shadow-md">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-5 py-3">
          <h2 className="font-bold text-white">☷ All Subscriptions</h2>
        </div>

        <div className="p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <label className="text-sm text-slate-600">
              Show
              <select
                value={entries}
                onChange={(e) => {
                  setEntries(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="mx-2 rounded border border-slate-300 px-2 py-1"
              >
                {[10, 25, 50, 100].map((number) => (
                  <option key={number} value={number}>
                    {number}
                  </option>
                ))}
              </select>
              entries
            </label>

            <div className="flex items-center gap-2 text-sm">
              <label htmlFor="subscription-search">Search:</label>
              <input
                id="subscription-search"
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-48 rounded border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse text-sm">
              <thead>
                <tr className="bg-blue-600 text-white">
                  {[
                    "S.N.",
                    "Subscription ID",
                    "Plan ID",
                    "Subscription Link",
                    "Customer ID",
                    "Next Due On",
                    "Created At",
                    "Status",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="border border-blue-400 px-4 py-4 text-center font-semibold"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {paginatedData.length > 0 ? (
                  paginatedData.map((item, index) => (
                    <tr
                      key={item.id}
                      className="text-center text-slate-700 odd:bg-slate-100 even:bg-white hover:bg-blue-50"
                    >
                      <td className="border border-slate-200 px-4 py-5">
                        {(currentPage - 1) * entries + index + 1}
                      </td>

                      <td className="border border-slate-200 px-4 py-5">
                        <button
                          type="button"
                          onClick={() =>
                            navigator.clipboard?.writeText(item.subscriptionId)
                          }
                          className="font-medium text-blue-600 hover:underline"
                          title="Copy Subscription ID"
                        >
                          {item.subscriptionId}
                        </button>
                      </td>

                      <td className="border border-slate-200 px-4 py-5">
                        {item.planId}
                      </td>

                      <td className="border border-slate-200 px-4 py-5">
                        {item.gateway}
                      </td>

                      <td className="border border-slate-200 px-4 py-5">
                        {item.customerId}
                      </td>

                      <td className="border border-slate-200 px-4 py-5">
                        {item.nextDue}
                      </td>

                      <td className="border border-slate-200 px-4 py-5">
                        {item.createdAt}
                      </td>

                      <td className="border border-slate-200 px-4 py-5">
                        <span
                          className={`inline-block min-w-24 rounded-full px-4 py-2 text-xs font-bold text-white ${
                            item.status === "Active"
                              ? "bg-green-600"
                              : "bg-cyan-600"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="8"
                      className="border border-slate-200 py-10 text-center text-slate-500"
                    >
                      No subscriptions found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600">
              Showing{" "}
              {filteredData.length === 0
                ? 0
                : (currentPage - 1) * entries + 1}{" "}
              to {Math.min(currentPage * entries, filteredData.length)} of{" "}
              {filteredData.length} entries
            </p>

            <div className="flex items-center gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => page - 1)}
                className="rounded border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`rounded border px-4 py-2 text-sm ${
                      currentPage === page
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-slate-300 hover:bg-blue-50"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((page) => page + 1)}
                className="rounded border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
