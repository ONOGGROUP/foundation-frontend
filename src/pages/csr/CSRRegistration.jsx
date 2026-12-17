
import React, { useState } from "react";

const CSRRegistration = () => {
  const [formData, setFormData] = useState({
    companyName: "",
    companyType: "",
    registrationNumber: "",
    website: "",
    contactPerson: "",
    email: "",
    phone: "",
    position: "",
    csrBudget: "",
    csrGoals: "",
  });

  const [companyLogo, setCompanyLogo] = useState(null);
  const [csrReport, setCsrReport] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    if (companyLogo) data.append("companyLogo", companyLogo);
    if (csrReport) data.append("csrReport", csrReport);

    console.log("CSR Registration Data:", Object.fromEntries(data));
    alert("CSR Company Registration Submitted Successfully!");
  };

  const inputClass =
    "w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100";

  const fields = [
    {
      label: "Company Name",
      name: "companyName",
      placeholder: "Enter company name",
      required: true,
    },
    {
      label: "Company Type",
      name: "companyType",
      placeholder: "Enter company type",
      required: true,
    },
    {
      label: "Registration Number",
      name: "registrationNumber",
      placeholder: "Enter registration number",
      required: true,
    },
    {
      label: "Website URL",
      name: "website",
      placeholder: "Enter Website URL (https://example.com)",
    },
    {
      label: "Primary Contact Person Name",
      name: "contactPerson",
      placeholder: "Enter contact person name",
      required: true,
    },
    {
      label: "Email",
      name: "email",
      placeholder: "Enter email address",
      type: "email",
      required: true,
    },
    {
      label: "Phone Number",
      name: "phone",
      placeholder: "Enter phone number",
      required: true,
      type: "tel",
    },
    {
      label: "Position",
      name: "position",
      placeholder: "Enter contact person's position",
    },
    {
      label: "CSR Budget",
      name: "csrBudget",
      placeholder: "Enter CSR budget",
      type: "number",
      required: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-3 sm:p-5 lg:p-6">
      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
        <span className="cursor-pointer text-blue-500">Home</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">CSR Registration</span>
      </div>

      {/* Form Card */}
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="text-base font-medium text-gray-800">
            CSR Company Registration Form
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-5">
          {/* Form Fields */}
          <div className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2 xl:grid-cols-3">
            {fields.map((field) => (
              <div key={field.name}>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  {field.label}
                  {field.required && (
                    <span className="ml-1 text-red-500">*</span>
                  )}
                </label>

                <input
                  type={field.type || "text"}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  required={field.required}
                  min={field.type === "number" ? "0" : undefined}
                  className={inputClass}
                />
              </div>
            ))}

            {/* Company Logo */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Company Logo <span className="text-red-500">*</span>
                <span className="ml-1 text-xs font-normal text-blue-500">
                  (Recommended size: 800 × 450 px)
                </span>
              </label>

              <input
                type="file"
                accept="image/*"
                required
                onChange={(e) => setCompanyLogo(e.target.files[0])}
                className={`${inputClass} file:mr-3 file:rounded file:border file:border-gray-300 file:bg-gray-100 file:px-3 file:py-1.5 file:text-sm`}
              />
            </div>
          </div>

          {/* CSR Goals */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-semibold text-gray-800">
              CSR Goals
            </label>

            <textarea
              name="csrGoals"
              value={formData.csrGoals}
              onChange={handleChange}
              rows="5"
              placeholder="Enter CSR goals"
              className={inputClass}
            />
          </div>

          {/* CSR Report */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-semibold text-gray-800">
              Upload CSR Report (Optional)
            </label>

            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setCsrReport(e.target.files[0])}
              className={`${inputClass} file:mr-3 file:rounded file:border file:border-gray-300 file:bg-gray-100 file:px-3 file:py-1.5 file:text-sm`}
            />
          </div>

          {/* Submit Button */}
          <div className="mt-7 flex justify-center">
            <button
              type="submit"
              className="rounded-md bg-green-600 px-7 py-3 text-base font-medium text-white transition hover:bg-green-700 focus:ring-2 focus:ring-green-300"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CSRRegistration;
