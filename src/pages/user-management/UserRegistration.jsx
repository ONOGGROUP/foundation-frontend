
import React, { useState } from "react";

const UserRegistration = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    fatherName: "",
    dob: "",
    gender: "",
    maritalStatus: "",
    email: "",
    mobile: "",
    nationality: "",
    emergencyPhone: "",
    address: "",
    profileSummary: "",
    joiningDate: "",
    userType: "",
    department: "",
    aadhaar: null,
    photo: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Registration Data:", formData);
    alert("User registration submitted successfully!");
  };

  const inputClass =
    "w-full min-w-0 rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const fields = [
    {
      label: "Full Name",
      name: "fullName",
      placeholder: "Enter full name",
      required: true,
    },
    {
      label: "Father's Name",
      name: "fatherName",
      placeholder: "Enter father's name",
    },
    {
      label: "Date of Birth",
      name: "dob",
      type: "date",
    },
    {
      label: "Gender",
      name: "gender",
      type: "select",
      placeholder: "Select Gender",
      options: ["Male", "Female", "Other"],
    },
    {
      label: "Marital Status",
      name: "maritalStatus",
      type: "select",
      placeholder: "Select Marital Status",
      options: ["Single", "Married", "Divorced", "Widowed"],
    },
    {
      label: "Email",
      name: "email",
      type: "email",
      placeholder: "Enter email address",
      required: true,
    },
    {
      label: "Mobile Number",
      name: "mobile",
      type: "tel",
      placeholder: "Enter phone number",
      required: true,
    },
    {
      label: "Nationality",
      name: "nationality",
      placeholder: "Enter nationality",
    },
    {
      label: "Emergency Contact Phone",
      name: "emergencyPhone",
      type: "tel",
      placeholder: "Enter emergency contact phone number",
    },
    {
      label: "Address",
      name: "address",
      type: "textarea",
      placeholder: "Enter address",
    },
    {
      label: "Profile Summary",
      name: "profileSummary",
      type: "textarea",
      placeholder: "Write a short bio about yourself",
    },
    {
      label: "Date of Joining",
      name: "joiningDate",
      type: "date",
      required: true,
    },
    {
      label: "User Type",
      name: "userType",
      type: "select",
      placeholder: "Select User Type",
      options: ["Volunteer", "Employee", "Intern", "Manager"],
      required: true,
    },
    {
      label: "Department",
      name: "department",
      type: "select",
      placeholder: "Select Department",
      options: ["Account", "HR", "IT", "Administration", "Operations"],
      required: true,
    },
  ];

  const renderField = (field) => (
    <div key={field.name} className="min-w-0">
      <label className="mb-2 block text-sm font-semibold text-gray-800">
        {field.label}
        {field.required && <span className="text-red-500">*</span>}
      </label>

      {field.type === "select" ? (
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
      ) : field.type === "textarea" ? (
        <textarea
          name={field.name}
          value={formData[field.name]}
          onChange={handleChange}
          placeholder={field.placeholder}
          rows={2}
          className={`${inputClass} resize-y`}
        />
      ) : (
        <input
          type={field.type || "text"}
          name={field.name}
          value={formData[field.name]}
          onChange={handleChange}
          placeholder={field.placeholder}
          required={field.required}
          className={inputClass}
        />
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F6F9] p-3 sm:p-5 lg:p-6">
      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-blue-600">Home</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-500">User Department</span>
        <span className="text-gray-400">/</span>
        <span className="font-medium text-gray-700">User Registration</span>
      </div>

      {/* Registration Card */}
      <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="text-base font-medium text-gray-800">
            User Registration Form
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-5 lg:p-6">
          {/* Form Fields */}
          <div className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2 xl:grid-cols-3">
            {fields.map(renderField)}

            {/* Aadhaar Upload */}
            <div className="min-w-0">
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Upload Aadhar Card<span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                name="aadhaar"
                accept="image/*,.pdf"
                onChange={handleChange}
                required
                className={`${inputClass} file:mr-3 file:cursor-pointer file:border-0 file:bg-gray-100 file:px-3 file:py-1.5`}
              />
            </div>

            {/* Photo Upload */}
            <div className="min-w-0">
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Upload Photo<span className="text-red-500">*</span>
                <span className="ml-1 text-xs font-normal text-blue-500">
                  (Recommended size: 800 × 480 px)
                </span>
              </label>
              <input
                type="file"
                name="photo"
                accept="image/*"
                onChange={handleChange}
                required
                className={`${inputClass} file:mr-3 file:cursor-pointer file:border-0 file:bg-gray-100 file:px-3 file:py-1.5`}
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8 flex justify-center">
            <button
              type="submit"
              className="rounded-md bg-[#28A745] px-6 py-3 text-base font-medium text-white shadow-sm transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-300"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserRegistration;
