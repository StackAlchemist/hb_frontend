/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import useAccessApi from "../../services/api/useAccessApi ";
import { loginBG, SecondaryLogo, doctor } from "../../assets/assets";
import Buttons from "../UI/Buttons";
import Input from "../UI/Input";

export const MainAccess = () => {
  const { AccessButton } = Buttons;
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") || "access";

  return (
    <div className="w-full min-h-screen flex flex-col-reverse lg:flex-row relative">
      {/* Left Side - Image Section (Background on mobile) */}
      <div
        className="w-full lg:w-1/2 absolute lg:relative inset-0 lg:h-screen bg-bright-blue flex justify-between items-center flex-col pt-6 sm:pt-8 lg:pt-8 opacity-20 lg:opacity-100"
        style={{
          backgroundImage: `url(${loginBG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="px-4 hidden lg:block">
          <SecondaryLogo className="text-white w-32 sm:w-40 lg:w-auto" />
        </div>
        <img
          src={doctor}
          alt="Doctor"
          className="max-h-[75%] sm:max-h-[80%] lg:max-h-[92%] object-cover hidden lg:block"
        />
      </div>

      {/* Right Side - Content Section */}
      <div className="w-full lg:w-1/2 min-h-screen lg:h-screen flex flex-col py-8 sm:py-10 lg:py-14 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-24 gap-6 sm:gap-8 relative z-10">
        <h1 className="text-base sm:text-lg lg:text-xl xl:text-[1.3rem] leading-relaxed">
          To help us tailor your experience and ensure you're accessing the
          right features, kindly choose the category that applies to you
        </h1>

        <div className="flex-1 flex flex-col justify-center lg:justify-between items-center border border-bright-blue rounded-xl p-4 sm:p-5 lg:p-6 gap-4 sm:gap-5 lg:gap-6 bg-white/95 lg:bg-transparent">
          <Link to="/access?tab=new patient" className="w-full">
            <AccessButton
              title={"I'm a New Patient"}
              text={
                "I want to create a new account so I can book appointments with specialists online and manage my health easily."
              }
            />
          </Link>

          <Link to="/access?tab=returning patient" className="w-full">
            <AccessButton
              title={"I'm a Returning Patient"}
              text={
                "I already have an account and would like to log in to book appointments or access my medical information."
              }
              blue
            />
          </Link>

          <Link to="/access?tab=new doctor" className="w-full">
            <AccessButton
              title={"I'm a New Doctor"}
              text={
                "I already have an account and would like to log in to manage my appointments, and connect with patients."
              }
            />
          </Link>

          <Link to="/access?tab=returning doctor" className="w-full">
            <AccessButton
              title={"I'm a Returning Doctor"}
              text={
                "I already have an account and would like to log in to manage my appointments, and connect with patients."
              }
              blue
            />
          </Link>
        </div>

        <h4 className="text-xs sm:text-sm text-center text-bright-blue">
          Your selection helps us guide you through the most relevant process.
        </h4>
      </div>
    </div>
  );
};

export const NewPatient = () => {
  const { BasicInput } = Input;
  const { BlueButton } = Buttons;
  const [phone, setPhone] = useState("+234");

  const { patientData, setPatientData, patientSignup, errMessage, isLoading } =
    useAccessApi();
  const handleFormChange = (e) => {
    const changeUpdate = {
      ...patientData,
      [e.target.name]: e.target.value,
    };
    setPatientData(changeUpdate);
  };

  const handleChange = (e) => {
    let value = e.target.value;

    if (!value.startsWith("+234")) {
      value = "+234" + value.replace(/^\+?234?/, "");
    }

    if (value.length > 14) {
      value = value.slice(0, 14);
    }

    setPhone(value);
    setPatientData({ ...patientData, phone: value });
  };
  return (
    <div className="p-8  flex flex-col items-center justify-center w-full h-full ">
      <h1 className="text-bright-blue text-xl mb-4">Create an account</h1>
      <form action="" className="w-full h-full pt-10 flex flex-col gap-6 ">
        <div className="flex gap-6">
          <BasicInput
            label={"First Name"}
            id={"firstName"}
            type={"text"}
            name={"firstName"}
            placeholder={"Enter your first name"}
            required
            onChange={handleFormChange}
          />
          <BasicInput
            label={"Last Name"}
            id={"lastName"}
            name={"lastName"}
            type={"text"}
            placeholder={"Enter your last name"}
            onChange={handleFormChange}
            required
          />
        </div>
        <BasicInput
          label={"Email"}
          id={"email"}
          name={"email"}
          type={"email"}
          onChange={handleFormChange}
          placeholder={"Enter your email"}
          required
        />
        <div className="flex gap-6">
          <BasicInput
            label="Phone Number"
            id="phoneNumber"
            name="phone"
            type="text"
            placeholder="Enter your phone number"
            value={phone}
            onChange={handleChange}
            pattern="^\+234\d{10}$"
            required
          />
          <BasicInput
            label={"Age"}
            id={"age"}
            name={"age"}
            type={"number"}
            onChange={handleFormChange}
            placeholder={"Enter your age"}
            required
          />

          <div className="w-full flex flex-col gap-3">
            <label className="text-xs" htmlFor="gender">
              Gender
            </label>
            <select
              id="gender"
              name="gender"
              required
              onChange={handleFormChange}
              className="w-full h-12 text-secondary-white rounded-xl px-4 text-xs border border-bright-blue/30 outline-none"
            >
              <option value="">Select your gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
        </div>
        <BasicInput
          label={"Address"}
          id={"address"}
          name={"address"}
          type={"text"}
          onChange={handleFormChange}
          placeholder={"Enter your address"}
          required
        />
        <div className="flex gap-6">
          <BasicInput
            label={"City"}
            id={"city"}
            name={"city"}
            onChange={handleFormChange}
            type={"text"}
            placeholder={"Enter your city"}
            required
          />
          <BasicInput
            label={"State"}
            onChange={handleFormChange}
            id={"state"}
            name={"state"}
            type={"text"}
            placeholder={"Enter your state"}
            required
          />
        </div>
        <BasicInput
          label={"Password"}
          id={"password"}
          name={"password"}
          onChange={handleFormChange}
          type={"password"}
          placeholder={"Enter your Password"}
          required
        />
        <BasicInput
          label={"Confirm Password"}
          id={"Confirmpassword"}
          onChange={handleFormChange}
          name={"confirmPassword"}
          type={"password"}
          placeholder={"Confirm your Password"}
          required
        />

        <p className="text-xs text-center text-red-600">{errMessage}</p>

        <div className="flex items-center justify-center">
          <BlueButton
            text="Create an account"
            onClick={patientSignup}
            isLoading={isLoading}
          />
        </div>
      </form>
    </div>
  );
};

export const ReturningAccount = () => {
  const { BasicInput } = Input;
  const { BlueButton } = Buttons;
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") || "access";
  const {
    patientData,
    setPatientData,
    patientLogin,
    errMessage,
    setDoctorData,
    doctorData,
    doctorLogin,
    isLoading,
  } = useAccessApi();
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (tab === "returning patient") {
      setPatientData({
        ...patientData,
        [name]: value,
      });
    } else {
      setDoctorData({
        ...doctorData,
        [name]: value,
      });
    }
  };

  return (
    <div className="p-8  flex flex-col items-center justify-center w-full h-full ">
      <h1 className="text-bright-blue text-xl mb-4">
        {tab === "returning patient" ? "Patient Login" : "Doctor Login"}
      </h1>
      <form action="" className="w-full h-full pt-10 flex flex-col gap-6 ">
        <BasicInput
          label={"Email"}
          id={"email"}
          name={"email"}
          type={"email"}
          onChange={handleChange}
          placeholder={"Enter your email"}
          required
        />
        <BasicInput
          label={"Password"}
          id={"password"}
          name={"password"}
          type={"password"}
          onChange={handleChange}
          placeholder={"Enter your Password"}
          required
        />
        <p className="text-xs text-center text-red-600">{errMessage}</p>
        <div className="relative flex items-center justify-center">
          <BlueButton
            onClick={tab === "returning patient" ? patientLogin : doctorLogin}
            text="Login"
            isLoading={isLoading}
          />
        </div>
      </form>
    </div>
  );
};

export const DoctorSignup = () => {
  const { BasicInput } = Input;
  const { BlueButton } = Buttons;
  const [phone, setPhone] = useState("0");
  const [hospitalPhone, setHospitalPhone] = useState("0");
  const { doctorData, setDoctorData, doctorSignup, errMessage, isLoading } =
    useAccessApi();
  const handleFormChange = (e) => {
    const changeUpdate = {
      ...doctorData,
      [e.target.name]: e.target.value,
    };
    setDoctorData(changeUpdate);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setDoctorData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value,
        },
      }));
    } else if (name === "start" || name === "end") {
      setDoctorData((prev) => ({
        ...prev,
        availableTime: {
          ...prev.availableTime,
          [name]: value,
        },
      }));
    } else {
      setDoctorData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const [selectedDays, setSelectedDays] = useState([]);

  const toggleDay = (day) => {
    setSelectedDays((prev) => {
      const updated = prev.includes(day)
        ? prev.filter((d) => d !== day)
        : [...prev, day];

      setDoctorData((prevData) => ({
        ...prevData,
        availableDays: updated,
      }));

      return updated;
    });
  };

  return (
    <div className="p-8 flex flex-col items-center justify-center w-full h-full">
      <h1 className="text-bright-blue text-xl mb-4">Doctor Registration</h1>
      <form
        action=""
        className="w-full h-full pt-10 flex flex-col gap-6 overflow-y-auto"
      >
        <div className="flex gap-6">
          <BasicInput
            label={"First Name"}
            id={"firstName"}
            type={"text"}
            name={"firstName"}
            placeholder={"Enter your first name"}
            required
            onChange={handleFormChange}
          />
          <BasicInput
            label={"Last Name"}
            id={"lastName"}
            name={"lastName"}
            type={"text"}
            placeholder={"Enter your last name"}
            onChange={handleFormChange}
            required
          />
        </div>
        <BasicInput
          label={"Email"}
          id={"email"}
          name={"email"}
          type={"email"}
          placeholder={"Enter your email"}
          onChange={handleFormChange}
          required
        />
        <BasicInput
          label={"Phone"}
          id={"phone"}
          name={"phone"}
          type={"text"}
          placeholder={"Enter your phone number"}
          value={phone}
          onChange={(e) => {
            let value = e.target.value;

            if (!value.startsWith("0")) {
              value = "0" + value.replace(/^\0?/, "");
            }
            if (value.length > 11) {
              value = value.slice(0, 11);
            }
            setPhone(value);
            setDoctorData({ ...doctorData, phone: value });
          }}
          maxLength={11}
          required
        />

        <div className="flex gap-6">
          <BasicInput
            label={"Specialization"}
            id={"specialization"}
            name={"specialization"}
            type={"text"}
            placeholder={"e.g. Cardiologist"}
            onChange={handleFormChange}
            required
          />
          <BasicInput
            label={"Years of Experience"}
            id={"experience"}
            name={"experience"}
            type={"number"}
            placeholder={"Enter years of experience"}
            onChange={handleFormChange}
            required
          />
        </div>

        <div className="w-full flex flex-col gap-3">
          <label className="text-xs">Available Days</label>
          <div className="flex flex-wrap gap-2">
            {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(
              (day) => (
                <button
                  key={day}
                  type="button"
                  name="availableDays"
                  onClick={() => toggleDay(day)}
                  className={`px-3 py-2 text-xs rounded-xl border transition-colors ${
                    selectedDays.includes(day)
                      ? "bg-bright-blue text-white border-bright-blue"
                      : "text-secondary-white border-bright-blue/30 hover:border-bright-blue/50"
                  }`}
                >
                  {day}
                </button>
              ),
            )}
          </div>
        </div>

        <div className="flex gap-6">
          <BasicInput
            label={"Available From"}
            id={"availableStart"}
            name="start"
            type={"time"}
            onChange={handleChange}
            required
          />
          <BasicInput
            label={"Available Until"}
            id={"availableEnd"}
            name="end"
            // name="availableTime.end"
            type={"time"}
            onChange={handleChange}
            required
          />
        </div>

        <BasicInput
          label={"Location"}
          id={"location"}
          name={"location"}
          type={"text"}
          placeholder={"Enter your city"}
          onChange={handleFormChange}
          required
        />
        <BasicInput
          label={"Hospital Name"}
          id={"hospitalName"}
          name="hospital.name"
          type={"text"}
          placeholder={"Enter hospital name"}
          onChange={handleChange}
          required
        />
        <BasicInput
          label={"Hospital Address"}
          id={"hospitalAddress"}
          name="hospital.address"
          type={"text"}
          placeholder={"Enter hospital address"}
          onChange={handleChange}
          required
        />
        <BasicInput
          label={"Hospital Phone"}
          id={"hospitalPhone"}
          name="hospital.phone"
          type={"tel"}
          placeholder={"Enter hospital phone"}
          value={hospitalPhone}
          // onChange={(e) => {
          //   const cleaned = e.target.value.replace(/\D/g, "");
          //   if (cleaned.length <= 11) setHospitalPhone(cleaned);
          //   handleChange({
          //     target: { name: "hospital.phone", value: cleaned },
          //   });
          // }}
          onChange={(e) => {
            let value = e.target.value;
            if (!value.startsWith("0")) {
              value = "0" + value.replace(/^\0?/, "");
            }
            if (value.length > 11) {
              value = value.slice(0, 11);
            }

            setHospitalPhone(value);
            setDoctorData((prev) => ({
              ...prev,
              hospital: {
                ...prev.hospital,
                phone: value,
              },
            }));
          }}
          required
        />

        <BasicInput
          label={"Hospital Email"}
          id={"hospitalEmail"}
          name="hospital.email"
          type={"email"}
          onChange={handleChange}
          placeholder={"Enter hospital email"}
          required
        />
        <BasicInput
          label={"Password"}
          id={"password"}
          name={"password"}
          type={"password"}
          onChange={handleFormChange}
          placeholder={"Enter your password"}
          required
        />
        <BasicInput
          label={"Confirm Password"}
          id={"confirmPassword"}
          name={"confirmPassword"}
          type={"password"}
          onChange={handleFormChange}
          placeholder={"Confirm your password"}
          required
        />

        <p className="text-xs text-center text-red-600">{errMessage}</p>

        <div className="flex items-center justify-center">
          <BlueButton
            text="Register as Doctor"
            onClick={doctorSignup}
            isLoading={isLoading}
          />
        </div>
      </form>
    </div>
  );
};

const AccessLayout = { MainAccess, NewPatient, ReturningAccount, DoctorSignup };

export default AccessLayout;
