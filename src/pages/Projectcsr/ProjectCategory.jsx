
import React, { useMemo, useState } from "react";

const initialCategories = [
  { id: 1, name: "NGO" },
  { id: 2, name: "Education" },
  { id: 3, name: "Health" },
];

const ProjectCategory = () => {
  const [categories, setCategories] = useState(initialCategories);
  const [categoryName, setCategoryName] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 5;

  const filteredCategories = useMemo(() => {
    return categories.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [categories, search]);

  const totalPages = Math.ceil(filteredCategories.length / pageSize);

  const currentCategories = filteredCategories.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleCreate = (e) => {
    e.preventDefault();

    const name = categoryName.trim();

    if (!name) {
      alert("Please enter category name");
      return;
    }

    const exists = categories.some(
      (item) => item.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
      alert("Category already exists");
      return;
    }

    setCategories((prev) => [
      ...prev,
      { id: Date.now(), name },
    ]);

    setCategoryName("");
    setCurrentPage(1);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      setCategories((prev) => prev.filter((item) => item.id !== id));
      setCurrentPage(1);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9]">

      {/* Page Heading */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-gray-800">
          CSR Project Category
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-500">Home</span>
          <span className="mx-2">/</span>
          CSR
          <span className="mx-2">/</span>
          CSR Project Category
        </div>
      </div>

      {/* Main Card */}
      <div className="rounded-md border border-gray-200 bg-white p-5 shadow-sm">

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">

          {/* Category Table */}
          <div className="lg:col-span-9">

            {/* Table Toolbar */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

              <div className="flex flex-wrap overflow-hidden rounded-md">
                {["Copy", "CSV", "Excel", "PDF", "Print"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => alert(`${item} export can be connected here.`)}
                    className="bg-gray-500 px-4 py-2 text-sm text-white hover:bg-gray-600"
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">
                  Search:
                </label>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search category..."
                  className="w-40 rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[550px] border-collapse text-sm">

                <thead>
                  <tr className="bg-white text-left text-gray-800">
                    <th className="border border-gray-300 px-3 py-4">
                      S.N.
                    </th>
                    <th className="border border-gray-300 px-3 py-4">
                      Project Category
                    </th>
                    <th className="border border-gray-300 px-3 py-4">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {currentCategories.length > 0 ? (
                    currentCategories.map((item, index) => (
                      <tr
                        key={item.id}
                        className="odd:bg-[#f1f1f1] even:bg-white hover:bg-blue-50"
                      >
                        <td className="border border-gray-300 px-3 py-5">
                          {(currentPage - 1) * pageSize + index + 1}
                        </td>

                        <td className="border border-gray-300 px-3 py-5">
                          {item.name}
                        </td>

                        <td className="border border-gray-300 px-3 py-3">
                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            className="rounded bg-[#dc3545] px-4 py-2 text-white hover:bg-red-700"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="3"
                        className="border border-gray-300 px-3 py-8 text-center text-gray-500"
                      >
                        No categories found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-gray-600">
                Showing{" "}
                {filteredCategories.length === 0
                  ? 0
                  : (currentPage - 1) * pageSize + 1}
                {" "}to{" "}
                {Math.min(currentPage * pageSize, filteredCategories.length)}
                {" "}of {filteredCategories.length} entries
              </p>

              <div className="flex">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                  className="border border-gray-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      type="button"
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`border-y border-r border-gray-300 px-4 py-2 text-sm ${
                        currentPage === page
                          ? "bg-blue-600 text-white"
                          : "bg-white text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}

                <button
                  type="button"
                  disabled={currentPage >= totalPages || totalPages === 0}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="border border-gray-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </div>

          {/* Create Category Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleCreate}>
              <label className="mb-2 block text-sm font-bold text-gray-800">
                Category Name <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder="Enter Category Name"
                className="w-full rounded border border-gray-300 px-3 py-3 text-sm outline-none focus:border-blue-500"
              />

              <div className="mt-4 flex justify-end">
                <button
                  type="submit"
                  className="rounded bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Create
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProjectCategory;
