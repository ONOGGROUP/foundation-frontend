
import React, { useMemo, useState } from "react";

const initialBeneficiaries = [
  {
    id: 1,
    regNo: "DGI05",
    name: "Garima Manral",
    mobile: "8839406746",
    email: "garimamal1447@gmail.com",
    image: "",
    status: "Active",
  },
  {
    id: 2,
    regNo: "DGI06",
    name: "Suneel",
    mobile: "8839406746",
    email: "suneel2025netxperia@gmail.com",
    image: "",
    status: "Active",
  },
  {
    id: 3,
    regNo: "DGI07",
    name: "Garima Manral",
    mobile: "8839406746",
    email: "garinral1447@gmail.com",
    image: "",
    status: "Active",
  },
  {
    id: 4,
    regNo: "DGI08",
    name: "Mohit Jain",
    mobile: "8839406746",
    email: "mohit2anral1447@gmail.com",
    image: "",
    status: "Active",
  },
  {
    id: 5,
    regNo: "DGI09",
    name: "Dharmendra Prajapati",
    mobile: "9630215480",
    email: "sunexperia@gmail.com",
    image: "",
    status: "Active",
  },
  {
    id: 6,
    regNo: "DGI10",
    name: "Priyanka",
    mobile: "9630215200",
    email: "rk3620@gmail.com",
    image: "",
    status: "Active",
  },
];

export default function BeneficiariesList() {
  const [beneficiaries, setBeneficiaries] = useState(initialBeneficiaries);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState(null);

  const rowsPerPage = 5;

  const filteredData = useMemo(() => {
    return beneficiaries.filter((item) =>
      [
        item.regNo,
        item.name,
        item.mobile,
        item.email,
      ].some((value) =>
        value.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [beneficiaries, search]);

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  const currentData = filteredData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const changeStatus = (id) => {
    setBeneficiaries((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === "Active" ? "Inactive" : "Active",
            }
          : item
      )
    );
  };

  const deleteBeneficiary = (id) => {
    if (window.confirm("Are you sure you want to delete this beneficiary?")) {
      setBeneficiaries((prev) => prev.filter((item) => item.id !== id));
      setSelectedBeneficiary(null);
    }
  };

  const openAction = (type, item) => {
    setSelectedBeneficiary({ ...item, action: type });
  };

  return (
    <div className="w-full min-h-screen">
      {/* Page Heading */}
      <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
        <h1 className="text-2xl font-semibold text-gray-800">
          Beneficiaries Department
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-600">Home</span>
          <span className="mx-2">/</span>
          <span>Beneficiary Registration</span>
          <span className="mx-2">/</span>
          <span>Beneficiary List</span>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white border border-gray-200 rounded-md shadow-sm p-5">
        <div className="border border-green-600 text-gray-700 px-4 py-3 mb-5 rounded-sm">
          All Beneficiary Registered
        </div>

        {/* Search */}
        <div className="flex justify-end mb-4">
          <div className="flex items-center gap-3">
            <label className="text-sm text-gray-700">Search:</label>
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search beneficiary..."
              className="border border-gray-300 rounded px-3 py-2 text-sm w-52 outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] border-collapse text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-800">
                {[
                  "S.N.",
                  "Profile Image",
                  "Beneficiary Regd. No.",
                  "Beneficiary Name",
                  "Mobile Number",
                  "Email Id",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="border border-gray-300 px-3 py-4 text-left font-bold"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {currentData.length > 0 ? (
                currentData.map((item, index) => (
                  <tr
                    key={item.id}
                    className="even:bg-gray-50 hover:bg-blue-50/40"
                  >
                    <td className="border border-gray-200 px-3 py-4">
                      {(currentPage - 1) * rowsPerPage + index + 1}
                    </td>

                    <td className="border border-gray-200 px-3 py-3">
                      <div className="w-20 h-20 rounded-md bg-gray-100 border flex items-center justify-center text-xl font-semibold text-gray-500">
                        {item.name.charAt(0)}
                      </div>
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      {item.regNo}
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      {item.name}
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      {item.mobile}
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      {item.email}
                    </td>

                    <td className="border border-gray-200 px-3 py-3">
                      <div className="flex flex-wrap gap-1.5 min-w-[270px]">
                        <button
                          onClick={() => changeStatus(item.id)}
                          className={`px-3 py-2 rounded text-white text-xs ${
                            item.status === "Active"
                              ? "bg-red-500 hover:bg-red-600"
                              : "bg-green-600 hover:bg-green-700"
                          }`}
                        >
                          {item.status === "Active" ? "✕ Inactive" : "✓ Active"}
                        </button>

                        <button
                          onClick={() => openAction("Add Help", item)}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded text-xs"
                        >
                          + Add Help
                        </button>

                        <button
                          onClick={() => openAction("History", item)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded text-xs"
                        >
                          ◉ History
                        </button>

                        <button
                          onClick={() => openAction("Profile", item)}
                          className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded text-xs"
                        >
                          ▣ Profile
                        </button>

                        <button
                          onClick={() => deleteBeneficiary(item.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded text-xs"
                        >
                          ▣ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center py-8 text-gray-500 border"
                  >
                    No beneficiaries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap justify-between items-center gap-4 mt-5">
          <p className="text-sm text-gray-600">
            Showing{" "}
            {filteredData.length === 0
              ? 0
              : (currentPage - 1) * rowsPerPage + 1}{" "}
            to {Math.min(currentPage * rowsPerPage, filteredData.length)} of{" "}
            {filteredData.length} entries
          </p>

          <div className="flex items-center">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="border px-4 py-2 text-sm rounded-l disabled:opacity-40"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`border-y border-r px-4 py-2 text-sm ${
                    currentPage === page
                      ? "bg-blue-600 text-white"
                      : "bg-white hover:bg-gray-100"
                  }`}
                >
                  {page}
                </button>
              )
            )}

            <button
              disabled={currentPage >= totalPages || totalPages === 0}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="border px-4 py-2 text-sm rounded-r disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Action Modal */}
      {selectedBeneficiary && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="font-semibold text-lg">
                {selectedBeneficiary.action}
              </h2>
              <button
                onClick={() => setSelectedBeneficiary(null)}
                className="text-gray-500 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="p-5">
              <p className="text-sm text-gray-600">
                Beneficiary:{" "}
                <strong>{selectedBeneficiary.name}</strong>
              </p>
              <p className="text-sm text-gray-600 mt-2">
                Registration No.:{" "}
                <strong>{selectedBeneficiary.regNo}</strong>
              </p>
              <p className="text-sm text-gray-600 mt-2">
                Mobile: <strong>{selectedBeneficiary.mobile}</strong>
              </p>

              {selectedBeneficiary.action === "Add Help" && (
                <textarea
                  placeholder="Enter help details..."
                  className="w-full border rounded p-3 mt-4 outline-none focus:border-blue-500"
                  rows="4"
                />
              )}

              <button
                onClick={() => setSelectedBeneficiary(null)}
                className="mt-5 bg-blue-600 text-white px-5 py-2 rounded"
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
