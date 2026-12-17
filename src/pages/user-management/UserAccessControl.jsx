
import { useState } from "react";

const permissionGroups = [
  {
    title: "Notice Board Management",
    permissions: ["Add Post Notice", "Delete Notice"],
  },
  {
    title: "User Department",
    permissions: [
      "Create User Type",
      "Delete User Type",
      "Create Department",
      "Delete Department",
      "Create User",
      "View User",
      "Edit User",
      "User Status Change",
      "Update Bank Details",
    ],
  },
  {
    title: "CSR Profile Management",
    permissions: [
      "CSR Registration",
      "View CSR",
      "Edit CSR",
      "CSR Status Change",
    ],
  },
  {
    title: "CSR Project Management",
    permissions: [
      "CSR Project View",
      "Add Project Category",
      "Delete Project Category",
      "CSR Project Registration",
      "Add Product",
      "Delete Product",
      "Add Product Quantity",
    ],
  },
  {
    title: "Internships Management",
    permissions: [
      "Add Internships",
      "Edit Internships",
      "View Internships",
      "Delete Internships",
      "Add Internship Category",
      "Edit Internship Category",
      "Delete Internship Category",
      "Applicant Internship",
      "Applicant Status Change",
      "Applicant Internship Edit",
      "Applicant Internship View",
      "Ongoing Internships",
      "Ongoing Internships View",
      "Ongoing Status Change",
      "Complete Internships",
      "Certificate Verification",
    ],
  },
  {
    title: "Campaign Users Management",
    permissions: [
      "Campaign Users",
      "Campaign User Status Change",
      "Edit Campaign Payment",
      "Delete Campaign Payment",
      "Donation cause status Change",
    ],
  },
  {
    title: "Certificate Management",
    permissions: [
      "Member Certificate",
      "Generate Member Certificate",
      "Visitor Certificate",
      "Generate Visitor Certificate",
      "All Visitor Certificate",
      "Delete Visitor Certificate",
    ],
  },
  {
    title: "Birthday Wish Management",
    permissions: ["Upcoming Birthday", "Today Birthday"],
  },
  {
    title: "Beneficiary Management",
    permissions: [
      "Beneficiary Registration",
      "Beneficiary List",
      "Beneficiary Status Change",
      "Add Beneficiary Help",
      "Edit Beneficiary Help",
      "Delete Beneficiary Help",
      "Delete Beneficiary",
      "Update Beneficiary Profile",
      "Change Beneficiary Profile Photo",
      "Update Beneficiary Advice",
      "Project Expense History Edit",
      "Project Expense History Delete",
      "Export Beneficiary Data",
    ],
  },
  {
    title: "Donation Management",
    permissions: [
      "Donation Area",
      "Add Donation",
      "Donation Log",
      "Edit Donor Details",
      "Send Receipt Via Email",
      "Donation Activity",
      "Update Receipt Settings",
      "Donation Subscription",
      "Add Donation Cause Category",
      "Delete Donation Cause Category",
      "Donation Cause Category Change Status",
      "Donation Cause",
      "Add Donation Cause",
      "Edit Donation Cause",
      "Delete Donation Cause",
      "Donation Causes Hide / Show",
      "Donation Causes Feature",
      "10 BD Data Export",
    ],
  },
  {
    title: "Members Management",
    permissions: [
      "Organization Members",
      "Add Organization Members",
      "Edit Organization Members",
      "Delete Organization Members",
      "General Members",
      "General Members Change Status",
    ],
  },
  {
    title: "General Expense Management",
    permissions: [
      "Add Administration Expense",
      "View Administration Expense",
      "Add Campaign / Programs Expenses",
      "View Campaign / Program Expenses",
      "CSR Project Expense (Beneficiary)",
      "CSR Project Expense (Programs/Campaign)",
    ],
  },
  {
    title: "Attendance Management",
    permissions: [
      "Add Shift",
      "Edit Shift",
      "Delete Shift",
      "Add Holiday",
      "Delete Holiday",
      "Add Attendance",
      "View Attendance",
    ],
  },
  {
    title: "Salary Management",
    permissions: [
      "Add Salary",
      "Salary Update",
      "Pay Salary",
      "View Salary",
    ],
  },
  {
    title: "Client Testimonials Management",
    permissions: [
      "Client Testimonials",
      "Client Testimonial Status Change",
    ],
  },
  {
    title: "General Settings",
    permissions: [
      "Is Update Company Profile",
      "Is Update Mail Configuration",
    ],
  },
  {
    title: "Help Desk Management",
    permissions: [
      "Support Query",
      "Contact Requests",
      "Contact Request Status Change",
    ],
  },
];

