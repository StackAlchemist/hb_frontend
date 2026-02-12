/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Save,
  X,
  Plus,
  Edit2,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useDataCache } from "../contexts/DataCacheContext";
import patientService from "../services/api/patientService";
import { toast } from "react-toastify";

// Updated ImageWithFallback - always shows gradient with initials, never tries to load an image
function ImageWithFallback({ alt, className }) {
  // Generate consistent color based on the name
  const getInitialsColor = (name) => {
    const colors = [
      "from-blue-500 to-blue-600",
      "from-green-500 to-green-600",
      "from-purple-500 to-purple-600",
      "from-pink-500 to-pink-600",
      "from-indigo-500 to-indigo-600",
      "from-red-500 to-red-600",
      "from-yellow-500 to-yellow-600",
      "from-teal-500 to-teal-600",
      "from-orange-500 to-orange-600",
      "from-cyan-500 to-cyan-600",
    ];

    // Generate a consistent index based on the name
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = (hash << 5) - hash + name.charCodeAt(i);
      hash |= 0;
    }

    const index = Math.abs(hash) % colors.length;
    return colors[index];
  };

  // Get initials from name
  const getInitials = (name) => {
    if (!name || name === "Not set" || name === "") return "DR";

    // Handle titles like "Dr.", "Prof.", etc.
    const nameWithoutTitle = name.replace(
      /^(Dr\.|Prof\.|Mr\.|Mrs\.|Ms\.)\s*/i,
      "",
    );

    return nameWithoutTitle
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const initials = getInitials(alt);
  const gradientColor = getInitialsColor(alt);

  return (
    <div
      className={`${className} bg-gradient-to-br ${gradientColor} flex items-center justify-center text-white font-semibold shadow-sm`}
    >
      <span className="text-lg lg:text-xl">{initials}</span>
    </div>
  );
}

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const { getCachedData, setCachedData, invalidateCache } = useDataCache();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    age: "",
    gender: "",
    dateOfBirth: "",
    biodata: {
      weight: 0,
      height: 0,
      bloodGroup: "",
      allergies: [],
      medications: [],
      medicalConditions: [],
    },
  });
  const [editedProfile, setEditedProfile] = useState(profile);
  const [addingAllergy, setAddingAllergy] = useState(false);
  const [addingCondition, setAddingCondition] = useState(false);
  const [addingMedication, setAddingMedication] = useState(false);
  const [newAllergy, setNewAllergy] = useState("");
  const [newCondition, setNewCondition] = useState("");
  const [newMedication, setNewMedication] = useState({
    name: "",
    dosage: "",
    frequency: "",
  });

  useEffect(() => {
    if (user?.id) {
      loadProfileData();
    }
  }, [user]);

  const loadProfileData = async (forceRefresh = false) => {
    setLoading(true);
    try {
      // Fetch biodata - backend returns { biodata: Array(6) }
      const biodataResponse = await patientService.getBiodata(user.id, {
        useCache: !forceRefresh,
      });

      console.log("Full biodata response:", biodataResponse);

      let latestBiodataEntry = null;

      // Handle the biodata array response correctly
      if (biodataResponse && biodataResponse.biodata) {
        const biodataArray = biodataResponse.biodata;

        if (Array.isArray(biodataArray) && biodataArray.length > 0) {
          // Sort by lastUpdated (newest first)
          const sortedBiodata = [...biodataArray].sort(
            (a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated),
          );
          latestBiodataEntry = sortedBiodata[0];
          console.log("Latest biodata entry:", latestBiodataEntry);
        }
      } else if (
        biodataResponse &&
        !Array.isArray(biodataResponse) &&
        !biodataResponse.biodata
      ) {
        // Handle case where response is the biodata object directly
        latestBiodataEntry = biodataResponse;
        console.log("Biodata response (direct object):", latestBiodataEntry);
      }

      // Construct profile data with proper biodata object
      const profileData = {
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        city: user.city || "",
        state: user.state || "",
        age: user.age || "",
        gender: user.gender || "",
        dateOfBirth: user.dateOfBirth || "",
        biodata: latestBiodataEntry || {
          weight: 0,
          height: 0,
          bloodGroup: "",
          allergies: [],
          medications: [],
          medicalConditions: [],
        },
      };

      console.log("Profile data loaded:", profileData);
      setProfile(profileData);
      setEditedProfile(profileData);
    } catch (error) {
      console.error("Error loading profile:", error);
      console.error("Error details:", error.response?.data);

      // Initialize with user data from auth context
      const initialProfile = {
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        city: user.city || "",
        state: user.state || "",
        age: user.age || "",
        gender: user.gender || "",
        dateOfBirth: user.dateOfBirth || "",
        biodata: {
          weight: 0,
          height: 0,
          bloodGroup: "",
          allergies: [],
          medications: [],
          medicalConditions: [],
        },
      };
      setProfile(initialProfile);
      setEditedProfile(initialProfile);

      toast.error(
        error.response?.data?.message ||
          "Unable to load medical information. Please try again later.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!user?.id) {
      toast.error("User not authenticated");
      return;
    }

    setSaving(true);
    try {
      // Update biodata
      await patientService.updateBiodata(user.id, editedProfile.biodata, {
        invalidateCache,
      });

      // Update user context if name changed
      if (editedProfile.name !== profile.name) {
        updateUser({ name: editedProfile.name });
      }

      setProfile(editedProfile);
      setIsEditing(false);
      toast.success("Profile updated successfully!");

      // Refresh profile data
      loadProfileData(true);
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
    setAddingAllergy(false);
    setAddingCondition(false);
    setAddingMedication(false);
  };

  const handleAddAllergy = () => {
    if (newAllergy.trim()) {
      setEditedProfile({
        ...editedProfile,
        biodata: {
          ...editedProfile.biodata,
          allergies: [...editedProfile.biodata.allergies, newAllergy.trim()],
        },
      });
      setNewAllergy("");
      setAddingAllergy(false);
    }
  };

  const handleRemoveAllergy = (index) => {
    setEditedProfile({
      ...editedProfile,
      biodata: {
        ...editedProfile.biodata,
        allergies: editedProfile.biodata.allergies.filter(
          (_, i) => i !== index,
        ),
      },
    });
  };

  const handleAddCondition = () => {
    if (newCondition.trim()) {
      setEditedProfile({
        ...editedProfile,
        biodata: {
          ...editedProfile.biodata,
          medicalConditions: [
            ...editedProfile.biodata.medicalConditions,
            newCondition.trim(),
          ],
        },
      });
      setNewCondition("");
      setAddingCondition(false);
    }
  };

  const handleRemoveCondition = (index) => {
    setEditedProfile({
      ...editedProfile,
      biodata: {
        ...editedProfile.biodata,
        medicalConditions: editedProfile.biodata.medicalConditions.filter(
          (_, i) => i !== index,
        ),
      },
    });
  };

  const handleAddMedication = () => {
    if (
      newMedication.name.trim() &&
      newMedication.dosage.trim() &&
      newMedication.frequency.trim()
    ) {
      setEditedProfile({
        ...editedProfile,
        biodata: {
          ...editedProfile.biodata,
          medications: [...editedProfile.biodata.medications, newMedication],
        },
      });
      setNewMedication({ name: "", dosage: "", frequency: "" });
      setAddingMedication(false);
    }
  };

  const handleRemoveMedication = (index) => {
    setEditedProfile({
      ...editedProfile,
      biodata: {
        ...editedProfile.biodata,
        medications: editedProfile.biodata.medications.filter(
          (_, i) => i !== index,
        ),
      },
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-900 mb-1">
            My Profile
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">
            Manage your personal and medical information
          </p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm lg:text-base font-medium hover:bg-blue-700 transition-colors"
          >
            <Edit2 className="w-4 h-4" />
            Edit Profile
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-600 rounded-xl text-sm lg:text-base font-medium hover:bg-gray-50 transition-colors"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm lg:text-base font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        )}
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-gray-100">
        <div className="flex flex-col sm:flex-row items-start gap-4 lg:gap-6">
          {/* Profile Avatar - Always shows gradient with initials */}
          <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full overflow-hidden flex-shrink-0">
            <ImageWithFallback
              alt={profile.name || "User"}
              className="w-full h-full"
            />
          </div>
          <div className="flex-1 w-full">
            <h2 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-4">
              Personal Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-xs lg:text-sm font-medium text-gray-500 mb-2">
                  <User className="w-4 h-4" />
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile.name}
                    onChange={(e) =>
                      setEditedProfile({
                        ...editedProfile,
                        name: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm lg:text-base focus:outline-none focus:border-blue-600"
                  />
                ) : (
                  <p className="text-sm lg:text-base text-gray-900">
                    {profile.name || "Not set"}
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs lg:text-sm font-medium text-gray-500 mb-2">
                  <Mail className="w-4 h-4" />
                  Email
                </label>
                <p className="text-sm lg:text-base text-gray-900">
                  {profile.email}
                </p>
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs lg:text-sm font-medium text-gray-500 mb-2">
                  <Phone className="w-4 h-4" />
                  Phone
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editedProfile.phone}
                    onChange={(e) =>
                      setEditedProfile({
                        ...editedProfile,
                        phone: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm lg:text-base focus:outline-none focus:border-blue-600"
                  />
                ) : (
                  <p className="text-sm lg:text-base text-gray-900">
                    {profile.phone || "Not set"}
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs lg:text-sm font-medium text-gray-500 mb-2">
                  <Calendar className="w-4 h-4" />
                  Date of Birth
                </label>
                {isEditing ? (
                  <input
                    type="date"
                    value={editedProfile.dateOfBirth}
                    onChange={(e) =>
                      setEditedProfile({
                        ...editedProfile,
                        dateOfBirth: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm lg:text-base focus:outline-none focus:border-blue-600"
                  />
                ) : (
                  <p className="text-sm lg:text-base text-gray-900">
                    {profile.dateOfBirth
                      ? new Date(profile.dateOfBirth).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )
                      : "Not set"}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="flex items-center gap-2 text-xs lg:text-sm font-medium text-gray-500 mb-2">
                  <MapPin className="w-4 h-4" />
                  Address
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile.address}
                    onChange={(e) =>
                      setEditedProfile({
                        ...editedProfile,
                        address: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm lg:text-base focus:outline-none focus:border-blue-600"
                  />
                ) : (
                  <p className="text-sm lg:text-base text-gray-900">
                    {profile.address || "Not set"}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Medical Information */}
      <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-gray-100">
        <h2 className="text-lg lg:text-xl font-semibold text-gray-900 mb-4">
          Medical Information
        </h2>

        {/* Vital Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="text-xs lg:text-sm font-medium text-gray-500 mb-2 block">
              Weight (kg)
            </label>
            {isEditing ? (
              <input
                type="number"
                step="0.1"
                value={editedProfile.biodata.weight}
                onChange={(e) =>
                  setEditedProfile({
                    ...editedProfile,
                    biodata: {
                      ...editedProfile.biodata,
                      weight: parseFloat(e.target.value) || 0,
                    },
                  })
                }
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm lg:text-base focus:outline-none focus:border-blue-600"
              />
            ) : (
              <p className="text-base lg:text-lg font-semibold text-gray-900">
                {profile.biodata.weight || "Not set"} kg
              </p>
            )}
          </div>

          <div>
            <label className="text-xs lg:text-sm font-medium text-gray-500 mb-2 block">
              Height (cm)
            </label>
            {isEditing ? (
              <input
                type="number"
                value={editedProfile.biodata.height}
                onChange={(e) =>
                  setEditedProfile({
                    ...editedProfile,
                    biodata: {
                      ...editedProfile.biodata,
                      height: parseInt(e.target.value) || 0,
                    },
                  })
                }
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm lg:text-base focus:outline-none focus:border-blue-600"
              />
            ) : (
              <p className="text-base lg:text-lg font-semibold text-gray-900">
                {profile.biodata.height || "Not set"} cm
              </p>
            )}
          </div>

          <div>
            <label className="text-xs lg:text-sm font-medium text-gray-500 mb-2 block">
              Blood Group
            </label>
            {isEditing ? (
              <select
                value={editedProfile.biodata.bloodGroup}
                onChange={(e) =>
                  setEditedProfile({
                    ...editedProfile,
                    biodata: {
                      ...editedProfile.biodata,
                      bloodGroup: e.target.value,
                    },
                  })
                }
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm lg:text-base focus:outline-none focus:border-blue-600"
              >
                <option value="">Select</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            ) : (
              <p className="text-base lg:text-lg font-semibold text-gray-900">
                {profile.biodata.bloodGroup || "Not set"}
              </p>
            )}
          </div>
        </div>

        {/* Medical Conditions */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base lg:text-lg font-semibold text-gray-900">
              Medical Conditions
            </h3>
            {isEditing && (
              <button
                onClick={() => setAddingCondition(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-blue-600 border border-blue-600 rounded-lg text-xs font-medium hover:bg-blue-50 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {editedProfile.biodata.medicalConditions.map((condition, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-3 py-2 bg-orange-50 border border-orange-200 rounded-lg"
              >
                <p className="text-sm lg:text-base font-medium text-orange-700">
                  {condition}
                </p>
                {isEditing && (
                  <button
                    onClick={() => handleRemoveCondition(index)}
                    className="text-orange-600 hover:text-orange-800"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
            {addingCondition && (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newCondition}
                  onChange={(e) => setNewCondition(e.target.value)}
                  placeholder="Enter condition"
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-600"
                  autoFocus
                />
                <button
                  onClick={handleAddCondition}
                  className="px-3 py-2 bg-blue-600 text-white rounded-lg text-xs hover:bg-blue-700"
                >
                  Add
                </button>
                <button
                  onClick={() => {
                    setAddingCondition(false);
                    setNewCondition("");
                  }}
                  className="px-3 py-2 border border-gray-200 text-gray-600 rounded-lg text-xs hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            )}
            {editedProfile.biodata.medicalConditions.length === 0 &&
              !addingCondition && (
                <p className="text-sm text-gray-400">
                  No medical conditions recorded
                </p>
              )}
          </div>
        </div>

        {/* Allergies */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base lg:text-lg font-semibold text-gray-900">
              Allergies
            </h3>
            {isEditing && (
              <button
                onClick={() => setAddingAllergy(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-blue-600 border border-blue-600 rounded-lg text-xs font-medium hover:bg-blue-50 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {editedProfile.biodata.allergies.map((allergy, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-3 py-2 bg-red-50 border border-red-200 rounded-lg"
              >
                <p className="text-sm lg:text-base font-medium text-red-700">
                  {allergy}
                </p>
                {isEditing && (
                  <button
                    onClick={() => handleRemoveAllergy(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
            {addingAllergy && (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newAllergy}
                  onChange={(e) => setNewAllergy(e.target.value)}
                  placeholder="Enter allergy"
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-600"
                  autoFocus
                />
                <button
                  onClick={handleAddAllergy}
                  className="px-3 py-2 bg-blue-600 text-white rounded-lg text-xs hover:bg-blue-700"
                >
                  Add
                </button>
                <button
                  onClick={() => {
                    setAddingAllergy(false);
                    setNewAllergy("");
                  }}
                  className="px-3 py-2 border border-gray-200 text-gray-600 rounded-lg text-xs hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            )}
            {editedProfile.biodata.allergies.length === 0 && !addingAllergy && (
              <p className="text-sm text-gray-400">No allergies recorded</p>
            )}
          </div>
        </div>

        {/* Medications */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base lg:text-lg font-semibold text-gray-900">
              Current Medications
            </h3>
            {isEditing && (
              <button
                onClick={() => setAddingMedication(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-blue-600 border border-blue-600 rounded-lg text-xs font-medium hover:bg-blue-50 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            )}
          </div>
          <div className="space-y-3">
            {editedProfile.biodata.medications.map((medication, index) => (
              <div
                key={index}
                className="p-4 bg-blue-50 border border-blue-200 rounded-xl"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p className="text-sm lg:text-base font-semibold text-gray-900 mb-1">
                      {medication.name}
                    </p>
                    <p className="text-xs lg:text-sm text-gray-600 mb-1">
                      Dosage: {medication.dosage}
                    </p>
                    <p className="text-xs lg:text-sm text-blue-700">
                      {medication.frequency}
                    </p>
                  </div>
                  {isEditing && (
                    <button
                      onClick={() => handleRemoveMedication(index)}
                      className="text-red-600 hover:text-red-800 p-1"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
            {addingMedication && (
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl space-y-3">
                <input
                  type="text"
                  value={newMedication.name}
                  onChange={(e) =>
                    setNewMedication({ ...newMedication, name: e.target.value })
                  }
                  placeholder="Medication name"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-600"
                  autoFocus
                />
                <input
                  type="text"
                  value={newMedication.dosage}
                  onChange={(e) =>
                    setNewMedication({
                      ...newMedication,
                      dosage: e.target.value,
                    })
                  }
                  placeholder="Dosage (e.g., 500mg)"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-600"
                />
                <input
                  type="text"
                  value={newMedication.frequency}
                  onChange={(e) =>
                    setNewMedication({
                      ...newMedication,
                      frequency: e.target.value,
                    })
                  }
                  placeholder="Frequency (e.g., Once daily)"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-600"
                />
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleAddMedication}
                    className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                  >
                    Add Medication
                  </button>
                  <button
                    onClick={() => {
                      setAddingMedication(false);
                      setNewMedication({ name: "", dosage: "", frequency: "" });
                    }}
                    className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
            {editedProfile.biodata.medications.length === 0 &&
              !addingMedication && (
                <p className="text-sm text-gray-400">No medications recorded</p>
              )}
          </div>
        </div>
      </div>
    </div>
  );
}
