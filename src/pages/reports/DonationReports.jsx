
import React, { useMemo, useState } from "react";
import {
  Search,
  RotateCcw,
  FileSpreadsheet,
  ChevronUp,
  ChevronDown,
  PlusCircle,
  MinusCircle,
} from "lucide-react";
import * as XLSX from "xlsx";

// Sample records based on the screenshot
const initialDonations = [
  {
    id: 1,
    invoiceId: "INV-20261209-7010",
    donationDate: "2026-12-09",
    donorName: "Rekha",
    fatherName: "Ramadhar Singh",
    donationType: "Cash donation",
    amount: 5000,
    phone: "7078547912",
    paymentType: "Cash",
    email: "",
    address: "",
    purpose: "General Donation",
  },
  {
    id: 2,
    invoiceId: "INV-20261209-3135",
    donationDate: "2026-12-09",
    donorName: "Seema",
    fatherName: "MangiLal Chandel",
    donationType: "Cash donation",
    amount: 5000,
    phone: "7078547912",
    paymentType: "Online",
    email: "",
    address: "",
    purpose: "General Donation",
  },
  {
    id: 3,
    invoiceId: "INV-20261209-4757",
    donationDate: "2026-12-09",
    donorName: "Seema",
    fatherName: "MangiLal Chandel",
    donationType: "Cash donation",
    amount: 4999,
    phone: "7078547912",
    paymentType: "Online",
    email: "",
    address: "",
    purpose: "General Donation",
  },
  {
    id: 4,
    invoiceId: "INV-20261209-9336",
    donationDate: "2026-12-09",
    donorName: "Rajesh Sharma",
    fatherName: "Ramadhar Singh",
    donationType: "In kind",
    amount: 500,
    phone: "7078547912",
    paymentType: "",
    email: "",
    address: "",
    purpose: "General Donation",
  },
];

