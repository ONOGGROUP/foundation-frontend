
import React, { useMemo, useState } from "react";

const donationData = [
  {
    id: 1,
    title: "Books Assets",
    amount: 50000,
    banner: "https://placehold.co/120x70/e8f2ff/1765a8?text=Books+Assets",
    status: "In Complete",
    employee: "Rahul",
    date: "2026-12-09",
  },
  {
    id: 2,
    title: "Support Education for Underprivileged Children",
    amount: 50000,
    banner: "https://placehold.co/120x70/e8f2ff/1765a8?text=Education",
    status: "In Complete",
    employee: "Amit",
    date: "2026-12-09",
  },
  {
    id: 3,
    title: "Digital Learning for Rural Students",
    amount: 75000,
    banner: "https://placehold.co/120x70/e8f2ff/1765a8?text=Digital+Learning",
    status: "In Complete",
    employee: "Rahul",
    date: "2026-12-08",
  },
  {
    id: 4,
    title: "Empower Women Through Skill Development",
    amount: 60000,
    banner: "https://placehold.co/120x70/fce7f3/be185d?text=Women+Skills",
    status: "In Complete",
    employee: "Priya",
    date: "2026-12-08",
  },
  {
    id: 5,
    title: "Support Women Entrepreneurship",
    amount: 80000,
    banner: "https://placehold.co/120x70/fce7f3/be185d?text=Entrepreneurship",
    status: "In Complete",
    employee: "Amit",
    date: "2026-12-07",
  },
  {
    id: 6,
    title: "Healthcare and Awareness for Women",
    amount: 45000,
    banner: "https://placehold.co/120x70/fce7f3/be185d?text=Healthcare",
    status: "In Complete",
    employee: "Priya",
    date: "2026-12-07",
  },
  {
    id: 7,
    title: "Plant Trees for a Greener Future",
    amount: 40000,
    banner: "https://placehold.co/120x70/e6f4ea/15803d?text=Plant+Trees",
    status: "In Complete",
    employee: "Rahul",
    date: "2026-12-06",
  },
  {
    id: 8,
    title: "Clean Water and Sanitation Initiative",
    amount: 70000,
    banner: "https://placehold.co/120x70/e0f2fe/0369a1?text=Clean+Water",
    status: "In Complete",
    employee: "Amit",
    date: "2026-12-05",
  },
  {
    id: 9,
    title: "Save the Environment Campaign",
    amount: 30000,
    banner: "https://placehold.co/120x70/e6f4ea/15803d?text=Environment",
    status: "In Complete",
    employee: "Priya",
    date: "2026-12-04",
  },
  {
    id: 10,
    title: "Child Education Support",
    amount: 55000,
    banner: "https://placehold.co/120x70/e8f2ff/1765a8?text=Child+Education",
    status: "In Complete",
    employee: "Rahul",
    date: "2026-12-03",
  },
];

