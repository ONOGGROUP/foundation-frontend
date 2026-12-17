
import { useState } from "react";

const inputClass =
  "w-full rounded border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500";

const labelClass = "mb-2 block text-sm font-semibold text-gray-800";

export default function BeneficiaryRegistration() {
  const [formData, setFormData] = useState({
    registrationNumber: "DGI11",
    beneficiaryName: "",
    fathersName: "",
    dob: "",
    gender: "",
    phone: "",
    email: "",
    status: "Active",
    category: "",
    details: "",
    address: "",
  });

  const [profilePicture, setProfilePicture] = useState(null);
  const [aadhaar, setAadhaar] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.beneficiaryName || !formData.gender ||
        !formData.phone || !formData.email ||
        !formData.category || !formData.details) {
      alert("Please fill all required fields.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      alert("Please enter a valid 10 digit phone number.");
      return;
    }

    console.log("Beneficiary Data:", formData);
    console.log("Profile Picture:", profilePicture);
    console.log("Aadhaar PDF:", aadhaar);

    alert("Beneficiary form submitted successfully!");
  };

  const Field = ({ label, name, placeholder, required = false, type = "text" }) => (
    <div>
      <label className={labelClass}>
        {label}{required && <span className="text-red-500">*</span>}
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
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-2 text-sm">
        <span className="text-blue-600">Home</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">Beneficiary Registration</span>
      </div>

      {/* Form Card */}
      <div className="rounded-md border border-gray-200 bg-white p-5 shadow-sm md:p-6">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2 xl:grid-cols-3">

            {/* Registration Number */}
            <div>
              <label className={labelClass}>Beneficiary Registration Number</label>
              <input
                type="text"
                value={formData.registrationNumber}
                readOnly
                className={`${inputClass} bg-gray-200`}
              />
            </div>

            <Field
              label="Beneficiary Name"
              name="beneficiaryName"
              placeholder="Enter beneficiary name"
              required
            />

            <Field
              label="Fathers Name"
              name="fathersName"
              placeholder="Enter father's name"
            />

            <Field
              label="Date of Birth"
              name="dob"
              type="date"
              placeholder=""
            />

            {/* Gender */}
            <div>
              <label className={labelClass}>
                Gender<span className="text-red-500">*</span>
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className={inputClass}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <Field
              label="Phone Number"
              name="phone"
              placeholder="Enter phone number"
              required
              type="tel"
            />

            <Field
              label="Email"
              name="email"
              placeholder="Enter email address"
              required
              type="email"
            />

            {/* Profile Picture */}
            <div>
              <label className={labelClass}>
                Profile Picture<span className="text-red-500">*</span>
                <span className="ml-1 text-xs font-normal text-blue-600">
                  (jpeg|png|jpg)
                </span>
              </label>
              <input
                type="file"
                accept=".jpeg,.jpg,.png"
                onChange={(e) => setProfilePicture(e.target.files[0])}
                className={`${inputClass} file:mr-3 file:rounded file:border-0 file:bg-gray-100 file:px-2 file:py-1`}
              />
              <p className="mt-1 text-xs text-blue-600">
                Recommended size: 800 × 800 px
              </p>
            </div>

            {/* Aadhaar */}
            <div>
              <label className={labelClass}>
                Upload Aadhar <span className="font-normal">(pdf only)</span>
              </label>
              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={(e) => setAadhaar(e.target.files[0])}
                className={`${inputClass} file:mr-3 file:rounded file:border-0 file:bg-gray-100 file:px-2 file:py-1`}
              />
            </div>

            {/* Status */}
            <div>
              <label className={labelClass}>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            {/* Category */}
            <div>
              <label className={labelClass}>
                Select Beneficiary Category<span className="text-red-500">*</span>
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className={inputClass}
              >
                <option value="">--Select Beneficiary Category--</option>
                <option value="Women">Women</option>
                <option value="Children">Children</option>
                <option value="Senior Citizens">Senior Citizens</option>
                <option value="Education">Education</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Details */}
            <div>
              <label className={labelClass}>
                Enter the beneficiary details<span className="text-red-500">*</span>
              </label>
              <textarea
                name="details"
                value={formData.details}
                onChange={handleChange}
                placeholder="Enter beneficiary details"
                required
                rows="2"
                className={inputClass}
              />
            </div>

            {/* Address */}
            <div className="md:col-span-2 xl:col-span-3">
              <label className={labelClass}>Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter address"
                rows="3"
                className={inputClass}
              />
            </div>
          </div>

          {/* Submit */}
          <div className="mt-5">
            <button
              type="submit"
              className="rounded bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Register Beneficiary
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
