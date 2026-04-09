import FeatureSection from "../components/FeatureSection";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import LogoStrip from "../components/LogoStrip";
import RateCalculator from "../components/RateCalculator";
import ServicesSection from "../components/ServicesSection";
import StartShipping from "../components/StartShipping";
import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <LogoStrip />
      <ServicesSection />
      <FeatureSection />
      <RateCalculator />
      <StartShipping />
      <Footer />
    </>
  );
};

export default Home;