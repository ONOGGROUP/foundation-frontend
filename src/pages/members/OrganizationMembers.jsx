
import React, { useMemo, useState } from "react";

const initialMembers = [
  {
    id: 1,
    memberId: "NIR-EXE0001",
    fullName: "Suneel",
    fathersName: "Rajesh Kumar",
    mobile: "8839406746",
    email: "suneel2025netxperia@gmail.com",
    designation: "Manager",
    status: true,
  },
];

const OrganizationMembers = () => {
  const [members, setMembers] = useState(initialMembers);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const filteredMembers = useMemo(() => {
    return members.filter((member) =>
      Object.values(member)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [members, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredMembers.length / rowsPerPage)
  );

  const currentMembers = filteredMembers.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const toggleStatus = (id) => {
    setMembers((prev) =>
      prev.map((member) =>
        member.id === id
          ? { ...member, status: !member.status }
          : member
      )
    );
  };

  const handleAddMember = () => {
    alert("Add Member form will open here");
  };

  const handleAction = (action, member) => {
    alert(`${action}: ${member.fullName}`);
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9]">
      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h1 className="text-2xl font-medium text-gray-800">
          Organization Members
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-500">Home</span>
          <span className="mx-2">/</span>
          Members
        </div>
      </div>

      {/* Members Card */}
      <div className="bg-white border border-gray-200 rounded-md shadow-sm">
        {/* Card Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="text-lg text-gray-700">Members List</h2>

          <button
            onClick={handleAddMember}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium"
          >
            + Add Member
          </button>
        </div>

        {/* Table Toolbar */}
        <div className="flex flex-wrap justify-between items-center gap-4 px-5 py-4">
          <div className="flex flex-wrap gap-1">
            {["Copy", "CSV", "Excel", "PDF", "Print", "Column visibility"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => alert(`${item} export feature`)}
                  className="bg-[#6c757d] hover:bg-gray-700 text-white px-3 py-2 text-sm"
                >
                  {item}
                  {item === "Column visibility" && " ▾"}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-2 text-sm">
            <label htmlFor="memberSearch">Search:</label>
            <input
              id="memberSearch"
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded px-3 py-2 outline-none focus:border-blue-500 w-48"
            />
          </div>
        </div>

        {/* Members Table */}
        <div className="overflow-x-auto px-5">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-white text-gray-800">
                {[
                  "S.N.",
                  "Member ID",
                  "Full Name",
                  "Fathers Name",
                  "Mobile Number",
                  "Email",
                  "Designation",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="border border-gray-300 px-3 py-4 text-left font-semibold whitespace-nowrap"
                  >
                    {heading}
                    <span className="text-gray-400 ml-1">↕</span>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {currentMembers.length > 0 ? (
                currentMembers.map((member, index) => (
                  <tr
                    key={member.id}
                    className="odd:bg-[#f1f1f1] even:bg-white hover:bg-gray-100"
                  >
                    <td className="border px-3 py-5">
                      {(currentPage - 1) * rowsPerPage + index + 1}
                    </td>

                    <td className="border px-3 py-5">
                      {member.memberId}
                    </td>

                    <td className="border px-3 py-5">
                      {member.fullName}
                    </td>

                    <td className="border px-3 py-5">
                      {member.fathersName}
                    </td>

                    <td className="border px-3 py-5 whitespace-nowrap">
                      {member.mobile}
                    </td>

                    <td className="border px-3 py-5">
                      {member.email}
                    </td>

                    <td className="border px-3 py-5">
                      {member.designation}
                    </td>

                    {/* Status Toggle */}
                    <td className="border px-3 py-5">
                      <button
                        onClick={() => toggleStatus(member.id)}
                        aria-label="Toggle member status"
                        className={`relative w-14 h-7 rounded-full transition ${
                          member.status ? "bg-green-600" : "bg-gray-400"
                        }`}
                      >
                        <span
                          className={`absolute top-1 w-5 h-5 bg-white rounded-full transition ${
                            member.status ? "left-8" : "left-1"
                          }`}
                        />
                      </button>
                    </td>

                    {/* Action Buttons */}
                    <td className="border px-3 py-5">
                      <div className="flex flex-wrap gap-1 min-w-[150px]">
                        <button
                          title="View"
                          onClick={() => handleAction("View", member)}
                          className="bg-blue-600 text-white px-2 py-1 rounded"
                        >
                          👁
                        </button>

                        <button
                          title="Edit"
                          onClick={() => handleAction("Edit", member)}
                          className="bg-yellow-500 text-white px-2 py-1 rounded"
                        >
                          ✏
                        </button>

                        <button
                          title="Delete"
                          onClick={() => handleAction("Delete", member)}
                          className="bg-red-600 text-white px-2 py-1 rounded"
                        >
                          🗑
                        </button>

                        <button
                          title="Share"
                          onClick={() => handleAction("Share", member)}
                          className="bg-green-600 text-white px-2 py-1 rounded"
                        >
                          ↪
                        </button>

                        <button
                          title="Download"
                          onClick={() => handleAction("Download", member)}
                          className="border border-green-600 text-green-700 px-2 py-1 rounded"
                        >
                          ⬇
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="9"
                    className="text-center py-8 text-gray-500 border"
                  >
                    No members found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap justify-between items-center gap-3 px-5 py-5">
          <p className="text-sm text-gray-600">
            Showing {filteredMembers.length === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1}
            {" "}to{" "}
            {Math.min(currentPage * rowsPerPage, filteredMembers.length)}
            {" "}of {filteredMembers.length} entries
          </p>

          <div className="flex items-center">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="border px-4 py-2 text-gray-600 disabled:opacity-40"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`border px-4 py-2 ${
                    currentPage === page
                      ? "bg-blue-600 text-white border-blue-600"
                      : "text-gray-600"
                  }`}
                >
                  {page}
                </button>
              )
            )}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="border px-4 py-2 text-gray-600 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizationMembers;
