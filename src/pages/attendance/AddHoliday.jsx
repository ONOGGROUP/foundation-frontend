
import React, { useState } from "react";

const AddHoliday = () => {
  const today = new Date().toISOString().split("T")[0];

  const [holidayName, setHolidayName] = useState("");
  const [date, setDate] = useState(today);
  const [holidays, setHolidays] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!holidayName.trim() || !date) {
      alert("Please enter holiday name and date");
      return;
    }

    const newHoliday = {
      id: Date.now(),
      name: holidayName.trim(),
      date,
      createdAt: new Date().toLocaleDateString("en-GB"),
    };

    setHolidays((prev) => [...prev, newHoliday]);
    setHolidayName("");
    setDate(today);
  };

  const handleDelete = (id) => {
    setHolidays((prev) => prev.filter((item) => item.id !== id));
  };

  const formatDate = (value) => {
    const [year, month, day] = value.split("-");
    return `${day}-${month}-${year}`;
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-gray-800">
          Add Holiday
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-500">Home</span>
          <span className="mx-2">/</span>
          Add Holiday List
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-md border border-gray-200 bg-white p-5 shadow-sm lg:grid-cols-12">
        {/* Holiday List */}
        <div className="lg:col-span-8">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[550px] border-collapse text-left">
              <thead>
                <tr className="bg-gray-50">
                  {["S.N.", "Holiday List", "Date", "Created Date", "Delete"].map(
                    (heading) => (
                      <th
                        key={heading}
                        className="border border-gray-300 px-3 py-4 text-sm font-semibold text-gray-800"
                      >
                        {heading}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {holidays.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="border border-gray-200 px-3 py-8 text-center text-sm text-gray-400"
                    >
                      No holidays added yet
                    </td>
                  </tr>
                ) : (
                  holidays.map((holiday, index) => (
                    <tr key={holiday.id}>
                      <td className="border border-gray-200 px-3 py-3 text-sm">
                        {index + 1}
                      </td>
                      <td className="border border-gray-200 px-3 py-3 text-sm">
                        {holiday.name}
                      </td>
                      <td className="border border-gray-200 px-3 py-3 text-sm">
                        {formatDate(holiday.date)}
                      </td>
                      <td className="border border-gray-200 px-3 py-3 text-sm">
                        {holiday.createdAt}
                      </td>
                      <td className="border border-gray-200 px-3 py-3 text-center">
                        <button
                          type="button"
                          onClick={() => handleDelete(holiday.id)}
                          className="rounded bg-red-500 px-3 py-1.5 text-sm text-white hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Holiday Form */}
        <div className="lg:col-span-4">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Add Holiday Name <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={holidayName}
                onChange={(e) => setHolidayName(e.target.value)}
                placeholder="Enter holiday Name"
                required
                className="w-full rounded border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Add Date <span className="text-red-500">*</span>
              </label>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full rounded border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="rounded border border-blue-500 px-4 py-2 text-sm text-blue-500 transition hover:bg-blue-500 hover:text-white"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddHoliday;
