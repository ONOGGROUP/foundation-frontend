
import React, { useState } from "react";

const ExportBeneficiaryData = () => {
  const [filters, setFilters] = useState({
    occupation: "",
    beneficiary: "",
    aadhaar: "",
    product: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!Object.values(filters).some(Boolean)) {
      alert("Please select at least one filter.");
      return;
    }

    setSubmitted(true);
    console.log("Export Filters:", filters);
  };

  const inputClass =
    "w-full h-[43px] px-4 border border-gray-300 rounded-md bg-white text-gray-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200";

  return (
    <div className="w-full min-h-screen">
      {/* Page Heading */}
      <div className="flex justify-between items-center flex-wrap gap-3 mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Beneficiaries Department
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-600">Home</span>
          <span className="mx-2">/</span>
          <span>Export Beneficiary Data</span>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white border border-gray-200 rounded-md shadow-sm overflow-hidden">
        {/* Card Header */}
        <div className="border border-green-600 px-5 py-3 text-gray-800">
          Export Beneficiary Data
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

            {/* Occupation */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">
                Export By Occupation
              </label>

              <select
                name="occupation"
                value={filters.occupation}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select Occupation</option>
                <option value="Farmer">Farmer</option>
                <option value="Student">Student</option>
                <option value="Worker">Worker</option>
                <option value="Business">Business</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Beneficiary */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">
                Export By Beneficiary / Regd No.
              </label>

              <select
                name="beneficiary"
                value={filters.beneficiary}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select Beneficiary</option>
                <option value="DGI05">DGI05 - Garima Manral</option>
                <option value="DGI06">DGI06 - Suneel</option>
                <option value="DGI07">DGI07 - Garima Manral</option>
                <option value="DGI08">DGI08 - Mohit Jain</option>
                <option value="DGI09">DGI09 - Dharmendra Prajapati</option>
                <option value="DGI10">DGI10 - Priyanka</option>
              </select>
            </div>

            {/* Aadhaar */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">
                Export By Aadhar Number
              </label>

              <select
                name="aadhaar"
                value={filters.aadhaar}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select Aadhar Number</option>
                <option value="available">Aadhar Available</option>
                <option value="not-available">Aadhar Not Available</option>
              </select>
            </div>

            {/* Product */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">
                Export By Product
              </label>

              <select
                name="product"
                value={filters.product}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select Product</option>
                <option value="Table">Table</option>
                <option value="Note Book">Note Book</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center mt-4">
            <button
              type="submit"
              className="px-4 py-2 border border-blue-500 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition"
            >
              Submit
            </button>
          </div>

          {submitted && (
            <p className="text-center text-green-600 text-sm mt-4">
              Filters submitted successfully. Connect the export API to
              download beneficiary records.
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default ExportBeneficiaryData;
