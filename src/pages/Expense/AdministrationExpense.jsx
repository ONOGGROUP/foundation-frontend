
import React, { useState } from "react";

const initialForm = {
  expenseDate: "",
  description: "",
  category: "",
  amount: "",
  paymentMethod: "",
  vendorName: "",
  contactInfo: "",
  invoiceNumber: "",
  documents: [],
};

const AdministrationExpense = () => {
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

    if (
      !form.expenseDate ||
      !form.category ||
      !form.amount ||
      !form.paymentMethod
    ) {
      alert("Please fill all required fields.");
      return;
    }

    console.log("Expense Data:", form);
    alert("Expense saved successfully!");
  };

  const handleReset = () => {
    setForm(initialForm);
  };

  const inputClass =
    "w-full h-[42px] border border-gray-300 rounded-md px-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200";

  const fields = [
    {
      label: "Date of Expense",
      name: "expenseDate",
      type: "date",
      required: true,
    },
    {
      label: "Expense Description",
      name: "description",
      type: "textarea",
    },
    {
      label: "Expense Category",
      name: "category",
      type: "select",
      required: true,
      options: ["Salary", "Electronics Bill", "Office Rent", "Travel", "Other"],
    },
    {
      label: "Amount Spent",
      name: "amount",
      type: "number",
      required: true,
      placeholder: "Enter amount",
    },
    {
      label: "Payment Method",
      name: "paymentMethod",
      type: "select",
      required: true,
      options: ["Cash", "Bank Transfer", "UPI", "Cheque", "Online"],
    },
    {
      label: "Vendor/Recipient Name",
      name: "vendorName",
      placeholder: "Enter name",
    },
    {
      label: "Contact Information",
      name: "contactInfo",
      placeholder: "Enter contact info",
    },
    {
      label: "Invoice Number",
      name: "invoiceNumber",
      placeholder: "Enter invoice number",
    },
    {
      label: "Supporting Documents",
      name: "documents",
      type: "file",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f6fa] p-4 md:p-6">
      <div className="mb-6 text-sm text-gray-500">
        <span className="text-blue-600">Home</span>
        <span className="mx-2">/</span>
        Add Administration Expense
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm md:p-6"
      >
        <div className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2 xl:grid-cols-3">
          {fields.map((field) => (
            <div key={field.name}>
              <label className="mb-2 block text-sm font-bold text-gray-800">
                {field.label}
                {field.required && (
                  <span className="text-red-500">*</span>
                )}
                {!field.required && field.name !== "description" &&
                  field.name !== "documents" && (
                    <span className="font-normal text-gray-500">
                      {" "}(Optional)
                    </span>
                  )}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  name={field.name}
                  value={form[field.name]}
                  onChange={handleChange}
                  placeholder="Enter description"
                  rows={2}
                  className={`${inputClass} h-[42px] resize-y py-2`}
                />
              ) : field.type === "select" ? (
                <select
                  name={field.name}
                  value={form[field.name]}
                  onChange={handleChange}
                  required={field.required}
                  className={inputClass}
                >
                  <option value="">
                    {field.name === "category"
                      ? "Select Category"
                      : "Select Payment Method"}
                  </option>

                  {field.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : field.type === "file" ? (
                <input
                  type="file"
                  name={field.name}
                  multiple
                  onChange={handleChange}
                  className={`${inputClass} cursor-pointer py-2`}
                />
              ) : (
                <input
                  type={field.type || "text"}
                  name={field.name}
                  value={form[field.name]}
                  onChange={handleChange}
                  required={field.required}
                  placeholder={field.placeholder || ""}
                  min={field.type === "number" ? "0" : undefined}
                  className={inputClass}
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-5 flex gap-2">
          <button
            type="submit"
            className="rounded-md bg-green-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-700"
          >
            Save Data
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="rounded-md bg-red-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-600"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdministrationExpense;
