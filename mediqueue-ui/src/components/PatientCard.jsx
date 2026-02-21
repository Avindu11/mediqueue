import React from "react";
import { patientLeave } from "../api/managePatients";

function PatientCard({
  patientInfo = {
    name: "PatientName",
    id: 1,
    severityLevel: "NORMAL",
    position: 1,
  },
  syncPatients,
}) {
  const isCritical = patientInfo.severityLevel === "CRITICAL";

  async function onPatientLeave() {
    try {
      const response = await patientLeave(patientInfo.position);

      if (response.status === 200) {
        syncPatients(() => response.data);
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="bg-[#e0e5ec] p-4 rounded-2xl flex items-center justify-between shadow-[5px_5px_10px_rgb(163,177,198,0.6),_-5px_-5px_10px_rgba(255,255,255,0.5)] transition-all duration-300 hover:shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)] mb-2">
      {/* Left side: Avatar and Info */}
      <div className="flex items-center gap-4">
        {/* Avatar - Inset Neomorphic Circle */}
        <div className="flex items-center justify-center w-12 h-12 rounded-full text-2xl bg-[#e0e5ec] shadow-[inset_3px_3px_6px_rgb(163,177,198,0.6),_inset_-3px_-3px_6px_rgba(255,255,255,0.5)]">
          😷
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <h2 className="text-lg font-bold text-gray-700 leading-tight">
            {patientInfo.name}
          </h2>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span>ID: {patientInfo.id}</span>
            <span>•</span>
            <span>
              Queue:{" "}
              <strong className="text-gray-700">
                #{patientInfo.position + 1}
              </strong>
            </span>
            <span>•</span>

            {/* Severity Badge - Protruding Neomorphic Pill */}
            <span
              className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#e0e5ec] shadow-[3px_3px_6px_rgb(163,177,198,0.6),_-3px_-3px_6px_rgba(255,255,255,0.5)] ${
                isCritical ? "text-red-500" : "text-emerald-500"
              }`}
            >
              {patientInfo.severityLevel}
            </span>
          </div>
        </div>
      </div>

      {/* Right side: Actions */}
      <div className="flex items-center gap-4">

        {/* Leave Action - Neomorphic Button */}
        <button
          className="text-sm font-bold text-red-500 bg-[#e0e5ec] px-5 py-2 rounded-xl shadow-[5px_5px_10px_rgb(163,177,198,0.6),_-5px_-5px_10px_rgba(255,255,255,0.5)] hover:shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)] transition-all duration-200"
          onClick={onPatientLeave}
        >
          Leave
        </button>
      </div>
    </div>
  );
}

export default PatientCard;
