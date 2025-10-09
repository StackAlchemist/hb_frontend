/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { buttonIcon, Search } from "../../assets/assets.js";

export const BlueButton = ({ text, onClick, children, isLoading }) => {
  return (
    <motion.button
      className="bg-bright-blue text-white py-2 px-4 rounded-md w-full h-full"
      onClick={onClick}
      whileTap={{ scale: 0.8 }}
      disabled={isLoading}
    >
      <motion.div transition={{ duration: 0.3 }}>
        {isLoading ? (
          <span className="loader"></span>
        ) : (
          <>
            {text} {children}
          </>
        )}
      </motion.div>
    </motion.button>
  );
};

export const TransparentBgButton = ({ text, onClick, children }) => {
  return (
    <motion.button
      className="text-bright-blue flex gap-2"
      onClick={onClick}
      whileTap={{ scale: 0.8 }}
    >
      <motion.div className="flex gap-2" transition={{ duration: 0.3 }}>
        {text} {children}
      </motion.div>
    </motion.button>
  );
};

export const AccessButton = ({ title, text, blue, children }) => {
  return (
    <motion.button
      className="px-6 py-4 bg-light-grey rounded-sm"
      whileTap={{ scale: 0.8 }}
      transition={{ duration: 0.3 }}
    >
      {/* {children} */}
      <motion.div className="flex gap-8">
        <div
          className={`flex ${
            blue ? "text-bright-blue" : ""
          } justify-start flex-col items-start text-start gap-2`}
        >
          <h1 className="text-2xl">{title}</h1>
          <p className="text-[11px] text-lighter-grey">{text}</p>
        </div>
        <img src={buttonIcon} alt="" className="" />
      </motion.div>
    </motion.button>
  );
};

export const SearchButton = ({ onClick }) => {
  <motion.button
    whileTap={{ scale: 0.8 }}
    transition={{ duration: 0.3 }}
    onClick={onClick}
    className="bg-light-grey"
  >
    <Search />
  </motion.button>;
};

const Buttons = { BlueButton, TransparentBgButton, AccessButton, SearchButton };
export default Buttons;
