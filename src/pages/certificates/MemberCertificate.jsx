
import React from "react";

const members = [
  {
    id: 1,
    userId: "USER-1A264BEDB2A-2050",
    name: "test today",
    mobile: "7078547912",
    email: "garimamanral@144555",
    status: "Active",
    certificates: 0,
  },
];

const MemberCertificate = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">
      {/* Page Heading */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-normal text-gray-800">
          Member Certificates
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-500">Home</span>
          <span className="mx-2">/</span>
          Members
        </div>
      </div>

      {/* Members Card */}
      <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-5">
          <h2 className="text-base text-gray-700">All Members</h2>
        </div>

        {/* Table */}
        <div className="overflow-x-auto p-5">
          <table className="w-full min-w-[950px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-white text-gray-800">
                {[
                  "S.N.",
                  "User ID",
                  "Name",
                  "Mobile Number",
                  "Email",
                  "Membership Status",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="border border-gray-300 px-3 py-4 font-bold"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {members.map((member) => (
                <tr
                  key={member.id}
                  className="bg-[#f1f1f1] text-gray-800 hover:bg-gray-100"
                >
                  <td className="border border-gray-200 px-3 py-4">
                    {member.id}
                  </td>

                  <td className="border border-gray-200 px-3 py-4">
                    {member.userId}
                  </td>

                  <td className="border border-gray-200 px-3 py-4">
                    {member.name}
                  </td>

                  <td className="border border-gray-200 px-3 py-4">
                    {member.mobile}
                  </td>

                  <td className="border border-gray-200 px-3 py-4">
                    {member.email}
                  </td>

                  <td className="border border-gray-200 px-3 py-4">
                    <span className="rounded bg-green-600 px-2 py-1 text-xs font-semibold text-white">
                      {member.status}
                    </span>
                  </td>

                  <td className="border border-gray-200 px-3 py-3">
                    <div className="flex flex-wrap gap-1">
                      <button
                        onClick={() =>
                          alert(`Viewing ${member.name}`)
                        }
                        className="rounded bg-green-600 px-3 py-2 text-white hover:bg-green-700"
                      >
                        View
                      </button>

                      <button
                        onClick={() =>
                          alert(`Generate certificate for ${member.name}`)
                        }
                        className="rounded bg-yellow-400 px-3 py-2 text-gray-900 hover:bg-yellow-500"
                      >
                        Generate
                      </button>

                      <button
                        onClick={() =>
                          alert(`Certificates: ${member.certificates}`)
                        }
                        className="rounded bg-blue-500 px-3 py-2 text-white hover:bg-blue-600"
                      >
                        Certificates {member.certificates}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-gray-600">
            <p>Showing 1 to 1 of 1 entries</p>

            <div className="flex">
              <button className="rounded-l border border-gray-300 px-4 py-2">
                Previous
              </button>
              <button className="border-y border-blue-500 bg-blue-500 px-4 py-2 text-white">
                1
              </button>
              <button className="rounded-r border border-gray-300 px-4 py-2">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberCertificate;
