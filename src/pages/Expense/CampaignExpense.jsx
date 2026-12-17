
import { useState } from "react";

const initialForm = {
  programName: "",
  programType: "Health",
  programDescription: "",
  expenseDate: "",
  expenseDescription: "",
  expenseCategory: "",
  amount: "",
  paymentMethod: "",
  registeredBeneficiary: "",
  beneficiaryName: "",
  beneficiaryType: "Individual",
  documents: [],
};

const inputClass =
  "w-full h-10 px-3 border border-gray-300 rounded-md bg-white text-gray-700 outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500";

const labelClass = "block mb-2 text-sm font-bold text-gray-800";

export default function CampaignExpense() {
  const [form, setForm] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: files ? Array.from(files) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Campaign Expense Data:", form);
    alert("Campaign expense saved successfully!");
  };

  const handleReset = () => {
    setForm(initialForm);
  };

  return (
    <div className="min-h-screen bg-[#f4f6fa] p-4 md:p-6">
      {/* Breadcrumb */}
      <div className="mb-8 text-sm text-gray-700">
        <span className="text-blue-600">Home</span>
        <span className="mx-3">/</span>
        <span>Add Programs/Campaign Expense</span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-md border border-gray-200 bg-white p-5 shadow-sm md:p-6"
      >
        <div className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2">
          {/* Program Name */}
          <div>
            <label className={labelClass}>
              Program Name<span className="text-red-600">*</span>
            </label>
            <input
              required
              name="programName"
              value={form.programName}
              onChange={handleChange}
              placeholder="Enter program name"
              className={inputClass}
            />
          </div>

          {/* Program Type */}
          <div>
            <label className={labelClass}>
              Program Type<span className="text-red-600">*</span>
            </label>
            <select
              name="programType"
              value={form.programType}
              onChange={handleChange}
              className={inputClass}
            >
              <option>Health</option>
              <option>Education</option>
              <option>Environment</option>
              <option>Rural Development</option>
              <option>Women Empowerment</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        {/* Program Description */}
        <div className="mt-5">
          <label className={labelClass}>Program Description</label>
          <textarea
            name="programDescription"
            value={form.programDescription}
            onChange={handleChange}
            placeholder="Enter program description"
            rows="3"
            className="w-full rounded-md border border-gray-300 p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* Expense Details */}
        <div className="mt-5 grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className={labelClass}>
              Date of Expense<span className="text-red-600">*</span>
            </label>
            <input
              type="date"
              name="expenseDate"
              value={form.expenseDate}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              Expense Description<span className="text-red-600">*</span>
            </label>
            <input
              name="expenseDescription"
              value={form.expenseDescription}
              onChange={handleChange}
              required
              placeholder="Enter expense description"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              Expense Category<span className="text-red-600">*</span>
            </label>
            <select
              name="expenseCategory"
              value={form.expenseCategory}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="">Select Category</option>
              <option>Salary</option>
              <option>Electronics Bill</option>
              <option>Travel</option>
              <option>Food</option>
              <option>Medical</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>
              Amount Spent<span className="text-red-600">*</span>
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              required
              placeholder="Enter amount"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              Payment Method<span className="text-red-600">*</span>
            </label>
            <select
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="">Select Payment Method</option>
              <option>Cash</option>
              <option>Bank Transfer</option>
              <option>UPI</option>
              <option>Cheque</option>
              <option>Online Payment</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>
              Is Your Registered Beneficiary
            </label>
            <select
              name="registeredBeneficiary"
              value={form.registeredBeneficiary}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select Beneficiary Status</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Beneficiary Name/Group</label>
            <input
              name="beneficiaryName"
              value={form.beneficiaryName}
              onChange={handleChange}
              placeholder="Enter beneficiary name/group"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Beneficiary Type</label>
            <select
              name="beneficiaryType"
              value={form.beneficiaryType}
              onChange={handleChange}
              className={inputClass}
            >
              <option>Individual</option>
              <option>Group</option>
              <option>Community</option>
              <option>Organization</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Supporting Documents</label>
            <input
              type="file"
              name="documents"
              multiple
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 p-2 text-sm"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button
            type="submit"
            className="rounded bg-green-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-700"
          >
            Save Entry
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="rounded bg-red-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-600"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
