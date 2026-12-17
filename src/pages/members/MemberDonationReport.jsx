
import React, { useMemo, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
  LineChart, Line, Legend
} from "recharts";
import { Search, RotateCcw, History, Eye } from "lucide-react";

const members = [
  { name: "Garima Manral", donations: 3, donors: 3, amount: 10500, lastDonation: "09-12-2026", id: "USER-1A25913CB60-8190" },
  { name: "Rahul Sharma", donations: 2, donors: 2, amount: 4000, lastDonation: "08-12-2026", id: "USER-2026-002" },
  { name: "Amit Kumar", donations: 2, donors: 2, amount: 2500, lastDonation: "05-12-2026", id: "USER-2026-003" },
];

const monthlyData = [
  { month: "Apr 2026", amount: 0 },
  { month: "May 2026", amount: 0 },
  { month: "Jun 2026", amount: 0 },
  { month: "Jul 2026", amount: 0 },
  { month: "Aug 2026", amount: 0 },
  { month: "Sep 2026", amount: 0 },
  { month: "Oct 2026", amount: 0 },
  { month: "Nov 2026", amount: 0 },
  { month: "Dec 2026", amount: 10500 },
  { month: "Jan 2027", amount: 0 },
  { month: "Feb 2027", amount: 0 },
  { month: "Mar 2027", amount: 0 },
];

const yearlyData = [
  { fy: "2026-2027", donations: 3, amount: 10500 },
];

const formatCurrency = (amount) =>
  `₹ ${Number(amount).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
  })}`;

const Card = ({ title, value, color, subtitle }) => (
  <div className={`${color} rounded-md p-4 text-white shadow-sm min-h-[104px]`}>
    <h2 className="text-2xl font-semibold">{value}</h2>
    <p className="mt-2 text-sm">{title}</p>
    {subtitle && <p className="mt-1 text-xs opacity-80">{subtitle}</p>}
  </div>
);

