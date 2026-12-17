
import React, { useMemo, useState } from "react";

const initialData = [
  {
    id: 1,
    membershipType: "Executive",
    type: "Executive",
    membershipFee: 1000,
    annualFee: 500,
    validity: "3 Financial Years",
    description:
      "Executive Members play an important role in organizational leadership, decision-making, planning and management. They help implement policies, coordinate activities and support the organization's mission, vision and development goals.",
    status: "Active",
  },
  {
    id: 2,
    membershipType: "General Membership",
    type: "General",
    membershipFee: 500,
    annualFee: 0,
    validity: "1 Financial Year",
    description: "General Membership",
    status: "Active",
  },
];

const emptyForm = {
  membershipType: "",
  type: "General",
  membershipFee: "",
  annualFee: "",
  validity: "",
  description: "",
  status: "Active",
};

export default function MembershipTypes() {
  const [data, setData] = useState(initialData);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [validityFilter, setValidityFilter] = useState("All");
  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [page, setPage] = useState(1);

  const pageSize = 10;

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const keyword = search.toLowerCase();

      const matchesSearch = Object.values(item).some((value) =>
        String(value).toLowerCase().includes(keyword)
      );

      return (
        matchesSearch &&
        (typeFilter === "All" || item.type === typeFilter) &&
        (statusFilter === "All" || item.status === statusFilter) &&
        (validityFilter === "All" || item.validity === validityFilter)
      );
    });
  }, [data, search, typeFilter, statusFilter, validityFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));

  const currentData = filteredData.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModal(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setForm({
      membershipType: item.membershipType,
      type: item.type,
      membershipFee: item.membershipFee,
      annualFee: item.annualFee,
      validity: item.validity,
      description: item.description,
      status: item.status,
    });
    setModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setData((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, ...form } : item
        )
      );
    } else {
      setData((prev) => [
        ...prev,
        { ...form, id: Date.now() },
      ]);
    }

    setModal(false);
    setForm(emptyForm);
  };

  const deleteItem = (id) => {
    if (window.confirm("Are you sure you want to delete this membership type?")) {
      setData((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const resetFilters = () => {
    setTypeFilter("All");
    setStatusFilter("All");
    setValidityFilter("All");
    setSearch("");
    setPage(1);
  };

  const updateForm = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">
      {/* Page Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-gray-800">
          Membership Types & Fees
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-600">Home</span> / Membership Types
        </div>
      </div>

      {/* Main Card */}
      <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="font-semibold text-gray-700">Membership Types</h2>

          <button
            onClick={openAddModal}
            className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            + Add Membership Type
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-end gap-4 p-4">
          <div className="w-full sm:w-48">
            <label className="mb-1 block text-xs font-semibold">Type</label>
            <select
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setPage(1);
              }}
              className="w-full rounded border border-gray-300 p-2 text-sm"
            >
              <option>All</option>
              <option>Executive</option>
              <option>General</option>
            </select>
          </div>

          <div className="w-full sm:w-48">
            <label className="mb-1 block text-xs font-semibold">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="w-full rounded border border-gray-300 p-2 text-sm"
            >
              <option>All</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          <div className="w-full sm:w-48">
            <label className="mb-1 block text-xs font-semibold">Validity</label>
            <select
              value={validityFilter}
              onChange={(e) => {
                setValidityFilter(e.target.value);
                setPage(1);
              }}
              className="w-full rounded border border-gray-300 p-2 text-sm"
            >
              <option>All</option>
              <option>3 Financial Years</option>
              <option>1 Financial Year</option>
            </select>
          </div>

          <button
            onClick={resetFilters}
            className="rounded border border-gray-400 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
          >
            ↻ Reset
          </button>
        </div>

        {/* Table Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-3">
          <div className="flex flex-wrap overflow-hidden rounded bg-gray-600 text-sm text-white">
            {["Copy", "CSV", "Excel", "PDF", "Print", "Column visibility"].map(
              (button) => (
                <button
                  key={button}
                  onClick={() =>
                    alert(`${button} export can be connected to an export library.`)
                  }
                  className="px-3 py-2 hover:bg-gray-700"
                >
                  {button}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-2 text-sm">
            Search:
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-44 rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto px-4">
          <table className="w-full min-w-[1050px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-white text-gray-800">
                {[
                  "S.N.",
                  "Membership Type",
                  "Type",
                  "Membership Fee",
                  "Annual Fee",
                  "Validity",
                  "Description",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <th key={heading} className="border border-gray-200 px-3 py-4 font-semibold">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {currentData.map((item, index) => (
                <tr key={item.id} className="odd:bg-gray-100 even:bg-white">
                  <td className="border border-gray-200 px-3 py-4">
                    {(page - 1) * pageSize + index + 1}
                  </td>
                  <td className="border border-gray-200 px-3 py-4 font-medium">
                    {item.membershipType}
                  </td>
                  <td className="border border-gray-200 px-3 py-4">
                    <span className="rounded bg-blue-600 px-2 py-1 text-xs font-semibold text-white">
                      {item.type}
                    </span>
                  </td>
                  <td className="border border-gray-200 px-3 py-4">
                    ₹ {Number(item.membershipFee).toFixed(2)}
                  </td>
                  <td className="border border-gray-200 px-3 py-4">
                    ₹ {Number(item.annualFee).toFixed(2)}
                  </td>
                  <td className="border border-gray-200 px-3 py-4">
                    {item.validity}
                  </td>
                  <td className="max-w-xs border border-gray-200 px-3 py-4">
                    {item.description}
                  </td>
                  <td className="border border-gray-200 px-3 py-4">
                    <span
                      className={`rounded px-3 py-2 text-xs font-semibold text-white ${
                        item.status === "Active" ? "bg-green-600" : "bg-red-500"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="border border-gray-200 px-3 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEditModal(item)}
                        className="rounded bg-cyan-600 px-3 py-2 text-white hover:bg-cyan-700"
                        title="Edit"
                      >
                        ✎
                      </button>
                      <button
                        onClick={() => deleteItem(item.id)}
                        className="rounded bg-red-600 px-3 py-2 text-white hover:bg-red-700"
                        title="Delete"
                      >
                        🗑
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {currentData.length === 0 && (
                <tr>
                  <td colSpan="9" className="border p-8 text-center text-gray-500">
                    No data available in table
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm text-gray-600">
          <p>
            Showing {filteredData.length ? (page - 1) * pageSize + 1 : 0} to{" "}
            {Math.min(page * pageSize, filteredData.length)} of{" "}
            {filteredData.length} entries
          </p>

          <div className="flex items-center gap-1">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded border px-3 py-2 disabled:opacity-40"
            >
              Previous
            </button>

            <span className="bg-blue-600 px-4 py-2 text-white">{page}</span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded border px-3 py-2 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-4">
              <h2 className="text-lg font-semibold">
                {editingId ? "Edit Membership Type" : "Add Membership Type"}
              </h2>
              <button
                onClick={() => setModal(false)}
                className="text-2xl text-gray-500"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium">Membership Type</label>
                <input
                  required
                  name="membershipType"
                  value={form.membershipType}
                  onChange={updateForm}
                  className="w-full rounded border p-2"
                  placeholder="Enter membership type"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Type</label>
                <select
                  name="type"
                  value={form.type}
                  onChange={updateForm}
                  className="w-full rounded border p-2"
                >
                  <option>Executive</option>
                  <option>General</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Membership Fee</label>
                <input
                  required
                  type="number"
                  min="0"
                  name="membershipFee"
                  value={form.membershipFee}
                  onChange={updateForm}
                  className="w-full rounded border p-2"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Annual Fee</label>
                <input
                  required
                  type="number"
                  min="0"
                  name="annualFee"
                  value={form.annualFee}
                  onChange={updateForm}
                  className="w-full rounded border p-2"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Validity</label>
                <input
                  required
                  name="validity"
                  value={form.validity}
                  onChange={updateForm}
                  className="w-full rounded border p-2"
                  placeholder="e.g. 1 Financial Year"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Status</label>
                <select
                  name="status"
                  value={form.status}
                  onChange={updateForm}
                  className="w-full rounded border p-2"
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="mb-1 block text-sm font-medium">Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={updateForm}
                  rows="3"
                  className="w-full rounded border p-2"
                  placeholder="Enter description"
                />
              </div>

              <div className="flex justify-end gap-3 border-t pt-4 md:col-span-2">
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
                  {editingId ? "Update" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
