
import React from "react";

const completedInternships = [
  {
    id: 1,
    certificateNo: "CERT-INT-2026-000008",
    internship: "Content Writing Intern",
    fullName: "Priyanka Chandel",
    email: "garimamanral1447@gmail.com",
    mobile: "8839406746",
    city: "Champawat",
    date: "01-12-2026",
  },
  {
    id: 2,
    certificateNo: "CERT-INT-2026-000004",
    internship: "Website Design",
    fullName: "Suneel Kumar chandel",
    email: "garimamanral1447@gmail.com",
    mobile: "8839406746",
    city: "East Khasi Hills",
    date: "01-12-2026",
  },
  {
    id: 3,
    certificateNo: "CERT-INT-2026-000006",
    internship: "Website Design",
    fullName: "Suneel",
    email: "suneel2025netxperia@gmail.com",
    mobile: "8839406746",
    city: "Imphal East",
    date: "01-12-2026",
  },
  {
    id: 4,
    certificateNo: "CERT-INT-2026-000002",
    internship: "Software Testing Intern",
    fullName: "Suneel Kumar chandel",
    email: "garimamanral1447@gmail.com",
    mobile: "8839406746",
    city: "Amravati",
    date: "01-12-2026",
  },
];

const CompleteInternships = () => {
  const handleView = (item) => {
    alert(`Certificate: ${item.certificateNo}`);
  };

  const handleDownload = (item) => {
    alert(`Download certificate: ${item.certificateNo}`);
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9]">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
        <h1 className="text-2xl md:text-3xl text-gray-800 font-normal">
          Complete Internships
        </h1>

        <div className="flex items-center gap-2 text-sm">
          <a
            href="/admin/dashboard"
            className="text-blue-500 hover:underline"
          >
            Home
          </a>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600">Internships</span>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-md border border-gray-200 shadow-sm">

        {/* Card Title */}
        <div className="px-5 py-4 border-b border-gray-200">
          <h2 className="text-lg text-gray-700">
            All Complete Internship
          </h2>
        </div>

        {/* Table */}
        <div className="p-5">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] border-collapse text-sm text-left">

              <thead>
                <tr className="text-gray-900 bg-white">
                  {[
                    "S.N.",
                    "Certificate No.",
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
                      className="px-3 py-4 border border-gray-300 font-bold"
                    >
                      <div className="flex justify-between items-center gap-2">
                        {heading}
                        <span className="text-gray-400">↕</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {completedInternships.map((item, index) => (
                  <tr
                    key={item.id}
                    className="bg-[#f1f1f1] hover:bg-gray-100"
                  >
                    <td className="px-3 py-4 border border-gray-200">
                      {index + 1}
                    </td>

                    <td className="px-3 py-4 border border-gray-200">
                      {item.certificateNo}
                    </td>

                    <td className="px-3 py-4 border border-gray-200">
                      {item.internship}
                    </td>

                    <td className="px-3 py-4 border border-gray-200">
                      {item.fullName}
                    </td>

                    <td className="px-3 py-4 border border-gray-200">
                      {item.email}
                    </td>

                    <td className="px-3 py-4 border border-gray-200 whitespace-nowrap">
                      {item.mobile}
                    </td>

                    <td className="px-3 py-4 border border-gray-200">
                      {item.city}
                    </td>

                    <td className="px-3 py-4 border border-gray-200 whitespace-nowrap">
                      {item.date}
                    </td>

                    <td className="px-3 py-4 border border-gray-200">
                      <span className="inline-block bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
                        Complete
                      </span>
                    </td>

                    <td className="px-3 py-3 border border-gray-200">
                      <div className="flex flex-col gap-1 items-start">
                        <button
                          type="button"
                          onClick={() => handleView(item)}
                          title="View Certificate"
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded"
                        >
                          <span aria-hidden="true">◉</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDownload(item)}
                          title="Download Certificate"
                          className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1.5 rounded"
                        >
                          <span aria-hidden="true">⬇</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-5">
            <p className="text-sm text-gray-600">
              Showing 1 to {completedInternships.length} of{" "}
              {completedInternships.length} entries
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

export default CompleteInternships;
