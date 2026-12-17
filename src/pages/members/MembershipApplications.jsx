
import React, { useMemo, useState } from "react";

const applicationsData = [
  {
    id: 1,
    memberNo: "MEM-2026-05",
    name: "test today",
    email: "garimamanral@144555",
    application: "New",
    membershipType: "Executive",
    designation: "Executive Member",
    committee: "Delhi Committee",
    paid: "₹ 1,000.00",
    appliedOn: "11-12-2026",
    status: "Pending",
  },
  {
    id: 2,
    memberNo: "MEM-2026-04",
    name: "Rajesh Sharma",
    email: "rajesh@gmail.com",
    application: "Renewal",
    membershipType: "General",
    designation: "General Member",
    committee: "Mumbai Committee",
    paid: "₹ 500.00",
    appliedOn: "10-12-2026",
    status: "Approved",
  },
  {
    id: 3,
    memberNo: "MEM-2026-03",
    name: "Garima Manral",
    email: "garima@gmail.com",
    application: "New",
    membershipType: "Executive",
    designation: "Executive Member",
    committee: "Delhi Committee",
    paid: "₹ 1,000.00",
    appliedOn: "08-12-2026",
    status: "Rejected",
  },
];

const MembershipApplications = () => {
  const [activeStatus, setActiveStatus] = useState("Pending");
  const [applicationType, setApplicationType] = useState("All");
  const [committee, setCommittee] = useState("All");
  const [designation, setDesignation] = useState("All");
  const [membershipType, setMembershipType] = useState("All");
  const [financialYear, setFinancialYear] = useState("All");
  const [search, setSearch] = useState("");

  const [applications, setApplications] = useState(applicationsData);

  const counts = {
    Pending: applications.filter((item) => item.status === "Pending").length,
    Approved: applications.filter((item) => item.status === "Approved").length,
    Rejected: applications.filter((item) => item.status === "Rejected").length,
  };

  const filteredApplications = useMemo(() => {
    return applications.filter((item) => {
      const matchesStatus = item.status === activeStatus;

      const matchesApplication =
        applicationType === "All" || item.application === applicationType;

      const matchesCommittee =
        committee === "All" || item.committee === committee;

      const matchesDesignation =
        designation === "All" || item.designation === designation;

      const matchesMembership =
        membershipType === "All" || item.membershipType === membershipType;

      const matchesSearch = Object.values(item).some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase())
      );

      return (
        matchesStatus &&
        matchesApplication &&
        matchesCommittee &&
        matchesDesignation &&
        matchesMembership &&
        matchesSearch
      );
    });
  }, [
    applications,
    activeStatus,
    applicationType,
    committee,
    designation,
    membershipType,
    search,
  ]);

  const resetFilters = () => {
    setApplicationType("All");
    setCommittee("All");
    setDesignation("All");
    setMembershipType("All");
    setFinancialYear("All");
    setSearch("");
  };

  const updateStatus = (id, status) => {
    setApplications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const handleReview = (item) => {
    alert(`Review application: ${item.memberNo}`);
  };

  const selectClass =
    "w-full h-[38px] border border-gray-300 rounded px-3 text-sm bg-white outline-none focus:border-blue-500";

  const filters = [
    {
      label: "Committee",
      value: committee,
      setter: setCommittee,
      options: ["Delhi Committee", "Mumbai Committee"],
    },
    {
      label: "Designation",
      value: designation,
      setter: setDesignation,
      options: ["Executive Member", "General Member"],
    },
    {
      label: "Membership Type",
      value: membershipType,
      setter: setMembershipType,
      options: ["Executive", "General"],
    },
    {
      label: "Application",
      value: applicationType,
      setter: setApplicationType,
      options: ["New", "Renewal"],
    },
    {
      label: "FY",
      value: financialYear,
      setter: setFinancialYear,
      options: ["2026-2027", "2025-2026"],
    },
  ];

  return (
    <div className="w-full min-h-screen bg-[#f4f6f9] p-4 md:p-5">

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm mb-5">
        <span className="text-blue-500">Home</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">Membership Applications</span>
      </div>

      {/* Main Card */}
      <div className="bg-white border border-gray-200 rounded-md shadow-sm">

        {/* Status Tabs */}
        <div className="border-b border-gray-200 px-5 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {["Pending", "Approved", "Rejected"].map((status) => (
              <button
                key={status}
                onClick={() => setActiveStatus(status)}
                className={`px-4 py-3 text-sm rounded-t-md transition ${
                  activeStatus === status
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {status}
                <span
                  className={`ml-1.5 text-xs font-semibold ${
                    activeStatus === status
                      ? "bg-white text-gray-800"
                      : "bg-gray-100 text-gray-700"
                  } rounded px-1.5 py-0.5`}
                >
                  {counts[status]}
                </span>
              </button>
            ))}
          </div>

          {/* New / Renewal Tabs */}
          <div className="flex gap-1 pb-3 mt-2">
            {["All", "New", "Renewal"].map((type) => (
              <button
                key={type}
                onClick={() => setApplicationType(type)}
                className={`px-3 py-1.5 text-sm border rounded ${
                  applicationType === type
                    ? "bg-[#16a2b8] text-white border-[#16a2b8]"
                    : "border-[#16a2b8] text-[#16a2b8] hover:bg-cyan-50"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="p-5 border-b border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 items-end">

            {filters.map((filter) => (
              <div key={filter.label}>
                <label className="block text-xs font-bold text-gray-800 mb-2">
                  {filter.label}
                </label>

                <select
                  value={filter.value}
                  onChange={(e) => filter.setter(e.target.value)}
                  className={selectClass}
                >
                  <option value="All">All</option>
                  {filter.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            ))}

            <div>
              <label className="block text-xs font-bold text-gray-800 mb-2">
                Applied From
              </label>
              <input type="date" className={selectClass} />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-800 mb-2">
                Applied To
              </label>
              <input type="date" className={selectClass} />
            </div>

            <div>
              <button
                onClick={resetFilters}
                className="h-[38px] px-5 border border-gray-400 rounded text-sm text-gray-600 hover:bg-gray-100"
              >
                ↺ Reset
              </button>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="p-5 pb-3 flex justify-end">
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-700">Search:</label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder=""
              className="w-48 md:w-52 h-[34px] border border-gray-300 rounded px-2 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Table */}
        <div className="px-5 pb-5 overflow-x-auto">
          <table className="w-full min-w-[1100px] border-collapse text-sm">

            <thead>
              <tr className="bg-white text-gray-800">
                {[
                  "S.N.",
                  "Member No.",
                  "Name",
                  "Application",
                  "Membership Type",
                  "Designation / Committee",
                  "Paid",
                  "Applied On",
                  "Status",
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
              {filteredApplications.length > 0 ? (
                filteredApplications.map((item, index) => (
                  <tr
                    key={item.id}
                    className="even:bg-white odd:bg-[#f1f1f1] hover:bg-blue-50"
                  >
                    <td className="border border-gray-200 px-3 py-4">
                      {index + 1}
                    </td>

                    <td className="border border-gray-200 px-3 py-4 whitespace-nowrap">
                      {item.memberNo}
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      <div className="font-medium">{item.name}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {item.email}
                      </div>
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      <span className="bg-blue-100 text-blue-700 rounded px-2 py-1 text-xs font-semibold">
                        {item.application}
                      </span>
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      {item.membershipType}
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      <div className="font-medium">{item.designation}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {item.committee}
                      </div>
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      {item.paid}
                    </td>

                    <td className="border border-gray-200 px-3 py-4 whitespace-nowrap">
                      {item.appliedOn}
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      <span
                        className={`px-2 py-1 rounded text-xs font-bold ${
                          item.status === "Pending"
                            ? "bg-yellow-400 text-gray-900"
                            : item.status === "Approved"
                            ? "bg-green-500 text-white"
                            : "bg-red-500 text-white"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="border border-gray-200 px-3 py-4">
                      {item.status === "Pending" ? (
                        <button
                          onClick={() => handleReview(item)}
                          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-xs font-semibold"
                        >
                          Review
                        </button>
                      ) : (
                        <span className="text-gray-400 text-xs">-</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="10"
                    className="border border-gray-200 text-center py-8 text-gray-500"
                  >
                    No data available in table
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-5 text-sm">
            <p className="text-gray-600">
              Showing {filteredApplications.length > 0 ? 1 : 0} to{" "}
              {filteredApplications.length} of {filteredApplications.length} entries
            </p>

            <div className="flex">
              <button className="border border-gray-300 px-4 py-2 text-gray-500 rounded-l">
                Previous
              </button>
              <button className="border-y border-gray-300 px-4 py-2 bg-blue-600 text-white">
                1
              </button>
              <button className="border border-gray-300 px-4 py-2 text-gray-500 rounded-r">
                Next
              </button>
            </div>
          </div>

          <p className="text-xs text-gray-500 mt-3">
            Approve / Reject from the member's "Review" page. On approval, the
            Committee, Designation, Type and new FY validity are set, and a new
            certificate is generated for that application.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MembershipApplications;
