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
} from "lucide-react";
import { useState } from "react";

const ImageWithFallback = ({ src, alt, className }) => {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center`}
      >
        <span className="text-blue-600 font-semibold text-lg">
          {alt.charAt(0)}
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
  name: "Dr. Alexandra Boje",
  email: "dr.alexandra.boje@medicenter.com",
  phone: "+1 (555) 789-0123",
  address: "456 Medical Plaza, New York, NY 10002",
  dateOfBirth: "1985-03-20",
  specialty: "Orthopedic Surgeon",
  licenseNumber: "MD-123456",
  experience: "12 years",
  education: [
    "MD - Harvard Medical School (2010)",
    "Residency - Johns Hopkins Hospital (2014)",
  ],
  certifications: [
    "Board Certified - Orthopedic Surgery",
    "Advanced Arthroscopic Surgery",
  ],
  about:
    "Dr. Alexandra Boje is a highly skilled orthopedic surgeon specializing in sports medicine and joint replacement. With over 12 years of experience, she is dedicated to providing exceptional care and helping patients regain mobility and quality of life.",
  consultationFee: "$150",
};

export function DoctorProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(initialProfile);
  const [editedProfile, setEditedProfile] = useState(initialProfile);

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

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
              className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-600 rounded-xl font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] hover:bg-gray-50 transition-colors"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#0362f2] text-white rounded-xl font-['Poppins:Medium',sans-serif] text-[13px] lg:text-[14px] hover:bg-[#0352d2] transition-colors"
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
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop"
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 w-full">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="font-['Poppins:SemiBold',sans-serif] text-[20px] lg:text-[24px] text-[#171717] mb-1">
                  {profile.name}
                </h2>
                <p className="font-['Poppins:Medium',sans-serif] text-[14px] lg:text-[15px] text-[#0362f2] mb-2">
                  {profile.specialty}
                </p>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-gray-400" />
                  <span className="font-['Poppins:Regular',sans-serif] text-[12px] lg:text-[13px] text-gray-500">
                    License: {profile.licenseNumber}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-['Poppins:SemiBold',sans-serif] text-[20px] lg:text-[24px] text-[#0362f2]">
                  {profile.consultationFee}
                </p>
                <p className="font-['Poppins:Regular',sans-serif] text-[11px] lg:text-[12px] text-gray-500">
                  per consultation
                </p>
              </div>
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
                    {profile.email}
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
                    {profile.phone}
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
                    {new Date(profile.dateOfBirth).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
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
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] focus:outline-none focus:border-[#0362f2]"
                  />
                ) : (
                  <p className="font-['Poppins:Regular',sans-serif] text-[14px] lg:text-[15px] text-[#171717]">
                    {profile.experience}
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
                    {profile.address}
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
              {profile.about}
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
                {profile.specialty}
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
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg font-['Poppins:Regular',sans-serif] text-[13px] lg:text-[14px] focus:outline-none focus:border-[#0362f2]"
              />
            ) : (
              <p className="font-['Poppins:SemiBold',sans-serif] text-[15px] lg:text-[16px] text-[#171717]">
                {profile.consultationFee}
              </p>
            )}
          </div>
        </div>

        {/* Education */}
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

        {/* Certifications */}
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
      </div>
    </div>
  );
}
