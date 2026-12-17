
import React, { useState } from "react";

const TenBDDataExport = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!startDate || !endDate) {
      setMessage("Please select both Start Date and End Date.");
      return;
    }

    if (new Date(startDate) > new Date(endDate)) {
      setMessage("Start Date cannot be greater than End Date.");
      return;
    }

    try {
      setLoading(true);

      // Replace this with your actual backend API endpoint.
      const response = await fetch(
        `/api/donation/10bd-export?startDate=${startDate}&endDate=${endDate}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Export failed. Please try again.");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `10BD_Data_${startDate}_to_${endDate}.xlsx`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
      setMessage("Export downloaded successfully.");
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">
      {/* Page Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-normal text-[#252525]">
          10 BD Data
        </h1>

        <div className="text-sm text-gray-600">
          <span className="cursor-pointer text-blue-500">Home</span>
          <span className="mx-2">/</span>
          <span>10 BD Data Export</span>
        </div>
      </div>

      {/* Export Form Card */}
      <div className="rounded-md border border-gray-200 bg-white px-5 py-5 shadow-sm">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-2 xl:grid-cols-[1fr_1fr_auto]">
            {/* Start Date */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <label
                htmlFor="startDate"
                className="min-w-[90px] text-sm font-bold text-gray-800"
              >
                Start Date
              </label>

              <input
                id="startDate"
                type="date"
                value={startDate}
                max={endDate || undefined}
                onChange={(e) => setStartDate(e.target.value)}
                className="h-[42px] w-full rounded border border-gray-300 bg-white px-3 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/* End Date */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <label
                htmlFor="endDate"
                className="min-w-[90px] text-sm font-bold text-gray-800"
              >
                End Date
              </label>

              <input
                id="endDate"
                type="date"
                value={endDate}
                min={startDate || undefined}
                onChange={(e) => setEndDate(e.target.value)}
                className="h-[42px] w-full rounded border border-gray-300 bg-white px-3 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={loading}
                className="h-[42px] min-w-[80px] rounded bg-[#087cf0] px-5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Processing..." : "Submit"}
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="mt-8 border-t border-gray-200" />

          {/* Message */}
          {message && (
            <p className="mt-4 text-sm text-gray-600" role="status">
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default TenBDDataExport;
