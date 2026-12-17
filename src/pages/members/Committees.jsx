
import React, { useMemo, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  RotateCcw,
  Search,
  ChevronUp,
  ChevronDown,
  X,
  Users,
} from "lucide-react";

const initialData = [
  {
    id: 1,
    name: "Mumbai Committee",
    description: "Mumbai Committee",
    members: 0,
    status: "Active",
  },
  {
    id: 2,
    name: "Delhi Committee",
    description: "Delhi Committee",
    members: 7,
    status: "Active",
  },
];

const Committees = () => {
  const [committees, setCommittees] = useState(initialData);
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [sortConfig, setSortConfig] = useState({
    key: "id",
    direction: "asc",
  });

  const [form, setForm] = useState({
    name: "",
    description: "",
    status: "Active",
  });

  const pageSize = 10;

  const filteredData = useMemo(() => {
    let result = [...committees];

    if (statusFilter !== "All") {
      result = result.filter(
        (item) => item.status === statusFilter
      );
    }

    if (search.trim()) {
      const value = search.toLowerCase();

      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(value) ||
          item.description.toLowerCase().includes(value) ||
          item.status.toLowerCase().includes(value)
      );
    }

    result.sort((a, b) => {
      const first = a[sortConfig.key];
      const second = b[sortConfig.key];

      const comparison =
        typeof first === "number"
          ? first - second
          : String(first).localeCompare(String(second));

      return sortConfig.direction === "asc"
        ? comparison
        : -comparison;
    });

    return result;
  }, [committees, statusFilter, search, sortConfig]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredData.length / pageSize)
  );

  const currentData = filteredData.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const openAddModal = () => {
    setEditId(null);
    setForm({
      name: "",
      description: "",
      status: "Active",
    });
    setShowModal(true);
  };

  const openEditModal = (item) => {
    setEditId(item.id);
    setForm({
      name: item.name,
      description: item.description,
      status: item.status,
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("Please enter committee name");
      return;
    }

    if (editId) {
      setCommittees((prev) =>
        prev.map((item) =>
          item.id === editId ? { ...item, ...form } : item
        )
      );
    } else {
      setCommittees((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...form,
          members: 0,
        },
      ]);
    }

    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this committee?")) {
      setCommittees((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  };

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key && prev.direction === "asc"
          ? "desc"
          : "asc",
    }));
  };

  const resetFilters = () => {
    setStatusFilter("All");
    setSearch("");
    setPage(1);
  };

  const exportCSV = () => {
    const headers = [
      "S.N.",
      "Committee Name",
      "Description",
      "Members",
      "Status",
    ];

    const rows = filteredData.map((item, index) => [
      index + 1,
      item.name,
      item.description,
      item.members,
      item.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "committees.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const SortIcon = ({ field }) => (
    <button
      type="button"
      onClick={() => handleSort(field)}
      className="ml-2 text-gray-400 hover:text-gray-700"
    >
      {sortConfig.key === field && sortConfig.direction === "desc"
        ? <ChevronDown size={15} />
        : <ChevronUp size={15} />}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#F4F6F9] p-4 md:p-6">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center
        justify-between gap-3 mb-6">

        <h1 className="text-2xl md:text-[28px] font-normal text-gray-800">
          Committees
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-500">Home</span>
          <span className="mx-2">/</span>
          Committees
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white border border-gray-200 rounded-md shadow-sm">

        {/* Card Header */}
        <div className="flex items-center justify-between px-5 py-4
          border-b border-gray-200">

          <h2 className="text-lg text-gray-800">
            Committee List
          </h2>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 bg-blue-600
              hover:bg-blue-700 text-white px-4 py-2.5
              rounded-md text-sm font-medium"
          >
            <Plus size={19} />
            Add Committee
          </button>
        </div>

        <div className="p-5">

          {/* Filter Section */}
          <div className="flex flex-col sm:flex-row gap-4 mb-4">

            <div className="w-full sm:w-[205px]">
              <label className="block text-xs font-semibold
                text-gray-700 mb-2">
                Status
              </label>

              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full border border-gray-300 rounded
                  px-3 py-2 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={resetFilters}
                className="flex items-center gap-2 border
                  border-gray-400 text-gray-600 px-5 py-2
                  rounded text-sm hover:bg-gray-100"
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </div>

          {/* Table Controls */}
          <div className="flex flex-col md:flex-row
            justify-between gap-3 mb-2">

            <div className="flex flex-wrap">
              <button
                onClick={() =>
                  navigator.clipboard.writeText(
                    filteredData.map((item) =>
                      `${item.name}, ${item.description}, ${item.members}, ${item.status}`
                    ).join("\n")
                  )
                }
                className="bg-gray-600 text-white px-4 py-2
                  text-sm hover:bg-gray-700 rounded-l"
              >
                Copy
              </button>

              <button
                onClick={exportCSV}
                className="bg-gray-600 text-white px-4 py-2
                  text-sm hover:bg-gray-700"
              >
                CSV
              </button>

              <button
                onClick={exportCSV}
                className="bg-gray-600 text-white px-4 py-2
                  text-sm hover:bg-gray-700"
              >
                Excel
              </button>

              <button
                onClick={() => window.print()}
                className="bg-gray-600 text-white px-4 py-2
                  text-sm hover:bg-gray-700"
              >
                Print
              </button>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <label>Search:</label>
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3 top-3 text-gray-400"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="border border-gray-300 rounded
                    pl-9 pr-3 py-2 w-full sm:w-[190px]
                    outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Committee Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px]
              border-collapse text-sm">

              <thead>
                <tr className="bg-white text-gray-800">
                  <th className="border border-gray-300 px-3 py-4 text-left">
                    S.N. <SortIcon field="id" />
                  </th>

                  <th className="border border-gray-300 px-3 py-4 text-left">
                    Committee Name <SortIcon field="name" />
                  </th>

                  <th className="border border-gray-300 px-3 py-4 text-left">
                    Description <SortIcon field="description" />
                  </th>

                  <th className="border border-gray-300 px-3 py-4 text-left">
                    Members <SortIcon field="members" />
                  </th>

                  <th className="border border-gray-300 px-3 py-4 text-left">
                    Status <SortIcon field="status" />
                  </th>

                  <th className="border border-gray-300 px-3 py-4 text-center">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {currentData.length > 0 ? (
                  currentData.map((item, index) => (
                    <tr
                      key={item.id}
                      className="odd:bg-[#F1F1F1] even:bg-white
                        hover:bg-blue-50"
                    >
                      <td className="border border-gray-200 px-3 py-5">
                        {(page - 1) * pageSize + index + 1}
                      </td>

                      <td className="border border-gray-200 px-3 py-5">
                        {item.name}
                      </td>

                      <td className="border border-gray-200 px-3 py-5">
                        {item.description}
                      </td>

                      <td className="border border-gray-200 px-3 py-5">
                        {item.members}
                      </td>

                      <td className="border border-gray-200 px-3 py-5">
                        <span className={`px-3 py-2 rounded text-white
                          text-xs font-medium
                          ${item.status === "Active"
                            ? "bg-green-600"
                            : "bg-red-500"}`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="border border-gray-200 px-3 py-3">
                        <div className="flex justify-center gap-1">

                          <button
                            onClick={() => openEditModal(item)}
                            title="Edit"
                            className="bg-[#17A2B8] hover:bg-[#138496]
                              text-white p-2 rounded"
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            onClick={() => handleDelete(item.id)}
                            title="Delete"
                            className="bg-[#DC3545] hover:bg-[#C82333]
                              text-white p-2 rounded"
                          >
                            <Trash2 size={17} />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="border border-gray-200
                        bg-gray-100 text-center py-6 text-gray-500"
                    >
                      No data available in table
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row
            justify-between items-center gap-3 mt-4">

            <p className="text-sm text-gray-600">
              Showing{" "}
              {filteredData.length === 0
                ? 0
                : (page - 1) * pageSize + 1}
              {" "}to{" "}
              {Math.min(page * pageSize, filteredData.length)}
              {" "}of {filteredData.length} entries
            </p>

            <div className="flex items-center">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="border px-4 py-2 text-sm rounded-l
                  disabled:text-gray-400 hover:bg-gray-100"
              >
                Previous
              </button>

              <button className="bg-blue-600 text-white
                border border-blue-600 px-4 py-2 text-sm">
                {page}
              </button>

              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="border px-4 py-2 text-sm rounded-r
                  disabled:text-gray-400 hover:bg-gray-100"
              >
                Next
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50
          flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-lg rounded-lg shadow-xl">

            <div className="flex items-center justify-between
              px-5 py-4 border-b">
              <h2 className="text-lg font-semibold text-gray-800">
                {editId ? "Edit Committee" : "Add Committee"}
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-red-500"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">

              <div>
                <label className="block text-sm font-medium mb-2">
                  Committee Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter committee name"
                  className="w-full border rounded px-3 py-2.5
                    outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Description
                </label>
                <textarea
                  rows="3"
                  value={form.description}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      description: e.target.value,
                    })
                  }
                  placeholder="Enter description"
                  className="w-full border rounded px-3 py-2.5
                    outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                  className="w-full border rounded px-3 py-2.5"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="border px-5 py-2 rounded text-gray-600"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700
                    text-white px-5 py-2 rounded"
                >
                  {editId ? "Update" : "Save"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Committees;
