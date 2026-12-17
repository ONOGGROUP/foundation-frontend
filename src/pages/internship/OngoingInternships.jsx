
import React from "react";

const internshipData = [
  {
    id: 1,
    applicationNo: "APP-2026-743367",
    internship: "Software Testing Intern",
    fullName: "Gopal Singh",
    email: "gopala236@gmail.com",
    mobile: "6262363622",
    city: "Anuppur",
    date: "01-12-2026",
    status: "Confirm",
  },
];

const OngoingInternships = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f9]">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <h1 className="text-2xl md:text-3xl font-normal text-gray-800">
          Ongoing Internships
        </h1>

        <div className="flex items-center gap-2 text-sm">
          <a href="/admin/dashboard" className="text-blue-500 hover:underline">
            Home
          </a>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600">Internships</span>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white border border-gray-200 rounded-md shadow-sm">

        {/* Card Heading */}
        <div className="px-5 py-4 border-b border-gray-200">
          <h2 className="text-lg text-gray-700">
            All Confirm Internships
          </h2>
        </div>

        {/* Table */}
        <div className="p-5">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1100px] border-collapse text-sm text-left">

              <thead>
                <tr className="bg-white text-gray-800">
                  {[
                    "S.N.",
                    "Application No.",
                    "Internship",
                    "Full name",
                    "Email",
                    "Mobile",
                    "City",
                    "Date",
                    "Status",
                    "Action",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-3 py-4 border border-gray-300 font-bold whitespace-nowrap"
                    >
                      {heading}
                      <span className="float-right text-gray-400">↕</span>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {internshipData.map((item, index) => (
                  <tr
                    key={item.id}
                    className="bg-[#f1f1f1] hover:bg-gray-100"
                  >
                    <td className="px-3 py-5 border border-gray-200">
                      {index + 1}
                    </td>

                    <td className="px-3 py-5 border border-gray-200">
                      {item.applicationNo}
                    </td>

                    <td className="px-3 py-5 border border-gray-200">
                      {item.internship}
                    </td>

                    <td className="px-3 py-5 border border-gray-200">
                      {item.fullName}
                    </td>

                    <td className="px-3 py-5 border border-gray-200">
                      {item.email}
                    </td>

                    <td className="px-3 py-5 border border-gray-200">
                      {item.mobile}
                    </td>

                    <td className="px-3 py-5 border border-gray-200">
                      {item.city}
                    </td>

                    <td className="px-3 py-5 border border-gray-200 whitespace-nowrap">
                      {item.date}
                    </td>

                    <td className="px-3 py-5 border border-gray-200">
                      <span className="bg-yellow-400 text-gray-900 px-2 py-1 rounded text-xs font-semibold">
                        {item.status}
                      </span>
                    </td>

                    <td className="px-3 py-5 border border-gray-200">
                      <button
                        type="button"
                        onClick={() =>
                          alert(`Viewing ${item.applicationNo}`)
                        }
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded"
                        title="View"
                      >
                        ◉
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          {/* Table Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-5">
            <p className="text-sm text-gray-600">
              Showing 1 to {internshipData.length} of {internshipData.length} entries
            </p>

            <div className="flex items-center">
              <button
                disabled
                className="px-4 py-2 border border-gray-300 text-gray-400 rounded-l"
              >
                Previous
              </button>

              <button className="px-4 py-2 bg-blue-500 text-white border border-blue-500">
                1
              </button>

              <button
                disabled
                className="px-4 py-2 border border-gray-300 text-gray-400 rounded-r"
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

export default OngoingInternships;
