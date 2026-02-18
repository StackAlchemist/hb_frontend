import axiosInstance from "./axiosInstance";

const patientService = {
  createPatient: async (patientData) => {
    console.log("📞 patientService.createPatient called with:", patientData);
    try {
      const response = await axiosInstance.post(
        "/api/patients/create",
        patientData,
      );
      console.log("✅ createPatient response:", response.data);
      return response.data;
    } catch (error) {
      console.error(
        "❌ createPatient error:",
        error.response?.data || error.message,
      );
      throw error;
    }
  },

  login: async (email, password) => {
    console.log("📞 patientService.login called with:", { email });
    try {
      const response = await axiosInstance.post("/api/patients/login", {
        email,
        password,
      });
      console.log("✅ login response:", response.data);
      return response.data;
    } catch (error) {
      console.error("❌ login error:", error.response?.data || error.message);
      throw error;
    }
  },

  getAppointments: async (
    userId,
    { useCache = true, getCachedData, setCachedData } = {},
  ) => {
    console.log("📞 patientService.getAppointments called");
    console.log("- userId:", userId);
    console.log("- useCache:", useCache);

    if (useCache && getCachedData) {
      const cached = getCachedData("appointments");
      if (cached) {
        console.log("✅ Returning cached appointments");
        return cached;
      }
    }

    try {
      const response = await axiosInstance.get(
        "/api/patients/get-appointments",
        {
          params: { userId },
        },
      );
      console.log("✅ getAppointments response:", response.data);

      if (setCachedData) {
        setCachedData("appointments", response.data);
      }

      return response.data;
    } catch (error) {
      console.error(
        "❌ getAppointments error (with params):",
        error.response?.data || error.message,
      );

      try {
        console.log("⚠️ Retrying with request body...");
        const response = await axiosInstance.request({
          method: "GET",
          url: "/api/patients/get-appointments",
          data: { userId },
        });
        console.log("✅ getAppointments response (with body):", response.data);

        if (setCachedData) {
          setCachedData("appointments", response.data);
        }

        return response.data;
      } catch (bodyError) {
        console.error(
          "❌ getAppointments error (with body):",
          bodyError.response?.data || bodyError.message,
        );
        throw bodyError;
      }
    }
  },

  bookAppointment: async (appointmentData, { invalidateCache } = {}) => {
    console.log(
      "📞 patientService.bookAppointment called with:",
      appointmentData,
    );

    const requiredFields = [
      "doctorId",
      "userId",
      "complaint",
      "appointmentDate",
      "appointmentTime",
    ];
    const missingFields = requiredFields.filter(
      (field) => !appointmentData[field],
    );

    if (missingFields.length > 0) {
      const error = new Error(
        `Missing required fields: ${missingFields.join(", ")}`,
      );
      console.error("❌ Validation error:", error.message);
      throw error;
    }

    try {
      const response = await axiosInstance.post(
        "/api/patients/book-appointment",
        appointmentData,
      );
      console.log("✅ bookAppointment response:", response.data);

      if (invalidateCache) {
        invalidateCache("appointments");
      }

      return response.data;
    } catch (error) {
      console.error("❌ bookAppointment error:", {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });

      if (error.response?.status === 400) {
        throw new Error(
          error.response?.data?.message ||
            "Invalid appointment data. Please check all fields.",
        );
      } else if (error.response?.status === 401) {
        throw new Error("Session expired. Please login again.");
      } else if (error.response?.status === 404) {
        throw new Error("Doctor not found or endpoint unavailable.");
      } else if (error.response?.status === 409) {
        throw new Error(
          "Time slot already booked. Please choose another time.",
        );
      } else {
        throw error;
      }
    }
  },

  cancelAppointment: async (
    patientId,
    doctorId,
    appointmentId,
    { invalidateCache } = {},
  ) => {
    console.log("📞 patientService.cancelAppointment called with:", {
      patientId,
      doctorId,
      appointmentId,
    });

    try {
      const response = await axiosInstance.post(
        "/api/patients/cancel-appointment",
        { patientId, doctorId, appointmentId },
      );
      console.log("✅ cancelAppointment response:", response.data);

      if (invalidateCache) {
        invalidateCache("appointments");
      }

      return response.data;
    } catch (error) {
      console.error(
        "❌ cancelAppointment error:",
        error.response?.data || error.message,
      );
      throw error;
    }
  },

  listDoctors: async ({
    useCache = true,
    getCachedData,
    setCachedData,
  } = {}) => {
    console.log("📞 patientService.listDoctors called");

    if (useCache && getCachedData) {
      const cached = getCachedData("doctors");
      if (cached) {
        console.log("✅ Returning cached doctors list");
        return cached;
      }
    }

    try {
      const response = await axiosInstance.get("/api/patients/list-doctors");
      console.log("✅ listDoctors response:", response.data);

      if (setCachedData) {
        setCachedData("doctors", response.data);
      }

      return response.data;
    } catch (error) {
      console.error(
        "❌ listDoctors error:",
        error.response?.data || error.message,
      );
      throw error;
    }
  },

  getDoctor: async (doctorId) => {
    console.log("📞 patientService.getDoctor called - doctorId:", doctorId);

    try {
      const response = await axiosInstance.get("/api/patients/getDoctor", {
        params: { doctorId },
      });
      console.log("✅ getDoctor response:", response.data);
      return response.data;
    } catch (error) {
      console.error(
        "❌ getDoctor error (with params):",
        error.response?.data || error.message,
      );

      try {
        console.log("⚠️ Retrying with request body...");
        const response = await axiosInstance.request({
          method: "GET",
          url: "/api/patients/getDoctor",
          data: { doctorId },
        });
        console.log("✅ getDoctor response (with body):", response.data);
        return response.data;
      } catch (bodyError) {
        console.error(
          "❌ getDoctor error (with body):",
          bodyError.response?.data || bodyError.message,
        );
        throw bodyError;
      }
    }
  },

  updateBiodata: async (patientId, biodata, { invalidateCache } = {}) => {
    console.log("📞 patientService.updateBiodata called with:", {
      patientId,
      biodata,
    });

    try {
      const response = await axiosInstance.post(
        "/api/patients/update-biodata",
        { patientId, biodata },
      );
      console.log("✅ updateBiodata response:", response.data);

      if (invalidateCache) {
        invalidateCache("biodata");
      }

      return response.data;
    } catch (error) {
      console.error(
        "❌ updateBiodata error:",
        error.response?.data || error.message,
      );

      if (error.response?.status === 401 || error.response?.status === 403) {
        throw new Error("Authentication required. Please login again.");
      }

      throw error;
    }
  },

  getBiodata: async (
    patientId,
    { useCache = true, getCachedData, setCachedData } = {},
  ) => {
    console.log("📞 patientService.getBiodata called");
    console.log("- patientId:", patientId);
    console.log("- useCache:", useCache);

    if (useCache && getCachedData) {
      const cached = getCachedData("biodata");
      if (cached) {
        console.log("✅ Returning cached biodata");
        return cached;
      }
    }

    try {
      const response = await axiosInstance.get("/api/patients/biodata", {
        params: { patientId },
      });
      console.log("✅ getBiodata response:", response.data);

      if (setCachedData) {
        setCachedData("biodata", response.data);
      }

      return response.data;
    } catch (error) {
      console.error(
        "❌ getBiodata error (with params):",
        error.response?.data || error.message,
      );

      try {
        console.log("⚠️ Retrying with request body...");
        const response = await axiosInstance.request({
          method: "GET",
          url: "/api/patients/biodata",
          data: { patientId },
        });
        console.log("✅ getBiodata response (with body):", response.data);

        if (setCachedData) {
          setCachedData("biodata", response.data);
        }

        return response.data;
      } catch (bodyError) {
        console.error(
          "❌ getBiodata error (with body):",
          bodyError.response?.data || bodyError.message,
        );
        throw bodyError;
      }
    }
  },
};

export default patientService;
