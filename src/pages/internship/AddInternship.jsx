
import React, { useMemo, useState } from "react";

const initialCategories = [
  { id: 1, name: "Frontend", createdAt: "26-11-2026" },
];

const initialInternships = [
  { id: 1, name: "Website Design Intern", category: "Frontend", locationType: "remote", city: "New Delhi", startDate: "01-12-2026", endDate: "01-02-2027", amount: "5000", status: "Complete" },
  { id: 2, name: "Graphic Designer Intern", category: "Frontend", locationType: "remote", city: "Indore", startDate: "20-12-2026", endDate: "20-02-2027", amount: "Unpaid", status: "Complete" },
  { id: 3, name: "Full Stack Developer Intern", category: "Frontend", locationType: "on-site", city: "Gurugram", startDate: "01-01-2027", endDate: "01-04-2027", amount: "10000", status: "Complete" },
  { id: 4, name: "Human Resource Intern", category: "Frontend", locationType: "on-site", city: "New Delhi", startDate: "05-01-2027", endDate: "05-03-2027", amount: "4000", status: "Complete" },
  { id: 5, name: "Content Writing Intern", category: "Frontend", locationType: "remote", city: "Jaipur", startDate: "10-01-2027", endDate: "10-03-2027", amount: "Unpaid", status: "Complete" },
  { id: 6, name: "Data Analyst Intern", category: "Frontend", locationType: "on-site", city: "Noida", startDate: "15-01-2027", endDate: "15-04-2027", amount: "7000", status: "Complete" },
  { id: 7, name: "Software Testing Intern", category: "Frontend", locationType: "remote", city: "New Delhi", startDate: "20-01-2027", endDate: "20-04-2027", amount: "5000", status: "Complete" },
];

const emptyInternship = {
  name: "",
  category: "",
  locationType: "remote",
  city: "",
  startDate: "",
  endDate: "",
  amount: "",
  status: "Active",
};