export default function UserAccessControl() {
  const [userType, setUserType] = useState("");
  const [selectedPermissions, setSelectedPermissions] = useState([]);

  const allPermissions = permissionGroups.flatMap(
    (group) => group.permissions
  );

  const togglePermission = (permission) => {
    setSelectedPermissions((previous) =>
      previous.includes(permission)
        ? previous.filter((item) => item !== permission)
        : [...previous, permission]
    );
  };

  const toggleGroup = (permissions) => {
    const allSelected = permissions.every((permission) =>
      selectedPermissions.includes(permission)
    );

    setSelectedPermissions((previous) =>
      allSelected
        ? previous.filter((item) => !permissions.includes(item))
        : [
            ...previous,
            ...permissions.filter((item) => !previous.includes(item)),
          ]
    );
  };

  const handleSelectAll = () => {
    setSelectedPermissions((previous) =>
      previous.length === allPermissions.length ? [] : allPermissions
    );
  };

  const handleSave = () => {
    if (!userType) {
      alert("Please select a User Type");
      return;
    }

    const payload = {
      userType,
      permissions: selectedPermissions,
    };

    console.log("Permission Payload:", payload);
    alert("Permissions selected successfully!");
    // Backend API integration yahan add karein.
  };

  return (
    <div className="min-h-screen bg-slate-50 p-3 sm:p-5 lg:p-6">
      {/* Page Heading */}
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-xl font-semibold text-slate-800 sm:text-2xl">
          User Department
        </h1>

        <nav className="text-sm text-slate-500">
          <span className="text-blue-600">Home</span>
          <span className="mx-2">/</span>
          <span>User Department</span>
          <span className="mx-2">/</span>
          <span>User Access Control</span>
        </nav>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        {/* Card Header */}
        <div className="border-b border-slate-200 px-4 py-4 sm:px-6">
          <h2 className="text-base font-medium text-slate-800">
            Assign Access Control To User
          </h2>
        </div>

        <div className="p-4 sm:p-6">
          {/* User Type */}
          <div className="mx-auto mb-8 w-full max-w-md">
            <label className="mb-2 block text-sm font-semibold text-slate-800">
              User Types <span className="text-red-500">*</span>
            </label>

            <select
              value={userType}
              onChange={(e) => setUserType(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Select User Type</option>
              <option value="Volunteer">Volunteer</option>
              <option value="Employee">Employee</option>
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
            </select>
          </div>

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-y border-slate-200 py-4">
            <p className="text-sm text-slate-600">
              Selected Permissions:{" "}
              <span className="font-semibold text-slate-900">
                {selectedPermissions.length}
              </span>
              {" / "}
              {allPermissions.length}
            </p>

            <button
              type="button"
              onClick={handleSelectAll}
              className="rounded-md border border-blue-500 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
            >
              {selectedPermissions.length === allPermissions.length
                ? "Deselect All"
                : "Select All"}
            </button>
          </div>

          {/* Permission Groups */}
          <div className="grid grid-cols-1 gap-x-5 gap-y-8 xl:grid-cols-2">
            {permissionGroups.map((group) => {
              const groupSelected = group.permissions.every((permission) =>
                selectedPermissions.includes(permission)
              );

              return (
                <section key={group.title} className="min-w-0">
                  <div className="mb-4 flex items-center justify-between gap-2 border-b-2 border-slate-800 pb-2">
                    <h3 className="text-lg font-medium text-slate-800 sm:text-xl">
                      {group.title}
                    </h3>

                    <button
                      type="button"
                      onClick={() => toggleGroup(group.permissions)}
                      className="shrink-0 text-xs font-medium text-blue-600 hover:underline"
                    >
                      {groupSelected ? "Clear" : "Select All"}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                    {group.permissions.map((permission) => (
                      <label
                        key={permission}
                        className="flex cursor-pointer items-start gap-2 text-sm text-slate-700 hover:text-blue-600"
                      >
                        <input
                          type="checkbox"
                          checked={selectedPermissions.includes(permission)}
                          onChange={() => togglePermission(permission)}
                          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-blue-600"
                        />

                        <span className="leading-5">{permission}</span>
                      </label>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Save Button */}
          <div className="mt-10 border-t border-slate-200 pt-6">
            <button
              type="button"
              onClick={handleSave}
              className="rounded-md border border-blue-500 bg-white px-5 py-2.5 text-sm font-medium text-blue-600 transition hover:bg-blue-600 hover:text-white"
            >
              Save Permission
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
