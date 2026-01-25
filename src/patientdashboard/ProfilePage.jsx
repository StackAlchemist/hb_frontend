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
import { useState } from "react";

function ImageWithFallback({ src, alt, className }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`${className} bg-gray-200 flex items-center justify-center`}
      >
        <span className="text-gray-400 text-xl font-semibold">
          {alt.charAt(0).toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  );
}

const initialProfile = {
  name: "Audrey Smith",
  email: "audrey.smith@example.com",
  phone: "+1 (555) 123-4567",
  address: "123 Main Street, New York, NY 10001",
  dateOfBirth: "1990-05-15",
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

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(initialProfile);
  const [editedProfile, setEditedProfile] = useState(initialProfile);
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

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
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
              className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm lg:text-base font-medium hover:bg-blue-700 transition-colors"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-gray-100">
        <div className="flex flex-col sm:flex-row items-start gap-4 lg:gap-6">
          <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop"
              alt={profile.name}
              className="w-full h-full object-cover"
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
                    {profile.name}
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs lg:text-sm font-medium text-gray-500 mb-2">
                  <Mail className="w-4 h-4" />
                  Email
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={editedProfile.email}
                    onChange={(e) =>
                      setEditedProfile({
                        ...editedProfile,
                        email: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm lg:text-base focus:outline-none focus:border-blue-600"
                  />
                ) : (
                  <p className="text-sm lg:text-base text-gray-900">
                    {profile.email}
                  </p>
                )}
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
                    {profile.phone}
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
                    {new Date(profile.dateOfBirth).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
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
                    {profile.address}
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
                {profile.biodata.weight} kg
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
                {profile.biodata.height} cm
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
                {profile.biodata.bloodGroup}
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
