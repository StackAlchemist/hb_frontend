import React from "react";
import Buttons from "./Buttons";

const SearchBar = () => {
  const { SearchButton } = Buttons;
  return (
    <div className="w-full h-full rounded-xl border border-bright-blue flex p-4">
      <input
        className=" w-full h-full text-secondary-white bg-bg-secondary outline-0 border-0"
        placeholder="Search dish here"
      />
      <SearchButton />
    </div>
  );
};

export default SearchBar;
