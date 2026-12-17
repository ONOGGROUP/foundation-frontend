
import React, { useMemo, useState } from "react";

const donorData = [
  {
    id: 1,
    name: "Donor One",
    email: "donor1@example.com",
    mobile: "9876543210",
    fatherName: "Father Name",
    dob: "1995-12-16",
    anniversary: "2026-12-30",
    documentType: "Aadhar",
    documentNumber: "XXXX XXXX 1234",
    city: "Delhi",
  },
  {
    id: 2,
    name: "Donor Two",
    email: "donor2@example.com",
    mobile: "9876543211",
    fatherName: "Father Name",
    dob: "Not Available",
    anniversary: "2026-12-23",
    documentType: "Not Available",
    documentNumber: "Not Available",
    city: "Noida",
  },
  {
    id: 3,
    name: "Donor Three",
    email: "donor3@example.com",
    mobile: "9876543212",
    fatherName: "Father Name",
    dob: "1990-12-08",
    anniversary: "2026-12-15",
    documentType: "PAN",
    documentNumber: "ABCDE1234F",
    city: "Delhi",
  },
  ...Array.from({ length: 15 }, (_, index) => ({
    id: index + 4,
    name: `Donor ${index + 4}`,
    email: `donor${index + 4}@example.com`,
    mobile: "9876543210",
    fatherName: "Not Available",
    dob: "Not Available",
    anniversary: "Not Available",
    documentType: "PAN",
    documentNumber: "Not Available",
    city: "Noida",
  })),
];

