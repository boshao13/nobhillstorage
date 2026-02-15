// src/Home.jsx
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { scroller, Element } from "react-scroll";
import Hero from "./Hero";
import SubHero from "./SubHero";
import Reviews from "./Reviews";
import Contact from "./Contact";
// import LeadCaptureModal from "./LeadCaptureModal";

const Home = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showLeadModal, setShowLeadModal] = useState(false);

  useEffect(() => {
    const target = location.state?.scrollTo;
    if (target) {
      scroller.scrollTo(target, {
        duration: 500,
        smooth: true,
        offset: -60,
      });
      navigate(location.pathname, { replace: true });
    }
  }, [location, navigate]);

  // // One-time popup on first visit (per browser)
  // useEffect(() => {
  //   const alreadySeen = localStorage.getItem("nhs_lead_modal_seen") === "1";
  //   const alreadySubmitted = localStorage.getItem("nhs_lead_modal_submitted") === "1";
  //   if (!alreadySeen && !alreadySubmitted) {
  //     const t = setTimeout(() => setShowLeadModal(true), 900);
  //     return () => clearTimeout(t);
  //   }
  // }, []);

  return (
    <>
      <Element name="hero">
        <Hero />
      </Element>

      <Element name="reviews">
        <Reviews />
      </Element>

      <Element name="contact">
        <Contact />
      </Element>

      {/* <LeadCaptureModal
        open={showLeadModal}
        onClose={() => setShowLeadModal(false)}
      /> */}
    </>
  );
};

export default Home;