const AddInternship = () => {
  const [categories, setCategories] = useState(initialCategories);
  const [internships, setInternships] = useState(initialInternships);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [categoryModal, setCategoryModal] = useState(false);
  const [internshipModal, setInternshipModal] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [editingCategory, setEditingCategory] = useState(null);
  const [editingInternship, setEditingInternship] = useState(null);
  const [viewItem, setViewItem] = useState(null);
  const [internshipForm, setInternshipForm] = useState(emptyInternship);

  const pageSize = 10;

  const filteredInternships = useMemo(() => {
    const query = search.toLowerCase();
    return internships.filter((item) =>
      Object.values(item).some((value) =>
        String(value).toLowerCase().includes(query)
      )
    );
  }, [internships, search]);

  const totalPages = Math.max(1, Math.ceil(filteredInternships.length / pageSize));
  const currentItems = filteredInternships.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const saveCategory = (e) => {
    e.preventDefault();
    if (!categoryName.trim()) return;

    if (editingCategory) {
      setCategories((prev) =>
        prev.map((item) =>
          item.id === editingCategory.id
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
          createdAt: new Date().toLocaleDateString("en-GB").replaceAll("/", "-"),
        },
      ]);
    }

    setCategoryModal(false);
    setCategoryName("");
    setEditingCategory(null);
  };

  const deleteCategory = (id) => {
    if (!window.confirm("Delete this category?")) return;
    setCategories((prev) => prev.filter((item) => item.id !== id));
  };

  const openCategoryEdit = (item) => {
    setEditingCategory(item);
    setCategoryName(item.name);
    setCategoryModal(true);
  };

  const openInternshipModal = (item = null) => {
    setEditingInternship(item);
    setInternshipForm(item ? { ...item } : emptyInternship);
    setInternshipModal(true);
  };

  const saveInternship = (e) => {
    e.preventDefault();

    if (editingInternship) {
      setInternships((prev) =>
        prev.map((item) =>
          item.id === editingInternship.id
            ? { ...internshipForm, id: item.id }
            : item
        )
      );
    } else {
      setInternships((prev) => [
        ...prev,
        { ...internshipForm, id: Date.now() },
      ]);
    }

    setInternshipModal(false);
    setEditingInternship(null);
    setInternshipForm(emptyInternship);
  };

  const deleteInternship = (id) => {
    if (!window.confirm("Delete this internship?")) return;
    setInternships((prev) => prev.filter((item) => item.id !== id));
  };

  const updateForm = (e) => {
    const { name, value } = e.target;
    setInternshipForm((prev) => ({ ...prev, [name]: value }));
  };

  const inputClass =
    "w-full rounded border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500";

  const buttonClass =
    "rounded px-3 py-2 text-sm font-medium text-white";

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">
      {/* Page Heading */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-gray-800">
          All Internships
        </h1>
        <p className="text-sm text-gray-500">
          <span className="text-blue-600">Home</span> / Internships
        </p>
      </div>

      {/* Category Section */}
      <section className="mb-5 overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b p-5">
          <h2 className="text-lg text-gray-800">Internship List</h2>
          <button
            onClick={() => {
              setEditingCategory(null);
              setCategoryName("");
              setCategoryModal(true);
            }}
            className={`${buttonClass} bg-blue-600 hover:bg-blue-700`}
          >
            + Add Category
          </button>
        </div>

        <div className="overflow-x-auto p-5">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="border p-3">S.N.</th>
                <th className="border p-3">Name</th>
                <th className="border p-3">Created At</th>
                <th className="border p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((item, index) => (
                <tr key={item.id} className="even:bg-gray-50">
                  <td className="border p-3">{index + 1}</td>
                  <td className="border p-3">{item.name}</td>
                  <td className="border p-3">{item.createdAt}</td>
                  <td className="border p-3">
                    <button
                      onClick={() => openCategoryEdit(item)}
                      className="mr-2 rounded bg-yellow-400 px-3 py-2 text-gray-900"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteCategory(item.id)}
                      className="rounded bg-red-600 px-3 py-2 text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && (
                <tr>
                  <td colSpan="4" className="border p-5 text-center text-gray-500">
                    No categories found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Internship Section */}
      <section className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b p-5">
          <h2 className="text-lg text-gray-800">Internship List</h2>
          <button
            onClick={() => openInternshipModal()}
            className={`${buttonClass} bg-blue-600 hover:bg-blue-700`}
          >
            + Add internship
          </button>
        </div>

        <div className="p-5">
          <div className="mb-4 flex justify-end">
            <label className="flex items-center gap-2 text-sm">
              Search:
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-48 rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] border-collapse text-sm">
              <thead>
                <tr className="bg-gray-50 text-left">
                  {["S.N.", "Name", "Category", "Location type", "City", "Date", "Amount", "Status", "Action"].map((heading) => (
                    <th key={heading} className="border p-3">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {currentItems.map((item, index) => (
                  <tr key={item.id} className="even:bg-gray-50">
                    <td className="border p-3">
                      {(page - 1) * pageSize + index + 1}
                    </td>
                    <td className="border p-3">{item.name}</td>
                    <td className="border p-3">{item.category}</td>
                    <td className="border p-3">{item.locationType}</td>
                    <td className="border p-3">{item.city}</td>
                    <td className="border p-3 whitespace-nowrap">
                      {item.startDate} - {item.endDate}
                    </td>
                    <td className="border p-3">{item.amount}</td>
                    <td className="border p-3">{item.status}</td>
                    <td className="border p-3">
                      <div className="flex flex-wrap gap-1">
                        <button
                          onClick={() => openInternshipModal(item)}
                          className="rounded bg-yellow-400 px-3 py-2 text-gray-900"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setViewItem(item)}
                          className="rounded bg-cyan-600 px-3 py-2 text-white"
                        >
                          View
                        </button>
                        <button
                          onClick={() => deleteInternship(item.id)}
                          className="rounded bg-red-600 px-3 py-2 text-white"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {currentItems.length === 0 && (
                  <tr>
                    <td colSpan="9" className="border p-5 text-center text-gray-500">
                      No internships found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-gray-600">
              Showing {filteredInternships.length === 0 ? 0 : (page - 1) * pageSize + 1}
              {" "}to{" "}
              {Math.min(page * pageSize, filteredInternships.length)}
              {" "}of {filteredInternships.length} entries
            </p>

            <div className="flex gap-1">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded border px-3 py-2 disabled:opacity-40"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                <button
                  key={number}
                  onClick={() => setPage(number)}
                  className={`rounded border px-3 py-2 ${
                    page === number
                      ? "border-blue-600 bg-blue-600 text-white"
                      : ""
                  }`}
                >
                  {number}
                </button>
              ))}
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded border px-3 py-2 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Modal */}
      {categoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={saveCategory}
            className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
          >
            <div className="mb-5 flex justify-between">
              <h3 className="text-lg font-semibold">
                {editingCategory ? "Edit Category" : "Add Category"}
              </h3>
              <button type="button" onClick={() => setCategoryModal(false)}>✕</button>
            </div>
            <label className="mb-2 block text-sm font-medium">Category Name</label>
            <input
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              className={inputClass}
              placeholder="Enter category name"
              required
            />
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setCategoryModal(false)} className="rounded border px-4 py-2">Cancel</button>
              <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white">Save</button>
            </div>
          </form>
        </div>
      )}

      {/* Add/Edit Internship Modal */}
      {internshipModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <form
            onSubmit={saveInternship}
            className="my-6 w-full max-w-3xl rounded-lg bg-white p-6 shadow-xl"
          >
            <div className="mb-5 flex justify-between">
              <h3 className="text-lg font-semibold">
                {editingInternship ? "Edit Internship" : "Add Internship"}
              </h3>
              <button type="button" onClick={() => setInternshipModal(false)}>✕</button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">Internship Name *</label>
                <input name="name" value={internshipForm.name} onChange={updateForm} className={inputClass} required />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Category *</label>
                <select name="category" value={internshipForm.category} onChange={updateForm} className={inputClass} required>
                  <option value="">Select Category</option>
                  {categories.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Location Type *</label>
                <select name="locationType" value={internshipForm.locationType} onChange={updateForm} className={inputClass}>
                  <option value="remote">Remote</option>
                  <option value="on-site">On-site</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">City *</label>
                <input name="city" value={internshipForm.city} onChange={updateForm} className={inputClass} required />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Start Date *</label>
                <input type="date" name="startDate" value={internshipForm.startDate} onChange={updateForm} className={inputClass} required />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">End Date *</label>
                <input type="date" name="endDate" value={internshipForm.endDate} onChange={updateForm} className={inputClass} required />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Amount *</label>
                <input name="amount" value={internshipForm.amount} onChange={updateForm} className={inputClass} placeholder="e.g. 5000 / Unpaid" required />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Status</label>
                <select name="status" value={internshipForm.status} onChange={updateForm} className={inputClass}>
                  <option>Active</option>
                  <option>Complete</option>
                  <option>Upcoming</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={() => setInternshipModal(false)} className="rounded border px-4 py-2">Cancel</button>
              <button type="submit" className="rounded bg-blue-600 px-5 py-2 text-white">Save Internship</button>
            </div>
          </form>
        </div>
      )}

      {/* View Modal */}
      {viewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
            <div className="mb-5 flex justify-between">
              <h3 className="text-lg font-semibold">Internship Details</h3>
              <button onClick={() => setViewItem(null)}>✕</button>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {Object.entries(viewItem).filter(([key]) => key !== "id").map(([key, value]) => (
                <div key={key}>
                  <p className="capitalize text-gray-500">{key.replace(/([A-Z])/g, " $1")}</p>
                  <p className="font-medium">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 text-right">
              <button onClick={() => setViewItem(null)} className="rounded bg-blue-600 px-4 py-2 text-white">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddInternship;
