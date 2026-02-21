import React from "react";
import { proceedNextPatient } from "../api/managePatients";

export default function ViewPatientModal({
  isOpen,
  onClose,
  patient,
  next,
  syncPatients,
}) {
  if (!isOpen || !patient) return null;

  const isCritical = patient.severityLevel === "CRITICAL";

  async function handleProceedNextPatient() {
    try {
      const response = await proceedNextPatient();

      if (response.status === 200) {
        syncPatients(() => response.data);
        onClose(false)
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
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-700 tracking-wide">
            Patient Details
          </h3>

          {/* Neomorphic Close Button */}
          <button
            onClick={() => onClose(false)}
            className="w-8 h-8 flex items-center justify-center text-gray-500 bg-[#e0e5ec] rounded-full shadow-[3px_3px_6px_rgb(163,177,198,0.6),_-3px_-3px_6px_rgba(255,255,255,0.5)] hover:shadow-[inset_3px_3px_6px_rgb(163,177,198,0.6),_inset_-3px_-3px_6px_rgba(255,255,255,0.5)] transition-all duration-200"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="mb-8">
          {/* Avatar & Basic Info */}
          <div className="flex flex-col items-center text-center mb-8">
            {/* Avatar - Inset Neomorphic Circle */}
            <div className="w-24 h-24 rounded-full flex items-center justify-center text-5xl mb-4 bg-[#e0e5ec] shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)]">
              🤒
            </div>
            <h2 className="text-2xl font-extrabold text-gray-700">
              {patient.name}
            </h2>
            <p className="text-gray-500 font-medium mt-1">
              Patient ID: {patient.id}
            </p>
          </div>

          {/* Details Grid - Inset Panels */}
          <div className="grid grid-cols-2 gap-6">
            {/* Queue Position Box */}
            <div className="bg-[#e0e5ec] p-4 rounded-2xl flex flex-col items-center justify-center shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)]">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-2">
                Queue Pos
              </p>
              <p className="text-2xl font-extrabold text-gray-700">
                #{patient.positionInQueue}
              </p>
            </div>

            {/* Severity Box */}
            <div className="bg-[#e0e5ec] p-4 rounded-2xl flex flex-col items-center justify-center shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)]">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-2">
                Severity
              </p>
              {/* Protruding Pill for Severity */}
              <span
                className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-[#e0e5ec] shadow-[3px_3px_6px_rgb(163,177,198,0.6),_-3px_-3px_6px_rgba(255,255,255,0.5)] ${
                  isCritical ? "text-red-500" : "text-emerald-500"
                }`}
              >
                {patient.severityLevel}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end gap-4 mt-2">
          <button
            onClick={() => onClose(false)}
            className="px-6 py-3 bg-[#e0e5ec] text-gray-600 font-bold rounded-xl shadow-[5px_5px_10px_rgb(163,177,198,0.6),_-5px_-5px_10px_rgba(255,255,255,0.5)] hover:shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)] transition-all duration-200 ease-in-out"
          >
            Close
          </button>
          {next && (
            <button
              className="px-6 py-3 bg-[#e0e5ec] text-blue-600 font-bold rounded-xl shadow-[5px_5px_10px_rgb(163,177,198,0.6),_-5px_-5px_10px_rgba(255,255,255,0.5)] hover:shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)] transition-all duration-200 ease-in-out"
              onClick={handleProceedNextPatient}
            >
              Proceed
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
