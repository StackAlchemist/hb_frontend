import axiosInstance from "./axiosInstance";

const doctorService = {
  // Create new doctor account
  createDoctor: async (doctorData) => {
    const response = await axiosInstance.post(
      "/api/doctors/create",
      doctorData,
    );
    return response.data;
  },

  // Doctor login
  login: async (email, password) => {
    const response = await axiosInstance.post("/api/doctors/login", {
      email,
      password,
    });
    return response.data;
  },

  // Search for doctors
  searchDoctors: async (query) => {
    const response = await axiosInstance.post(
      `/api/doctors/search?query=${query}`,
    );
    return response.data;
  },

  // Cancel appointment (doctor side)
  cancelAppointment: async (doctorId, appointmentId) => {
    const response = await axiosInstance.post(
      "/api/doctors/cancel-appointment",
      {
        doctorId,
        appointmentId,
      },
    );
    return response.data;
  },

  // Accept appointment (you'll need to add this endpoint to backend)
  acceptAppointment: async (doctorId, appointmentId) => {
    const response = await axiosInstance.post(
      "/api/doctors/accept-appointment",
      {
        doctorId,
        appointmentId,
      },
    );
    return response.data;
  },

  // Get doctor appointments
  getAppointments: async (doctorId) => {
    const response = await axiosInstance.get("/api/doctors/get-appointments", {
      data: { doctorId },
    });
    return response.data;
  },

  // Get doctor profile
  getProfile: async (doctorId) => {
    const response = await axiosInstance.get("/api/doctors/profile", {
      data: { doctorId },
    });
    return response.data;
  },

  // Update doctor profile
  updateProfile: async (doctorId, profileData) => {
    const response = await axiosInstance.put("/api/doctors/profile", {
      doctorId,
      ...profileData,
    });
    return response.data;
  },
};

export default doctorService;
