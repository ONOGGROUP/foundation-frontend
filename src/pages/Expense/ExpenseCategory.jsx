
import React, { useState } from "react";

const initialCategories = [
  {
    id: 1,
    name: "Salary",
    status: false,
    createdAt: "21 Sep 2026",
  },
  {
    id: 2,
    name: "Electronics Bill",
    status: true,
    createdAt: "21 Sep 2026",
  },
];

const ExpenseCategory = () => {
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [categoryName, setCategoryName] = useState("");

  const filteredCategories = categories.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!categoryName.trim()) return;

    if (editId) {
      setCategories((prev) =>
        prev.map((item) =>
          item.id === editId
            ? { ...item, name: categoryName }
            : item
        )
      );
    } else {
      setCategories((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: categoryName,
          status: true,
          createdAt: new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
        },
      ]);
    }

    setCategoryName("");
    setEditId(null);
    setShowModal(false);
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setCategoryName(item.name);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      setCategories((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const toggleStatus = (id) => {
    setCategories((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: !item.status }
          : item
      )
    );
  };

  const resetSearch = () => setSearch("");

  return (
    <div className="min-h-screen bg-[#f4f6fa] p-4 md:p-6">

      {/* Breadcrumb */}
      <div className="mb-8 text-sm text-gray-500">
        <span className="text-blue-500">Home</span>
        <span className="mx-2">/</span>
        <span className="text-gray-700">Add Expense Category</span>
      </div>

      {/* Heading */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Expense Categories
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your expense categories
          </p>
        </div>

        <button
          onClick={() => {
            setEditId(null);
            setCategoryName("");
            setShowModal(true);
          }}
          className="rounded-md bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Add Category
        </button>
      </div>

      {/* Search */}
      <div className="mb-5 rounded-lg bg-white p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search category..."
            className="rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 md:col-span-2"
          />

          <div className="flex gap-3">
            <button className="flex-1 rounded-md bg-gray-800 px-5 py-3 text-white hover:bg-gray-900">
              Search
            </button>

            <button
              onClick={resetSearch}
              className="flex-1 rounded-md border border-gray-300 px-5 py-3 text-gray-700 hover:bg-gray-100"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] border-collapse text-left">
            <thead>
              <tr className="border-b bg-gray-50 text-sm text-gray-800">
                <th className="px-6 py-4">#</th>
                <th className="px-6 py-4">Category Name</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Created At</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredCategories.length > 0 ? (
                filteredCategories.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-b text-sm hover:bg-gray-50"
                  >
                    <td className="px-6 py-5">{index + 1}</td>

                    <td className="px-6 py-5 font-medium text-gray-800">
                      {item.name}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={
                          item.status
                            ? "font-semibold text-green-600"
                            : "font-semibold text-red-600"
                        }
                      >
                        {item.status ? "Active" : "Deactive"}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-gray-600">
                      {item.createdAt}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(item)}
                          title="Edit"
                          className="rounded border border-blue-500 px-3 py-2 text-blue-600 hover:bg-blue-50"
                        >
                          ✎
                        </button>

                        <button
                          onClick={() => toggleStatus(item.id)}
                          title="Change Status"
                          className={`rounded border px-3 py-2 ${
                            item.status
                              ? "border-green-500 text-green-600"
                              : "border-yellow-500 text-yellow-600"
                          }`}
                        >
                          ◉
                        </button>

                        <button
                          onClick={() => handleDelete(item.id)}
                          title="Delete"
                          className="rounded border border-red-500 px-3 py-2 text-red-600 hover:bg-red-50"
                        >
                          ♜
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    No categories found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">
                {editId ? "Edit Category" : "Add Category"}
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-xl text-gray-500"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category Name
              </label>

              <input
                type="text"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder="Enter category name"
                required
                className="mb-5 w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-md border px-5 py-2 text-gray-700"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-md bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                >
                  {editId ? "Update" : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseCategory;
