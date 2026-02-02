import axios from "axios";
import React, { useState } from "react";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";

const useAccessApi = () => {
  const API_URL = import.meta.env.VITE_HEALTHBRIDGE_API;
  const navigate = useNavigate();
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
  // eslint-disable-next-line no-unused-vars
  const [cookies, setCookie, removeCookie] = useCookies([
    "userId",
    "userName",
    "userEmail",
    "token",
  ]);
  const patientLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/api/patients/login`,
        { email: patientData.email, password: patientData.password },
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        },
      );
      const data = response.data;
      if (response.status === 200) {
        setErrMessage("");
        setCookie("authStatus", "loggedIn", { path: "/" });
        setCookie("auth_role", "patient", { path: "/" });
        setCookie("userId", data.patient.id, { path: "/" });
        setCookie("userName", data.patient.name, { path: "/" });
        setCookie("userEmail", data.patient.email, { path: "/" });
        setCookie("token", data.token, { path: "/" });

        navigate("/dashboard?tab=patient");
      }
    } catch (err) {
      if (err.response) {
        if (err.response.status === 400) {
          setErrMessage("Incorrect email or password");
        } else if (err.response.status === 404) {
          setErrMessage("User not found");
        } else if (err.response.status === 401) {
          setErrMessage("Invalid password");
        } else {
          setErrMessage("Something went wrong. Try again.");
        }
      } else if (err.request) {
        setErrMessage("No response from server. Check your network.");
      } else {
        setErrMessage("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const patientSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (patientData.password !== patientData.confirmPassword) {
      setErrMessage("Passwords do not match.");
      return;
    }

    const dataToSend = {
      ...patientData,
      name: `${patientData.firstName || ""} ${
        patientData.lastName || ""
      }`.trim(),
    };

    delete dataToSend.firstName;
    delete dataToSend.lastName;
    delete dataToSend.confirmPassword;

    try {
      const response = await axios.post(
        `${API_URL}/api/patients/create`,
        dataToSend,
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        },
      );
      const data = response.data;
      if (response.status === 200 || response.status === 201) {
        setErrMessage("");
        setCookie("authStatus", "loggedIn", { path: "/" });
        setCookie("auth_role", "patient", { path: "/" });
        setCookie("userId", data.patient.id, { path: "/" });
        setCookie("userName", data.patient.name, { path: "/" });
        setCookie("userEmail", data.patient.email, { path: "/" });
        setCookie("token", data.token, { path: "/" });
        navigate("/dashboard?tab=patient");
      }
    } catch (err) {
      if (err.response) {
        if (err.response.status === 400) {
          setErrMessage("Please fill all the fields correctly.");
        } else if (err.response.status === 409 || err.response.status === 500) {
          setErrMessage("Email already in use.");
        } else {
          setErrMessage("Something went wrong. Try again.");
        }
      } else if (err.request) {
        setErrMessage("No response from server. Check your internet.");
      } else {
        setErrMessage("Unexpected error: " + err.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const doctorLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/api/doctors/login`,
        { email: doctorData.email, password: doctorData.password },
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        },
      );
      const data = response.data;
      if (response.status === 200) {
        setErrMessage("");
        setCookie("authStatus", "loggedIn", { path: "/" });
        setCookie("auth_role", "doctor", { path: "/" });
        setCookie("userId", data.doctor.id, { path: "/" });
        setCookie("userName", data.doctor.name, { path: "/" });
        setCookie("userEmail", data.doctor.email, { path: "/" });
        setCookie("token", data.token, { path: "/" });
        navigate("/dashboard?tab=doctor");
      }
    } catch (err) {
      if (err.response) {
        if (err.response.status === 400) {
          setErrMessage("Incorrect email or password");
        } else if (err.response.status === 404) {
          setErrMessage("User not found");
        } else if (err.response.status === 401) {
          setErrMessage("Invalid password");
        } else {
          setErrMessage("Something went wrong. Try again.");
        }
      } else if (err.request) {
        setErrMessage("No response from server. Check your network.");
      } else {
        setErrMessage("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const doctorSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    if (doctorData.password !== doctorData.confirmPassword) {
      setErrMessage("Passwords do not match.");
      return;
    }

    const dataToSend = {
      ...doctorData,
      name: `Dr. ${doctorData.firstName || ""} ${
        doctorData.lastName || ""
      }`.trim(),
    };

    delete dataToSend.firstName;
    delete dataToSend.lastName;
    delete dataToSend.confirmPassword;

    try {
      const response = await axios.post(
        `${API_URL}/api/doctors/create`,
        dataToSend,
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        },
      );
      const data = response.data;
      if (response.status === 200 || response.status === 201) {
        setErrMessage("");
        setCookie("authStatus", "loggedIn", { path: "/" });
        setCookie("auth_role", "doctor", { path: "/" });
        setCookie("userId", data.doctor.id, { path: "/" });
        setCookie("userName", data.doctor.name, { path: "/" });
        setCookie("userEmail", data.doctor.email, { path: "/" });
        setCookie("token", data.token, { path: "/" });
        navigate("/dashboard?tab=doctor");
      }
    } catch (err) {
      if (err.response) {
        if (err.response.status === 400) {
          setErrMessage("Please fill all the fields correctly.");
        } else if (err.response.status === 409 || err.response.status === 500) {
          setErrMessage("Email already in use.");
        } else {
          setErrMessage("Something went wrong. Try again.");
        }
      } else if (err.request) {
        setErrMessage("No response from server. Check your internet.");
      } else {
        setErrMessage("Unexpected error: " + err.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return {
    patientData,
    setPatientData,
    patientLogin,
    errMessage,
    setErrMessage,
    patientSignup,
    doctorData,
    setDoctorData,
    doctorLogin,
    doctorSignup,
    isLoading,
  };
};

export default useAccessApi;
