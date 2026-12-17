
import React, { useState } from "react";
import { Eye, Menu, Search, ChevronLeft, ChevronRight } from "lucide-react";

const initialUsers = [
  { id: "NIR5674626", name: "Garima Manral", mobile: "8839406746", email: "manralg1237@gmail.com", designation: "Volunteer", department: "Account", active: true },
  { id: "NIR5674770", name: "Ritik Kumar", mobile: "9630303030", email: "rk7329147@gmail.com", designation: "Volunteer", department: "Account", active: true },
  { id: "NIR6116031", name: "Suneel Kumar chandel", mobile: "8839406746", email: "gnral1447@gmail.com", designation: "Volunteer", department: "Account", active: true },
  { id: "NIR6116161", name: "Garima Manral", mobile: "8839406746", email: "gaanral1447@gmail.com", designation: "Volunteer", department: "Account", active: false },
  { id: "NIR6116658", name: "Garima Manral", mobile: "8839406746", email: "manma57@gmail.com", designation: "Volunteer", department: "Account", active: false },
  { id: "NIR6116974", name: "Garima Manral", mobile: "8839406746", email: "manraa57@gmail.com", designation: "Volunteer", department: "Account", active: false },
  { id: "NIR6117178", name: "Suneel Kumar chandel", mobile: "8839406746", email: "raj1447@gmail.com", designation: "Volunteer", department: "Account", active: false },
  { id: "NIR6117344", name: "Suneel Kumar", mobile: "8839406746", email: "garimnral447@gmail.com", designation: "Volunteer", department: "Account", active: false },
  { id: "NIR6117558", name: "Garima Manral", mobile: "8839406746", email: "manrrima57@gmail.com", designation: "Volunteer", department: "Account", active: false },
  { id: "NIR6118741", name: "Amit chandel", mobile: "8839406746", email: "rima57@gmail.com", designation: "Volunteer", department: "Account", active: true },
];

export default function ViewUsers() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredUsers = users.filter((user) =>
    Object.values(user).some((value) =>
      String(value).toLowerCase().includes(search.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredUsers.length / limit);
  const start = (page - 1) * limit;
  const visibleUsers = filteredUsers.slice(start, start + limit);

  const toggleStatus = (id) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, active: !user.active } : user
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-3 sm:p-5 lg:p-6">
      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-blue-600">Home</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-700">User Department</span>
        <span className="text-gray-400">/</span>
        <span className="font-medium text-gray-700">All Users</span>
      </div>

      {/* Main Card */}
      <div className="rounded-md border border-gray-200 bg-white p-3 shadow-sm sm:p-5">
        {/* Search and entries */}
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm">
            <span>Show</span>
            <select
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
              className="rounded border border-gray-300 bg-white px-2 py-2 outline-none"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
            </select>
            <span>entries</span>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search users..."
              className="w-full rounded border border-gray-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Responsive Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1050px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-white text-gray-800">
                {[
                  "S.N.",
                  "User ID",
                  "Name",
                  "Mobile Number",
                  "Email",
                  "Designation",
                  "Department",
                  "Change User Status",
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
              {visibleUsers.length ? (
                visibleUsers.map((user, index) => (
                  <tr
                    key={user.id}
                    className="odd:bg-white even:bg-[#f1f1f1] hover:bg-blue-50"
                  >
                    <td className="border border-gray-200 px-3 py-4">
                      {start + index + 1}
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      <div className="font-medium">{user.id}</div>
                      <span className="mt-1 inline-block rounded bg-gradient-to-r from-purple-500 to-orange-400 px-2 py-1 text-xs font-semibold text-white">
                        {user.designation}
                      </span>
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      {user.name}
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      {user.mobile}
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      {user.email}
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      {user.designation}
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      {user.department}
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      <button
                        type="button"
                        onClick={() => toggleStatus(user.id)}
                        aria-label={`Change status for ${user.name}`}
                        className={`relative h-8 w-[60px] rounded-full transition ${
                          user.active ? "bg-green-600" : "bg-red-600"
                        }`}
                      >
                        <span
                          className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${
                            user.active ? "left-[32px]" : "left-1"
                          }`}
                        />
                      </button>
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      <button
                        type="button"
                        onClick={() => setSelectedUser(user)}
                        className="rounded bg-blue-600 p-2 text-white hover:bg-blue-700"
                        aria-label={`View ${user.name}`}
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="9"
                    className="border border-gray-200 px-4 py-8 text-center text-gray-500"
                  >
                    No matching users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-5 flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-gray-700">
            Showing {filteredUsers.length ? start + 1 : 0} to{" "}
            {Math.min(start + limit, filteredUsers.length)} of{" "}
            {filteredUsers.length} entries
          </p>

          <div className="flex items-center gap-1">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="flex items-center gap-1 rounded border px-3 py-2 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} /> Previous
            </button>

            <span className="px-3 py-2 font-semibold text-blue-600">
              {page}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="flex items-center gap-1 rounded border px-3 py-2 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">User Details</h2>
              <button
                onClick={() => setSelectedUser(null)}
                className="text-2xl text-gray-500 hover:text-black"
              >
                &times;
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <p><b>User ID:</b> {selectedUser.id}</p>
              <p><b>Name:</b> {selectedUser.name}</p>
              <p><b>Mobile:</b> {selectedUser.mobile}</p>
              <p><b>Email:</b> {selectedUser.email}</p>
              <p><b>Designation:</b> {selectedUser.designation}</p>
              <p><b>Department:</b> {selectedUser.department}</p>
              <p>
                <b>Status:</b>{" "}
                {selectedUser.active ? "Active" : "Inactive"}
              </p>
            </div>

            <button
              onClick={() => setSelectedUser(null)}
              className="mt-5 w-full rounded bg-blue-600 py-2 text-white hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
