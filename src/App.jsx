import { useEffect } from "react";
import HomeSection from "./components/HomeSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import CareersSection from "./components/CareersSection";
import NewsSection from "./components/NewsSection";
import GovernmentSection from "./components/GovernmentSection";
import KnowledgeSection from "./components/KnowledgeSection";
import MediaSection from "./components/MediaSection";
import PartnersSection from "./components/PartnersSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import Header from "./components/Header";

const App = () => {
  useEffect(() => {
    // Smooth scrolling for navigation links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute("href"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }, []);
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HomeSection />
        <div className="section-divider"></div>
        <AboutSection />
        <div className="section-divider"></div>
        <ServicesSection />
        <div className="section-divider"></div>
        <CareersSection />
        <div className="section-divider"></div>
        <NewsSection />
        <div className="section-divider"></div>
        <GovernmentSection />
        <div className="section-divider"></div>
        <KnowledgeSection />
        <div className="section-divider"></div>
        <MediaSection />
        <div className="section-divider"></div>
        <PartnersSection />
        <div className="section-divider"></div>
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
