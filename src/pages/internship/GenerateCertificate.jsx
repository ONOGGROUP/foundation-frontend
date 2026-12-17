
import React, { useState } from "react";

const GenerateCertificate = () => {
  const [selectedTheme, setSelectedTheme] = useState(3);

  const [formData, setFormData] = useState({
    fullName: "",
    fatherName: "",
    email: "",
    mobile: "",
    dob: "",
    course: "",
    qualification: "",
    internship: "",
    college: "",
    state: "",
    district: "",
    address: "",
    duration: "",
    profilePhoto: null,
    resume: null,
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

    console.log("Application Data:", {
      ...formData,
      certificateTheme: selectedTheme,
    });

    alert("Application submitted successfully!");
  };

  const inputClass =
    "w-full rounded border border-gray-300 px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500";

  const themes = [1, 2, 3, 4, 5];

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">
      {/* Page Heading */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-gray-800">
          Generate Internship Certificate
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-600">Home</span>
          <span className="mx-2">/</span>
          Generate Certificate
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-md border border-gray-200 bg-white shadow-sm"
      >
        {/* Back Button */}
        <div className="border-b border-gray-200 p-5">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          >
            Back
          </button>
        </div>

        <div className="p-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

            {/* Full Name */}
            <div>
              <label className="mb-2 block font-semibold">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={inputClass}
                required
              />
            </div>

            {/* Father Name */}
            <div>
              <label className="mb-2 block font-semibold">
                Father Name <span className="text-red-500">*</span>
              </label>
              <input
                name="fatherName"
                value={formData.fatherName}
                onChange={handleChange}
                placeholder="Enter your father name"
                className={inputClass}
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block font-semibold">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={inputClass}
                required
              />
            </div>

            {/* Mobile */}
            <div>
              <label className="mb-2 block font-semibold">
                Mobile Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Enter your mobile number"
                className={inputClass}
                required
              />
            </div>

            {/* DOB */}
            <div>
              <label className="mb-2 block font-semibold">
                Date Of Birth <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* Course */}
            <div>
              <label className="mb-2 block font-semibold">
                Stream/Course <span className="text-red-500">*</span>
              </label>
              <input
                name="course"
                value={formData.course}
                onChange={handleChange}
                placeholder="Enter Course Name"
                className={inputClass}
                required
              />
            </div>

            {/* Qualification */}
            <div>
              <label className="mb-2 block font-semibold">
                Highest Qualification <span className="text-red-500">*</span>
              </label>
              <select
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">--Select your qualification--</option>
                <option>10th</option>
                <option>12th</option>
                <option>Diploma</option>
                <option>Graduation</option>
                <option>Post Graduation</option>
              </select>
            </div>

            {/* Internship */}
            <div>
              <label className="mb-2 block font-semibold">
                Apply Internship <span className="text-red-500">*</span>
              </label>
              <select
                name="internship"
                value={formData.internship}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select Internship</option>
                <option>Web Development</option>
                <option>Graphic Designing</option>
                <option>Digital Marketing</option>
                <option>Data Entry</option>
              </select>
            </div>

            {/* College */}
            <div>
              <label className="mb-2 block font-semibold">
                College / University Name <span className="text-red-500">*</span>
              </label>
              <input
                name="college"
                value={formData.college}
                onChange={handleChange}
                placeholder="Enter your institution name"
                className={inputClass}
                required
              />
            </div>

            {/* State */}
            <div>
              <label className="mb-2 block font-semibold">
                State <span className="text-red-500">*</span>
              </label>
              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">-- Select State --</option>
                <option>Uttar Pradesh</option>
                <option>Delhi</option>
                <option>Bihar</option>
                <option>Haryana</option>
                <option>Madhya Pradesh</option>
              </select>
            </div>

            {/* District */}
            <div>
              <label className="mb-2 block font-semibold">
                District <span className="text-red-500">*</span>
              </label>
              <select
                name="district"
                value={formData.district}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">-- Select District --</option>
                <option>Gorakhpur</option>
                <option>Deoria</option>
                <option>Lucknow</option>
                <option>Varanasi</option>
                <option>Noida</option>
              </select>
            </div>
          </div>

          {/* Full Address */}
          <div className="mt-5">
            <label className="mb-2 block font-semibold">
              Full Address <span className="text-red-500">*</span>
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              placeholder="Enter your complete address"
              className={inputClass}
              required
            />
          </div>

          {/* Duration and Uploads */}
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div>
              <label className="mb-2 block font-semibold">
                Duration <span className="text-red-500">*</span>
              </label>
              <input
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="e.g. 4 Weeks"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Profile Photo <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                name="profilePhoto"
                accept="image/jpeg,image/png"
                onChange={handleChange}
                className={inputClass}
                required
              />
              <p className="mt-1 text-sm text-gray-500">
                Max file size: 5MB (JPG, PNG)
              </p>
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Resume / CV <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                name="resume"
                accept=".pdf,.doc,.docx"
                onChange={handleChange}
                className={inputClass}
                required
              />
              <p className="mt-1 text-sm text-gray-500">
                Max file size: 10MB (PDF, DOC, DOCX)
              </p>
            </div>
          </div>

          {/* Certificate Themes */}
          <div className="mt-8">
            <h3 className="mb-4 font-semibold text-gray-800">
              Certificate Theme
            </h3>

            <div className="flex flex-wrap gap-4">
              {themes.map((theme) => (
                <button
                  type="button"
                  key={theme}
                  onClick={() => setSelectedTheme(theme)}
                  className={`w-28 rounded-lg border-2 p-2 transition ${
                    selectedTheme === theme
                      ? "border-blue-600 bg-blue-50 shadow-md"
                      : "border-gray-200 hover:border-blue-400"
                  }`}
                >
                  <div
                    className={`flex h-28 items-center justify-center rounded border-4 ${
                      theme === 2
                        ? "border-amber-700 bg-amber-50"
                        : theme === 3
                        ? "border-green-700 bg-green-50"
                        : theme === 4
                        ? "border-teal-600 bg-teal-50"
                        : theme === 5
                        ? "border-purple-700 bg-purple-50"
                        : "border-blue-800 bg-blue-50"
                    }`}
                  >
                    <span className="text-center text-xs font-bold text-gray-700">
                      NIRMALA
                      <br />
                      FOUNDATION
                      <br />
                      CERTIFICATE
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-semibold">
                    Theme {theme}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="mt-10 flex justify-center">
            <button
              type="submit"
              className="rounded bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
            >
              Submit Application & Generate Certificate
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default GenerateCertificate;
