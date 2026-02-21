import React, { useState } from "react";
import { addPatient } from "../api/managePatients";

export default function AddPatientModal({ isOpen, onClose, syncPatients }) {
  const [patientInfo, setPatientInfo] = useState({
    name: "",
    age: 0,
    severityLevel: "NORMAL",
  });

  if (!isOpen) return null;

  async function addNewPatient() {
    try {
      const response = await addPatient(patientInfo);

      if (response.status === 200) {
        syncPatients(() => response.data);
        onClose(false);
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm font-sans">
      {/* Modal Container - Protruding Neomorphic Shape */}
      <div className="bg-[#e0e5ec] rounded-3xl shadow-[9px_9px_16px_rgb(163,177,198,0.6),_-9px_-9px_16px_rgba(255,255,255,0.5)] w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200 p-6 md:p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xl font-bold text-gray-700 tracking-wide">
            Add New Patient
          </h3>

          {/* Neomorphic Close Button */}
          <button
            onClick={() => onClose(false)}
            className="w-8 h-8 flex items-center justify-center text-gray-500 bg-[#e0e5ec] rounded-full shadow-[3px_3px_6px_rgb(163,177,198,0.6),_-3px_-3px_6px_rgba(255,255,255,0.5)] hover:shadow-[inset_3px_3px_6px_rgb(163,177,198,0.6),_inset_-3px_-3px_6px_rgba(255,255,255,0.5)] transition-all duration-200"
          >
            ✕
          </button>
        </div>

        {/* Body (Form) */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-500 mb-2 px-1 uppercase tracking-wider">
              Patient Name
            </label>
            {/* Inset Input Field */}
            <input
              value={patientInfo.name}
              onChange={(e) =>
                setPatientInfo((prev) => ({ ...prev, name: e.target.value }))
              }
              type="text"
              placeholder="e.g., Jane Doe"
              className="w-full px-5 py-3 bg-[#e0e5ec] text-gray-700 rounded-xl shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)] focus:outline-none placeholder-gray-400 transition-all focus:shadow-[inset_7px_7px_14px_rgb(163,177,198,0.7),_inset_-7px_-7px_14px_rgba(255,255,255,0.6)]"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-500 mb-2 px-1 uppercase tracking-wider">
              Age
            </label>
            {/* Inset Input Field */}
            <input
              value={patientInfo.age}
              onChange={(e) =>
                setPatientInfo((prev) => ({ ...prev, age: e.target.value }))
              }
              type="number"
              placeholder="20"
              className="w-full px-5 py-3 bg-[#e0e5ec] text-gray-700 rounded-xl shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)] focus:outline-none placeholder-gray-400 transition-all focus:shadow-[inset_7px_7px_14px_rgb(163,177,198,0.7),_inset_-7px_-7px_14px_rgba(255,255,255,0.6)]"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-500 mb-2 px-1 uppercase tracking-wider">
              Severity Level
            </label>
            {/* Inset Select Field */}
            <select
              className="w-full px-5 py-3 bg-[#e0e5ec] text-gray-700 rounded-xl shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)] focus:outline-none transition-all appearance-none"
              value={patientInfo.severityLevel}
              onChange={(e) =>
                setPatientInfo((prev) => ({
                  ...prev,
                  severityLevel: e.target.value,
                }))
              }
            >
              <option value="NORMAL">Normal</option>
              <option value="CRITICAL">Critical</option>
            </select>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex justify-end gap-4">
          <button
            onClick={() => onClose(false)}
            className="px-6 py-3 bg-[#e0e5ec] text-gray-600 font-bold rounded-xl shadow-[5px_5px_10px_rgb(163,177,198,0.6),_-5px_-5px_10px_rgba(255,255,255,0.5)] hover:shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)] transition-all duration-200 ease-in-out"
          >
            Cancel
          </button>
          <button
            className="px-6 py-3 bg-[#e0e5ec] text-blue-600 font-bold rounded-xl shadow-[5px_5px_10px_rgb(163,177,198,0.6),_-5px_-5px_10px_rgba(255,255,255,0.5)] hover:shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)] transition-all duration-200 ease-in-out"
            onClick={() => addNewPatient()}
          >
            Add Patient
          </button>
        </div>
      </div>
    </div>
  );
}
