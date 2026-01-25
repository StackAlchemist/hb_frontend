import {
  Activity,
  Droplet,
  Ruler,
  Weight,
  AlertTriangle,
  Pill,
  Heart,
} from "lucide-react";

const mockPatientData = {
  patientId: "68bb75664e65d07db9191e68",
  biodata: {
    weight: 70.5,
    height: 175,
    bloodGroup: "O+",
    allergies: ["Peanuts", "Dust"],
    medications: [
      {
        name: "Paracetamol",
        dosage: "500mg",
        frequency: "Once daily",
      },
      {
        name: "Vitamin D3",
        dosage: "1000 IU",
        frequency: "Once daily",
      },
    ],
    medicalConditions: ["Asthma"],
  },
};

export default function MedicalRecordsPage() {
  const { biodata } = mockPatientData;

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-900 mb-1">
          Medical Records
        </h1>
        <p className="text-xs sm:text-sm text-gray-500">
          View your health information and medical history
        </p>
      </div>

      {/* Vital Statistics */}
      <div>
        <h2 className="text-lg lg:text-xl font-semibold text-gray-900 mb-3 lg:mb-4">
          Vital Statistics
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          {/* Weight */}
          <div className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <Weight className="w-5 h-5 lg:w-6 lg:h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-xs lg:text-sm text-gray-500">Weight</p>
                <p className="text-lg lg:text-xl font-semibold text-gray-900">
                  {biodata.weight} kg
                </p>
              </div>
            </div>
          </div>

          {/* Height */}
          <div className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-purple-100 flex items-center justify-center">
                <Ruler className="w-5 h-5 lg:w-6 lg:h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-xs lg:text-sm text-gray-500">Height</p>
                <p className="text-lg lg:text-xl font-semibold text-gray-900">
                  {biodata.height} cm
                </p>
              </div>
            </div>
          </div>

          {/* Blood Group */}
          <div className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-red-100 flex items-center justify-center">
                <Droplet className="w-5 h-5 lg:w-6 lg:h-6 text-red-600" />
              </div>
              <div>
                <p className="text-xs lg:text-sm text-gray-500">Blood Group</p>
                <p className="text-lg lg:text-xl font-semibold text-gray-900">
                  {biodata.bloodGroup}
                </p>
              </div>
            </div>
          </div>

          {/* BMI */}
          <div className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-green-100 flex items-center justify-center">
                <Activity className="w-5 h-5 lg:w-6 lg:h-6 text-green-600" />
              </div>
              <div>
                <p className="text-xs lg:text-sm text-gray-500">BMI</p>
                <p className="text-lg lg:text-xl font-semibold text-gray-900">
                  {(biodata.weight / Math.pow(biodata.height / 100, 2)).toFixed(
                    1,
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Medical Conditions */}
      <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-orange-100 flex items-center justify-center">
            <Heart className="w-5 h-5 lg:w-6 lg:h-6 text-orange-600" />
          </div>
          <h2 className="text-lg lg:text-xl font-semibold text-gray-900">
            Medical Conditions
          </h2>
        </div>
        {biodata.medicalConditions.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {biodata.medicalConditions.map((condition, index) => (
              <div
                key={index}
                className="px-4 py-2.5 bg-orange-50 border border-orange-200 rounded-lg"
              >
                <p className="text-sm lg:text-base font-medium text-orange-700">
                  {condition}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs lg:text-sm text-gray-400 text-center py-4">
            No medical conditions recorded
          </p>
        )}
      </div>

      {/* Allergies */}
      <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-red-100 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 lg:w-6 lg:h-6 text-red-600" />
          </div>
          <h2 className="text-lg lg:text-xl font-semibold text-gray-900">
            Allergies
          </h2>
        </div>
        {biodata.allergies.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {biodata.allergies.map((allergy, index) => (
              <div
                key={index}
                className="px-4 py-2.5 bg-red-50 border border-red-200 rounded-lg"
              >
                <p className="text-sm lg:text-base font-medium text-red-700">
                  {allergy}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs lg:text-sm text-gray-400 text-center py-4">
            No allergies recorded
          </p>
        )}
      </div>

      {/* Current Medications */}
      <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-blue-100 flex items-center justify-center">
            <Pill className="w-5 h-5 lg:w-6 lg:h-6 text-blue-600" />
          </div>
          <h2 className="text-lg lg:text-xl font-semibold text-gray-900">
            Current Medications
          </h2>
        </div>
        {biodata.medications.length > 0 ? (
          <div className="space-y-3">
            {biodata.medications.map((medication, index) => (
              <div
                key={index}
                className="p-4 bg-blue-50 border border-blue-200 rounded-xl"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <p className="text-sm lg:text-base font-semibold text-gray-900 mb-1">
                      {medication.name}
                    </p>
                    <p className="text-xs lg:text-sm text-gray-600">
                      Dosage: {medication.dosage}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-blue-200 rounded-lg self-start sm:self-center">
                    <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                    <p className="text-xs lg:text-sm font-medium text-blue-700">
                      {medication.frequency}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs lg:text-sm text-gray-400 text-center py-4">
            No medications recorded
          </p>
        )}
      </div>

      {/* Edit Note */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl lg:rounded-2xl p-4 lg:p-5">
        <div className="flex items-start gap-3">
          <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg
              className="w-3 h-3 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <p className="text-sm lg:text-base font-medium text-gray-900 mb-1">
              Need to update your medical information?
            </p>
            <p className="text-xs lg:text-sm text-gray-600">
              You can edit all your medical records in your Profile settings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
