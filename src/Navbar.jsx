import styled from "styled-components";
import { useState, useCallback } from "react";
import { Link as RouterLink, useNavigate, useLocation } from "react-router-dom";
import { scroller } from "react-scroll";
import mainLogo from "./images/mainlogo.png";

// --- Styled Components ---

const Nav = styled.nav`
  width: 100%;
  position: fixed;
  top: 0;
  z-index: 100;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(6px);
  border-bottom: 4px solid #ff6a00;
  transition: height 0.3s ease;
`;

const NavContent = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding-left: 1rem;
  padding-right: 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;

  @media (max-width: 768px) {
    padding-right: 1rem;
  }
`;

// --- Nav Elements ---

const LogoLink = styled(RouterLink)`
  display: flex;
  align-items: center;
`;

const Logo = styled.img`
  height: 40px;
  width: auto;

  @media (max-width: 768px) {
    height: 32px;
  }

  @media (max-width: 480px) {
    height: 28px;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`;

const StyledRouterLink = styled(RouterLink)`
  color: white;
  font-weight: 500;
  font-size: 1rem;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #ff6a00;
  }
`;

const ContactLink = styled.button`
  color: white;
  font-weight: 500;
  font-size: 1rem;
  text-decoration: none;
  transition: color 0.3s ease;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  font-family: inherit;

  &:hover {
    color: #ff6a00;
  }
`;

const HomeLink = styled(RouterLink)`
  color: white;
  font-weight: 500;
  font-size: 1rem;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #ff6a00;
  }
`;

const ReserveButton = styled(RouterLink)`
  color: #ff6a00;
  font-weight: 500;
  font-size: 1rem;
  text-decoration: none;
  padding: 0.5rem 1.5rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  border: 2px solid #ff6a00;

  &:hover {
    color: white;
    border-color: white;
    transform: translateY(-1px);
  }
`;

const Hamburger = styled.div`
  display: none;
  width: 30px;
  height: 24px;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  z-index: 200;
  position: relative;

  @media (max-width: 768px) {
    display: flex;
  }

  div {
    height: 3px;
    width: 100%;
    background: white;
    border-radius: 2px;
    transition: all 0.3s ease;
    position: absolute;
    left: 0;
  }

  div:nth-child(1) {
    top: 0;
  }
  div:nth-child(2) {
    top: 50%;
    transform: translateY(-50%);
  }
  div:nth-child(3) {
    bottom: 0;
  }

  &.open div:nth-child(1) {
    top: 50%;
    transform: translateY(-50%) rotate(45deg);
  }
  &.open div:nth-child(2) {
    opacity: 0;
  }
  &.open div:nth-child(3) {
    bottom: 50%;
    transform: translateY(50%) rotate(-45deg);
  }
`;

const MobileMenu = styled.div`
  max-height: ${({ open }) => (open ? "400px" : "0")};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: max-height 0.4s ease, padding 0.4s ease;
  padding: ${({ open }) => (open ? "1rem 0" : "0")};
  background: repeating-linear-gradient(
    to bottom,
    #ff6a00,
    #ff6a00 10px,
    #e55d00 10px,
    #e55d00 20px
  );
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1),
    inset 0 -1px 0 rgba(0, 0, 0, 0.2);

  @media (min-width: 769px) {
    display: none;
  }
`;

const MobileRouterLink = styled(RouterLink)`
  color: white;
  padding: 1rem;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: color 0.3s ease;

  &:hover {
    color: #ffe9c7;
  }
`;

const MobileContactLink = styled.button`
  color: white;
  padding: 1rem;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: color 0.3s ease;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;

  &:hover {
    color: #ffe9c7;
  }
`;

const MobileHomeLink = styled(RouterLink)`
  color: white;
  padding: 1rem;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: color 0.3s ease;

  &:hover {
    color: #ffe9c7;
  }
`;

const MobileReserveButton = styled(RouterLink)`
  color: white;
  padding: 1rem;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: color 0.3s ease;

  &:hover {
    color: #ffe9c7;
  }
`;

const UHAUL_RESERVE_URL =
  "https://www.uhaul.com/Locations/Self-Storage-near-Albuquerque-NM-87108/1038931/";

// --- Component ---
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleContactClick = () => {
    setMenuOpen(false);
    if (location.pathname === "/") {
      scroller.scrollTo("contact", {
        duration: 500,
        smooth: true,
        offset: -60,
      });
    } else {
      navigate("/", { state: { scrollTo: "contact" } });
    }
  };

  const trackReserveClick = useCallback((label) => {
    if (window.gtag) {
      window.gtag("event", "reserve_now_click", {
        event_category: "engagement",
        event_label: label,
        value: 1,
      });
    }
  }, []);

  const handleReserveClick = (label) => {
    trackReserveClick(label);
    setMenuOpen(false);
    window.open(UHAUL_RESERVE_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <Nav>
        <NavContent>
          <LogoLink to="/" onClick={handleNavClick}>
            <Logo src={mainLogo} alt="Nob Hill Storage Logo" />
          </LogoLink>

          <NavLinks>
            <ReserveButton
              to="/reserve"
              onClick={(e) => {
                e.preventDefault();
                handleReserveClick("Navbar Desktop");
              }}
              aria-label="Reserve a storage unit"
            >
              Reserve Now
            </ReserveButton>
            <StyledRouterLink to="/about" onClick={handleNavClick}>
              About Us
            </StyledRouterLink>
            <StyledRouterLink to="/team" onClick={handleNavClick}>
              Our Team
            </StyledRouterLink>
            <HomeLink to="/" onClick={handleNavClick}>
              Home
            </HomeLink>
            <ContactLink onClick={handleContactClick}>Contact Us</ContactLink>
          </NavLinks>

          <Hamburger
            className={menuOpen ? "open" : ""}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <div />
            <div />
            <div />
          </Hamburger>
        </NavContent>


        <MobileMenu open={menuOpen}>
          <MobileReserveButton
            to="/reserve"
            onClick={(e) => {
              e.preventDefault();
              handleReserveClick("Navbar Mobile");
            }}
            aria-label="Reserve a storage unit"
          >
            Reserve Now
          </MobileReserveButton>
          <MobileRouterLink to="/about" onClick={handleNavClick}>
            About Us
          </MobileRouterLink>
          <MobileRouterLink to="/team" onClick={handleNavClick}>
            Our Team
          </MobileRouterLink>
          <MobileHomeLink to="/" onClick={handleNavClick}>
            Home
          </MobileHomeLink>
          <MobileContactLink onClick={handleContactClick}>
            Contact Us
          </MobileContactLink>
        </MobileMenu>
      </Nav>
    </>
  );
};

export default Navbar;