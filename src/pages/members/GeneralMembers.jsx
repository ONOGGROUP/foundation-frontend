
import React, { useMemo, useState } from "react";

const initialMembers = [
  {
    id: 1,
    membershipId: "MEM-2026-05",
    name: "test today",
    mobile: "7078547912",
    email: "garimamanral@144555",
    committee: "Delhi Committee",
    designation: "Executive Member",
    membershipType: "Executive",
    validity: "Pending",
    financialYear: "FY 2026-2027",
    status: true,
    startDate: "2026-12-10",
  },
  {
    id: 2,
    membershipId: "MEM-2026-04",
    name: "TEST",
    mobile: "7078547912",
    email: "garimamanral1447@gmail.com",
    committee: "Delhi Committee",
    designation: "Executive Member",
    membershipType: "Executive",
    validity: "31-03-2029",
    financialYear: "FY 2026-2027",
    status: true,
    startDate: "2026-04-01",
  },
  {
    id: 3,
    membershipId: "MEM-2026-03",
    name: "Garima",
    mobile: "7078547912",
    email: "gitz777@gmail.com",
    committee: "Delhi Committee",
    designation: "Executive Member",
    membershipType: "Executive",
    validity: "31-03-2029",
    financialYear: "FY 2026-2027",
    status: true,
    startDate: "2026-03-15",
  },
];

const emptyForm = {
  name: "",
  mobile: "",
  email: "",
  committee: "",
  designation: "",
  membershipType: "General",
  validity: "",
  startDate: "",
  status: true,
};

