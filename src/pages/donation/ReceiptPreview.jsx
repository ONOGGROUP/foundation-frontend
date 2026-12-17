
import React from "react";

const ReceiptPreview = ({ formData, logo, signature }) => {
  return (
    <div className="bg-white border border-gray-300 p-4 text-gray-800 text-xs">

      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b pb-3">
        <div className="w-1/3">
          {logo ? (
            <img
              src={logo}
              alt="Organization Logo"
              className="max-h-14 max-w-full object-contain"
            />
          ) : (
            <div className="border border-dashed h-14 flex items-center justify-center text-gray-400">
              Organization Logo
            </div>
          )}
        </div>

        <div className="text-right">
          <p>
            <strong>Reg. No.:</strong> {formData.registrationNumber}
          </p>
          <p>
            <strong>80G No.:</strong> {formData.number80G}
          </p>
          <p>
            <strong>PAN:</strong> {formData.panNumber}
          </p>
        </div>
      </div>

      {/* Address */}
      <p className="text-center py-3 border-b">
        {formData.address}
      </p>

      {/* Description */}
      <div className="py-3 min-h-20">
        <p className="font-semibold mb-2">Dear Supporter,</p>
        <p>
          Thank you for supporting our organization and contributing to our
          mission.
        </p>
        <p className="mt-2 whitespace-pre-wrap">
          {formData.description}
        </p>
      </div>

      {/* Receipt Details */}
      <div className="border-t border-b py-3">
        <h3 className="font-bold text-center mb-3">
          RECEIPT DETAILS
        </h3>

        {[
          ["Receipt ID", "NIR-00001"],
          ["Received From", "Donor Name"],
          ["Contact No.", "0000000000"],
          ["Amount", "₹ 0.00"],
          ["Payment Type", "Cash"],
          ["E-mail ID", "example@email.com"],
          ["Date", new Date().toLocaleDateString("en-IN")],
        ].map(([label, value]) => (
          <div
            key={label}
            className="flex justify-between border-b border-dotted py-1 gap-2"
          >
            <strong>{label} :</strong>
            <span>{value}</span>
          </div>
        ))}
      </div>

      {/* Signature */}
      <div className="flex justify-between items-end mt-8">
        <div className="text-center">
          <p className="font-semibold">Donor Signature</p>
        </div>

        <div className="text-center">
          {signature && (
            <img
              src={signature}
              alt="Authority Signature"
              className="h-12 max-w-28 object-contain mx-auto"
            />
          )}
          <p className="font-semibold">Authority Signature</p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-red-600 text-white text-center p-2 mt-6 text-[10px]">
        Nirmala Foundation | Thank you for your donation
      </div>
    </div>
  );
};

export default ReceiptPreview;
