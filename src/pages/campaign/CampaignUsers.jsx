
import { useMemo, useState } from "react";

const initialUsers = [
  {
    id: 1,
    userId: "USER-1A255851E08-4056",
    name: "shveta",
    mobile: "8604695002",
    email: "sevetamaddhesiya@gmail.com",
    active: true,
  },
  {
    id: 2,
    userId: "USER-1A2356D0649-7711",
    name: "Amit Goyal",
    mobile: "8839406746",
    email: "amitjain2031@gmail.com",
    active: true,
  },
  {
    id: 3,
    userId: "USER-1A2313D8987-3546",
    name: "Garima Manral",
    mobile: "8839406746",
    email: "garimyuval1447@gmail.com",
    active: true,
  },
  {
    id: 4,
    userId: "USER-1A23133D288-6646",
    name: "Aarti Sharma",
    mobile: "9630215487",
    email: "aarti123@gmail.com",
    active: true,
  },
  {
    id: 5,
    userId: "USER-1A2311E27C2-2557",
    name: "Krishna Kumar Murari",
    mobile: "8839406746",
    email: "krishnamurari122@gmail.com",
    active: false,
  },
  {
    id: 6,
    userId: "USER-1A23113AD7F-2085",
    name: "Radhika Sharma",
    mobile: "8839406746",
    email: "radhikasharma326@gmail.com",
    active: false,
  },
  {
    id: 7,
    userId: "USER-1A23106A384-9987",
    name: "Ritik Kumar",
    mobile: "8839406746",
    email: "ram@mail.com",
    active: false,
  },
  {
    id: 8,
    userId: "USER-1A230F3A0DE-4444",
    name: "Suneel",
    mobile: "8839406746",
    email: "sune2025netxperia@gmail.com",
    active: false,
  },
];

export default function CampaignUsers() {
  const [users, setUsers] = useState(initialUsers);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);

  const rowsPerPage = 10;

  const totalPages = Math.ceil(users.length / rowsPerPage);

  const currentUsers = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return users.slice(start, start + rowsPerPage);
  }, [users, currentPage]);

  const toggleStatus = (id) => {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === id ? { ...user, active: !user.active } : user
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-3 sm:p-5 lg:p-6">
      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
        <span className="font-medium text-blue-600">Home</span>
        <span className="text-slate-400">/</span>
        <span className="text-slate-600">Campaign User</span>
      </div>

      {/* Table Card */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] border-collapse text-left">
            <thead>
              <tr className="bg-white text-sm font-semibold text-slate-800">
                <th className="border border-slate-200 px-3 py-4">S.N. ↕</th>
                <th className="border border-slate-200 px-3 py-4">User ID ↕</th>
                <th className="border border-slate-200 px-3 py-4">Name ↕</th>
                <th className="border border-slate-200 px-3 py-4">Mobile Number ↕</th>
                <th className="border border-slate-200 px-3 py-4">Email ↕</th>
                <th className="border border-slate-200 px-3 py-4">Change User Status ↕</th>
                <th className="border border-slate-200 px-3 py-4">Actions ↕</th>
              </tr>
            </thead>

            <tbody>
              {currentUsers.map((user, index) => (
                <tr
                  key={user.id}
                  className="text-sm text-slate-800 odd:bg-[#f1f1f1] even:bg-white hover:bg-blue-50"
                >
                  <td className="border border-slate-200 px-3 py-4">
                    {(currentPage - 1) * rowsPerPage + index + 1}
                  </td>

                  <td className="whitespace-nowrap border border-slate-200 px-3 py-4">
                    {user.userId}
                  </td>

                  <td className="border border-slate-200 px-3 py-4">
                    {user.name}
                  </td>

                  <td className="whitespace-nowrap border border-slate-200 px-3 py-4">
                    {user.mobile}
                  </td>

                  <td className="border border-slate-200 px-3 py-4">
                    {user.email}
                  </td>

                  <td className="border border-slate-200 px-3 py-4">
                    <button
                      type="button"
                      onClick={() => toggleStatus(user.id)}
                      aria-label={`Change status for ${user.name}`}
                      aria-pressed={user.active}
                      className={`relative flex h-8 w-[60px] items-center rounded-full p-1 transition-colors ${
                        user.active ? "bg-green-600" : "bg-red-600"
                      }`}
                    >
                      <span
                        className={`h-6 w-6 rounded-full bg-white shadow transition-transform ${
                          user.active ? "translate-x-7" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </td>

                  <td className="border border-slate-200 px-3 py-4">
                    <button
                      type="button"
                      onClick={() => setSelectedUser(user)}
                      className="rounded bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-5 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-slate-600">
            Showing {users.length ? (currentPage - 1) * rowsPerPage + 1 : 0} to{" "}
            {Math.min(currentPage * rowsPerPage, users.length)} of{" "}
            {users.length} entries
          </p>

          <div className="flex items-center gap-1">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`rounded border px-4 py-2 text-sm ${
                    currentPage === page
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-300 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {page}
                </button>
              )
            )}

            <button
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="rounded border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* View User Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-lg bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <h2 className="text-lg font-semibold text-slate-800">
                Campaign User Details
              </h2>

              <button
                onClick={() => setSelectedUser(null)}
                className="text-2xl text-slate-500 hover:text-red-600"
              >
                &times;
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
              <div>
                <p className="text-xs text-slate-500">User ID</p>
                <p className="break-all font-medium">{selectedUser.userId}</p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Name</p>
                <p className="font-medium">{selectedUser.name}</p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Mobile Number</p>
                <p className="font-medium">{selectedUser.mobile}</p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Email</p>
                <p className="break-all font-medium">{selectedUser.email}</p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Status</p>
                <p className={selectedUser.active ? "font-medium text-green-600" : "font-medium text-red-600"}>
                  {selectedUser.active ? "Active" : "Inactive"}
                </p>
              </div>
            </div>

            <div className="flex justify-end border-t p-4">
              <button
                onClick={() => setSelectedUser(null)}
                className="rounded bg-slate-700 px-5 py-2 text-sm text-white hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
