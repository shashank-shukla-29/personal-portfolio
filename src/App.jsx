import { motion } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import HeroSection from "./sections/HeroSection.jsx";
import AboutSection from "./sections/AboutSection.jsx";
import SkillsSection from "./sections/SkillsSection.jsx";
import ProjectsSection from "./sections/ProjectsSection.jsx";
import CertificationsSection from "./sections/CertificationsSection.jsx";
import JourneySection from "./sections/JourneySection.jsx";
import ContactSection from "./sections/ContactSection.jsx";
import Footer from "./sections/Footer.jsx";

const App = () => {
  return (
    <div className="min-h-screen bg-ink-900 text-white">
      <div className="gradient-grid min-h-screen relative overflow-hidden">
        <ScrollProgress />
        <div className="ambient-orb orb-1" />
        <div className="ambient-orb orb-2" />
        <Navbar />
        <motion.main
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="px-6 sm:px-10 lg:px-16 max-w-6xl mx-auto"
        >
          <HeroSection />
          <div className="section-divider my-16" />
          <AboutSection />
          <div className="section-divider my-16" />
          <SkillsSection />
          <div className="section-divider my-16" />
          <ProjectsSection />
          <div className="section-divider my-16" />
          <CertificationsSection />
          <div className="section-divider my-16" />
          <JourneySection />
          <div className="section-divider my-16" />
          <ContactSection />
        </motion.main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
