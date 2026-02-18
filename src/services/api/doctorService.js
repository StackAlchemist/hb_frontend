/* eslint-disable no-unused-vars */
import axiosInstance from "./axiosInstance";

const doctorService = {
  // Create a new doctor account
  createDoctor: async (doctorData) => {
    console.log(" doctorService.createDoctor called with:", doctorData);
    try {
      const response = await axiosInstance.post(
        "/api/doctors/create",
        doctorData,
      );
      console.log("âœ… createDoctor response:", response.data);

      // Store doctor data in localStorage after successful creation
      if (response.data && response.data.doctor) {
        localStorage.setItem(
          "doctorData",
          JSON.stringify(response.data.doctor),
        );
      } else if (response.data && response.data.token) {
        localStorage.setItem("doctorData", JSON.stringify(response.data));
      }

      return response.data;
    } catch (error) {
      console.error(
        " createDoctor error:",
        error.response?.data || error.message,
      );
      throw error;
    }
  },

  // Doctor login
  login: async (email, password) => {
    console.log(" doctorService.login called with:", { email });
    try {
      const response = await axiosInstance.post("/api/doctors/login", {
        email,
        password,
      });
      console.log(" login response:", response.data);

      // Store doctor data in localStorage after successful login
      if (response.data && response.data.doctor) {
        localStorage.setItem(
          "doctorData",
          JSON.stringify(response.data.doctor),
        );
      } else if (response.data && response.data.token) {
        // If response structure is different, adjust accordingly
        localStorage.setItem("doctorData", JSON.stringify(response.data));
      }

      return response.data;
    } catch (error) {
      console.error(" login error:", error.response?.data || error.message);
      throw error;
    }
  },

  // Search for doctors
  searchDoctors: async (query) => {
    console.log(" doctorService.searchDoctors called - query:", query);

    try {
      const response = await axiosInstance.post(
        `/api/doctors/search?query=${query}`,
      );
      console.log("âœ… searchDoctors response:", response.data);
      return response.data;
    } catch (error) {
      console.error(
        " searchDoctors error:",
        error.response?.data || error.message,
      );
      throw error;
    }
  },

  // Cancel an appointment (doctor-initiated)
  cancelAppointment: async (doctorId, appointmentId) => {
    console.log(" doctorService.cancelAppointment called:", {
      doctorId,
      appointmentId,
    });

    try {
      const response = await axiosInstance.post(
        "/api/doctors/cancel-appointment",
        {
          doctorId,
          appointmentId,
        },
      );
      console.log(" cancelAppointment response:", response.data);
      return response.data;
    } catch (error) {
      console.error(
        " cancelAppointment error:",
        error.response?.data || error.message,
      );
      throw error;
    }
  },

  // Get doctor's appointments
  getAppointments: async (doctorId) => {
    try {
      const response = await axiosInstance.get("/api/doctors/details", {
        params: { doctorId },
      });

      const appointments = response.data?.doctor?.appointments || [];

      return { appointments };
    } catch (error) {
      console.error(
        "getAppointments error:",
        error.response?.data || error.message,
      );
      const doctorData = JSON.parse(localStorage.getItem("doctorData") || "{}");
      return {
        appointments: doctorData?.appointments || [],
      };
    }
  },

  // Get doctor profile (from localStorage or patient endpoint)
  getDoctorProfile: async (doctorId) => {
    try {
      const response = await axiosInstance.get("/api/doctors/details", {
        params: { doctorId },
      });
      if (response.data && response.data.doctor) {
        localStorage.setItem(
          "doctorData",
          JSON.stringify(response.data.doctor),
        );
        return response.data;
      }
      return { doctor: null };
    } catch (error) {
      const doctorData = JSON.parse(localStorage.getItem("doctorData") || "{}");
      return { doctor: doctorData };
    }
  },

  // Approve an appointment
  approveAppointment: async (doctorId, appointmentId) => {
    console.log("doctorService.approveAppointment called:", {
      doctorId,
      appointmentId,
    });

    try {
      const response = await axiosInstance.post(
        `/api/doctors/approve-appointment/${doctorId}/${appointmentId}`,
        {
          doctorId,
        },
      );
      console.log(" approveAppointment response:", response.data);

      // Update local appointments cache
      await doctorService.updateLocalAppointments(doctorId);

      return response.data;
    } catch (error) {
      console.error(
        " approveAppointment error:",
        error.response?.data || error.message,
      );
      throw error;
    }
  },

  // Alias for approveAppointment
  acceptAppointment: async (doctorId, appointmentId) => {
    return doctorService.approveAppointment(doctorId, appointmentId);
  },

  // Reject/Decline an appointment
  rejectAppointment: async (doctorId, appointmentId, reason) => {
    console.log(" doctorService.rejectAppointment called:", {
      doctorId,
      appointmentId,
      reason,
    });

    try {
      // Note: You might need to create this endpoint on your backend
      const response = await axiosInstance.post(
        `/api/doctors/reject-appointment/${doctorId}/${appointmentId}`,
        {
          doctorId,
          reason,
        },
      );
      console.log("rejectAppointment response:", response.data);

      // Update local appointments cache
      await doctorService.updateLocalAppointments(doctorId);

      return response.data;
    } catch (error) {
      console.error(
        " rejectAppointment error:",
        error.response?.data || error.message,
      );
      throw error;
    }
  },

  // Update doctor profile
  updateProfile: async (doctorId, profileData) => {
    console.log(" doctorService.updateProfile called:", {
      doctorId,
      profileData,
    });

    try {
      // Note: You might need to create this endpoint on your backend
      const response = await axiosInstance.put(
        `/api/doctors/${doctorId}`,
        profileData,
      );
      console.log("âœ… updateProfile response:", response.data);

      // Update localStorage with new profile data
      if (response.data && response.data.doctor) {
        localStorage.setItem(
          "doctorData",
          JSON.stringify(response.data.doctor),
        );
      }

      return response.data;
    } catch (error) {
      console.error(
        " updateProfile error:",
        error.response?.data || error.message,
      );
      throw error;
    }
  },

  // Get doctor's schedule/availability
  getSchedule: async (doctorId) => {
    console.log(" doctorService.getSchedule called for doctor:", doctorId);

    try {
      // Note: You might need to create this endpoint on your backend
      const response = await axiosInstance.get("/api/doctors/schedule", {
        params: { doctorId },
      });
      console.log(" getSchedule response:", response.data);
      return response.data;
    } catch (error) {
      console.error(
        " getSchedule error:",
        error.response?.data || error.message,
      );

      // Fallback to doctor data from localStorage
      const doctorData = JSON.parse(localStorage.getItem("doctorData") || "{}");
      return {
        success: true,
        availableDays: doctorData?.availableDays || [],
        availableTimeStart: doctorData?.availableTimeStart || "09:00",
        availableTimeEnd: doctorData?.availableTimeEnd || "17:00",
        schedule: [],
      };
    }
  },

  // Update doctor's schedule
  updateSchedule: async (doctorId, scheduleData) => {
    console.log(" doctorService.updateSchedule called:", {
      doctorId,
      scheduleData,
    });

    try {
      // Note: You might need to create this endpoint on your backend
      const response = await axiosInstance.put(
        `/api/doctors/${doctorId}/schedule`,
        scheduleData,
      );
      console.log(" updateSchedule response:", response.data);

      // Update localStorage with new schedule data
      const doctorData = JSON.parse(localStorage.getItem("doctorData") || "{}");
      const updatedDoctor = {
        ...doctorData,
        ...scheduleData,
      };
      localStorage.setItem("doctorData", JSON.stringify(updatedDoctor));

      return response.data;
    } catch (error) {
      console.error(
        "updateSchedule error:",
        error.response?.data || error.message,
      );
      throw error;
    }
  },

  // Get doctor's statistics
  getStats: async (doctorId) => {
    console.log("doctorService.getStats called for doctor:", doctorId);

    try {
      // Note: You might need to create this endpoint on your backend
      const response = await axiosInstance.get("/api/doctors/stats", {
        params: { doctorId },
      });
      console.log("getStats response:", response.data);
      return response.data;
    } catch (error) {
      console.error("getStats error:", error.response?.data || error.message);

      // Calculate basic stats from appointments in localStorage
      const doctorData = JSON.parse(localStorage.getItem("doctorData") || "{}");
      const appointments = doctorData?.appointments || [];

      const totalPatients = appointments.length;
      const pendingRequests = appointments.filter(
        (a) => a.status === "pending" || a.appointmentStatus === "pending",
      ).length;
      const completedAppointments = appointments.filter(
        (a) => a.status === "completed" || a.appointmentStatus === "completed",
      ).length;

      return {
        success: true,
        stats: {
          totalPatients,
          pendingRequests,
          completedAppointments,
          experience: doctorData?.experience || 0,
        },
      };
    }
  },

  // Helper method to update local appointments cache
  updateLocalAppointments: async (doctorId) => {
    try {
      const response = await doctorService.getAppointments(doctorId);
      if (response && response.appointments) {
        const doctorData = JSON.parse(
          localStorage.getItem("doctorData") || "{}",
        );
        doctorData.appointments = response.appointments;
        localStorage.setItem("doctorData", JSON.stringify(doctorData));
      }
      return response;
    } catch (error) {
      console.error("Error updating local appointments:", error);
      return null;
    }
  },

  // Clear doctor data from localStorage (logout)
  logout: () => {
    console.log("doctorService.logout called");
    localStorage.removeItem("doctorData");
    // Note: You might also want to clear cookies here
    document.cookie.split(";").forEach((c) => {
      document.cookie = c
        .replace(/^ +/, "")
        .replace(/=.*/, "=; expires=" + new Date().toUTCString() + "; path=/");
    });
  },

  // Get doctor by ID (using patient endpoint as fallback)
  getDoctorById: async (doctorId) => {
    console.log(" doctorService.getDoctorById called - doctorId:", doctorId);

    try {
      // Try the patient endpoint
      const response = await axiosInstance.get("/api/doctors/details", {
        params: { doctorId },
      });
      console.log(" getDoctorById response:", response.data);

      // Cache it if it's the current doctor
      const currentDoctorId = JSON.parse(
        localStorage.getItem("doctorData") || "{}",
      )?._id;
      if (
        currentDoctorId === doctorId &&
        response.data &&
        response.data.doctor
      ) {
        localStorage.setItem(
          "doctorData",
          JSON.stringify(response.data.doctor),
        );
      }

      return response.data;
    } catch (error) {
      console.error(
        " getDoctorById error:",
        error.response?.data || error.message,
      );

      // Fallback to localStorage
      const doctorData = JSON.parse(localStorage.getItem("doctorData") || "{}");
      return { doctor: doctorData };
    }
  },
};

export default doctorService;
