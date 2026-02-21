import { useEffect, useState } from "react";
import PatientCard from "./components/PatientCard";
import AddPatientModal from "./components/AddPatientModal";
import ViewPatientModal from "./components/ViewPatientModal";
import {
  fetchPatients,
  getLastPatient,
  getNextPatient,
  searchPatient,
} from "./api/managePatients";

function App() {
  const [patient, setPatient] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [next, setNext] = useState(false);

  const [patients, setPatients] = useState([]);

  async function handleFetchPatients() {
    try {
      const patients = await fetchPatients();
      console.log(patients);

      if (patients.data) {
        setPatients(() => patients.data);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function searchPatients() {
    try {
      const response = await searchPatient(searchTerm);

      if (response.status === 200) {
        setPatient(() => response.data);
        setNext(false);
        setIsViewModalOpen(() => true);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function handleGetNextPatient() {
    try {
      const response = await getNextPatient();

      if (response.status == 200) {
        setPatient(() => response.data);
        setNext(true);
        setIsViewModalOpen(true);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function handleGetLastPatient() {
    try {
      const response = await getLastPatient();

      if (response.status == 200) {
        setPatient(() => response.data);
        setNext(false);
        setIsViewModalOpen(true);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    handleFetchPatients();
  }, []);

  return (
    // Changed items-start to items-center to perfectly center the main card
    <div className="min-h-screen bg-[#e0e5ec] p-4 md:p-8 flex justify-center items-center font-sans">
      {/* Main Card Container */}
      <div className="w-full max-w-5xl bg-[#e0e5ec] rounded-3xl shadow-[9px_9px_16px_rgb(163,177,198,0.6),_-9px_-9px_16px_rgba(255,255,255,0.5)] flex flex-col md:flex-row p-4 md:p-6 gap-6">
        {/* Left Column: Patient List (Inset Panel) */}
        <div className="flex-1 p-6 bg-[#e0e5ec] rounded-2xl shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-700 tracking-wide">
              Patient Queue
            </h2>

            {/* Protruding Badge */}
            <span className="bg-[#e0e5ec] text-blue-600 shadow-[3px_3px_6px_rgb(163,177,198,0.6),_-3px_-3px_6px_rgba(255,255,255,0.5)] text-xs font-bold px-4 py-2 rounded-full">
              {patients.length} Waiting
            </span>
          </div>

          {/* Scrollable List */}
          <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-4 custom-scrollbar">
            {patients.map((patient, index) => (
              <PatientCard
                key={index}
                patientInfo={patient}
                syncPatients={setPatients}
              />
            ))}
          </div>
        </div>

        {/* Right Column: Reception Controls */}
        <div className="w-full md:w-96 flex flex-col gap-8">
          {/* Header & Search Block */}
          <div className="p-6 bg-[#e0e5ec] rounded-2xl shadow-[9px_9px_16px_rgb(163,177,198,0.6),_-9px_-9px_16px_rgba(255,255,255,0.5)]">
            <h2 className="text-xl font-bold text-gray-700 mb-5 tracking-wide">
              Reception
            </h2>

            {/* Search Input and Button Container */}
            <div className="flex gap-4">
              <div className="relative flex-1">
                <span className="absolute left-4 top-3.5 text-gray-500">
                  🔎
                </span>
                {/* Inset Input Field */}
                <input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(() => e.target.value)}
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-12 pr-4 py-3 bg-[#e0e5ec] text-gray-700 rounded-xl shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)] focus:outline-none placeholder-gray-400 transition-all focus:shadow-[inset_7px_7px_14px_rgb(163,177,198,0.7),_inset_-7px_-7px_14px_rgba(255,255,255,0.6)]"
                />
              </div>

              {/* Protruding Search Button */}
              <button
                className="bg-[#e0e5ec] text-blue-600 font-bold px-5 rounded-xl shadow-[5px_5px_10px_rgb(163,177,198,0.6),_-5px_-5px_10px_rgba(255,255,255,0.5)] hover:shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)] transition-all duration-200 ease-in-out"
                onClick={searchPatients}
              >
                Search
              </button>
            </div>
          </div>

          {/* Action Buttons Panel */}
          <div className="flex flex-col gap-5 mt-auto p-6 bg-[#e0e5ec] rounded-2xl shadow-[9px_9px_16px_rgb(163,177,198,0.6),_-9px_-9px_16px_rgba(255,255,255,0.5)]">
            <button
              className="w-full bg-[#e0e5ec] text-blue-600 font-bold py-3 px-4 rounded-xl shadow-[5px_5px_10px_rgb(163,177,198,0.6),_-5px_-5px_10px_rgba(255,255,255,0.5)] hover:shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)] transition-all duration-200 ease-in-out"
              onClick={() => setIsAddModalOpen(true)}
            >
              + New Patient
            </button>

            <button
              className="w-full bg-[#e0e5ec] text-gray-600 font-bold py-3 px-4 rounded-xl shadow-[5px_5px_10px_rgb(163,177,198,0.6),_-5px_-5px_10px_rgba(255,255,255,0.5)] hover:shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)] transition-all duration-200 ease-in-out"
              onClick={handleGetNextPatient}
            >
              Next Patient
            </button>

            <button
              className="w-full bg-[#e0e5ec] text-gray-600 font-bold py-3 px-4 rounded-xl shadow-[5px_5px_10px_rgb(163,177,198,0.6),_-5px_-5px_10px_rgba(255,255,255,0.5)] hover:shadow-[inset_5px_5px_10px_rgb(163,177,198,0.6),_inset_-5px_-5px_10px_rgba(255,255,255,0.5)] transition-all duration-200 ease-in-out"
              onClick={handleGetLastPatient}
            >
              Last Patient
            </button>
          </div>
        </div>
      </div>

      {isAddModalOpen && (
        <AddPatientModal
          isOpen={isAddModalOpen}
          onClose={setIsAddModalOpen}
          syncPatients={setPatients}
        />
      )}

      {isViewModalOpen && (
        <ViewPatientModal
          isOpen={isViewModalOpen}
          onClose={setIsViewModalOpen}
          patient={patient}
          next={next}
          syncPatients={setPatients}
        />
      )}
    </div>
  );
}

export default App;
