
import React, { useMemo, useState } from "react";

const applicants = [
  {
    id: 1,
    applicationNo: "APP-2026-483170",
    internship: "Graphic Designer Intern",
    name: "Suneel",
    email: "suneel2025netxperia@gmail.com",
    mobile: "8839406746",
    city: "Churachandpur",
    date: "01-12-2026",
    status: "Pending",
  },
  {
    id: 2,
    applicationNo: "APP-2026-944266",
    internship: "Website Design",
    name: "Garima Manral",
    email: "manralgarima57@gmail.com",
    mobile: "8839406746",
    city: "Alirajpur",
    date: "26-11-2026",
    status: "Pending",
  },
];

export default function ApplicantInternships() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const filteredApplicants = useMemo(() => {
    return applicants.filter((item) =>
      Object.values(item).some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search]);

  const totalPages = Math.ceil(filteredApplicants.length / pageSize);
  const currentData = filteredApplicants.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-gray-800">
          Applicant Internships
        </h1>

        <p className="text-sm text-gray-500">
          Home <span className="mx-2">/</span> Internships
        </p>
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="border-b px-5 py-4">
          <h2 className="font-semibold text-gray-800">All Applicant</h2>
        </div>

        <div className="p-5">
          <div className="mb-4 flex justify-end">
            <input
              type="search"
              placeholder="Search..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 sm:w-64"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {[
                    "S.N.",
                    "Application No.",
                    "Internship",
                    "Full Name",
                    "Email",
                    "Mobile",
                    "City",
                    "Date",
                    "Status",
                    "Action",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="border px-3 py-3 font-semibold text-gray-800"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {currentData.map((item, index) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="border px-3 py-4">
                      {(page - 1) * pageSize + index + 1}
                    </td>
                    <td className="border px-3 py-4">
                      {item.applicationNo}
                    </td>
                    <td className="border px-3 py-4">
                      {item.internship}
                    </td>
                    <td className="border px-3 py-4">{item.name}</td>
                    <td className="border px-3 py-4">{item.email}</td>
                    <td className="border px-3 py-4">{item.mobile}</td>
                    <td className="border px-3 py-4">{item.city}</td>
                    <td className="border px-3 py-4">{item.date}</td>
                    <td className="border px-3 py-4">
                      <span className="rounded bg-rose-600 px-2 py-1 text-xs font-semibold text-white">
                        {item.status}
                      </span>
                    </td>
                    <td className="border px-3 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => alert(`Edit ${item.applicationNo}`)}
                          className="rounded bg-yellow-500 px-3 py-2 text-white hover:bg-yellow-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => alert(`View ${item.applicationNo}`)}
                          className="rounded bg-blue-600 px-3 py-2 text-white hover:bg-blue-700"
                        >
                          View
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {currentData.length === 0 && (
                  <tr>
                    <td colSpan="10" className="py-8 text-center text-gray-500">
                      No applicants found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-gray-600">
              Showing {filteredApplicants.length === 0 ? 0 : (page - 1) * pageSize + 1}
              {" "}to {Math.min(page * pageSize, filteredApplicants.length)}
              {" "}of {filteredApplicants.length} entries
            </p>

            <div className="flex gap-1">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded border px-3 py-2 disabled:opacity-40"
              >
                Previous
              </button>
              <span className="rounded bg-blue-600 px-4 py-2 text-white">
                {page}
              </span>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded border px-3 py-2 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
