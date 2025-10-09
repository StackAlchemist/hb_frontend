/* eslint-disable no-unused-vars */
import React from "react";
import AccessLayout from "../components/layout/AccessLayout";
import { loginBG, SecondaryLogo } from "../assets/assets";
import { useSearchParams } from "react-router-dom";

const AccessPage = () => {
  const { MainAccess, NewPatient, ReturningAccount, DoctorSignup } =
    AccessLayout;
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") || "access";
  return (
    <div className="w-full h-full">
      {tab === "access" ? (
        <div>
          <MainAccess />
        </div>
      ) : (
        <div
          className={`w-full ${
            tab === "new patient" || tab === "new doctor"
              ? "h-auto"
              : "h-screen"
          }  bg-bright-blue flex justify-between items-center flex-col py-8 `}
          style={{
            backgroundImage: `url(${loginBG})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="  h-full w-full flex items-center justify-start gap-8 flex-col ">
            <SecondaryLogo className="text-white flex-shrink-0" />
            <div className="flex w-full flex-1 justify-center items-center px-10 md:px-24">
              <div className="bg-white lg:min-w-[30%] w-full lg:max-w-[40%] rounded-xl shadow-xl h-auto self-center ">
                {tab === "new patient" ? (
                  <NewPatient />
                ) : tab === "returning patient" ? (
                  <ReturningAccount />
                ) : tab === "new doctor" ? (
                  <DoctorSignup />
                ) : tab === "returning doctor" ? (
                  <ReturningAccount />
                ) : (
                  <></>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccessPage;
