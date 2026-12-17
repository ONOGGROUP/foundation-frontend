
import React, { useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2, Clock } from "lucide-react";

const AttendanceSchedule = () => {
  const [schedules, setSchedules] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [scheduleName, setScheduleName] = useState("");
  const [timeIn, setTimeIn] = useState("");
  const [timeOut, setTimeOut] = useState("");
  const [editId, setEditId] = useState(null);

  const filteredSchedules = useMemo(
    () =>
      schedules.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      ),
    [schedules, search]
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!scheduleName || !timeIn || !timeOut) {
      alert("Please fill all fields");
      return;
    }

    if (timeOut <= timeIn) {
      alert("Time Out must be later than Time In");
      return;
    }

    if (editId !== null) {
      setSchedules((prev) =>
        prev.map((item) =>
          item.id === editId
            ? { ...item, name: scheduleName, timeIn, timeOut }
            : item
        )
      );
    } else {
      setSchedules((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: scheduleName,
          timeIn,
          timeOut,
        },
      ]);
    }

    resetForm();
  };

  const resetForm = () => {
    setScheduleName("");
    setTimeIn("");
    setTimeOut("");
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (item) => {
    setScheduleName(item.name);
    setTimeIn(item.timeIn);
    setTimeOut(item.timeOut);
    setEditId(item.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this schedule?")) {
      setSchedules((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const exportCSV = () => {
    const rows = [
      ["S.N.", "Schedule Name", "Time In", "Time Out"],
      ...filteredSchedules.map((item, index) => [
        index + 1,
        item.name,
        item.timeIn,
        item.timeOut,
      ]),
    ];

    const csv = rows
      .map((row) => row.map((value) => `"${value}"`).join(","))
      .join("\n");

    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8;" })
    );

    const link = document.createElement("a");
    link.href = url;
    link.download = "attendance-schedules.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">
      {/* Page Header */}
      <div className="flex flex-wrap justify-between items-center mb-6">
        <h1 className="text-2xl md:text-3xl text-gray-800">
          Attendance Schedule
        </h1>

        <div className="text-sm text-gray-500 mt-2 md:mt-0">
          <span className="text-blue-500">Home</span> / Add Schedule
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white border border-gray-200 rounded-md shadow-sm">

        {/* Card Header */}
        <div className="flex justify-between items-center border-b-2 border-green-600 px-5 py-4">
          <h2 className="text-xl text-gray-800">All Schedule</h2>

          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="flex items-center gap-2 border border-blue-500 text-blue-600 hover:bg-blue-600 hover:text-white px-4 py-2 rounded-md transition"
          >
            <Plus size={18} />
            Add Schedule
          </button>
        </div>

        {/* Add Schedule Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="m-5 p-5 border rounded-md bg-gray-50"
          >
            <h3 className="text-lg font-semibold mb-4">
              {editId !== null ? "Edit Schedule" : "Add Schedule"}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className="block font-medium mb-2">
                  Schedule Name*
                </label>
                <input
                  value={scheduleName}
                  onChange={(e) => setScheduleName(e.target.value)}
                  placeholder="Enter schedule name"
                  className="w-full border rounded-md p-2.5"
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Time In*</label>
                <input
                  type="time"
                  value={timeIn}
                  onChange={(e) => setTimeIn(e.target.value)}
                  className="w-full border rounded-md p-2.5"
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Time Out*</label>
                <input
                  type="time"
                  value={timeOut}
                  onChange={(e) => setTimeOut(e.target.value)}
                  className="w-full border rounded-md p-2.5"
                  required
                />
              </div>
            </div>

            <div className="flex gap-3 mt-5">
              <button
                type="submit"
                className="bg-green-600 text-white px-5 py-2 rounded-md"
              >
                Save Schedule
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="bg-red-500 text-white px-5 py-2 rounded-md"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Table Toolbar */}
        <div className="flex flex-col lg:flex-row justify-between gap-4 p-5">
          <div className="flex flex-wrap gap-2">
            {["Copy", "CSV", "Excel", "PDF", "Print", "Column visibility"].map(
              (item) => (
                <button
                  key={item}
                  onClick={item === "CSV" ? exportCSV : undefined}
                  className="bg-[#6c757d] text-white px-3 py-2 text-sm hover:bg-gray-700 rounded-sm"
                >
                  {item}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm">Search:</label>
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-3 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border rounded-md pl-9 pr-3 py-2 w-full sm:w-48"
              />
            </div>
          </div>
        </div>

        {/* Schedule Table */}
        <div className="px-5 overflow-x-auto">
          <table className="w-full border-collapse min-w-[650px]">
            <thead>
              <tr className="bg-white">
                {["S.N.", "Schedule Name", "Time In", "Time Out", "Actions"].map(
                  (heading) => (
                    <th
                      key={heading}
                      className="border border-gray-300 px-4 py-4 text-left font-semibold text-gray-800"
                    >
                      {heading}
                    </th>
                  )
                )}
              </tr>
            </thead>

            <tbody>
              {filteredSchedules.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="border border-gray-300 bg-gray-100 text-center py-6 text-gray-600"
                  >
                    No data available in table
                  </td>
                </tr>
              ) : (
                filteredSchedules.map((item, index) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="border px-4 py-3">{index + 1}</td>
                    <td className="border px-4 py-3">{item.name}</td>
                    <td className="border px-4 py-3">{item.timeIn}</td>
                    <td className="border px-4 py-3">{item.timeOut}</td>
                    <td className="border px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="border border-blue-500 text-blue-600 p-2 rounded"
                          title="Edit"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(item.id)}
                          className="border border-red-500 text-red-600 p-2 rounded"
                          title="Delete"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="flex flex-wrap justify-between items-center gap-3 p-5">
          <p className="text-sm text-gray-600">
            Showing {filteredSchedules.length > 0 ? 1 : 0} to{" "}
            {filteredSchedules.length} of {filteredSchedules.length} entries
          </p>

          <div className="flex">
            <button
              disabled
              className="border px-4 py-2 text-gray-400 rounded-l"
            >
              Previous
            </button>
            <button
              disabled
              className="border border-l-0 px-4 py-2 text-gray-400 rounded-r"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceSchedule;
