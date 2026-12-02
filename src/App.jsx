import { useEffect, useState } from "react";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import PhotoAlbum from "./components/PhotoAlbum";
import Services from "./components/Services";
import AboutMapSection from "./components/AboutMapSection";
import Testimonial from "./components/Testimonial";
import SmsPolicy from "./components/SmsPolicy";

const getNormalizedPath = () => {
  if (typeof window === "undefined") return "/";
  return window.location.pathname.replace(/\/+$/, "") || "/";
};

function App() {
  const [pathname, setPathname] = useState(getNormalizedPath);

  useEffect(() => {
    const handlePopState = () => setPathname(getNormalizedPath());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const isSmsPolicyPage = pathname === "/sms-policy";

  return (
      <div className="relative font-merriweather overflow-x-hidden min-h-screen flex flex-col">
        <NavBar />
        {isSmsPolicyPage ? (
          <div className="flex-1">
            <SmsPolicy />
          </div>
        ) : (
          <>
            <Hero />
            <Services />
            <Testimonial />
            <AboutMapSection />
            <Contact />
            <PhotoAlbum />
          </>
        )}
        <Footer showReviewForm={!isSmsPolicyPage} />
      </div>
      );
}

      export default App;
