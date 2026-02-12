/* eslint-disable react-hooks/exhaustive-deps */
import {
  Activity,
  Droplet,
  Ruler,
  Weight,
  AlertTriangle,
  Pill,
  Heart,
  RefreshCw,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useDataCache } from "../contexts/DataCacheContext";
import patientService from "../services/api/patientService";
import { toast } from "react-toastify";

export default function MedicalRecordsPage() {
  const { user } = useAuth();
  const { getCachedData, setCachedData } = useDataCache();
  const [biodata, setBiodata] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (user?.id) {
      fetchBiodata();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchBiodata = async (forceRefresh = false) => {
    if (!user?.id) return;

    if (forceRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      console.log("📡 Fetching biodata for patient:", user.id);

      const biodataResponse = await patientService.getBiodata(user.id, {
        useCache: !forceRefresh,
        getCachedData,
        setCachedData,
      });

      console.log("📦 Raw biodata response:", biodataResponse);

      let latestBiodata = null;

      // Handle the exact response structure from your backend
      if (biodataResponse) {
        // Case 1: Response is { biodata: Array(6) } - MOST LIKELY YOUR CASE
        if (biodataResponse.biodata && Array.isArray(biodataResponse.biodata)) {
          const biodataArray = biodataResponse.biodata;
          console.log(
            "📋 Found biodata array with",
            biodataArray.length,
            "entries",
          );

          if (biodataArray.length > 0) {
            // Sort by lastUpdated (newest first) and get the most recent
            const sortedBiodata = [...biodataArray].sort((a, b) => {
              const dateA = a.lastUpdated
                ? new Date(a.lastUpdated).getTime()
                : 0;
              const dateB = b.lastUpdated
                ? new Date(b.lastUpdated).getTime()
                : 0;
              return dateB - dateA;
            });

            latestBiodata = sortedBiodata[0];
            console.log("✅ Latest biodata entry:", latestBiodata);
          }
        }
        // Case 2: Response is directly an array
        else if (Array.isArray(biodataResponse)) {
          console.log(
            "📋 Response is direct array with",
            biodataResponse.length,
            "entries",
          );

          if (biodataResponse.length > 0) {
            const sortedBiodata = [...biodataResponse].sort((a, b) => {
              const dateA = a.lastUpdated
                ? new Date(a.lastUpdated).getTime()
                : 0;
              const dateB = b.lastUpdated
                ? new Date(b.lastUpdated).getTime()
                : 0;
              return dateB - dateA;
            });

            latestBiodata = sortedBiodata[0];
          }
        }
        // Case 3: Response is a single biodata object
        else if (
          typeof biodataResponse === "object" &&
          (biodataResponse.weight !== undefined ||
            biodataResponse.bloodGroup !== undefined)
        ) {
          console.log("📋 Response is direct biodata object");
          latestBiodata = biodataResponse;
        }
      }

      if (latestBiodata) {
        // Format the biodata to ensure all fields exist with proper types
        const formattedBiodata = {
          weight: latestBiodata.weight || 0,
          height: latestBiodata.height || 0,
          bloodGroup: latestBiodata.bloodGroup || "",
          allergies: Array.isArray(latestBiodata.allergies)
            ? latestBiodata.allergies
            : [],
          medications: Array.isArray(latestBiodata.medications)
            ? latestBiodata.medications
            : [],
          medicalConditions: Array.isArray(latestBiodata.medicalConditions)
            ? latestBiodata.medicalConditions
            : [],
          lastUpdated: latestBiodata.lastUpdated || null,
        };

        setBiodata(formattedBiodata);
        console.log("✅ Formatted biodata:", formattedBiodata);
      } else {
        console.log("ℹ️ No biodata found, using defaults");
        // Set default empty biodata
        setBiodata({
          weight: 0,
          height: 0,
          bloodGroup: "",
          allergies: [],
          medications: [],
          medicalConditions: [],
          lastUpdated: null,
        });
      }
    } catch (error) {
      console.error("❌ Error fetching biodata:", error);

      // Don't show toast for 404 (no records yet) - it's expected
      if (error.response?.status !== 404) {
        toast.error("Unable to load medical records. Please try again.");
      }

      // Set default empty biodata on error
      setBiodata({
        weight: 0,
        height: 0,
        bloodGroup: "",
        allergies: [],
        medications: [],
        medicalConditions: [],
        lastUpdated: null,
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Calculate BMI safely
  const calculateBMI = () => {
    if (!biodata) return "N/A";

    const weight = parseFloat(biodata.weight);
    const height = parseFloat(biodata.height);

    if (weight && height && height > 0) {
      const bmiValue = weight / Math.pow(height / 100, 2);
      return bmiValue.toFixed(1);
    }
    return "N/A";
  };

  const bmi = calculateBMI();

  // Get BMI category
  const getBMICategory = () => {
    if (bmi === "N/A") return "";
    const bmiNum = parseFloat(bmi);
    if (bmiNum < 18.5) return "Underweight";
    if (bmiNum < 25) return "Normal";
    if (bmiNum < 30) return "Overweight";
    return "Obese";
  };

  // Format last updated date
  const getLastUpdated = () => {
    if (!biodata?.lastUpdated) return "Never";
    try {
      const date = new Date(biodata.lastUpdated);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return "Unknown";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading medical records...</p>
        </div>
      </div>
    );
  }

  if (!biodata) {
    return (
      <div className="text-center p-12">
        <p className="text-gray-500">No medical records found</p>
        <button
          onClick={() => fetchBiodata(true)}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-900 mb-1">
            Medical Records
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">
            View your health information and medical history
          </p>
        </div>
        <div className="flex items-center gap-3">
          {biodata.lastUpdated && (
            <span className="text-xs text-gray-400">
              Last updated: {getLastUpdated()}
            </span>
          )}
          <button
            onClick={() => fetchBiodata(true)}
            disabled={refreshing}
            className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
            title="Refresh medical records"
          >
            <RefreshCw
              className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`}
            />
            <span className="text-sm hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* Vital Statistics */}
      <div>
        <h2 className="text-lg lg:text-xl font-semibold text-gray-900 mb-3 lg:mb-4">
          Vital Statistics
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          {/* Weight */}
          <div className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Weight className="w-5 h-5 lg:w-6 lg:h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-xs lg:text-sm text-gray-500">Weight</p>
                <p className="text-lg lg:text-xl font-semibold text-gray-900">
                  {biodata.weight ? `${biodata.weight} kg` : "—"}
                </p>
              </div>
            </div>
          </div>

          {/* Height */}
          <div className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                <Ruler className="w-5 h-5 lg:w-6 lg:h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-xs lg:text-sm text-gray-500">Height</p>
                <p className="text-lg lg:text-xl font-semibold text-gray-900">
                  {biodata.height ? `${biodata.height} cm` : "—"}
                </p>
              </div>
            </div>
          </div>

          {/* Blood Group */}
          <div className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                <Droplet className="w-5 h-5 lg:w-6 lg:h-6 text-red-600" />
              </div>
              <div>
                <p className="text-xs lg:text-sm text-gray-500">Blood Group</p>
                <p className="text-lg lg:text-xl font-semibold text-gray-900">
                  {biodata.bloodGroup || "—"}
                </p>
              </div>
            </div>
          </div>

          {/* BMI */}
          <div className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-5 border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <Activity className="w-5 h-5 lg:w-6 lg:h-6 text-green-600" />
              </div>
              <div>
                <p className="text-xs lg:text-sm text-gray-500">BMI</p>
                <div>
                  <p className="text-lg lg:text-xl font-semibold text-gray-900">
                    {bmi}
                  </p>
                  {bmi !== "N/A" && (
                    <p className="text-xs text-gray-500">{getBMICategory()}</p>
                  )}
                </div>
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
          <div>
            <h2 className="text-lg lg:text-xl font-semibold text-gray-900">
              Medical Conditions
            </h2>
            <p className="text-xs text-gray-500">
              {biodata.medicalConditions?.length || 0} conditions recorded
            </p>
          </div>
        </div>
        {biodata.medicalConditions && biodata.medicalConditions.length > 0 ? (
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
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <Heart className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            <p className="text-sm text-gray-400">
              No medical conditions recorded
            </p>
          </div>
        )}
      </div>

      {/* Allergies */}
      <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-red-100 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 lg:w-6 lg:h-6 text-red-600" />
          </div>
          <div>
            <h2 className="text-lg lg:text-xl font-semibold text-gray-900">
              Allergies
            </h2>
            <p className="text-xs text-gray-500">
              {biodata.allergies?.length || 0} allergies recorded
            </p>
          </div>
        </div>
        {biodata.allergies && biodata.allergies.length > 0 ? (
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
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <AlertTriangle className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            <p className="text-sm text-gray-400">No allergies recorded</p>
          </div>
        )}
      </div>

      {/* Current Medications */}
      <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-blue-100 flex items-center justify-center">
            <Pill className="w-5 h-5 lg:w-6 lg:h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg lg:text-xl font-semibold text-gray-900">
              Current Medications
            </h2>
            <p className="text-xs text-gray-500">
              {biodata.medications?.length || 0} medications recorded
            </p>
          </div>
        </div>
        {biodata.medications && biodata.medications.length > 0 ? (
          <div className="space-y-3">
            {biodata.medications.map((medication, index) => (
              <div
                key={index}
                className="p-4 bg-blue-50 border border-blue-200 rounded-xl hover:shadow-sm transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <p className="text-sm lg:text-base font-semibold text-gray-900 mb-1">
                      {medication.name}
                    </p>
                    <p className="text-xs lg:text-sm text-gray-600">
                      Dosage: {medication.dosage}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-blue-200 rounded-lg self-start sm:self-center">
                    <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></div>
                    <p className="text-xs lg:text-sm font-medium text-blue-700">
                      {medication.frequency}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <Pill className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            <p className="text-sm text-gray-400">No medications recorded</p>
          </div>
        )}
      </div>

      {/* Edit Note */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl lg:rounded-2xl p-4 lg:p-5">
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
            <svg
              className="w-3.5 h-3.5 text-white"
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
          <div className="flex-1">
            <p className="text-sm lg:text-base font-medium text-gray-900 mb-1">
              Need to update your medical information?
            </p>
            <p className="text-xs lg:text-sm text-gray-600">
              You can edit all your medical records in your{" "}
              <a
                href="/profile"
                className="text-blue-600 hover:text-blue-700 font-medium underline underline-offset-2"
              >
                Profile settings
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
