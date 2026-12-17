
import React, { useState } from "react";

const ProjectExpenseOnBeneficiary = () => {
  const [beneficiary, setBeneficiary] = useState("");
  const [project, setProject] = useState("");

  // Temporary dropdown data - API se replace kar sakte hain
  const beneficiaries = [
    { id: "1", name: "Rahul Kumar" },
    { id: "2", name: "Amit Sharma" },
    { id: "3", name: "Priya Singh" },
  ];

  const projects = [
    { id: "1", name: "Education Support Program" },
    { id: "2", name: "Healthcare Project" },
    { id: "3", name: "Rural Development Project" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!beneficiary || !project) {
      alert("Please select Beneficiary and Project");
      return;
    }

    const formData = {
      beneficiary_id: beneficiary,
      project_id: project,
    };

    console.log("Submitted Data:", formData);

    // TODO: API integration
  };

  return (
    <div className="min-h-screen bg-[#f4f6fa]">

      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
        <span className="cursor-pointer text-blue-500">Home</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">CSR</span>
        <span className="text-gray-400">/</span>
        <span className="font-medium text-gray-700">
          Project Expense on Beneficiary
        </span>
      </div>

      {/* Main Form Card */}
      <div className="rounded-md border border-gray-100 bg-white p-5 shadow-[0_10px_30px_rgba(0,0,0,0.08)] md:px-8 md:py-5">

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-2 xl:grid-cols-[1fr_1fr_auto]">

            {/* Beneficiary Dropdown */}
            <div>
              <select
                value={beneficiary}
                onChange={(e) => setBeneficiary(e.target.value)}
                className="h-[44px] w-full rounded-md border border-gray-300 bg-white px-4 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select Beneficiary</option>

                {beneficiaries.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Project Dropdown */}
            <div>
              <select
                value={project}
                onChange={(e) => setProject(e.target.value)}
                className="h-[44px] w-full rounded-md border border-gray-300 bg-white px-4 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select Project</option>

                {projects.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="h-[44px] w-full rounded-md bg-blue-600 px-5 text-sm font-medium text-white transition hover:bg-blue-700 md:w-auto"
              >
                Submit
              </button>
            </div>

          </div>
        </form>

      </div>
    </div>
  );
};

export default ProjectExpenseOnBeneficiary;
