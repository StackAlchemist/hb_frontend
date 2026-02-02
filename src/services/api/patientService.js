import axiosInstance from "./axiosInstance";

const patientService = {
  // Create new patient account
  createPatient: async (patientData) => {
    const response = await axiosInstance.post("/api/patients/create", patientData);
    return response.data;
  },

  // Patient login
  login: async (email, password) => {
    const response = await axiosInstance.post("/api/patients/login", {
      email,
      password,
    });
    return response.data;
  },

  // Get patient appointments
  getAppointments: async (userId) => {
    const response = await axiosInstance.get("/api/patients/get-appointments", {
      data: { userId },
    });
    return response.data;
  },

  // Book appointment
  bookAppointment: async (appointmentData) => {
    const response = await axiosInstance.post(
      "/api/patients/book-appointment",
      appointmentData
    );
    return response.data;
  },

  // Cancel appointment
  cancelAppointment: async (patientId, doctorId, appointmentId) => {
    const response = await axiosInstance.post("/api/patients/cancel-appointment", {
      patientId,
      doctorId,
      appointmentId,
    });
    return response.data;
  },

  // Get list of doctors
  listDoctors: async () => {
    const response = await axiosInstance.get("/api/patients/list-doctors");
    return response.data;
  },

  // Get single doctor details
  getDoctor: async (doctorId) => {
    const response = await axiosInstance.get("/api/patients/getDoctor", {
      data: { doctorId },
    });
    return response.data;
  },

  // Update patient biodata
  updateBiodata: async (patientId, biodata) => {
    const response = await axiosInstance.post("/api/patients/update-biodata", {
      patientId,
      biodata,
    });
    return response.data;
  },
};

export default patientService;
