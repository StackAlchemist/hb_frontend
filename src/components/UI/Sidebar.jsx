import React from "react";
import { Logo } from "../../assets/assets";

const Sidebar = () => {
  return (
    <div className="w-full flex justify-between items-center px-6 py-4 border-r-2 border-bright-blue h-screen">
      <div className="self-start ">
        <Logo className="w-60" />
      </div>
    </div>
  );
};

export default Sidebar;
