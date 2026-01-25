import Footer from "../../components/UI/Footer";
import DoctorsSection from "./DoctorsSection";
import Hero from "./Hero";
import HowItWorksSection from "./HowItWorksSection";
import ServicesSection from "./ServicesSection";
const Home = () => {
  return (
    <div>
      <Hero />
      <ServicesSection />
      <HowItWorksSection />
      <Footer />
    </div>
  );
};
export default Home;