const DonorProfiles = () => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [expandedRow, setExpandedRow] = useState(null);
  const [sortConfig, setSortConfig] = useState({
    key: "id",
    direction: "asc",
  });

  const filteredData = useMemo(() => {
    return donorData
      .filter((donor) =>
        Object.values(donor).some((value) =>
          String(value).toLowerCase().includes(search.toLowerCase())
        )
      )
      .sort((a, b) => {
        const first = String(a[sortConfig.key] ?? "");
        const second = String(b[sortConfig.key] ?? "");

        const result = first.localeCompare(second, undefined, {
          numeric: true,
        });

        return sortConfig.direction === "asc" ? result : -result;
      });
  }, [search, sortConfig]);

  const totalPages = Math.ceil(filteredData.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const currentData = filteredData.slice(
    startIndex,
    startIndex + pageSize
  );

  const sortBy = (key) => {
    setSortConfig((previous) => ({
      key,
      direction:
        previous.key === key && previous.direction === "asc"
          ? "desc"
          : "asc",
    }));
  };

  const exportCSV = () => {
    const headers = [
      "S.N.",
      "Donor Name",
      "Email",
      "Mobile",
      "Father Name",
      "DOB",
      "Anniversary Date",
      "Document Type",
      "Document Number",
      "City",
    ];

    const rows = filteredData.map((d) => [
      d.id,
      d.name,
      d.email,
      d.mobile,
      d.fatherName,
      d.dob,
      d.anniversary,
      d.documentType,
      d.documentNumber,
      d.city,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "donor-profiles.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const columns = [
    { key: "id", label: "S.N." },
    { key: "name", label: "Donor Name" },
    { key: "email", label: "Email" },
    { key: "mobile", label: "Mobile Number" },
    { key: "fatherName", label: "Father's Name" },
    { key: "dob", label: "DOB" },
    { key: "anniversary", label: "Anniversary Date" },
    { key: "documentType", label: "Document Type" },
    { key: "documentNumber", label: "Document Number" },
    { key: "city", label: "City" },
  ];

  return (
    <div className="min-h-screen bg-[#f4f6f9]">
      {/* Page Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-normal text-[#222]">
          Donor Profiles
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-500">Home</span>
          <span className="mx-2">/</span>
          Donor Profiles
        </div>
      </div>

      {/* Main Card */}
      <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 p-5">
          <div className="flex flex-wrap overflow-hidden rounded">
            <button
              onClick={() =>
                navigator.clipboard.writeText(
                  filteredData.map((d) => Object.values(d).join("\t")).join("\n")
                )
              }
              className="bg-[#6c757d] px-4 py-2 text-sm text-white hover:bg-gray-700"
            >
              Copy
            </button>

            <button
              onClick={exportCSV}
              className="bg-[#6c757d] px-4 py-2 text-sm text-white hover:bg-gray-700"
            >
              CSV
            </button>

            <button
              onClick={exportCSV}
              className="bg-[#6c757d] px-4 py-2 text-sm text-white hover:bg-gray-700"
            >
              Excel
            </button>

            <button
              onClick={() => window.print()}
              className="bg-[#6c757d] px-4 py-2 text-sm text-white hover:bg-gray-700"
            >
              PDF
            </button>

            <button
              onClick={() => window.print()}
              className="bg-[#6c757d] px-4 py-2 text-sm text-white hover:bg-gray-700"
            >
              Print
            </button>

            <button className="bg-[#6c757d] px-4 py-2 text-sm text-white hover:bg-gray-700">
              Column visibility
            </button>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <label htmlFor="donorSearch">Search:</label>
            <input
              id="donorSearch"
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search donors..."
              className="w-48 rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto p-5">
          <table className="w-full min-w-[1250px] border-collapse text-sm">
            <thead>
              <tr className="bg-white">
                <th className="w-12 border border-gray-300 px-3 py-4">
                  +
                </th>

                {columns.map((column) => (
                  <th
                    key={column.key}
                    onClick={() => sortBy(column.key)}
                    className="cursor-pointer border border-gray-300 px-3 py-4 text-left font-bold text-gray-800 hover:bg-gray-50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      {column.label}
                      <span className="text-gray-400">
                        {sortConfig.key === column.key
                          ? sortConfig.direction === "asc"
                            ? "↑"
                            : "↓"
                          : "↕"}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {currentData.length > 0 ? (
                currentData.map((donor, index) => (
                  <React.Fragment key={donor.id}>
                    <tr
                      className={
                        index % 2 === 0 ? "bg-[#f1f1f1]" : "bg-white"
                      }
                    >
                      <td className="border border-gray-200 px-3 py-4 text-center">
                        <button
                          onClick={() =>
                            setExpandedRow(
                              expandedRow === donor.id ? null : donor.id
                            )
                          }
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-blue-400 text-lg font-bold text-blue-600 shadow-sm hover:bg-blue-50"
                        >
                          {expandedRow === donor.id ? "−" : "+"}
                        </button>
                      </td>

                      {columns.map((column) => (
                        <td
                          key={column.key}
                          className="border border-gray-200 px-3 py-4 text-gray-800"
                        >
                          {donor[column.key]}
                        </td>
                      ))}
                    </tr>

                    {expandedRow === donor.id && (
                      <tr>
                        <td
                          colSpan={columns.length + 1}
                          className="border border-gray-200 bg-blue-50 p-5"
                        >
                          <h3 className="mb-3 font-semibold text-gray-800">
                            Donor Details
                          </h3>

                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <p><b>Name:</b> {donor.name}</p>
                            <p><b>Email:</b> {donor.email}</p>
                            <p><b>Mobile:</b> {donor.mobile}</p>
                            <p><b>City:</b> {donor.city}</p>
                            <p><b>Father's Name:</b> {donor.fatherName}</p>
                            <p><b>DOB:</b> {donor.dob}</p>
                            <p><b>Document:</b> {donor.documentType}</p>
                            <p><b>Document Number:</b> {donor.documentNumber}</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length + 1}
                    className="border border-gray-200 px-4 py-8 text-center text-gray-500"
                  >
                    No data available in table
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-gray-600">
              Showing{" "}
              {filteredData.length === 0 ? 0 : startIndex + 1} to{" "}
              {Math.min(startIndex + pageSize, filteredData.length)} of{" "}
              {filteredData.length} entries

              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="ml-3 rounded border border-gray-300 px-2 py-1"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </div>

            <div className="flex items-center">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="rounded-l border border-gray-300 px-4 py-2 text-gray-600 hover:bg-gray-100 disabled:opacity-40"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`border-y border-r border-gray-300 px-4 py-2 ${
                    currentPage === index + 1
                      ? "bg-blue-500 text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {index + 1}
                </button>
              ))}

              <button
                disabled={currentPage >= totalPages || totalPages === 0}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="rounded-r border border-gray-300 px-4 py-2 text-gray-600 hover:bg-gray-100 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonorProfiles;
