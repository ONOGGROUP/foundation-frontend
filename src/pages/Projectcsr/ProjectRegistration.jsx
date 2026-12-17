
import { useState } from "react";

const inputClass =
  "w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const labelClass = "mb-2 block text-sm font-bold text-gray-800";

const initialForm = {
  projectTitle: "",
  company: "",
  description: "",
  startDate: "",
  endDate: "",
  location: "",
  category: "",
  budget: "",
  stakeholders: "",
  expectedImpact: "",
  fundingSource: "",
};

export default function ProjectRegistration() {
  const [form, setForm] = useState(initialForm);
  const [attachments, setAttachments] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, value);
    });

    attachments.forEach((file) => {
      formData.append("attachments", file);
    });

    console.log("Project Form Data:", formData);

    // Yahan backend API integrate kar sakte hain.
    alert("Project form submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">
      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-blue-500">Home</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">CSR</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">CSR Project Registration</span>
      </div>

      {/* Form Card */}
      <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="text-base font-semibold text-gray-800">
            CSR Project Registration
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-5">
          <div className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2">

            {/* Project Title */}
            <div>
              <label className={labelClass}>
                Project Title<span className="text-red-500">*</span>
              </label>
              <input
                name="projectTitle"
                value={form.projectTitle}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter your project Title"
                required
              />
            </div>

            {/* CSR Company */}
            <div>
              <label className={labelClass}>
                CSR Company<span className="text-red-500">*</span>
              </label>
              <select
                name="company"
                value={form.company}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select CSR Company</option>
                <option value="Netxperia">Netxperia</option>
                <option value="Other">Other Company</option>
              </select>
            </div>

            {/* Project Description */}
            <div className="md:col-span-2">
              <label className={labelClass}>Project Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="4"
                className={inputClass}
                placeholder="Describe your project"
              />
            </div>

            {/* Start Date */}
            <div>
              <label className={labelClass}>Start Date</label>
              <input
                type="date"
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* End Date */}
            <div>
              <label className={labelClass}>End Date</label>
              <input
                type="date"
                name="endDate"
                value={form.endDate}
                onChange={handleChange}
                min={form.startDate || undefined}
                className={inputClass}
              />
            </div>

            {/* Location */}
            <div>
              <label className={labelClass}>Location</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter project location"
              />
            </div>

            {/* Project Category */}
            <div>
              <label className={labelClass}>
                Project Category<span className="text-red-500">*</span>
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select Category</option>
                <option value="NGO">NGO</option>
                <option value="Education">Education</option>
                <option value="Health">Health</option>
              </select>
            </div>

            {/* Budget Allocation */}
            <div>
              <label className={labelClass}>
                Budget Allocation<span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter project budget"
                min="0"
                required
              />
            </div>

            {/* Stakeholders */}
            <div>
              <label className={labelClass}>Stakeholders</label>
              <input
                name="stakeholders"
                value={form.stakeholders}
                onChange={handleChange}
                className={inputClass}
                placeholder="List of stakeholders"
              />
            </div>

            {/* Expected Impact */}
            <div className="md:col-span-2">
              <label className={labelClass}>Expected Impact</label>
              <textarea
                name="expectedImpact"
                value={form.expectedImpact}
                onChange={handleChange}
                rows="4"
                className={inputClass}
                placeholder="Describe the expected impact of the project"
              />
            </div>

            {/* Funding Source */}
            <div>
              <label className={labelClass}>Funding Source</label>
              <input
                name="fundingSource"
                value={form.fundingSource}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter funding source"
              />
            </div>

            {/* Attachments */}
            <div>
              <label className={labelClass}>
                Attachments{" "}
                <span className="font-normal text-gray-500">
                  (You can select multiple file)
                </span>{" "}
                <span className="text-sm font-normal text-blue-500">
                  (Recommended size: 400 × 280 px)
                </span>
              </label>
              <input
                type="file"
                multiple
                onChange={(e) => setAttachments(Array.from(e.target.files))}
                className="w-full rounded-md border border-gray-300 text-sm text-gray-600 file:mr-3 file:border-0 file:bg-gray-100 file:px-3 file:py-2.5 file:text-sm file:font-medium"
              />
              {attachments.length > 0 && (
                <p className="mt-2 text-xs text-gray-500">
                  {attachments.length} file(s) selected
                </p>
              )}
            </div>
          </div>

          {/* Submit */}
          <div className="mt-5">
            <button
              type="submit"
              className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
