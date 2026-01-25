import React from "react";
import AccessLayout from "../../components/layout/AccessLayout";
import { loginBG, SecondaryLogo } from "../../assets/assets";
import { useSearchParams } from "react-router-dom";

const AccessPage = () => {
  const { MainAccess, NewPatient, ReturningAccount, DoctorSignup } =
    AccessLayout;
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") || "access";

  return (
    <div className="w-full min-h-screen">
      {tab === "access" ? (
        <div className="w-full h-full">
          <MainAccess />
        </div>
      ) : (
        <div
          className={`w-full min-h-screen ${
            tab === "new patient" || tab === "new doctor"
              ? "h-auto"
              : "h-screen"
          } bg-bright-blue flex justify-between items-center flex-col py-6 sm:py-8 lg:py-12`}
          style={{
            backgroundImage: `url(${loginBG})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="h-full w-full flex items-center justify-start gap-6 sm:gap-8 flex-col">
            <div className="flex-shrink-0 px-4">
              <SecondaryLogo className="text-white w-32 sm:w-40 lg:w-auto" />
            </div>

            <div className="flex w-full flex-1 justify-center items-center px-4 sm:px-6 md:px-10 lg:px-24">
              <div className="bg-white w-full max-w-md sm:max-w-lg lg:max-w-xl xl:max-w-2xl rounded-xl sm:rounded-2xl shadow-xl h-auto self-center">
                {tab === "new patient" ? (
                  <NewPatient />
                ) : tab === "returning patient" ? (
                  <ReturningAccount />
                ) : tab === "new doctor" ? (
                  <DoctorSignup />
                ) : tab === "returning doctor" ? (
                  <ReturningAccount />
                ) : null}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccessPage;
