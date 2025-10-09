import React from "react";
import Sidebar from "../UI/Sidebar";
import DashboardNavBar from "../UI/DashboardNavBar";

const DashBoardLayout = () => {
  return (
    <div className="flex w-full h-full">
      <div>
        <Sidebar />
      </div>
      <div className="w-full">
        <DashboardNavBar />
      </div>
    </div>
  );
};

export default DashBoardLayout;
