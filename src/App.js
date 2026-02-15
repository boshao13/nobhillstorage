import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { GlobalStyle } from "./GlobalStyle";
import Home from "./Home";
import About from "./About";
import Team from "./Team";
import NotFound from "./NotFound";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Reservations from "./Reservations";
import Admin from "./Admin";

import PromoModal from "./PromoModal";

function Analytics() {
  const location = useLocation();

  useEffect(() => {
    if (window.gtag) {
      window.gtag("event", "page_view", {
        page_path: location.pathname + location.search,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  return null;
}

function App() {
  return (
    <Router>
      <GlobalStyle />
      <Analytics />

      <Routes>
        {/* HOME PAGE WITH MODAL */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              {/* <PromoModal /> */}
              <Home />
              <Footer />
            </>
          }
        />

        <Route
          path="/about"
          element={
            <>
              <Navbar />
              <About />
              <Footer />
            </>
          }
        />

        <Route
          path="/team"
          element={
            <>
              <Navbar />
              <Team />
              <Footer />
            </>
          }
        />


        {/* <Route path="/admin" element={<Admin />} />
        <Route path="/reservations" element={<Reservations />} /> */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;