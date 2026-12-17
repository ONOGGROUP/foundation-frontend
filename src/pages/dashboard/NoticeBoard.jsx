
import { useMemo, useState } from "react";
import {
  Search,
  Trash2,
  Pencil,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Eye,
  Copy,
  FileSpreadsheet,
  FileText,
  Printer,
  Download,
} from "lucide-react";
import { Link } from "react-router-dom";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

const TABLE_COLUMNS = [
  { key: "serial", label: "S.N." },
  { key: "title", label: "Title" },
  { key: "postedDate", label: "Posted Date" },
  { key: "startDate", label: "flash Start" },
  { key: "endDate", label: "flash End" },
  { key: "description", label: "Description" },
  { key: "status", label: "Status" },
  { key: "action", label: "Action" },
];

const EXPORT_COLUMNS = TABLE_COLUMNS.filter(
  (column) => column.key !== "action"
);

const initialForm = {
  title: "",
  description: "",
  startDate: "",
  endDate: "",
  status: "",
  flashTo: "",
};

const NoticeBoard = () => {
  const [formData, setFormData] = useState(initialForm);
  const [notices, setNotices] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [editingId, setEditingId] = useState(null);

  const [showColumns, setShowColumns] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState(
    TABLE_COLUMNS.map((column) => column.key)
  );

  const [sortConfig, setSortConfig] = useState({
    key: "",
    direction: "asc",
  });

  const inputClass =
    "w-full border border-slate-300 rounded-md px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition";

  const labelClass =
    "block text-sm font-semibold text-slate-800 mb-2";

  // Form input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Add or update notice
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      new Date(formData.endDate) <
      new Date(formData.startDate)
    ) {
      alert("Ending date cannot be earlier than starting date.");
      return;
    }

    if (editingId) {
      setNotices((prev) =>
        prev.map((notice) =>
          notice.id === editingId
            ? { ...notice, ...formData }
            : notice
        )
      );

      alert("Notice updated successfully.");
      setEditingId(null);
    } else {
      const newNotice = {
        id: Date.now(),
        ...formData,
        postedDate: new Date().toLocaleDateString("en-IN"),
      };

      setNotices((prev) => [newNotice, ...prev]);

      alert("Notice posted successfully.");
    }

    setFormData(initialForm);
    setCurrentPage(1);
  };

  // Edit notice
  const editNotice = (notice) => {
    setFormData({
      title: notice.title,
      description: notice.description,
      startDate: notice.startDate,
      endDate: notice.endDate,
      status: notice.status,
      flashTo: notice.flashTo,
    });

    setEditingId(notice.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Cancel edit
  const cancelEdit = () => {
    setFormData(initialForm);
    setEditingId(null);
  };

  // Delete notice
  const deleteNotice = (id) => {
    if (window.confirm("Are you sure you want to delete this notice?")) {
      setNotices((prev) =>
        prev.filter((notice) => notice.id !== id)
      );
    }
  };

  // Date formatting
  const formatDate = (date) => {
    if (!date) return "-";

    return date.replace("T", " ");
  };

  // Search
  const filteredNotices = useMemo(() => {
    const result = notices.filter((notice) =>
      [
        notice.title,
        notice.description,
        notice.status,
        notice.flashTo,
        notice.postedDate,
        notice.startDate,
        notice.endDate,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    if (sortConfig.key) {
      result.sort((a, b) => {
        const aValue = a[sortConfig.key] || "";
        const bValue = b[sortConfig.key] || "";

        const comparison = String(aValue).localeCompare(
          String(bValue),
          undefined,
          { numeric: true }
        );

        return sortConfig.direction === "asc"
          ? comparison
          : -comparison;
      });
    }

    return result;
  }, [notices, search, sortConfig]);

  // Sorting
  const handleSort = (key) => {
    if (key === "serial" || key === "action") return;

    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key && prev.direction === "asc"
          ? "desc"
          : "asc",
    }));
  };

  // Pagination
  const totalPages = Math.ceil(
    filteredNotices.length / rowsPerPage
  );

  const startIndex = (currentPage - 1) * rowsPerPage;

  const currentNotices = filteredNotices.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  // Data for exports
  const getExportData = () => {
    const columns = EXPORT_COLUMNS.filter((column) =>
      visibleColumns.includes(column.key)
    );

    const headers = columns.map((column) => column.label);

    const rows = filteredNotices.map((notice, index) =>
      columns.map((column) => {
        switch (column.key) {
          case "serial":
            return index + 1;
          case "title":
            return notice.title;
          case "postedDate":
            return notice.postedDate;
          case "startDate":
            return formatDate(notice.startDate);
          case "endDate":
            return formatDate(notice.endDate);
          case "description":
            return notice.description;
          case "status":
            return notice.status;
          default:
            return "";
        }
      })
    );

    return { headers, rows };
  };

  // Copy
  const copyNotices = async () => {
    const { headers, rows } = getExportData();

    const text = [headers, ...rows]
      .map((row) => row.join("\t"))
      .join("\n");

    try {
      await navigator.clipboard.writeText(text);
      alert("Table data copied successfully.");
    } catch {
      alert("Unable to copy data. Please check clipboard permission.");
    }
  };

  // CSV export
  const exportCSV = () => {
    const { headers, rows } = getExportData();

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    downloadFile(blob, "notices.csv");
  };

  // Excel export
  const exportExcel = () => {
    const { headers, rows } = getExportData();

    const worksheet = XLSX.utils.aoa_to_sheet([
      headers,
      ...rows,
    ]);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Notice Board"
    );

    XLSX.writeFile(workbook, "notices.xlsx");
  };

  // PDF export
  const exportPDF = () => {
    const { headers, rows } = getExportData();

    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });

    doc.setFontSize(16);
    doc.text("Recently Notices Posted Activity", 14, 15);

    autoTable(doc, {
      head: [headers],
      body: rows,
      startY: 22,
      theme: "grid",
      styles: {
        fontSize: 8,
        cellPadding: 3,
        overflow: "linebreak",
      },
      headStyles: {
        fillColor: [8, 124, 240],
        textColor: [255, 255, 255],
      },
    });

    doc.save("notices.pdf");
  };

  // Download helper
  const downloadFile = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // Print
  const printNotices = () => {
    const { headers, rows } = getExportData();

    const tableHeader = headers
      .map((header) => `<th>${header}</th>`)
      .join("");

    const tableRows = rows
      .map(
        (row) =>
          `<tr>${row
            .map(
              (value) =>
                `<td>${String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</td>`
            )
            .join("")}</tr>`
      )
      .join("");

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to print the table.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Notice Board</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 20px;
            }
            h2 {
              text-align: center;
              margin-bottom: 20px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              font-size: 12px;
            }
            th, td {
              border: 1px solid #ccc;
              padding: 8px;
              text-align: left;
              word-break: break-word;
            }
            th {
              background: #087CF0;
              color: white;
            }
            @media print {
              body { padding: 0; }
            }
          </style>
        </head>
        <body>
          <h2>Recently Notices Posted Activity</h2>
          <table>
            <thead><tr>${tableHeader}</tr></thead>
            <tbody>${tableRows}</tbody>
          </table>
          <script>
            window.onload = function() {
              window.print();
              window.onafterprint = function() {
                window.close();
              };
            };
          <\/script>
        </body>
      </html>
    `);

    printWindow.document.close();
  };

  // Column visibility
  const toggleColumn = (key) => {
    setVisibleColumns((prev) =>
      prev.includes(key)
        ? prev.filter((column) => column !== key)
        : [...prev, key]
    );
  };

  const isColumnVisible = (key) =>
    visibleColumns.includes(key);

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-semibold text-slate-800">
          Notice Board
        </h1>

        <div className="flex gap-2 text-sm">
          <Link
            to="/admin/dashboard"
            className="text-blue-600 hover:underline"
          >
            Home
          </Link>

          <span className="text-slate-400">/</span>
          <span className="text-slate-500">Notice Board</span>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4 md:p-6">

        {/* Form Heading */}
        <div className="bg-[#087CF0] text-white text-center py-3 mb-7">
          <h2 className="text-xl font-semibold">
            Post your notice
          </h2>
        </div>

        {/* Notice Form */}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

            <div>
              <label className={labelClass}>
                Notice Title<span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter Notice title"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>
                Description<span className="text-red-500">*</span>
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter Description"
                rows="1"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>
                Notices Flashing Start Date
                <span className="text-red-500">*</span>
              </label>

              <input
                type="datetime-local"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>
                Notices Flashing Ending Date
                <span className="text-red-500">*</span>
              </label>

              <input
                type="datetime-local"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                min={formData.startDate || undefined}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>
                Select Notice Status
                <span className="text-red-500">*</span>
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">--Select Notice Status--</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>
                Flash To<span className="text-red-500">*</span>
              </label>

              <select
                name="flashTo"
                value={formData.flashTo}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">-----Select-----</option>
                <option value="All Users">All Users</option>
                <option value="Members">Members</option>
                <option value="Volunteers">Volunteers</option>
                <option value="Campaign Users">Campaign Users</option>
                <option value="Beneficiaries">Beneficiaries</option>
                <option value="Interns">Interns</option>
              </select>
            </div>

          </div>

          <div className="flex justify-end gap-3 mt-6">
            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="bg-slate-500 hover:bg-slate-600 text-white px-6 py-2.5 rounded-md text-sm font-medium"
              >
                Cancel
              </button>
            )}

            <button
              type="submit"
              className="bg-[#28A745] hover:bg-[#218838] text-white px-7 py-2.5 rounded-md font-medium text-sm transition"
            >
              {editingId ? "Update" : "Post"}
            </button>
          </div>
        </form>

        <hr className="my-5 border-slate-200" />

        {/* Table Heading */}
        <div className="bg-[#087CF0] text-white text-center py-3 mb-4">
          <h2 className="text-xl font-semibold">
            Recently Notices Posted Activity
          </h2>
        </div>

        {/* Table Controls */}
        <div className="flex flex-col xl:flex-row justify-between gap-4 mb-4">

          {/* Export Buttons */}
          <div className="flex flex-wrap items-center gap-1">

            <button
              type="button"
              onClick={copyNotices}
              className="flex items-center gap-2 bg-[#687780] hover:bg-slate-600 text-white px-3 py-2 text-sm rounded"
            >
              <Copy size={15} />
              Copy
            </button>

            <button
              type="button"
              onClick={exportCSV}
              className="flex items-center gap-2 bg-[#687780] hover:bg-slate-600 text-white px-3 py-2 text-sm rounded"
            >
              <Download size={15} />
              CSV
            </button>

            <button
              type="button"
              onClick={exportExcel}
              className="flex items-center gap-2 bg-[#687780] hover:bg-slate-600 text-white px-3 py-2 text-sm rounded"
            >
              <FileSpreadsheet size={15} />
              Excel
            </button>

            <button
              type="button"
              onClick={exportPDF}
              className="flex items-center gap-2 bg-[#687780] hover:bg-slate-600 text-white px-3 py-2 text-sm rounded"
            >
              <FileText size={15} />
              PDF
            </button>

            <button
              type="button"
              onClick={printNotices}
              className="flex items-center gap-2 bg-[#687780] hover:bg-slate-600 text-white px-3 py-2 text-sm rounded"
            >
              <Printer size={15} />
              Print
            </button>

            {/* Column Visibility */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowColumns((prev) => !prev)}
                className="flex items-center gap-2 bg-[#687780] hover:bg-slate-600 text-white px-3 py-2 text-sm rounded"
              >
                <Eye size={15} />
                Column visibility
                <span>⌄</span>
              </button>

              {showColumns && (
                <div className="absolute left-0 top-full mt-2 z-30 w-52 bg-white border border-slate-200 rounded-md shadow-lg p-3">
                  <p className="text-xs font-semibold text-slate-500 mb-2">
                    SHOW / HIDE COLUMNS
                  </p>

                  {TABLE_COLUMNS.map((column) => (
                    <label
                      key={column.key}
                      className="flex items-center gap-2 py-1.5 text-sm text-slate-700 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={isColumnVisible(column.key)}
                        onChange={() => toggleColumn(column.key)}
                        className="accent-blue-600"
                      />
                      {column.label}
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2">
            <label className="text-sm text-slate-700">
              Search:
            </label>

            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                value={search}
                onChange={handleSearch}
                className="border border-slate-300 rounded pl-9 pr-3 py-2 text-sm w-full sm:w-48 outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-slate-200">
          <table className="w-full min-w-[1000px] text-sm text-left">

            <thead className="bg-slate-50 text-slate-800">
              <tr>
                {TABLE_COLUMNS.filter((column) =>
                  isColumnVisible(column.key)
                ).map((column) => (
                  <th
                    key={column.key}
                    onClick={() => handleSort(column.key)}
                    className="px-4 py-4 border border-slate-200 font-semibold whitespace-nowrap"
                  >
                    <div className="flex items-center justify-between gap-2">
                      {column.label}

                      {column.key !== "serial" &&
                        column.key !== "action" && (
                          <ArrowUpDown
                            size={14}
                            className="text-slate-400 cursor-pointer"
                          />
                        )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {currentNotices.length > 0 ? (
                currentNotices.map((notice, index) => (
                  <tr
                    key={notice.id}
                    className="hover:bg-slate-50"
                  >
                    {isColumnVisible("serial") && (
                      <td className="px-4 py-4 border border-slate-200">
                        {startIndex + index + 1}
                      </td>
                    )}

                    {isColumnVisible("title") && (
                      <td className="px-4 py-4 border border-slate-200">
                        {notice.title}
                      </td>
                    )}

                    {isColumnVisible("postedDate") && (
                      <td className="px-4 py-4 border border-slate-200 whitespace-nowrap">
                        {notice.postedDate}
                      </td>
                    )}

                    {isColumnVisible("startDate") && (
                      <td className="px-4 py-4 border border-slate-200 whitespace-nowrap">
                        {formatDate(notice.startDate)}
                      </td>
                    )}

                    {isColumnVisible("endDate") && (
                      <td className="px-4 py-4 border border-slate-200 whitespace-nowrap">
                        {formatDate(notice.endDate)}
                      </td>
                    )}

                    {isColumnVisible("description") && (
                      <td className="px-4 py-4 border border-slate-200">
                        {notice.description}
                      </td>
                    )}

                    {isColumnVisible("status") && (
                      <td className="px-4 py-4 border border-slate-200">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            notice.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {notice.status}
                        </span>
                      </td>
                    )}

                    {isColumnVisible("action") && (
                      <td className="px-4 py-4 border border-slate-200">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => editNotice(notice)}
                            className="text-blue-600 hover:bg-blue-50 p-2 rounded"
                            title="Edit"
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            type="button"
                            onClick={() => deleteNotice(notice.id)}
                            className="text-red-600 hover:bg-red-50 p-2 rounded"
                            title="Delete"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={
                      TABLE_COLUMNS.filter((column) =>
                        isColumnVisible(column.key)
                      ).length
                    }
                    className="text-center py-8 bg-slate-100 text-slate-600 border border-slate-200"
                  >
                    No data available in table
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="flex flex-wrap justify-between items-center gap-3 mt-4 text-sm text-slate-600">

          <div className="flex flex-wrap items-center gap-2">
            <span>Show</span>

            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-slate-300 rounded px-2 py-1.5 outline-none"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>

            <span>entries</span>

            <p className="ml-2">
              Showing{" "}
              {filteredNotices.length === 0 ? 0 : startIndex + 1}
              {" "}to{" "}
              {Math.min(
                startIndex + rowsPerPage,
                filteredNotices.length
              )}
              {" "}of {filteredNotices.length} entries
            </p>
          </div>

          {/* Previous / Next */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() =>
                setCurrentPage((prev) => Math.max(1, prev - 1))
              }
              className="flex items-center gap-1 border border-slate-300 px-3 py-2 rounded disabled:text-slate-400 disabled:cursor-not-allowed hover:bg-slate-50"
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <span className="px-2">
              {currentPage} / {Math.max(totalPages, 1)}
            </span>

            <button
              type="button"
              disabled={
                totalPages === 0 || currentPage >= totalPages
              }
              onClick={() =>
                setCurrentPage((prev) =>
                  Math.min(totalPages, prev + 1)
                )
              }
              className="flex items-center gap-1 border border-slate-300 px-3 py-2 rounded disabled:text-slate-400 disabled:cursor-not-allowed hover:bg-slate-50"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default NoticeBoard;
