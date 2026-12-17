
import React, { useMemo, useState } from "react";
import {
  Eye,
  Pencil,
  Receipt,
  Download,
  Printer,
  Search,
  ChevronLeft,
  ChevronRight,
  FileText,
} from "lucide-react";

const donationData = [
  {
    id: 1,
    name: "Rekha",
    type: "Online Donation",
    amount: 5000,
    email: "garimamanral1447@gmail.com",
    mobile: "7078547912",
    pan: "AAHCN1234H",
    date: "09-12-2026",
    status: "Complete",
  },
  {
    id: 2,
    name: "Seema",
    type: "Online Donation",
    amount: 5000,
    email: "garimamanral@144",
    mobile: "7078547912",
    pan: "890900908898",
    date: "09-12-2026",
    status: "Complete",
  },
  {
    id: 3,
    name: "Seema",
    type: "Online Donation",
    amount: 4999,
    email: "garimamanral@144",
    mobile: "7078547912",
    pan: "890900908898",
    date: "09-12-2026",
    status: "Failed",
  },
  {
    id: 4,
    name: "Rajesh Sharma",
    type: "In Kind",
    amount: 500,
    email: "garimamanral1447@gmail.com",
    mobile: "7078547912",
    pan: "123456123145",
    date: "09-12-2026",
    status: "Complete",
  },
  {
    id: 5,
    name: "Rajesh Sharma",
    type: "Online Donation",
    amount: 500,
    email: "Rajesh@mail.com",
    mobile: "7078547912",
    pan: "Not Available",
    date: "08-12-2026",
    status: "Complete",
  },
  {
    id: 6,
    name: "Rajesh Sharma",
    type: "Online Donation",
    amount: 500,
    email: "Rajesh@mail.com",
    mobile: "7078547912",
    pan: "Not Available",
    date: "08-12-2026",
    status: "Complete",
  },
  {
    id: 7,
    name: "Rajesh Sharma",
    type: "In Kind",
    amount: 500,
    email: "Rajesh@mail.com",
    mobile: "7078547912",
    pan: "123456123145",
    date: "08-12-2026",
    status: "Complete",
  },
  {
    id: 8,
    name: "Krishna Murari",
    type: "Online Donation",
    amount: 500,
    email: "tgsmurari@gmail.com",
    mobile: "7210449958",
    pan: "Not Available",
    date: "02-12-2026",
    status: "Failed",
  },
  {
    id: 9,
    name: "Suneel",
    type: "Online Donation",
    amount: 500,
    email: "suneel2yuvetxperia@gmail.com",
    mobile: "8839406746",
    pan: "AAATD6622R",
    date: "01-12-2026",
    status: "Complete",
  },
  {
    id: 10,
    name: "Garima Manral",
    type: "Online Donation",
    amount: 500,
    email: "garimama447@gmail.com",
    mobile: "9839406746",
    pan: "AAATD6622R",
    date: "01-12-2026",
    status: "Complete",
  },
  ...Array.from({ length: 10 }, (_, index) => ({
    id: index + 11,
    name: "Sample Donor",
    type: "Online Donation",
    amount: 500,
    email: "donor@example.com",
    mobile: "9876543210",
    pan: "Not Available",
    date: "01-12-2026",
    status: "Complete",
  })),
];

