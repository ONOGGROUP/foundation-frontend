
import React, { useMemo, useState } from "react";
import {
  Plus,
  RotateCcw,
  Pencil,
  Trash2,
  Search,
  ChevronUp,
  ChevronDown,
  Download,
} from "lucide-react";

const initialData = [
  {
    id: 1,
    name: "Executive Member",
    description: "Executive Member",
    type: "Executive (Multiple)",
    holder: "-",
    members: 5,
    status: "Active",
  },
  {
    id: 2,
    name: "Secretary",
    description: "Secretary",
    type: "Single per Committee",
    holder: "Delhi Committee: Garima Manral (MEM-2026-03) till 31-03-2029",
    members: 1,
    status: "Active",
  },
  {
    id: 3,
    name: "President",
    description: "President of Committee",
    type: "Single per Committee",
    holder: "Mumbai Committee: Not Assigned",
    members: 1,
    status: "Active",
  },
];

export default function Designations() {
  const [data, setData] = useState(initialData);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");
  const [holder, setHolder] = useState("All");
  const [committee, setCommittee] = useState("All");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    type: "Executive (Multiple)",
    status: "Active",
  });

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const query = search.toLowerCase();

      return (
        (type === "All" || item.type === type) &&
        (status === "All" || item.status === status) &&
        (holder === "All" ||
          (holder === "Assigned" && item.holder !== "-") ||
          (holder === "Vacant" && item.holder.includes("Not Assigned"))) &&
        (committee === "All" ||
          item.holder.toLowerCase().includes(committee.toLowerCase())) &&
        Object.values(item).some((value) =>
          String(value).toLowerCase().includes(query)
        )
      );
    });
  }, [data, search, type, status, holder, committee]);

  const resetFilters = () => {
    setType("All");
    setStatus("All");
    setHolder("All");
    setCommittee("All");
    setSearch("");
  };

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: "",
      description: "",
      type: "Executive (Multiple)",
      status: "Active",
    });
    setModal(true);
  };

  const openEdit = (item) => {
    setEditing(item.id);
    setForm({
      name: item.name,
      description: item.description,
      type: item.type,
      status: item.status,
    });
    setModal(true);
  };

  const saveDesignation = (e) => {
    e.preventDefault();

    if (editing) {
      setData((prev) =>
        prev.map((item) =>
          item.id === editing
            ? { ...item, ...form }
            : item
        )
      );
    } else {
      setData((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...form,
          holder: "-",
          members: 0,
        },
      ]);
    }

    setModal(false);
  };

  const deleteDesignation = (id) => {
    if (window.confirm("Are you sure you want to delete this designation?")) {
      setData((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const exportCSV = () => {
    const headers = [
      "S.N.",
      "Designation Name",
      "Description",
      "Type",
      "Current Holder",
      "Members",
      "Status",
    ];

    const rows = filteredData.map((item, index) => [
      index + 1,
      item.name,
      item.description,
      item.type,
      item.holder,
      item.members,
      item.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "designations.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9]">
      {/* Page Heading */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-medium text-gray-800">
          Designations
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-500">Home</span>
          <span className="mx-2">/</span>
          Designations
        </div>
      </div>

      {/* Main Card */}
      <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <h2 className="font-medium text-gray-800">
            Designation List
          </h2>

          <button
            onClick={openAdd}
            className="flex items-center gap-2 rounded bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Designation
          </button>
        </div>

        <div className="p-5">
          {/* Filters */}
          <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <Filter
              label="Type"
              value={type}
              onChange={setType}
              options={["All", "Executive (Multiple)", "Single per Committee"]}
            />

            <Filter
              label="Status"
              value={status}
              onChange={setStatus}
              options={["All", "Active", "Inactive"]}
            />

            <Filter
              label="Holder"
              value={holder}
              onChange={setHolder}
              options={["All", "Assigned", "Vacant"]}
            />

            <Filter
              label="Held in Committee"
              value={committee}
              onChange={setCommittee}
              options={["All", "Delhi Committee", "Mumbai Committee"]}
            />

            <div className="flex items-end">
              <button
                onClick={resetFilters}
                className="flex w-full items-center justify-center gap-2 rounded border border-gray-400 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </div>

          {/* Table Toolbar */}
          <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap overflow-hidden rounded bg-[#6c757d] text-white">
              {["Copy", "CSV", "Excel", "PDF", "Print", "Column visibility"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={item === "CSV" ? exportCSV : undefined}
                    className="px-3 py-2 text-sm hover:bg-gray-600"
                  >
                    {item}
                  </button>
                )
              )}
            </div>

            <div className="flex items-center gap-2 text-sm">
              <Search size={16} className="text-gray-500" />
              <input
                type="search"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-48 rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] border-collapse text-sm">
              <thead>
                <tr className="bg-white text-left text-gray-800">
                  {[
                    "S.N.",
                    "Designation Name",
                    "Description",
                    "Type",
                    "Current Holder",
                    "Members",
                    "Status",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="border border-gray-200 px-3 py-4 font-semibold"
                    >
                      <div className="flex items-center justify-between gap-2">
                        {heading}
                        <span className="text-gray-400">
                          <ChevronUp size={13} />
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredData.length > 0 ? (
                  filteredData.map((item, index) => (
                    <tr
                      key={item.id}
                      className="odd:bg-[#f1f1f1] even:bg-white hover:bg-blue-50"
                    >
                      <td className="border border-gray-200 px-3 py-4">
                        {index + 1}
                      </td>
                      <td className="border border-gray-200 px-3 py-4 font-medium">
                        {item.name}
                      </td>
                      <td className="border border-gray-200 px-3 py-4">
                        {item.description}
                      </td>
                      <td className="border border-gray-200 px-3 py-4">
                        <span className="inline-block rounded bg-blue-600 px-2 py-1 text-xs font-semibold text-white">
                          {item.type}
                        </span>
                      </td>
                      <td className="max-w-xs border border-gray-200 px-3 py-4 leading-6">
                        {item.holder}
                      </td>
                      <td className="border border-gray-200 px-3 py-4">
                        {item.members}
                      </td>
                      <td className="border border-gray-200 px-3 py-4">
                        <span
                          className={`rounded px-3 py-2 text-xs font-semibold text-white ${
                            item.status === "Active"
                              ? "bg-green-600"
                              : "bg-gray-500"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="border border-gray-200 px-3 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => openEdit(item)}
                            title="Edit"
                            className="rounded bg-[#17a2b8] p-2 text-white hover:bg-cyan-700"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            onClick={() => deleteDesignation(item.id)}
                            title="Delete"
                            className="rounded bg-red-600 p-2 text-white hover:bg-red-700"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="8"
                      className="border border-gray-200 bg-gray-50 py-8 text-center text-gray-500"
                    >
                      No data available in table
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-gray-600">
            <p>
              Showing {filteredData.length ? 1 : 0} to{" "}
              {filteredData.length} of {filteredData.length} entries
            </p>

            <div className="flex">
              <button className="rounded-l border px-4 py-2 hover:bg-gray-100">
                Previous
              </button>
              <button className="border-y border-blue-600 bg-blue-600 px-4 py-2 text-white">
                1
              </button>
              <button className="rounded-r border px-4 py-2 hover:bg-gray-100">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-lg bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-5 py-4">
              <h3 className="text-lg font-semibold">
                {editing ? "Edit Designation" : "Add Designation"}
              </h3>
              <button
                onClick={() => setModal(false)}
                className="text-2xl text-gray-500"
              >
                ×
              </button>
            </div>

            <form onSubmit={saveDesignation} className="space-y-4 p-5">
              <div>
                <label className="mb-1 block text-sm font-medium">
                  Designation Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full rounded border px-3 py-2 outline-none focus:border-blue-500"
                  placeholder="Enter designation name"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full rounded border px-3 py-2 outline-none focus:border-blue-500"
                  rows="3"
                  placeholder="Enter description"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Type
                </label>
                <select
                  value={form.type}
                  onChange={(e) =>
                    setForm({ ...form, type: e.target.value })
                  }
                  className="w-full rounded border px-3 py-2"
                >
                  <option>Executive (Multiple)</option>
                  <option>Single per Committee</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                  className="w-full rounded border px-3 py-2"
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 border-t pt-4">
                <button
                  type="button"
                  onClick={() => setModal(false)}
                  className="rounded border px-4 py-2 text-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Filter({ label, value, onChange, options }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-gray-800">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}