const DonationActivity = () => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [employee, setEmployee] = useState("");
  const [appliedFilter, setAppliedFilter] = useState({
    from: "",
    to: "",
    employee: "",
  });

  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = useMemo(() => {
    return donationData.filter((item) => {
      const matchesSearch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesEmployee =
        !appliedFilter.employee ||
        item.employee === appliedFilter.employee;

      const matchesFrom =
        !appliedFilter.from || item.date >= appliedFilter.from;

      const matchesTo =
        !appliedFilter.to || item.date <= appliedFilter.to;

      return (
        matchesSearch &&
        matchesEmployee &&
        matchesFrom &&
        matchesTo
      );
    });
  }, [search, appliedFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredData.length / entries)
  );

  const currentData = filteredData.slice(
    (currentPage - 1) * entries,
    currentPage * entries
  );

  const handleFilter = () => {
    setAppliedFilter({
      from: fromDate,
      to: toDate,
      employee,
    });
    setCurrentPage(1);
  };

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const formatAmount = (amount) =>
    `₹ ${amount.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
    })}`;

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">

      {/* Page Heading */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-gray-800">
          Donation Activity
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-600">Home</span>
          <span className="mx-2">/</span>
          Donation Activity
        </div>
      </div>

      {/* Filter Donations */}
      <div className="mb-6 overflow-hidden rounded-md border-t-[3px] border-blue-500 bg-white shadow-sm">

        <div className="border-b px-5 py-3">
          <h2 className="text-base font-medium text-gray-700">
            Filter Donations
          </h2>
        </div>

        <div className="grid grid-cols-1 items-end gap-4 p-5 md:grid-cols-2 xl:grid-cols-4">

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              From Date
            </label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-full rounded border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              To Date
            </label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="w-full rounded border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Select Employee
            </label>
            <select
              value={employee}
              onChange={(e) => setEmployee(e.target.value)}
              className="w-full rounded border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="">Select an option</option>
              <option value="Rahul">Rahul</option>
              <option value="Amit">Amit</option>
              <option value="Priya">Priya</option>
            </select>
          </div>

          <button
            onClick={handleFilter}
            className="rounded bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            View
          </button>

        </div>
      </div>

      {/* Donation Causes Table */}
      <div className="overflow-hidden rounded-md border-t-[3px] border-blue-500 bg-white shadow-sm">

        <div className="border-b px-5 py-3">
          <h2 className="text-base font-medium text-gray-700">
            Donation Causes
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 p-5">

          <div className="flex items-center gap-2 text-sm text-gray-600">
            Show
            <select
              value={entries}
              onChange={(e) => {
                setEntries(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="rounded border border-gray-300 px-2 py-1.5 outline-none"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
            </select>
            entries
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            Search:
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-48 rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>

        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto px-5 pb-5">
          <table className="w-full min-w-[850px] border-collapse text-left text-sm">

            <thead>
              <tr className="bg-gray-50 text-gray-800">
                {[
                  "S.N.",
                  "Cause/Case Title",
                  "Amount",
                  "Banner",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="border border-gray-200 px-3 py-4 font-semibold"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {currentData.length > 0 ? (
                currentData.map((item, index) => (
                  <tr
                    key={item.id}
                    className="odd:bg-white even:bg-gray-100 hover:bg-blue-50"
                  >
                    <td className="border border-gray-200 px-3 py-5">
                      {(currentPage - 1) * entries + index + 1}
                    </td>

                    <td className="border border-gray-200 px-3 py-5 font-medium text-gray-700">
                      {item.title}
                    </td>

                    <td className="whitespace-nowrap border border-gray-200 px-3 py-5">
                      {formatAmount(item.amount)}
                    </td>

                    <td className="border border-gray-200 px-3 py-3">
                      <img
                        src={item.banner}
                        alt={item.title}
                        className="h-16 w-28 rounded object-cover"
                      />
                    </td>

                    <td className="border border-gray-200 px-3 py-5">
                      <span className="whitespace-nowrap rounded bg-red-500 px-2 py-1 text-xs font-semibold text-white">
                        {item.status}
                      </span>
                    </td>

                    <td className="border border-gray-200 px-3 py-5">
                      <button
                        onClick={() =>
                          alert(`Analytics: ${item.title}`)
                        }
                        className="whitespace-nowrap rounded bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700"
                      >
                        View Analytics
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="border border-gray-200 py-8 text-center text-gray-500"
                  >
                    No donation causes found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t px-5 py-4">

          <p className="text-sm text-gray-600">
            Showing{" "}
            {filteredData.length === 0
              ? 0
              : (currentPage - 1) * entries + 1}
            {" "}to{" "}
            {Math.min(currentPage * entries, filteredData.length)}
            {" "}of {filteredData.length} entries
          </p>

          <div className="flex items-center">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="rounded-l border px-4 py-2 text-sm text-gray-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="border-y bg-blue-600 px-4 py-2 text-sm text-white">
              {currentPage}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="rounded-r border px-4 py-2 text-sm text-gray-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DonationActivity;