export default function MemberDonationReport() {
  const [member, setMember] = useState("All Members");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [fy, setFy] = useState("2026-2027");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredMembers = useMemo(() => {
    return members.filter((item) => {
      const matchesMember =
        member === "All Members" || item.name === member;

      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.id.toLowerCase().includes(search.toLowerCase());

      return matchesMember && matchesSearch;
    });
  }, [member, search]);

  const totalAmount = filteredMembers.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const totalDonations = filteredMembers.reduce(
    (sum, item) => sum + item.donations,
    0
  );

  const totalCollection = 17000;
  const memberShare = totalCollection
    ? ((totalAmount / totalCollection) * 100).toFixed(2)
    : "0.00";

  const resetFilters = () => {
    setMember("All Members");
    setFromDate("");
    setToDate("");
    setFy("2026-2027");
    setSearch("");
    setCurrentPage(1);
  };

  const handleView = (item) => {
    alert(`Viewing donation details for ${item.name}`);
  };

  const handleHistory = (item) => {
    alert(`Donation history for ${item.name}`);
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">

      {/* Breadcrumb */}
      <div className="mb-5 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-blue-600">Home</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">Member Donation Report</span>
      </div>

      {/* Filters */}
      <div className="mb-5 rounded-md border-t-[3px] border-green-600 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">

          <div>
            <label className="mb-1 block text-sm font-semibold">Member</label>
            <select
              value={member}
              onChange={(e) => setMember(e.target.value)}
              className="w-full rounded border border-gray-300 p-2 text-sm outline-none focus:border-blue-500"
            >
              <option>All Members</option>
              {members.map((item) => (
                <option key={item.id}>{item.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">From</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-full rounded border border-gray-300 p-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">To</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="w-full rounded border border-gray-300 p-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              Monthly Report FY
            </label>
            <select
              value={fy}
              onChange={(e) => setFy(e.target.value)}
              className="w-full rounded border border-gray-300 p-2 text-sm"
            >
              <option>2026-2027</option>
              <option>2025-2026</option>
              <option>2024-2025</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => setCurrentPage(1)}
              className="w-full rounded bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-700"
            >
              Filter
            </button>
          </div>

          <div className="flex items-end">
            <button
              onClick={resetFilters}
              className="flex w-full items-center justify-center gap-2 rounded bg-gray-500 px-4 py-2 text-sm text-white hover:bg-gray-600"
            >
              <RotateCcw size={15} /> Reset
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card
          title="Collected by members"
          value={formatCurrency(totalAmount)}
          color="bg-[#17a2b8]"
        />
        <Card
          title="Total donation collection"
          value={formatCurrency(totalCollection)}
          color="bg-[#6c757d]"
        />
        <Card
          title="Members' share"
          value={`${memberShare}%`}
          color="bg-[#28a745]"
        />
        <Card
          title="Members who collected donations"
          value={filteredMembers.filter((item) => item.amount > 0).length}
          color="bg-[#ffc107] !text-gray-900"
        />
      </div>

      {/* Top Members and Contribution */}
      <div className="mb-5 grid grid-cols-1 gap-4 xl:grid-cols-2">

        <div className="rounded-md bg-white shadow-sm">
          <div className="border-b p-4 font-medium">
            Top Members (Comparison)
          </div>
          <div className="h-[330px] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={filteredMembers}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Bar dataKey="amount" fill="#28a745" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-md bg-white shadow-sm">
          <div className="border-b p-4 font-medium">
            % Contribution (of total collection)
          </div>
          <div className="h-[330px] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: "Members", value: totalAmount },
                    {
                      name: "Others",
                      value: Math.max(totalCollection - totalAmount, 0),
                    },
                  ]}
                  dataKey="value"
                  nameKey="name"
                  cx="45%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={110}
                  label={false}
                >
                  <Cell fill="#28a745" />
                  <Cell fill="#17a2b8" />
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Monthly and Yearly Report */}
      <div className="mb-5 grid grid-cols-1 gap-4 xl:grid-cols-3">

        <div className="rounded-md bg-white shadow-sm xl:col-span-2">
          <div className="border-b p-4 font-medium">
            Monthly Report (FY {fy})
          </div>
          <div className="h-[340px] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="amount"
                  name="Collection (₹)"
                  stroke="#17a2b8"
                  strokeWidth={3}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-md bg-white shadow-sm">
          <div className="border-b p-4 font-medium">
            Yearly Report (FY wise)
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3">FY</th>
                  <th className="p-3">Donations</th>
                  <th className="p-3">Amount</th>
                </tr>
              </thead>
              <tbody>
                {yearlyData.map((item) => (
                  <tr key={item.fy} className="border-t">
                    <td className="p-3">{item.fy}</td>
                    <td className="p-3">{item.donations}</td>
                    <td className="p-3 whitespace-nowrap">
                      {formatCurrency(item.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Member-wise Collection */}
      <div className="rounded-md bg-white shadow-sm">
        <div className="border-b p-4 font-medium">
          Member-wise Collection (top performers first)
        </div>

        <div className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {["Copy", "CSV", "Excel", "PDF", "Print", "Column visibility"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => item === "Print" && window.print()}
                  className="bg-[#6c757d] px-3 py-2 text-sm text-white hover:bg-gray-700"
                >
                  {item}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded border border-gray-300 p-2 sm:w-48"
            />
          </div>
        </div>

        <div className="overflow-x-auto px-4">
          <table className="w-full min-w-[900px] border-collapse text-left text-sm">
            <thead className="bg-gray-50">
              <tr>
                {[
                  "Rank",
                  "Member",
                  "Donations",
                  "Donors",
                  "Total Amount",
                  "% of Total",
                  "Last Donation",
                  "Actions",
                ].map((heading) => (
                  <th key={heading} className="border p-3 font-semibold">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredMembers.map((item, index) => (
                <tr key={item.id} className="even:bg-gray-50 hover:bg-blue-50">
                  <td className="border p-3">{index + 1}</td>

                  <td className="border p-3">
                    <div className="font-medium">{item.name}</div>
                    <div className="mt-1 text-xs text-gray-500">{item.id}</div>
                  </td>

                  <td className="border p-3">{item.donations}</td>
                  <td className="border p-3">{item.donors}</td>

                  <td className="border p-3 font-medium">
                    {formatCurrency(item.amount)}
                  </td>

                  <td className="border p-3">
                    {totalAmount
                      ? ((item.amount / totalAmount) * 100).toFixed(2)
                      : "0.00"}%
                  </td>

                  <td className="border p-3">{item.lastDonation}</td>

                  <td className="border p-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleHistory(item)}
                        title="History"
                        className="rounded bg-[#17a2b8] p-2 text-white hover:bg-cyan-700"
                      >
                        <History size={16} />
                      </button>
                      <button
                        onClick={() => handleView(item)}
                        title="View"
                        className="rounded bg-green-600 p-2 text-white hover:bg-green-700"
                      >
                        <Eye size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredMembers.length === 0 && (
                <tr>
                  <td colSpan="8" className="p-6 text-center text-gray-500">
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
          <p className="text-sm text-gray-600">
            Showing {filteredMembers.length ? 1 : 0} to{" "}
            {filteredMembers.length} of {filteredMembers.length} entries
          </p>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              className="rounded border px-3 py-2 text-sm"
            >
              Previous
            </button>
            <button className="rounded border border-blue-600 bg-blue-600 px-3 py-2 text-sm text-white">
              {currentPage}
            </button>
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              className="rounded border px-3 py-2 text-sm"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
