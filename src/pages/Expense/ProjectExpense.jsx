
import React from "react";

const ProjectExpense = () => {
  const inputClass =
    "w-full border border-gray-300 rounded-md px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-400";

  const Field = ({ label, children, required = false }) => (
    <div>
      <label className="block text-sm font-semibold text-gray-800 mb-2">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );

  const Section = ({ title, children }) => (
    <section className="mb-6">
      <h2 className="text-2xl text-gray-500 mb-4">{title}</h2>
      {children}
    </section>
  );

  const Select = ({ options, defaultValue }) => (
    <select className={inputClass} defaultValue={defaultValue || ""}>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">
      <div className="mb-5 text-sm text-gray-500">
        <span className="text-blue-500">Home</span> / CSR / CSR Project Expense
      </div>

      <form className="bg-white rounded-lg shadow-sm p-5 md:p-6">

        {/* Basic Details */}
        <Section title="Basic Details">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

            <Field label="Select Project" required>
              <Select options={["Select Project", "Project A", "Project B"]} />
            </Field>

            <Field label="Expense Title" required>
              <input className={inputClass} placeholder="Enter expense title" />
            </Field>

            <Field label="Date of Expense" required>
              <input type="date" className={inputClass} />
            </Field>
          </div>

          <div className="mt-5">
            <Field label="Description of Expense" required>
              <textarea
                rows="4"
                className={inputClass}
                placeholder="Enter description of expense"
              />
            </Field>
          </div>
        </Section>

        {/* Financial Details */}
        <Section title="Financial Details">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

            <Field label="Expense Category" required>
              <Select options={["Select Category", "Salary", "Electronics Bill"]} />
            </Field>

            <Field label="Amount" required>
              <input type="number" className={inputClass} placeholder="Enter amount" />
            </Field>

            <Field label="Payment Method">
              <Select options={["Bank Transfer", "Cash", "Cheque", "UPI"]} defaultValue="Bank Transfer" />
            </Field>
          </div>
        </Section>

        {/* Project Status & Approval */}
        <Section title="Project Status & Approval">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

            <Field label="Current Project Status">
              <Select options={["In Progress", "Completed", "Pending", "On Hold"]} defaultValue="In Progress" />
            </Field>

            <Field label="Approval Status">
              <Select options={["Approved", "Pending", "Rejected"]} defaultValue="Approved" />
            </Field>

            <Field label="Approval Date (Optional)">
              <input type="date" className={inputClass} />
            </Field>
          </div>
        </Section>

        {/* Vendor Details */}
        <Section title="Vendor/Recipient Details">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

            <Field label="Vendor/Recipient Name">
              <input className={inputClass} placeholder="Enter vendor/recipient name" />
            </Field>

            <Field label="Vendor/Recipient Contact">
              <input className={inputClass} placeholder="Enter contact number" />
            </Field>

            <Field label="Invoice Number (Optional)">
              <input className={inputClass} placeholder="Invoice number (optional)" />
            </Field>

            <Field label="Supporting Documents">
              <input type="file" multiple className={inputClass} />
            </Field>

            <Field label="Budget Category">
              <Select options={["Planned", "Unplanned"]} defaultValue="Planned" />
            </Field>

            <Field label="Is This Expense Related to a Risk?">
              <Select options={["No", "Yes"]} defaultValue="No" />
            </Field>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
            <Field label="Notes (Optional)">
              <textarea rows="3" className={inputClass} placeholder="Enter notes" />
            </Field>

            <Field label="If Yes, Describe the Risk">
              <textarea rows="3" className={inputClass} placeholder="Describe the risk" />
            </Field>
          </div>
        </Section>

        <div className="flex justify-end gap-3 border-t pt-5">
          <button
            type="reset"
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2.5 rounded"
          >
            Reset
          </button>

          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded"
          >
            Save Entry
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectExpense;
