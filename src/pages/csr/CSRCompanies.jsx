
import React, { useMemo, useState } from "react";

const initialCompanies = [
  {
    id: 1,
    companyName: "Netxperia",
    mobile: "8839406746",
    email: "manralgarima57@gmail.com",
    contactPerson: "Garima Manral",
    status: true,
  },
  {
    id: 2,
    companyName: "ABC Foundation",
    mobile: "9876543210",
    email: "abc@gmail.com",
    contactPerson: "Amit Sharma",
    status: false,
  },
  {
    id: 3,
    companyName: "Green Energy Pvt Ltd",
    mobile: "9123456780",
    email: "green@gmail.com",
    contactPerson: "Rahul Verma",
    status: true,
  },
];

const CSRCompanies = () => {
  const [companies, setCompanies] = useState(initialCompanies);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showColumns, setShowColumns] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [modalType, setModalType] = useState("");

  const [columns, setColumns] = useState({
    sn: true,
    companyName: true,
    mobile: true,
    email: true,
    contactPerson: true,
    status: true,
    action: true,
  });

  const perPage = 10;

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) =>
      [
        company.companyName,
        company.mobile,
        company.email,
        company.contactPerson,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [companies, search]);

  const totalPages = Math.ceil(filteredCompanies.length / perPage);

  const currentCompanies = filteredCompanies.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const toggleStatus = (id) => {
    setCompanies((prev) =>
      prev.map((company) =>
        company.id === id
          ? { ...company, status: !company.status }
          : company
      )
    );
  };

  const exportData = () => {
    const rows = filteredCompanies.map((company, index) => [
      index + 1,
      company.companyName,
      company.mobile,
      company.email,
      company.contactPerson,
      company.status ? "Active" : "Inactive",
    ]);

    const headers = [
      "S.N.",
      "Company Name",
      "Mobile Number",
      "Email",
      "Contact Person",
      "Status",
    ];

    return [headers, ...rows];
  };

  const copyData = async () => {
    const text = exportData().map((row) => row.join("\t")).join("\n");
    await navigator.clipboard.writeText(text);
    alert("Table data copied!");
  };

  const downloadCSV = () => {
    const csv = exportData()
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "csr-companies.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const downloadExcel = async () => {
    const XLSX = await import("xlsx");
    const worksheet = XLSX.utils.aoa_to_sheet(exportData());
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "CSR Companies");
    XLSX.writeFile(workbook, "csr-companies.xlsx");
  };

  const downloadPDF = async () => {
    const { jsPDF } = await import("jspdf");
    const autoTable = (await import("jspdf-autotable")).default;

    const doc = new jsPDF({ orientation: "landscape" });

    doc.text("All CSR Companies", 14, 15);

    autoTable(doc, {
      head: [exportData()[0]],
      body: exportData().slice(1),
      startY: 22,
    });

    doc.save("csr-companies.pdf");
  };

  const printTable = () => {
    window.print();
  };

  const openModal = (company, type) => {
    setSelectedCompany(company);
    setModalType(type);
  };

  const closeModal = () => {
    setSelectedCompany(null);
    setModalType("");
  };

  const columnLabels = {
    sn: "S.N.",
    companyName: "Company Name",
    mobile: "Mobile Number",
    email: "Email",
    contactPerson: "Contact Person",
    status: "Change Status",
    action: "Action",
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-3 sm:p-5 lg:p-6">

      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-sm">
        <span className="text-blue-500">Home</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">
          All CSR Company Registered
        </span>
      </div>

      {/* Main Card */}
      <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-5">

        {/* Toolbar */}
        <div className="mb-4 flex flex-col justify-between gap-4 xl:flex-row xl:items-center">

          <div className="flex flex-wrap items-center gap-1">
            <button onClick={copyData} className="toolbar-btn">
              Copy
            </button>

            <button onClick={downloadCSV} className="toolbar-btn">
              CSV
            </button>

            <button onClick={downloadExcel} className="toolbar-btn">
              Excel
            </button>

            <button onClick={downloadPDF} className="toolbar-btn">
              PDF
            </button>

            <button onClick={printTable} className="toolbar-btn">
              Print
            </button>

            <div className="relative">
              <button
                onClick={() => setShowColumns(!showColumns)}
                className="toolbar-btn rounded-r-md"
              >
                Column visibility ▼
              </button>

              {showColumns && (
                <div className="absolute right-0 top-11 z-20 w-52 rounded-md border bg-white p-3 shadow-lg">
                  {Object.keys(columns).map((key) => (
                    <label
                      key={key}
                      className="mb-2 flex cursor-pointer items-center gap-2 text-sm"
                    >
                      <input
                        type="checkbox"
                        checked={columns[key]}
                        onChange={() =>
                          setColumns((prev) => ({
                            ...prev,
                            [key]: !prev[key],
                          }))
                        }
                      />
                      {columnLabels[key]}
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2 text-sm">
            <label className="font-medium text-gray-700">
              Search:
            </label>
            <input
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
          <table className="w-full min-w-[950px] border-collapse text-left text-sm">

            <thead>
              <tr className="bg-white">
                {Object.keys(columns).map(
                  (key) =>
                    columns[key] && (
                      <th
                        key={key}
                        className="border border-gray-200 px-3 py-4 font-bold text-gray-800"
                      >
                        <div className="flex items-center justify-between gap-2">
                          {columnLabels[key]}
                          <span className="text-gray-400">↕</span>
                        </div>
                      </th>
                    )
                )}
              </tr>
            </thead>

            <tbody>
              {currentCompanies.length > 0 ? (
                currentCompanies.map((company, index) => (
                  <tr
                    key={company.id}
                    className="even:bg-gray-100 hover:bg-blue-50"
                  >
                    {columns.sn && (
                      <td className="border border-gray-200 px-3 py-5">
                        {(currentPage - 1) * perPage + index + 1}
                      </td>
                    )}

                    {columns.companyName && (
                      <td className="border border-gray-200 px-3 py-5 font-medium">
                        {company.companyName}
                      </td>
                    )}

                    {columns.mobile && (
                      <td className="border border-gray-200 px-3 py-5">
                        {company.mobile}
                      </td>
                    )}

                    {columns.email && (
                      <td className="border border-gray-200 px-3 py-5">
                        {company.email}
                      </td>
                    )}

                    {columns.contactPerson && (
                      <td className="border border-gray-200 px-3 py-5">
                        {company.contactPerson}
                      </td>
                    )}

                    {columns.status && (
                      <td className="border border-gray-200 px-3 py-5">
                        <button
                          type="button"
                          onClick={() => toggleStatus(company.id)}
                          aria-label="Change company status"
                          aria-pressed={company.status}
                          className={`relative h-8 w-16 rounded-full transition ${
                            company.status
                              ? "bg-green-600"
                              : "bg-red-500"
                          }`}
                        >
                          <span
                            className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${
                              company.status
                                ? "left-9"
                                : "left-1"
                            }`}
                          />
                        </button>
                      </td>
                    )}

                    {columns.action && (
                      <td className="border border-gray-200 px-3 py-5">
                        <div className="flex gap-2">
                          <button
                            onClick={() => openModal(company, "edit")}
                            className="rounded bg-blue-500 px-3 py-2 text-xs font-medium text-white hover:bg-blue-600"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => openModal(company, "view")}
                            className="rounded bg-blue-500 px-3 py-2 text-xs font-medium text-white hover:bg-blue-600"
                          >
                            View
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={Object.values(columns).filter(Boolean).length}
                    className="border px-4 py-8 text-center text-gray-500"
                  >
                    No CSR companies found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination */}
        <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-sm text-gray-600">
            Showing{" "}
            {filteredCompanies.length === 0
              ? 0
              : (currentPage - 1) * perPage + 1}{" "}
            to {Math.min(currentPage * perPage, filteredCompanies.length)}{" "}
            of {filteredCompanies.length} entries
          </p>

          <div className="flex items-center gap-1">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="rounded border px-3 py-2 text-sm disabled:opacity-40"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`rounded border px-3 py-2 text-sm ${
                  currentPage === i + 1
                    ? "border-blue-500 bg-blue-500 text-white"
                    : "bg-white"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="rounded border px-3 py-2 text-sm disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Edit / View Modal */}
      {selectedCompany && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-lg bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-4">
              <h2 className="text-lg font-semibold">
                {modalType === "edit"
                  ? "Edit CSR Company"
                  : "CSR Company Details"}
              </h2>

              <button
                onClick={closeModal}
                className="text-xl text-gray-500 hover:text-red-500"
              >
                ×
              </button>
            </div>

            <div className="space-y-3 p-5 text-sm">
              <p><strong>Company:</strong> {selectedCompany.companyName}</p>
              <p><strong>Mobile:</strong> {selectedCompany.mobile}</p>
              <p><strong>Email:</strong> {selectedCompany.email}</p>
              <p><strong>Contact Person:</strong> {selectedCompany.contactPerson}</p>
              <p>
                <strong>Status:</strong>{" "}
                {selectedCompany.status ? "Active" : "Inactive"}
              </p>
              {modalType === "edit" && (
                <p className="text-xs text-gray-500">
                  Connect your update API here to save company changes.
                </p>
              )}
            </div>

            <div className="flex justify-end border-t p-4">
              <button
                onClick={closeModal}
                className="rounded bg-gray-600 px-5 py-2 text-white hover:bg-gray-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .toolbar-btn {
          background: #6c757d;
          color: white;
          padding: 9px 13px;
          font-size: 14px;
          transition: background 0.2s;
        }
        .toolbar-btn:hover {
          background: #545b62;
        }
        @media print {
          body * {
            visibility: hidden;
          }
          table, table * {
            visibility: visible;
          }
          table {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default CSRCompanies;
