import { useState } from "react";
import { toast } from "react-toastify";
import patientService from "../services/api/patientService";
import doctorService from "../services/api/doctorService";
import { useAuth } from "../contexts/AuthContext";

const useAccessApi = () => {
  const { login } = useAuth();
  const [errMessage, setErrMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [patientData, setPatientData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    age: "",
    gender: "",
  });

  const [doctorData, setDoctorData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    specialization: "",
    experience: "",
    availableDays: [],
    availableTime: {
      start: "",
      end: "",
    },
    location: "",
    hospital: {
      name: "",
      address: "",
      phone: "",
      email: "",
    },
  });

  // Patient Login
  const patientLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrMessage("");

    try {
      const data = await patientService.login(
        patientData.email,
        patientData.password
      );

      // Use auth context login
      login(data.patient, "patient", data.token);
    } catch (err) {
      const errorMsg = getErrorMessage(err);
      setErrMessage(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  // Patient Signup
  const patientSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrMessage("");

    if (patientData.password !== patientData.confirmPassword) {
      const msg = "Passwords do not match.";
      setErrMessage(msg);
      toast.error(msg);
      setIsLoading(false);
      return;
    }

    const dataToSend = {
      ...patientData,
      name: `${patientData.firstName || ""} ${patientData.lastName || ""}`.trim(),
    };

    delete dataToSend.firstName;
    delete dataToSend.lastName;
    delete dataToSend.confirmPassword;

    try {
      const data = await patientService.createPatient(dataToSend);

      // Use auth context login
      login(data.patient, "patient", data.token);
      toast.success("Account created successfully!");
    } catch (err) {
      const errorMsg = getErrorMessage(err);
      setErrMessage(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  // Doctor Login
  const doctorLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrMessage("");

    try {
      const data = await doctorService.login(
        doctorData.email,
        doctorData.password
      );

      // Use auth context login
      login(data.doctor, "doctor", data.token);
    } catch (err) {
      const errorMsg = getErrorMessage(err);
      setErrMessage(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  // Doctor Signup
  const doctorSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrMessage("");

    if (doctorData.password !== doctorData.confirmPassword) {
      const msg = "Passwords do not match.";
      setErrMessage(msg);
      toast.error(msg);
      setIsLoading(false);
      return;
    }

    const dataToSend = {
      ...doctorData,
      name: `Dr. ${doctorData.firstName || ""} ${doctorData.lastName || ""}`.trim(),
      availableTimeStart: doctorData.availableTime.start,
      availableTimeEnd: doctorData.availableTime.end,
    };

    delete dataToSend.firstName;
    delete dataToSend.lastName;
    delete dataToSend.confirmPassword;
    delete dataToSend.availableTime;

    try {
      const data = await doctorService.createDoctor(dataToSend);

      // Use auth context login
      login(data.doctor, "doctor", data.token);
      toast.success("Doctor account created successfully!");
    } catch (err) {
      const errorMsg = getErrorMessage(err);
      setErrMessage(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function to extract error message
  const getErrorMessage = (err) => {
    if (err.response) {
      const status = err.response.status;
      const message = err.response.data?.message || err.response.data?.error;

      if (message) return message;

      if (status === 400) return "Incorrect email or password";
      if (status === 404) return "User not found";
      if (status === 401) return "Invalid password";
      if (status === 409) return "Email already in use";
      return "Something went wrong. Try again.";
    } else if (err.request) {
      return "No response from server. Check your network.";
    } else {
      return err.message || "An unexpected error occurred.";
    }
  };

  return {
    patientData,
    setPatientData,
    patientLogin,
    patientSignup,
    doctorData,
    setDoctorData,
    doctorLogin,
    doctorSignup,
    errMessage,
    setErrMessage,
    isLoading,
  };
};

export default useAccessApi;
