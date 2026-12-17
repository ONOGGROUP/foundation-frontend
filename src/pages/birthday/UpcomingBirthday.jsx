
import React from "react";

const UpcomingBirthday = () => {
  // API se birthday data aane par is array ko update kar sakte hain
  const birthdays = [];

  return (
    <div className="min-h-screen bg-[#f4f6f9]">
      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <h1 className="text-2xl md:text-[28px] font-normal text-gray-800">
          Upcoming Birthday
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-500">Home</span>
          <span className="mx-2">/</span>
          <span>Birthday</span>
        </div>
      </div>

      {/* Birthday Table Card */}
      <div className="bg-white border border-gray-200 rounded-md shadow-sm">
        <div className="px-5 py-4 border-b border-gray-200">
          <h2 className="text-base font-medium text-gray-800">
            This Week's Birthday Members
          </h2>
        </div>

        <div className="p-5">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-sm">
              <thead>
                <tr className="bg-white">
                  <th className="border border-gray-300 px-3 py-4 text-left font-bold">
                    S.N.
                  </th>
                  <th className="border border-gray-300 px-3 py-4 text-left font-bold">
                    Reg / Name / Email / Mobile
                  </th>
                  <th className="border border-gray-300 px-3 py-4 text-left font-bold">
                    Date
                  </th>
                  <th className="border border-gray-300 px-3 py-4 text-left font-bold">
                    Details
                  </th>
                  <th className="border border-gray-300 px-3 py-4 text-left font-bold">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {birthdays.length > 0 ? (
                  birthdays.map((item, index) => (
                    <tr
                      key={item.id}
                      className="bg-white hover:bg-gray-50"
                    >
                      <td className="border border-gray-200 px-3 py-4">
                        {index + 1}
                      </td>

                      <td className="border border-gray-200 px-3 py-4">
                        <div className="space-y-1">
                          <p>{item.registrationNumber}</p>
                          <p>{item.name}</p>
                          <p>{item.email}</p>
                          <p>{item.mobile}</p>
                        </div>
                      </td>

                      <td className="border border-gray-200 px-3 py-4">
                        {item.date}
                      </td>

                      <td className="border border-gray-200 px-3 py-4">
                        {item.details || "-"}
                      </td>

                      <td className="border border-gray-200 px-3 py-4">
                        <span className="rounded px-2 py-1 text-xs font-semibold bg-green-100 text-green-700">
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="border border-gray-200 bg-[#f1f1f1] px-3 py-5 text-center text-gray-700"
                    >
                      No data available in table
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-3">
            <p className="text-sm text-gray-700">
              Showing 0 to {birthdays.length} of {birthdays.length} entries
            </p>

            <div className="flex">
              <button
                disabled
                className="border border-gray-300 px-4 py-2 text-gray-400 rounded-l"
              >
                Previous
              </button>

              <button
                disabled
                className="border-y border-gray-300 px-4 py-2 text-gray-400"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpcomingBirthday;
