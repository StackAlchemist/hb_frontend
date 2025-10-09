import { Link } from "react-router-dom";
import { Logo } from "../../assets/assets";
import Buttons from "./Buttons";
const Navbar = () => {
  const { BlueButton } = Buttons;
  return (
    <div className="flex justify-between items-center px-10">
      <nav className="">
        <div>
          <Logo />
        </div>
      </nav>

      <div className="flex justify-center items-center gap-6">
        <Link>Home</Link>
        <Link>Services</Link>
        <Link>Doctors</Link>
        <Link>How it works</Link>
      </div>

      <Link to={"/access"}>
        <BlueButton text={"Book a meeting"} />
      </Link>
    </div>
  );
};
export default Navbar;
