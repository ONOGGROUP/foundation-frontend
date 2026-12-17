
import React, { useMemo, useState } from "react";

const initialCauses = [
  {
    id: 1,
    createdBy: "Amit Goyal",
    category: "Environmental",
    title: "Tree Plantation",
    amount: 50000,
    status: "In Complete",
    visible: true,
    featured: true,
  },
  {
    id: 2,
    createdBy: "Admin",
    category: "Rural Development",
    title: "Improve Healthcare in Rural Areas",
    amount: 55000,
    status: "In Complete",
    visible: true,
    featured: false,
  },
  {
    id: 3,
    createdBy: "Admin",
    category: "Rural Development",
    title: "Promote Sustainable Rural Livelihoods",
    amount: 65000,
    status: "In Complete",
    visible: true,
    featured: true,
  },
  {
    id: 4,
    createdBy: "Admin",
    category: "Rural Development",
    title: "Support Rural Community Development",
    amount: 90000,
    status: "In Complete",
    visible: true,
    featured: true,
  },
  {
    id: 5,
    createdBy: "Admin",
    category: "Environmental",
    title: "Save the Environment Campaign",
    amount: 30000,
    status: "In Complete",
    visible: true,
    featured: false,
  },
];

const DonationCauses = () => {
  const [causes, setCauses] = useState(initialCauses);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("cause");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    category: "",
    title: "",
    amount: "",
  });

  const pageSize = 10;

  const filteredCauses = useMemo(() => {
    return causes.filter((item) =>
      [
        item.createdBy,
        item.category,
        item.title,
        item.status,
        item.amount,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [causes, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCauses.length / pageSize)
  );

  const currentData = filteredCauses.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingId(item?.id || null);
    setForm(
      item
        ? {
            category: item.category,
            title: item.title,
            amount: item.amount,
          }
        : { category: "", title: "", amount: "" }
    );
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (modalType === "cause") {
      if (editingId) {
        setCauses((prev) =>
          prev.map((item) =>
            item.id === editingId
              ? {
                  ...item,
                  category: form.category,
                  title: form.title,
                  amount: Number(form.amount),
                }
              : item
          )
        );
      } else {
        setCauses((prev) => [
          ...prev,
          {
            id: Date.now(),
            createdBy: "Admin",
            category: form.category,
            title: form.title,
            amount: Number(form.amount),
            status: "In Complete",
            visible: true,
            featured: false,
          },
        ]);
      }
    }

    setShowModal(false);
  };

  const toggleField = (id, field) => {
    setCauses((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, [field]: !item[field] }
          : item
      )
    );
  };

  const deleteCause = (id) => {
    if (window.confirm("Are you sure you want to delete this cause?")) {
      setCauses((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const restoreCause = (id) => {
    setCauses((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, visible: true, featured: false }
          : item
      )
    );
  };

  const formatAmount = (amount) =>
    `₹ ${Number(amount).toLocaleString("en-IN")}.00`;

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-gray-800">
          Donation Causes
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-500">Home</span>
          <span className="mx-2">/</span>
          Add Donation Cause
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mb-5 flex min-h-[68px] items-center justify-end gap-3 rounded-md border border-green-600 bg-white px-5 py-3">
        <button
          onClick={() => openModal("cause")}
          className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Add Causes
        </button>

        <button
          onClick={() => openModal("category")}
          className="rounded-md bg-green-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-700"
        >
          + Add Category
        </button>
      </div>

      {/* Table Card */}
      <div className="overflow-hidden rounded-lg bg-white shadow-sm">
        {/* Table Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-5">
          <div className="flex flex-wrap gap-1">
            {["Copy", "CSV", "Excel", "PDF", "Print", "Column visibility"].map(
              (btn) => (
                <button
                  key={btn}
                  onClick={() =>
                    alert(`${btn} export can be connected here.`)
                  }
                  className="bg-[#6c757d] px-3 py-2 text-sm text-white first:rounded-l-md last:rounded-r-md hover:bg-gray-700"
                >
                  {btn}
                  {btn === "Column visibility" ? " ⌄" : ""}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-700">
            <label htmlFor="causeSearch">Search:</label>
            <input
              id="causeSearch"
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-48 rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto px-5 pb-5">
          <table className="w-full min-w-[1050px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-gray-100 text-gray-800">
                {[
                  "S.N.",
                  "Created",
                  "Category",
                  "Title",
                  "Amount",
                  "Status",
                  "Hide/Show",
                  "Feature",
                  "Delete / Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="border border-gray-300 px-3 py-4 font-semibold"
                  >
                    {heading}
                    <span className="ml-2 text-gray-400">↕</span>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {currentData.map((item, index) => (
                <tr
                  key={item.id}
                  className="odd:bg-white even:bg-[#f0f0f0] hover:bg-blue-50"
                >
                  <td className="border border-gray-200 px-3 py-5">
                    {(page - 1) * pageSize + index + 1}
                  </td>

                  <td className="border border-gray-200 px-3 py-5">
                    {item.createdBy}
                  </td>

                  <td className="border border-gray-200 px-3 py-5">
                    {item.category}
                  </td>

                  <td className="border border-gray-200 px-3 py-5">
                    {item.title}
                  </td>

                  <td className="border border-gray-200 px-3 py-5">
                    {formatAmount(item.amount)}
                  </td>

                  <td className="border border-gray-200 px-3 py-5">
                    <span className="whitespace-nowrap rounded bg-red-500 px-2 py-1 text-xs font-semibold text-white">
                      {item.status}
                    </span>
                  </td>

                  <td className="border border-gray-200 px-3 py-5">
                    <button
                      onClick={() => toggleField(item.id, "visible")}
                      aria-label="Toggle visibility"
                      className={`relative h-8 w-[60px] rounded-full transition ${
                        item.visible ? "bg-green-600" : "bg-red-500"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${
                          item.visible ? "left-8" : "left-1"
                        }`}
                      />
                    </button>
                  </td>

                  <td className="border border-gray-200 px-3 py-5">
                    <button
                      onClick={() => toggleField(item.id, "featured")}
                      aria-label="Toggle featured"
                      className={`relative h-8 w-[60px] rounded-full transition ${
                        item.featured ? "bg-green-600" : "bg-red-500"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${
                          item.featured ? "left-8" : "left-1"
                        }`}
                      />
                    </button>
                  </td>

                  <td className="border border-gray-200 px-3 py-4">
                    <div className="flex flex-wrap gap-1">
                      <button
                        onClick={() => openModal("cause", item)}
                        title="Edit"
                        className="rounded bg-blue-500 px-3 py-2 text-white hover:bg-blue-600"
                      >
                        ✎
                      </button>

                      <button
                        onClick={() => deleteCause(item.id)}
                        title="Delete"
                        className="rounded bg-red-500 px-3 py-2 text-white hover:bg-red-600"
                      >
                        🗑
                      </button>

                      <button
                        onClick={() => alert(item.title)}
                        title="View"
                        className="rounded bg-green-600 px-3 py-2 text-white hover:bg-green-700"
                      >
                        ◉
                      </button>

                      <button
                        onClick={() => restoreCause(item.id)}
                        title="Restore"
                        className="rounded bg-yellow-500 px-3 py-2 text-white hover:bg-yellow-600"
                      >
                        ↶
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {currentData.length === 0 && (
                <tr>
                  <td
                    colSpan="9"
                    className="border border-gray-200 py-10 text-center text-gray-500"
                  >
                    No donation causes found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-5 text-sm">
          <p className="text-gray-600">
            Showing{" "}
            {filteredCauses.length === 0
              ? 0
              : (page - 1) * pageSize + 1}{" "}
            to {Math.min(page * pageSize, filteredCauses.length)} of{" "}
            {filteredCauses.length} entries
          </p>

          <div className="flex">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded-l border px-4 py-2 disabled:opacity-40"
            >
              Previous
            </button>

            <span className="border-y bg-blue-600 px-4 py-2 text-white">
              {page}
            </span>

            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-r border px-4 py-2 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-lg bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <h2 className="text-lg font-semibold text-gray-800">
                {modalType === "category"
                  ? "Add Category"
                  : editingId
                  ? "Edit Donation Cause"
                  : "Add Donation Cause"}
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-2xl text-gray-500 hover:text-red-500"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
              <div>
                <label className="mb-1 block text-sm font-semibold">
                  Category *
                </label>
                <input
                  required
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  placeholder="Enter category"
                  className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                />
              </div>

              {modalType === "cause" && (
                <>
                  <div>
                    <label className="mb-1 block text-sm font-semibold">
                      Cause Title *
                    </label>
                    <input
                      required
                      value={form.title}
                      onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                      }
                      placeholder="Enter cause title"
                      className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-semibold">
                      Amount *
                    </label>
                    <input
                      required
                      type="number"
                      min="0"
                      value={form.amount}
                      onChange={(e) =>
                        setForm({ ...form, amount: e.target.value })
                      }
                      placeholder="Enter amount"
                      className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                    />
                  </div>
                </>
              )}

              <div className="flex justify-end gap-3 border-t pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded bg-gray-500 px-5 py-2 text-white"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DonationCauses;
