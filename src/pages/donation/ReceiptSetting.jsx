
import React, { useState } from "react";
import ReceiptPreview from "../../pages/donation/ReceiptPreview";

const ReceiptSetting = () => {
  const [formData, setFormData] = useState({
    registrationNumber: "15/2020",
    number80G: "456465464987494",
    panNumber: "AACTL1232P",
    address: "H No, 129 2nd Floor, Pocket 4, Sector 22, Rohini, North Delhi",
    description: "",
  });

  const [logo, setLogo] = useState(null);
  const [signature, setSignature] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileUpload = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("File size must be less than 2 MB");
      e.target.value = "";
      return;
    }

    const allowedTypes =
      type === "logo"
        ? ["image/jpeg", "image/png", "image/jpg"]
        : ["image/png", "image/jpeg", "image/jpg"];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a valid image file");
      e.target.value = "";
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    if (type === "logo") {
      setLogo(imageUrl);
    } else {
      setSignature(imageUrl);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Receipt Settings:", formData);
    console.log("Logo:", logo);
    console.log("Signature:", signature);

    alert("Receipt settings submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">

      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Receipt Setting
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-600">Home</span>
          <span className="mx-2">/</span>
          Invoice Update
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

            {/* Left Form */}
            <div className="xl:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Registration Number */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Registration Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="registrationNumber"
                    value={formData.registrationNumber}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded px-3 py-2.5 outline-none focus:border-blue-500"
                  />
                </div>

                {/* 80G Number */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    80G Number
                  </label>
                  <input
                    type="text"
                    name="number80G"
                    value={formData.number80G}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2.5 outline-none focus:border-blue-500"
                  />
                </div>

                {/* PAN Number */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    PAN Number
                  </label>
                  <input
                    type="text"
                    name="panNumber"
                    value={formData.panNumber}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2.5 outline-none focus:border-blue-500"
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded px-3 py-2.5 outline-none focus:border-blue-500"
                  />
                </div>

                {/* Upload Logo */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Upload Logo
                  </label>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    onChange={(e) => handleFileUpload(e, "logo")}
                    className="w-full border border-gray-300 rounded p-2 text-sm"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Logo size at most 2 MB
                  </p>
                  <p className="text-xs text-gray-500">
                    JPG/PNG/JPEG with white background
                  </p>
                  <p className="text-xs text-gray-500">
                    Recommended: 165 x 55 px
                  </p>

                  {logo && (
                    <img
                      src={logo}
                      alt="Logo Preview"
                      className="mt-2 h-14 w-auto object-contain border p-1"
                    />
                  )}
                </div>

                {/* Upload Signature */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Upload Authority Signature
                  </label>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    onChange={(e) => handleFileUpload(e, "signature")}
                    className="w-full border border-gray-300 rounded p-2 text-sm"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Maximum size 2 MB
                  </p>
                  <p className="text-xs text-gray-500">
                    PNG with transparent background
                  </p>
                  <p className="text-xs text-gray-500">
                    Recommended: 165 x 55 px
                  </p>

                  {signature && (
                    <img
                      src={signature}
                      alt="Signature Preview"
                      className="mt-2 h-14 w-auto object-contain border p-1"
                    />
                  )}
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">
                    Write Donation Description
                  </label>
                  <textarea
                    name="description"
                    rows="6"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter donation description"
                    className="w-full border border-gray-300 rounded px-3 py-3 outline-none focus:border-blue-500 resize-y"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex justify-center gap-3 mt-5">
                <button
                  type="submit"
                  className="border border-blue-500 text-blue-600 px-6 py-2.5 rounded hover:bg-blue-600 hover:text-white transition"
                >
                  Submit
                </button>

                <button
                  type="button"
                  onClick={() => setShowPreview(true)}
                  className="border border-green-500 text-green-600 px-6 py-2.5 rounded hover:bg-green-600 hover:text-white transition"
                >
                  Preview
                </button>
              </div>
            </div>

            {/* Right Receipt Preview */}
            <div className="xl:col-span-4">
              <div className="border rounded-lg bg-gray-50 p-3 sticky top-4">
                <h3 className="text-center font-semibold text-gray-700 mb-3">
                  Receipt Preview
                </h3>

                <ReceiptPreview
                  formData={formData}
                  logo={logo}
                  signature={signature}
                />
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Large Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-lg w-full max-w-3xl p-5 my-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Receipt Preview</h2>
              <button
                onClick={() => setShowPreview(false)}
                className="text-gray-600 hover:text-red-500 text-2xl"
              >
                ×
              </button>
            </div>

            <ReceiptPreview
              formData={formData}
              logo={logo}
              signature={signature}
            />

            <div className="text-right mt-5">
              <button
                onClick={() => setShowPreview(false)}
                className="bg-gray-700 text-white px-5 py-2 rounded"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReceiptSetting;
