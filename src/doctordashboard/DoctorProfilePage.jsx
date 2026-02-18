/* eslint-disable react-hooks/exhaustive-deps */
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Save,
  X,
  Edit2,
  Award,
  Briefcase,
  GraduationCap,
  Loader,
} from "lucide-react";
import { useState, useEffect } from "react";
import doctorService from "../services/api/doctorService";

const ImageWithFallback = ({ src, alt, className }) => {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center`}
      >
        <span className="text-blue-600 font-semibold text-lg">
          {alt?.charAt(0) || "D"}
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
};

const initialProfile = {
  name: "",
  email: "",
  phone: "",
  address: "",
  dateOfBirth: "",
  specialty: "",
  licenseNumber: "",
  experience: "",
  education: [],
  certifications: [],
  about: "",
  consultationFee: "",
};

export function DoctorProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(initialProfile);
  const [editedProfile, setEditedProfile] = useState(initialProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [doctorId, setDoctorId] = useState(null);

  // Load doctor data on component mount
  useEffect(() => {
    loadDoctorProfile();
  }, []);

  const loadDoctorProfile = async () => {
    setLoading(true);
    try {
      // Get doctor data from localStorage first
      const storedDoctorData = localStorage.getItem("doctorData");
      if (storedDoctorData) {
        const parsedData = JSON.parse(storedDoctorData);
        setDoctorId(parsedData._id || parsedData.id);

        // Map the API response to our profile structure
        const mappedProfile = {
          name: parsedData.name || parsedData.fullName || "",
          email: parsedData.email || "",
          phone: parsedData.phone || parsedData.phoneNumber || "",
          address: parsedData.address || "",
          dateOfBirth: parsedData.dateOfBirth || parsedData.dob || "",
          specialty: parsedData.specialty || parsedData.specialization || "",
          licenseNumber: parsedData.licenseNumber || "",
          experience: parsedData.experience
            ? `${parsedData.experience} years`
            : "",
          education: parsedData.education || [],
          certifications: parsedData.certifications || [],
          about: parsedData.about || parsedData.bio || "",
          consultationFee: parsedData.consultationFee
            ? `$${parsedData.consultationFee}`
            : "",
        };

        setProfile(mappedProfile);
        setEditedProfile(mappedProfile);
      }

      // Then fetch fresh data from API if we have a doctor ID
      if (doctorId || storedDoctorData) {
        const id = doctorId || JSON.parse(storedDoctorData)?._id;
        if (id) {
          const response = await doctorService.getDoctorProfile(id);
          if (response && response.doctor) {
            const apiProfile = {
              name: response.doctor.name || response.doctor.fullName || "",
              email: response.doctor.email || "",
              phone: response.doctor.phone || response.doctor.phoneNumber || "",
              address: response.doctor.address || "",
              dateOfBirth:
                response.doctor.dateOfBirth || response.doctor.dob || "",
              specialty:
                response.doctor.specialty ||
                response.doctor.specialization ||
                "",
              licenseNumber: response.doctor.licenseNumber || "",
              experience: response.doctor.experience
                ? `${response.doctor.experience} years`
                : "",
              education: response.doctor.education || [],
              certifications: response.doctor.certifications || [],
              about: response.doctor.about || response.doctor.bio || "",
              consultationFee: response.doctor.consultationFee
                ? `$${response.doctor.consultationFee}`
                : "",
            };
            setProfile(apiProfile);
            setEditedProfile(apiProfile);
          }
        }
      }
    } catch (error) {
      console.error("Error loading doctor profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      // Get the doctor ID
      const storedDoctorData = JSON.parse(
        localStorage.getItem("doctorData") || "{}",
      );
      const id = doctorId || storedDoctorData._id || storedDoctorData.id;

      if (!id) {
        throw new Error("Doctor ID not found");
      }

      // Prepare data for API
      const updateData = {
        name: editedProfile.name,
        email: editedProfile.email,
        phone: editedProfile.phone,
        address: editedProfile.address,
        dateOfBirth: editedProfile.dateOfBirth,
        specialty: editedProfile.specialty,
        licenseNumber: editedProfile.licenseNumber,
        experience: parseInt(editedProfile.experience) || 0,
        education: editedProfile.education,
        certifications: editedProfile.certifications,
        about: editedProfile.about,
        consultationFee:
          parseInt(editedProfile.consultationFee.replace("$", "")) || 0,
      };

      // Call API to update profile
      const response = await doctorService.updateProfile(id, updateData);

      if (response && response.doctor) {
        // Update local state with the response
        const updatedProfile = {
          name: response.doctor.name || response.doctor.fullName || "",
          email: response.doctor.email || "",
          phone: response.doctor.phone || response.doctor.phoneNumber || "",
          address: response.doctor.address || "",
          dateOfBirth: response.doctor.dateOfBirth || response.doctor.dob || "",
          specialty:
            response.doctor.specialty || response.doctor.specialization || "",
          licenseNumber: response.doctor.licenseNumber || "",
          experience: response.doctor.experience
            ? `${response.doctor.experience} years`
            : "",
          education: response.doctor.education || [],
          certifications: response.doctor.certifications || [],
          about: response.doctor.about || response.doctor.bio || "",
          consultationFee: response.doctor.consultationFee
            ? `$${response.doctor.consultationFee}`
            : "",
        };

        setProfile(updatedProfile);
        setEditedProfile(updatedProfile);
      } else {
        // If API doesn't return updated data, just use edited profile
        setProfile(editedProfile);
      }

      setIsEditing(false);
    } catch (error) {
      console.error("Error saving profile:", error);
      alert("Failed to save profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader className="w-8 h-8 text-[#0362f2] animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-['Poppins:SemiBold',sans-serif] text-[20px] sm:text-[24px] lg:text-[28px] text-[#171717] mb-1">
            My Profile
          </h1>
          <p className="font-['Poppins:Regular',sans-serif] text-[13px] sm:text-[14px] text-gray-500">
            Manage your professional information
          </p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#0362f2] text-white rounded-xl font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] hover:bg-[#0352d2] transition-colors"
          >
            <Edit2 className="w-4 h-4" />
            Edit Profile
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={handleCancel}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-600 rounded-xl font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#0362f2] text-white rounded-xl font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] hover:bg-[#0352d2] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-gray-100">
        <div className="flex flex-col sm:flex-row items-start gap-4 lg:gap-6">
          <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
            <ImageWithFallback
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name || "Doctor")}&background=0362f2&color=fff&size=128`}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 w-full">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="font-['Poppins:SemiBold',sans-serif] text-[20px] lg:text-[24px] text-[#171717] mb-1">
                  {profile.name || "Doctor"}
                </h2>
                <p className="font-['Poppins:Medium',sans-serif] text-[14px] lg:text-[15px] text-[#0362f2] mb-2">
                  {profile.specialty || "Specialty not specified"}
                </p>
                {profile.licenseNumber && (
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-gray-400" />
                    <span className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-500">
                      License: {profile.licenseNumber}
                    </span>
                  </div>
                )}
              </div>
              {profile.consultationFee && (
                <div className="text-right">
                  <p className="font-['Poppins:SemiBold',sans-serif] text-[20px] lg:text-[24px] text-[#0362f2]">
                    {profile.consultationFee}
                  </p>
                  <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500">
                    per consultation
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 font-['Poppins:Medium',sans-serif] text-[12px] lg:text-[13px] text-gray-500 mb-2">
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
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] focus:outline-none focus:border-[#0362f2]"
                  />
                ) : (
                  <p className="font-['Poppins:Regular',sans-serif] text-[14px] lg:text-[15px] text-[#171717]">
                    {profile.email || "Not provided"}
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-center gap-2 font-['Poppins:Medium',sans-serif] text-[12px] lg:text-[13px] text-gray-500 mb-2">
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
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] focus:outline-none focus:border-[#0362f2]"
                  />
                ) : (
                  <p className="font-['Poppins:Regular',sans-serif] text-[14px] lg:text-[15px] text-[#171717]">
                    {profile.phone || "Not provided"}
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-center gap-2 font-['Poppins:Medium',sans-serif] text-[12px] lg:text-[13px] text-gray-500 mb-2">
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
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] focus:outline-none focus:border-[#0362f2]"
                  />
                ) : (
                  <p className="font-['Poppins:Regular',sans-serif] text-[14px] lg:text-[15px] text-[#171717]">
                    {profile.dateOfBirth
                      ? new Date(profile.dateOfBirth).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )
                      : "Not provided"}
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-center gap-2 font-['Poppins:Medium',sans-serif] text-[12px] lg:text-[13px] text-gray-500 mb-2">
                  <Briefcase className="w-4 h-4" />
                  Experience
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile.experience}
                    onChange={(e) =>
                      setEditedProfile({
                        ...editedProfile,
                        experience: e.target.value,
                      })
                    }
                    placeholder="e.g., 12 years"
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] focus:outline-none focus:border-[#0362f2]"
                  />
                ) : (
                  <p className="font-['Poppins:Regular',sans-serif] text-[14px] lg:text-[15px] text-[#171717]">
                    {profile.experience || "Not specified"}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="flex items-center gap-2 font-['Poppins:Medium',sans-serif] text-[12px] lg:text-[13px] text-gray-500 mb-2">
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
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] focus:outline-none focus:border-[#0362f2]"
                  />
                ) : (
                  <p className="font-['Poppins:Regular',sans-serif] text-[14px] lg:text-[15px] text-[#171717]">
                    {profile.address || "Not provided"}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Professional Information */}
      <div className="bg-white rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-gray-100">
        <h2 className="font-['Poppins:SemiBold',sans-serif] text-[18px] lg:text-[20px] text-[#171717] mb-4">
          Professional Information
        </h2>

        {/* About */}
        <div className="mb-6">
          <label className="font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] text-gray-500 mb-2 block">
            About
          </label>
          {isEditing ? (
            <textarea
              value={editedProfile.about}
              onChange={(e) =>
                setEditedProfile({ ...editedProfile, about: e.target.value })
              }
              rows={4}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] focus:outline-none focus:border-[#0362f2] resize-none"
            />
          ) : (
            <p className="font-['Poppins:Regular',sans-serif] text-[14px] lg:text-[15px] text-gray-600 leading-relaxed">
              {profile.about || "No information provided"}
            </p>
          )}
        </div>

        {/* Specialty & Fee */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] text-gray-500 mb-2 block">
              Specialty
            </label>
            {isEditing ? (
              <input
                type="text"
                value={editedProfile.specialty}
                onChange={(e) =>
                  setEditedProfile({
                    ...editedProfile,
                    specialty: e.target.value,
                  })
                }
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] focus:outline-none focus:border-[#0362f2]"
              />
            ) : (
              <p className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-[#171717]">
                {profile.specialty || "Not specified"}
              </p>
            )}
          </div>

          <div>
            <label className="font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] text-gray-500 mb-2 block">
              Consultation Fee
            </label>
            {isEditing ? (
              <input
                type="text"
                value={editedProfile.consultationFee}
                onChange={(e) =>
                  setEditedProfile({
                    ...editedProfile,
                    consultationFee: e.target.value,
                  })
                }
                placeholder="$150"
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] focus:outline-none focus:border-[#0362f2]"
              />
            ) : (
              <p className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-[#171717]">
                {profile.consultationFee || "Not specified"}
              </p>
            )}
          </div>
        </div>

        {/* Education */}
        {profile.education && profile.education.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap className="w-5 h-5 text-[#0362f2]" />
              <h3 className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-[#171717]">
                Education
              </h3>
            </div>
            <div className="space-y-2">
              {profile.education.map((edu, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2.5 bg-blue-50 border border-blue-100 rounded-lg"
                >
                  <div className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0"></div>
                  <p className="font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] text-[#171717]">
                    {edu}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {profile.certifications && profile.certifications.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-5 h-5 text-[#0362f2]" />
              <h3 className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-[#171717]">
                Certifications
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {profile.certifications.map((cert, index) => (
                <div
                  key={index}
                  className="px-4 py-2 bg-green-50 border border-green-200 rounded-lg"
                >
                  <p className="font-['Poppins:Medium',sans-serif] text-[12px] lg:text-[13px] text-green-700">
                    {cert}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
