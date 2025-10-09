import React from "react";
import SearchBar from "./SearchBar";
import { Logo } from "../../assets/assets";
import { useCookies } from "react-cookie";

const DashboardNavBar = () => {
  const [cookies, setCookie, removeCookie] = useCookies([
    "userId",
    "userName",
    "userEmail",
    "token",
  ]);

  const user_id = cookies.userId;
  const user = cookies.userName;
  const role = cookies.auth_role;
  const email = cookies.userEmail;

  return (
    <div className="w-full flex justify-between items-center px-6 py-4 border-b-2 border-bright-blue">
      <div className="w-full">
        <SearchBar />
      </div>
    </div>
  );
};

export default DashboardNavBar;