const DonationLog = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filteredData = useMemo(() => {
    const value = search.toLowerCase();

    return donationData.filter((item) =>
      [
        item.name,
        item.type,
        item.email,
        item.mobile,
        item.pan,
        item.date,
        item.status,
      ].some((field) => String(field).toLowerCase().includes(value))
    );
  }, [search]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));

  const currentData = filteredData.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const exportCSV = () => {
    const headers = [
      "S.N.",
      "Donor Name",
      "Donation Type",
      "Amount",
      "Email",
      "Mobile Number",
      "Aadhar/PAN Number",
      "Date",
      "Payment Status",
    ];

    const rows = filteredData.map((item) => [
      item.id,
      item.name,
      item.type,
      item.amount,
      item.email,
      item.mobile,
      item.pan,
      item.date,
      item.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${value}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "donation-logs.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleAction = (action, donation) => {
    if (action === "view") {
      alert(`Viewing donation of ${donation.name}`);
    } else if (action === "edit") {
      alert(`Edit donation ID: ${donation.id}`);
    } else if (action === "receipt") {
      alert(`Receipt for ${donation.name}`);
    } else if (action === "download") {
      alert(`Download donation ID: ${donation.id}`);
    } else if (action === "print") {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] p-4 md:p-6">

      {/* Page Heading */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-gray-800">
          Donation Logs
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-500">Home</span>
          <span className="mx-2">/</span>
          Donation Log
        </div>
      </div>

      {/* Table Card */}
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">

        {/* Toolbar */}
        <div className="flex flex-col gap-4 border-b border-gray-200 p-4 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex flex-wrap gap-1">
            <button
              onClick={() => navigator.clipboard.writeText(
                filteredData.map((item) =>
                  `${item.name} | ${item.amount} | ${item.status}`
                ).join("\n")
              )}
              className="rounded-l bg-[#687780] px-4 py-2 text-sm text-white hover:bg-gray-700"
            >
              Copy
            </button>

            <button
              onClick={exportCSV}
              className="bg-[#687780] px-4 py-2 text-sm text-white hover:bg-gray-700"
            >
              CSV
            </button>

            <button
              onClick={exportCSV}
              className="bg-[#687780] px-4 py-2 text-sm text-white hover:bg-gray-700"
            >
              Excel
            </button>

            <button
              onClick={() => window.print()}
              className="bg-[#687780] px-4 py-2 text-sm text-white hover:bg-gray-700"
            >
              PDF
            </button>

            <button
              onClick={() => window.print()}
              className="bg-[#687780] px-4 py-2 text-sm text-white hover:bg-gray-700"
            >
              Print
            </button>

            <button
              className="rounded-r bg-[#687780] px-4 py-2 text-sm text-white hover:bg-gray-700"
            >
              Column visibility
              <span className="ml-1">⌄</span>
            </button>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">
              Search:
            </label>

            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-3 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search..."
                className="w-full rounded border border-gray-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 lg:w-48"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto p-4">
          <table className="w-full min-w-[1150px] border-collapse text-left text-sm">

            <thead>
              <tr className="bg-white text-gray-800">
                {[
                  "S.N.",
                  "Donor Name",
                  "Donation Type",
                  "Amount",
                  "Email",
                  "Mobile Number",
                  "Aadhar/PAN Number",
                  "Date",
                  "Payment Status",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="border border-gray-200 px-3 py-4 font-semibold"
                  >
                    {heading}
                    <span className="ml-1 text-gray-400">↕</span>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {currentData.length > 0 ? (
                currentData.map((item, index) => (
                  <tr
                    key={item.id}
                    className="bg-white hover:bg-gray-50 even:bg-[#F2F2F2]"
                  >
                    <td className="border border-gray-200 px-3 py-5">
                      {(page - 1) * pageSize + index + 1}
                    </td>

                    <td className="border border-gray-200 px-3 py-5 font-medium">
                      {item.name}
                    </td>

                    <td className="border border-gray-200 px-3 py-5">
                      {item.type}
                      {item.type === "In Kind" && (
                        <Eye size={16} className="ml-1 inline text-blue-500" />
                      )}
                    </td>

                    <td className="border border-gray-200 px-3 py-5">
                      ₹ {item.amount.toFixed(2)}
                    </td>

                    <td className="border border-gray-200 px-3 py-5">
                      {item.email}
                    </td>

                    <td className="border border-gray-200 px-3 py-5">
                      {item.mobile}
                    </td>

                    <td className="border border-gray-200 px-3 py-5">
                      {item.pan}
                    </td>

                    <td className="border border-gray-200 px-3 py-5">
                      {item.date}
                    </td>

                    <td className="border border-gray-200 px-3 py-5">
                      <span
                        className={`rounded px-2 py-1 text-xs font-bold text-white ${
                          item.status === "Complete"
                            ? "bg-green-600"
                            : "bg-red-500"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="border border-gray-200 px-3 py-5">
                      <div className="flex max-w-[100px] flex-wrap gap-1">
                        <button
                          title="View"
                          onClick={() => handleAction("view", item)}
                          className="rounded bg-blue-600 p-2 text-white hover:bg-blue-700"
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          title="Edit"
                          onClick={() => handleAction("edit", item)}
                          className="rounded bg-green-600 p-2 text-white hover:bg-green-700"
                        >
                          <Pencil size={16} />
                        </button>

                        {item.status === "Complete" && (
                          <>
                            <button
                              title="Receipt"
                              onClick={() => handleAction("receipt", item)}
                              className="rounded bg-yellow-500 p-2 text-white hover:bg-yellow-600"
                            >
                              <Receipt size={16} />
                            </button>

                            <button
                              title="Download"
                              onClick={() => handleAction("download", item)}
                              className="rounded bg-cyan-600 p-2 text-white hover:bg-cyan-700"
                            >
                              <Download size={16} />
                            </button>

                            <button
                              title="Print"
                              onClick={() => handleAction("print", item)}
                              className="rounded bg-gray-600 p-2 text-white hover:bg-gray-700"
                            >
                              <Printer size={16} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="10"
                    className="border border-gray-200 p-8 text-center text-gray-500"
                  >
                    No donation records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col gap-4 border-t border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="text-sm text-gray-600">
            Showing{" "}
            {filteredData.length === 0 ? 0 : (page - 1) * pageSize + 1}
            {" "}to{" "}
            {Math.min(page * pageSize, filteredData.length)}
            {" "}of {filteredData.length} entries

            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
              className="ml-3 rounded border border-gray-300 px-2 py-1"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>

          <div className="flex items-center gap-1">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="rounded border border-gray-300 px-3 py-2 text-sm disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>

            <span className="rounded bg-blue-600 px-4 py-2 text-sm text-white">
              {page}
            </span>

            <span className="px-2 text-sm text-gray-500">
              of {totalPages}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="rounded border border-gray-300 px-3 py-2 text-sm disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationLog;
