
import { useState } from "react";
import { HandCoins } from "lucide-react";

const initialForm = {
  donorName: "",
  fatherName: "",
  email: "",
  mobile: "",
  dob: "",
  anniversaryDate: "",
  donationType: "",
  amount: "",
  documentType: "",
  purpose: "",
  donationDate: "",
  city: "",
  address: "",
};

const AddDonation = () => {
  const [formData, setFormData] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Donation Data:", formData);

    // TODO: Connect your backend API here.
    alert("Donation submitted successfully!");
    setFormData(initialForm);
  };

  const inputClass =
    "w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100";

  const fields = [
    {
      label: "Donor Name",
      name: "donorName",
      placeholder: "Search donor by name, father name...",
      required: true,
    },
    {
      label: "Father's Name",
      name: "fatherName",
      placeholder: "Enter father's name",
    },
    {
      label: "Email",
      name: "email",
      placeholder: "Enter email",
      type: "email",
      required: true,
    },
    {
      label: "Mobile Number",
      name: "mobile",
      placeholder: "Enter mobile number",
      type: "tel",
      required: true,
    },
  ];

  const selectFields = [
    {
      label: "Donation Type",
      name: "donationType",
      placeholder: "Select type",
      required: true,
      options: ["Cash", "Online", "Cheque", "Bank Transfer", "UPI"],
    },
    {
      label: "Document Type",
      name: "documentType",
      placeholder: "Select doc type",
      options: ["Aadhaar Card", "PAN Card", "Receipt", "Other"],
    },
    {
      label: "Purpose",
      name: "purpose",
      placeholder: "Select Purpose",
      options: [
        "Education",
        "Healthcare",
        "Food Distribution",
        "General Donation",
        "Other",
      ],
    },
  ];

  const renderField = (label, name, placeholder, type = "text", required = false) => (
    <div key={name}>
      <label className="mb-2 block text-sm font-semibold text-gray-800">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        placeholder={placeholder}
        required={required}
        className={inputClass}
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">
      {/* Page Heading */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-gray-800">
          Donation Department
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-600">Home</span>
          <span className="mx-2">/</span>
          Add Donation
        </div>
      </div>

      {/* Form Card */}
      <div className="overflow-hidden rounded-md border-t-2 border-green-600 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="text-base font-medium text-gray-800">
            Add New Donation
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-5">
          <div className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2 xl:grid-cols-4">
            {/* Donor Information */}
            {fields.map((field) =>
              renderField(
                field.label,
                field.name,
                field.placeholder,
                field.type || "text",
                field.required
              )
            )}

            {/* Date of Birth */}
            {renderField("Date of Birth", "dob", "", "date")}

            {/* Anniversary Date */}
            {renderField(
              "Anniversary Date",
              "anniversaryDate",
              "",
              "date"
            )}

            {/* Donation Type */}
            {selectFields.slice(0, 1).map((field) => (
              <div key={field.name}>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  {field.label}
                  {field.required && <span className="text-red-500">*</span>}
                </label>
                <select
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required={field.required}
                  className={inputClass}
                >
                  <option value="">{field.placeholder}</option>
                  {field.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            ))}

            {/* Amount */}
            {renderField("Amount", "amount", "Enter amount", "number", true)}

            {/* Document Type and Purpose */}
            {selectFields.slice(1).map((field) => (
              <div key={field.name}>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  {field.label}
                </label>
                <select
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">{field.placeholder}</option>
                  {field.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            ))}

            {/* Donation Date */}
            {renderField("Donation Date", "donationDate", "", "date", true)}

            {/* City */}
            {renderField("City", "city", "Enter city")}
          </div>

          {/* Address */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-semibold text-gray-800">
              Address
            </label>
            <textarea
              name="address"
              rows="3"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter address"
              className={inputClass}
            />
          </div>

          {/* Submit Button */}
          <div className="mt-5 flex justify-center">
            <button
              type="submit"
              className="flex min-w-[205px] items-center justify-center gap-2 rounded-md border border-green-600 px-6 py-2.5 text-sm font-medium text-green-700 transition hover:bg-green-600 hover:text-white"
            >
              <HandCoins size={18} />
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDonation;