const formatAmount = (amount) =>
  `₹ ${Number(amount).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const inputClass =
  "w-full h-[42px] rounded border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const DonationReports = () => {
  const [donations] = useState(initialDonations);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [entries, setEntries] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedRows, setExpandedRows] = useState([]);

  // Apply filters and search
  const filteredDonations = useMemo(() => {
    return donations.filter((item) => {
      const donationDate = item.donationDate;

      const matchesStartDate =
        !startDate || donationDate >= startDate;

      const matchesEndDate =
        !endDate || donationDate <= endDate;

      const matchesType =
        filterType === "All" || item.donationType === filterType;

      const searchValue = searchText.toLowerCase().trim();

      const matchesSearch =
        !searchValue ||
        [
          item.invoiceId,
          item.donorName,
          item.fatherName,
          item.donationType,
          item.phone,
          item.paymentType,
          item.donationDate,
          item.amount,
        ]
          .join(" ")
          .toLowerCase()
          .includes(searchValue);

      return (
        matchesStartDate &&
        matchesEndDate &&
        matchesType &&
        matchesSearch
      );
    });
  }, [donations, startDate, endDate, filterType, searchText]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredDonations.length / entries)
  );

  const startIndex = (currentPage - 1) * entries;

  const currentDonations = filteredDonations.slice(
    startIndex,
    startIndex + entries
  );

  const firstEntry =
    filteredDonations.length === 0 ? 0 : startIndex + 1;

  const lastEntry = Math.min(
    startIndex + entries,
    filteredDonations.length
  );

  // Search and filter actions
  const handleSearch = () => {
    setCurrentPage(1);
  };

  const handleReset = () => {
    setStartDate("");
    setEndDate("");
    setFilterType("All");
    setSearchText("");
    setCurrentPage(1);
  };

  // Expand / collapse row
  const toggleRow = (id) => {
    setExpandedRows((previous) =>
      previous.includes(id)
        ? previous.filter((rowId) => rowId !== id)
        : [...previous, id]
    );
  };

  // Export Excel
  const exportExcel = () => {
    const excelData = filteredDonations.map((item, index) => ({
      "S.No.": index + 1,
      "Invoice ID": item.invoiceId,
      "Donation Date": item.donationDate,
      "Donor Name": item.donorName,
      "Father Name": item.fatherName,
      "Donation Type": item.donationType,
      Amount: item.amount,
      Phone: item.phone,
      "Payment Type": item.paymentType,
      Purpose: item.purpose,
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Donation Report"
    );

    XLSX.writeFile(workbook, "Donation_Report.xlsx");
  };

  // Sort table by column
  const [sortConfig, setSortConfig] = useState({
    key: "id",
    direction: "asc",
  });

  const sortedDonations = useMemo(() => {
    return [...currentDonations].sort((a, b) => {
      const first = a[sortConfig.key];
      const second = b[sortConfig.key];

      let comparison;

      if (typeof first === "number" && typeof second === "number") {
        comparison = first - second;
      } else {
        comparison = String(first ?? "").localeCompare(
          String(second ?? "")
        );
      }

      return sortConfig.direction === "asc"
        ? comparison
        : -comparison;
    });
  }, [currentDonations, sortConfig]);

  const handleSort = (key) => {
    setSortConfig((previous) => ({
      key,
      direction:
        previous.key === key && previous.direction === "asc"
          ? "desc"
          : "asc",
    }));
  };

  const SortButton = ({ label, sortKey }) => (
    <button
      type="button"
      onClick={() => handleSort(sortKey)}
      className="inline-flex items-center gap-1 text-left font-semibold hover:text-blue-600"
    >
      {label}
      {sortConfig.key === sortKey ? (
        sortConfig.direction === "asc" ? (
          <ChevronUp size={15} />
        ) : (
          <ChevronDown size={15} />
        )
      ) : (
        <span className="text-slate-400">↕</span>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#F4F6F9] p-3 sm:p-4 lg:p-5">

      {/* Page Heading */}
      <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-2xl sm:text-3xl font-normal text-slate-800">
          Donation Report
        </h1>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-blue-600">Home</span>
          <span className="text-slate-400">/</span>
          <span className="text-slate-700">Donation Report</span>
        </div>
      </div>

      {/* Main Donation Panel */}
      <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">

        {/* Blue Header */}
        <div className="bg-[#087CF0] px-5 py-4 text-white">
          <h2 className="text-xl sm:text-2xl font-normal">
            Donation List
          </h2>
        </div>

        <div className="p-3 sm:p-5">

          {/* Date and Filter Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[1.15fr_1.15fr_0.8fr_auto_auto] gap-3 items-end">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setCurrentPage(1);
                }}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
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
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                Filter
              </label>
              <select
                value={filterType}
                onChange={(e) => {
                  setFilterType(e.target.value);
                  setCurrentPage(1);
                }}
                className={inputClass}
              >
                <option value="All">All</option>
                <option value="Cash donation">Cash donation</option>
                <option value="In kind">In kind</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleSearch}
              className="h-[42px] flex items-center justify-center gap-2 rounded bg-[#087CF0] px-5 text-sm font-medium text-white hover:bg-blue-700"
            >
              <Search size={17} />
              Search
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="h-[42px] flex items-center justify-center gap-2 rounded bg-[#6C757D] px-5 text-sm font-medium text-white hover:bg-slate-700"
            >
              <RotateCcw size={17} />
              Reset
            </button>
          </div>

          {/* Excel Export */}
          <div className="mt-8 mb-4">
            <button
              type="button"
              onClick={exportExcel}
              className="flex items-center justify-center gap-2 rounded bg-[#28A745] px-4 py-3 text-sm font-medium text-white hover:bg-green-700"
            >
              <FileSpreadsheet size={18} />
              Export Excel
            </button>
          </div>

          <div className="border-t border-slate-200 my-4" />

          {/* Table Controls */}
          <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

            <div className="flex items-center gap-2 text-sm text-slate-700">
              <span>Show</span>

              <select
                value={entries}
                onChange={(e) => {
                  setEntries(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="h-9 rounded border border-slate-300 bg-white px-2 outline-none focus:border-blue-500"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>

              <span>entries</span>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <label htmlFor="donationSearch">Search:</label>

              <input
                id="donationSearch"
                type="search"
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-9 w-full sm:w-[190px] rounded border border-slate-300 px-3 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Responsive Table */}
          <div className="w-full overflow-x-auto border border-slate-200">
            <table className="w-full min-w-[1150px] border-collapse text-sm">

              <thead className="bg-white">
                <tr className="text-slate-800">

                  <th className="border border-slate-200 px-3 py-4 text-left">
                    <SortButton label="S.No." sortKey="id" />
                  </th>

                  <th className="border border-slate-200 px-3 py-4 text-left">
                    <SortButton label="Invoice ID" sortKey="invoiceId" />
                  </th>

                  <th className="border border-slate-200 px-3 py-4 text-left">
                    <SortButton label="Donation Date" sortKey="donationDate" />
                  </th>

                  <th className="border border-slate-200 px-3 py-4 text-left">
                    <SortButton label="Donor Name" sortKey="donorName" />
                  </th>

                  <th className="border border-slate-200 px-3 py-4 text-left">
                    <SortButton label="Father Name" sortKey="fatherName" />
                  </th>

                  <th className="border border-slate-200 px-3 py-4 text-left">
                    <SortButton label="Donation Type" sortKey="donationType" />
                  </th>

                  <th className="border border-slate-200 px-3 py-4 text-left">
                    <SortButton label="Amount" sortKey="amount" />
                  </th>

                  <th className="border border-slate-200 px-3 py-4 text-left">
                    <SortButton label="Phone" sortKey="phone" />
                  </th>

                  <th className="border border-slate-200 px-3 py-4 text-left">
                    <SortButton label="Payment Type" sortKey="paymentType" />
                  </th>

                </tr>
              </thead>

              <tbody>
                {sortedDonations.length > 0 ? (
                  sortedDonations.map((item, index) => {
                    const isExpanded = expandedRows.includes(item.id);

                    return (
                      <React.Fragment key={item.id}>

                        <tr className="odd:bg-[#F1F1F1] even:bg-white hover:bg-blue-50">

                          <td className="border border-slate-200 px-3 py-3">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => toggleRow(item.id)}
                                className="text-blue-600 hover:text-blue-800"
                                aria-label="Expand donation details"
                              >
                                {isExpanded ? (
                                  <MinusCircle size={21} fill="#087CF0" color="white" />
                                ) : (
                                  <PlusCircle size={21} fill="#087CF0" color="white" />
                                )}
                              </button>

                              {startIndex + index + 1}
                            </div>
                          </td>

                          <td className="border border-slate-200 px-3 py-3 whitespace-nowrap">
                            {item.invoiceId}
                          </td>

                          <td className="border border-slate-200 px-3 py-3 whitespace-nowrap">
                            {item.donationDate}
                          </td>

                          <td className="border border-slate-200 px-3 py-3">
                            {item.donorName}
                          </td>

                          <td className="border border-slate-200 px-3 py-3">
                            {item.fatherName}
                          </td>

                          <td className="border border-slate-200 px-3 py-3">
                            {item.donationType}
                          </td>

                          <td className="border border-slate-200 px-3 py-3 whitespace-nowrap">
                            {formatAmount(item.amount)}
                          </td>

                          <td className="border border-slate-200 px-3 py-3">
                            {item.phone}
                          </td>

                          <td className="border border-slate-200 px-3 py-3">
                            {item.paymentType}
                          </td>
                        </tr>

                        {/* Expanded Donation Details */}
                        {isExpanded && (
                          <tr className="bg-blue-50">
                            <td
                              colSpan={9}
                              className="border border-slate-200 p-4"
                            >
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div>
                                  <p className="text-xs text-slate-500">
                                    Invoice ID
                                  </p>
                                  <p className="font-medium mt-1">
                                    {item.invoiceId}
                                  </p>
                                </div>

                                <div>
                                  <p className="text-xs text-slate-500">
                                    Donor Name
                                  </p>
                                  <p className="font-medium mt-1">
                                    {item.donorName}
                                  </p>
                                </div>

                                <div>
                                  <p className="text-xs text-slate-500">
                                    Donation Purpose
                                  </p>
                                  <p className="font-medium mt-1">
                                    {item.purpose || "-"}
                                  </p>
                                </div>

                                <div>
                                  <p className="text-xs text-slate-500">
                                    Donation Amount
                                  </p>
                                  <p className="font-semibold mt-1">
                                    {formatAmount(item.amount)}
                                  </p>
                                </div>

                                <div>
                                  <p className="text-xs text-slate-500">
                                    Father Name
                                  </p>
                                  <p className="font-medium mt-1">
                                    {item.fatherName}
                                  </p>
                                </div>

                                <div>
                                  <p className="text-xs text-slate-500">
                                    Phone
                                  </p>
                                  <p className="font-medium mt-1">
                                    {item.phone}
                                  </p>
                                </div>

                                <div>
                                  <p className="text-xs text-slate-500">
                                    Donation Type
                                  </p>
                                  <p className="font-medium mt-1">
                                    {item.donationType}
                                  </p>
                                </div>

                                <div>
                                  <p className="text-xs text-slate-500">
                                    Payment Type
                                  </p>
                                  <p className="font-medium mt-1">
                                    {item.paymentType || "-"}
                                  </p>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}

                      </React.Fragment>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={9}
                      className="border border-slate-200 px-3 py-8 text-center text-slate-500"
                    >
                      No data available in table
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

            <p className="text-sm text-slate-600">
              Showing {firstEntry} to {lastEntry} of{" "}
              {filteredDonations.length} entries
            </p>

            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((page) => Math.max(1, page - 1))
                }
                className="rounded border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  type="button"
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`rounded border px-3 py-2 text-sm ${
                    currentPage === index + 1
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-300 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {index + 1}
                </button>
              ))}

              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() =>
                  setCurrentPage((page) =>
                    Math.min(totalPages, page + 1)
                  )
                }
                className="rounded border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <footer className="mt-5 border-t border-slate-200 pt-5 flex flex-col sm:flex-row justify-between gap-2 text-sm text-slate-500">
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

export default DonationReports;