export default function GeneralMembers() {
  const [members, setMembers] = useState(initialMembers);
  const [search, setSearch] = useState("");
  const [committee, setCommittee] = useState("All");
  const [designation, setDesignation] = useState("All");
  const [membershipType, setMembershipType] = useState("All");
  const [status, setStatus] = useState("All");
  const [financialYear, setFinancialYear] = useState("All");
  const [startFrom, setStartFrom] = useState("");
  const [startTo, setStartTo] = useState("");
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const pageSize = 10;

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const keyword = search.toLowerCase();

      const matchesSearch = Object.values(member).some((value) =>
        String(value).toLowerCase().includes(keyword)
      );

      return (
        matchesSearch &&
        (committee === "All" || member.committee === committee) &&
        (designation === "All" || member.designation === designation) &&
        (membershipType === "All" ||
          member.membershipType === membershipType) &&
        (status === "All" ||
          member.status === (status === "Active")) &&
        (financialYear === "All" ||
          member.financialYear === financialYear) &&
        (!startFrom || member.startDate >= startFrom) &&
        (!startTo || member.startDate <= startTo)
      );
    });
  }, [
    members,
    search,
    committee,
    designation,
    membershipType,
    status,
    financialYear,
    startFrom,
    startTo,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredMembers.length / pageSize));
  const currentMembers = filteredMembers.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const resetFilters = () => {
    setCommittee("All");
    setDesignation("All");
    setMembershipType("All");
    setStatus("All");
    setFinancialYear("All");
    setStartFrom("");
    setStartTo("");
    setSearch("");
    setPage(1);
  };

  const toggleStatus = (id) => {
    setMembers((prev) =>
      prev.map((member) =>
        member.id === id ? { ...member, status: !member.status } : member
      )
    );
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newMember = {
      ...form,
      id: Date.now(),
      membershipId: `MEM-${new Date().getFullYear()}-${String(
        members.length + 1
      ).padStart(2, "0")}`,
      financialYear: "FY 2026-2027",
      validity: form.validity || "Pending",
    };

    setMembers((prev) => [...prev, newMember]);
    setShowModal(false);
    setForm(emptyForm);
  };

  const exportCSV = () => {
    const headers = [
      "Membership ID",
      "Name",
      "Mobile",
      "Email",
      "Committee",
      "Designation",
      "Membership Type",
      "Validity",
      "Status",
    ];

    const rows = filteredMembers.map((m) => [
      m.membershipId,
      m.name,
      m.mobile,
      m.email,
      m.committee,
      m.designation,
      m.membershipType,
      m.validity,
      m.status ? "Active" : "Inactive",
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "general-members.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const SelectFilter = ({ label, value, onChange, options }) => (
    <div className="min-w-[160px] flex-1">
      <label className="mb-1 block text-xs font-bold text-gray-800">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setPage(1);
        }}
        className="h-[35px] w-full rounded border border-gray-300 bg-white px-2 text-sm outline-none focus:border-blue-500"
      >
        <option value="All">All</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-5">
      {/* Breadcrumb */}
      <div className="mb-7 text-sm text-gray-500">
        <span className="text-blue-600">Home</span>
        <span className="mx-2">/</span>
        All General Members
      </div>

      <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
        {/* Add Button */}
        <div className="flex justify-end border-b border-gray-200 p-4">
          <button
            onClick={() => {
              setForm(emptyForm);
              setShowModal(true);
            }}
            className="rounded bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
          >
            + Add General Member
          </button>
        </div>

        {/* Filters */}
        <div className="p-4">
          <div className="flex flex-wrap items-end gap-4">
            <SelectFilter
              label="Committee"
              value={committee}
              onChange={setCommittee}
              options={["Delhi Committee", "Mumbai Committee"]}
            />

            <SelectFilter
              label="Designation"
              value={designation}
              onChange={setDesignation}
              options={["Executive Member", "Secretary", "President"]}
            />

            <SelectFilter
              label="Membership Type"
              value={membershipType}
              onChange={setMembershipType}
              options={["Executive", "General"]}
            />

            <SelectFilter
              label="Status"
              value={status}
              onChange={setStatus}
              options={["Active", "Inactive"]}
            />

            <SelectFilter
              label="FY"
              value={financialYear}
              onChange={setFinancialYear}
              options={["FY 2026-2027", "FY 2025-2026"]}
            />

            <div className="min-w-[150px] flex-1">
              <label className="mb-1 block text-xs font-bold">
                Start Date From
              </label>
              <input
                type="date"
                value={startFrom}
                onChange={(e) => {
                  setStartFrom(e.target.value);
                  setPage(1);
                }}
                className="h-[35px] w-full rounded border border-gray-300 px-2 text-sm"
              />
            </div>

            <div className="min-w-[150px] flex-1">
              <label className="mb-1 block text-xs font-bold">
                Start Date To
              </label>
              <input
                type="date"
                value={startTo}
                onChange={(e) => {
                  setStartTo(e.target.value);
                  setPage(1);
                }}
                className="h-[35px] w-full rounded border border-gray-300 px-2 text-sm"
              />
            </div>

            <button
              onClick={resetFilters}
              className="h-[35px] rounded border border-gray-400 px-4 text-sm text-gray-600 hover:bg-gray-100"
            >
              ↻ Reset
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-3">
          <div className="flex flex-wrap overflow-hidden rounded bg-gray-600 text-sm text-white">
            <button className="px-3 py-2 hover:bg-gray-700" onClick={() => navigator.clipboard.writeText(filteredMembers.map(m => Object.values(m).join("\t")).join("\n"))}>Copy</button>
            <button className="px-3 py-2 hover:bg-gray-700" onClick={exportCSV}>CSV</button>
            <button className="px-3 py-2 hover:bg-gray-700" onClick={exportCSV}>Excel</button>
            <button className="px-3 py-2 hover:bg-gray-700" onClick={() => window.print()}>Print</button>
            <button className="px-3 py-2 hover:bg-gray-700" onClick={exportCSV}>Export</button>
          </div>

          <div className="flex items-center gap-2 text-sm">
            Search:
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="h-[35px] w-44 rounded border border-gray-300 px-2 outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Members Table */}
        <div className="overflow-x-auto px-4">
          <table className="w-full min-w-[1200px] border-collapse text-sm">
            <thead>
              <tr className="bg-white text-left font-bold text-gray-800">
                {[
                  "S.N.",
                  "Membership ID",
                  "Name",
                  "Mobile Number",
                  "Email",
                  "Committee / Designation",
                  "Membership Type",
                  "Validity",
                  "Member Status",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="border border-gray-200 px-3 py-4"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {currentMembers.map((member, index) => (
                <tr
                  key={member.id}
                  className="odd:bg-[#f1f1f1] even:bg-white hover:bg-blue-50"
                >
                  <td className="border border-gray-200 px-3 py-4">
                    {index + 1 + (page - 1) * pageSize}
                  </td>
                  <td className="border border-gray-200 px-3 py-4 font-medium">
                    {member.membershipId}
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
                    <div>{member.committee}</div>
                    <strong className="mt-1 block">{member.designation}</strong>
                  </td>
                  <td className="border border-gray-200 px-3 py-4">
                    {member.membershipType}
                  </td>
                  <td className="border border-gray-200 px-3 py-4">
                    {member.validity === "Pending" ? (
                      <span className="rounded bg-gray-500 px-2 py-1 text-xs font-semibold text-white">
                        Pending
                      </span>
                    ) : (
                      <>
                        <div>{member.validity}</div>
                        <small className="mt-1 block text-gray-500">
                          {member.financialYear}
                        </small>
                        <span className="mt-1 inline-block rounded bg-green-600 px-2 py-1 text-xs text-white">
                          Active
                        </span>
                      </>
                    )}
                  </td>
                  <td className="border border-gray-200 px-3 py-4">
                    <button
                      onClick={() => toggleStatus(member.id)}
                      aria-label="Toggle member status"
                      className={`relative h-8 w-[60px] rounded-full transition ${
                        member.status ? "bg-green-600" : "bg-gray-400"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${
                          member.status ? "left-[32px]" : "left-1"
                        }`}
                      />
                    </button>
                  </td>
                </tr>
              ))}

              {currentMembers.length === 0 && (
                <tr>
                  <td
                    colSpan="9"
                    className="border border-gray-200 p-8 text-center text-gray-500"
                  >
                    No data available in table
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm text-gray-600">
          <p>
            Showing {filteredMembers.length ? (page - 1) * pageSize + 1 : 0} to{" "}
            {Math.min(page * pageSize, filteredMembers.length)} of{" "}
            {filteredMembers.length} entries
          </p>

          <div className="flex gap-1">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="rounded border px-3 py-2 disabled:opacity-40"
            >
              Previous
            </button>
            <span className="bg-blue-600 px-4 py-2 text-white">{page}</span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="rounded border px-3 py-2 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add General Member Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-4">
              <h2 className="text-lg font-semibold">Add General Member</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-2xl text-gray-500"
              >
                ×
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2"
            >
              {[
                ["name", "Member Name"],
                ["mobile", "Mobile Number"],
                ["email", "Email"],
                ["committee", "Committee"],
                ["designation", "Designation"],
                ["membershipType", "Membership Type"],
                ["validity", "Validity"],
                ["startDate", "Start Date"],
              ].map(([name, label]) => (
                <div key={name}>
                  <label className="mb-1 block text-sm font-medium">
                    {label}
                  </label>
                  {["committee", "designation", "membershipType"].includes(name) ? (
                    <select
                      required
                      name={name}
                      value={form[name]}
                      onChange={handleChange}
                      className="w-full rounded border p-2"
                    >
                      <option value="">Select {label}</option>
                      {(name === "committee"
                        ? ["Delhi Committee", "Mumbai Committee"]
                        : name === "designation"
                        ? ["Executive Member", "Secretary", "President"]
                        : ["Executive", "General"]
                      ).map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      required
                      type={
                        name === "startDate"
                          ? "date"
                          : name === "email"
                          ? "email"
                          : "text"
                      }
                      name={name}
                      value={form[name]}
                      onChange={handleChange}
                      className="w-full rounded border p-2"
                      placeholder={`Enter ${label}`}
                    />
                  )}
                </div>
              ))}

              <div className="md:col-span-2">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.checked })
                    }
                  />
                  Active Member
                </label>
              </div>

              <div className="flex justify-end gap-3 border-t pt-4 md:col-span-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded border px-4 py-2 text-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-green-600 px-5 py-2 text-white hover:bg-green-700"
                >
                  Save Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
