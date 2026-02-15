import styled, { keyframes } from "styled-components";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FiFacebook, FiInstagram, FiPhone, FiMail, FiMapPin, FiChevronRight } from "react-icons/fi";
import mainLogo from "./images/mainlogo.png";
import codelabsLogo from "./images/codelabs.png";

// ===== Theme Constants =====
const THEME = {
  colors: {
    primary: "#ff6a00",
    primaryLight: "rgba(255,106,0,.15)",
    primaryGlow: "rgba(255,106,0,.30)",
    
    bg: "#0a0a0a",
    bgAlt: "#0d0d0d",
    surface: "#141414",
    surfaceAlt: "#1a1a1a",
    surfaceHover: "#242424",
    
    text: "#e8e8e8",
    textMuted: "#a0a0a0",
    textDim: "#666666",
    
    border: "#2a2a2a",
    borderLight: "#333333",
  },
  radius: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    full: "9999px",
  },
};

// ===== Animations =====
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

// ===== Styled Components =====
const FooterWrapper = styled.footer`
  background: ${THEME.colors.bg};
  color: ${THEME.colors.text};
  position: relative;
  overflow: hidden;
  
  /* Grid pattern overlay */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: 
      linear-gradient(rgba(255,106,0,.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,106,0,.03) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }
`;

const TopBar = styled.div`
  background: linear-gradient(90deg, ${THEME.colors.primary}, #ff8533);
  height: 4px;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 24px 40px;
  position: relative;
  z-index: 1;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 48px;
  margin-bottom: 48px;
  
  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
    gap: 40px;
  }
  
  @media (max-width: 500px) {
    grid-template-columns: 1fr;
    gap: 32px;
    text-align: center;
  }
`;

const FooterSection = styled.div`
  animation: ${fadeIn} 0.5s ease both;
  animation-delay: ${p => p.$delay || 0}ms;
`;

const BrandSection = styled(FooterSection)`
  @media (max-width: 500px) {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;

const Logo = styled.img`
  height: 48px;
  width: auto;
  margin-bottom: 16px;
  
  @media (max-width: 500px) {
    height: 40px;
  }
`;

const BrandTagline = styled.p`
  font-size: 0.95rem;
  color: ${THEME.colors.textMuted};
  line-height: 1.6;
  margin: 0 0 24px 0;
  max-width: 280px;
  
  @media (max-width: 500px) {
    text-align: center;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 12px;
  
  @media (max-width: 500px) {
    justify-content: center;
  }
`;

const SocialLink = styled.a`
  width: 44px;
  height: 44px;
  border-radius: ${THEME.radius.md};
  background: ${THEME.colors.surface};
  border: 1px solid ${THEME.colors.border};
  color: ${THEME.colors.textMuted};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${THEME.colors.primary};
    border-color: ${THEME.colors.primary};
    color: ${THEME.colors.text};
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(255,106,0,.25);
  }
`;

const SectionTitle = styled.h4`
  font-size: 0.8rem;
  font-weight: 700;
  color: ${THEME.colors.primary};
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin: 0 0 20px 0;
`;

const LinkList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const LinkItem = styled.li`
  a {
    color: ${THEME.colors.textMuted};
    text-decoration: none;
    font-size: 0.95rem;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: all 0.2s ease;
    
    &:hover {
      color: ${THEME.colors.primary};
      transform: translateX(4px);
    }
    
    svg {
      font-size: 12px;
      opacity: 0;
      transition: opacity 0.2s;
    }
    
    &:hover svg {
      opacity: 1;
    }
  }
`;

const ContactList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ContactItem = styled.a`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  color: ${THEME.colors.textMuted};
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s;
  
  &:hover {
    color: ${THEME.colors.primary};
  }
  
  svg {
    color: ${THEME.colors.primary};
    font-size: 18px;
    flex-shrink: 0;
    margin-top: 2px;
  }
  
  @media (max-width: 500px) {
    justify-content: center;
  }
`;

const HoursGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const HoursRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  
  .day { color: ${THEME.colors.textMuted}; }
  .time { color: ${THEME.colors.text}; font-weight: 500; }
  
  @media (max-width: 500px) {
    justify-content: center;
    gap: 16px;
  }
`;

const Divider = styled.div`
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    ${THEME.colors.border} 20%,
    ${THEME.colors.border} 80%,
    transparent
  );
  margin-bottom: 32px;
`;

const BottomBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  
  @media (max-width: 600px) {
    flex-direction: column;
    text-align: center;
  }
`;

const Copyright = styled.p`
  font-size: 0.85rem;
  color: ${THEME.colors.textDim};
  margin: 0;
`;

const BottomLinks = styled.div`
  display: flex;
  gap: 24px;
  
  a {
    font-size: 0.85rem;
    color: ${THEME.colors.textDim};
    text-decoration: none;
    transition: color 0.2s;
    
    &:hover {
      color: ${THEME.colors.primary};
    }
  }
`;

const DeveloperCredit = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: ${THEME.colors.textDim};
  
  a {
    display: flex;
    align-items: center;
    gap: 6px;
    color: ${THEME.colors.textDim};
    text-decoration: none;
    transition: all 0.2s;
    
    &:hover {
      color: ${THEME.colors.primary};
      
      img { opacity: 1; }
    }
  }
`;

const CodeLabsLogo = styled.img`
  height: 18px;
  width: auto;
  opacity: 0.6;
  transition: opacity 0.3s ease;
`;

const BackToTop = styled.button`
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 48px;
  height: 48px;
  border-radius: ${THEME.radius.md};
  background: ${THEME.colors.primary};
  border: none;
  color: ${THEME.colors.text};
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(255,106,0,.3);
  transition: all 0.3s ease;
  z-index: 100;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 30px rgba(255,106,0,.4);
  }
  
  svg {
    transform: rotate(-90deg);
  }
`;

// ===== Component =====
const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    
    if (location.pathname === '/') {
      // Already on home page, just scroll to contact
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Navigate to home first, then scroll
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <FooterWrapper>
      <TopBar />
      
      <FooterContent>
        <FooterGrid>
          {/* Brand Section */}
          <BrandSection $delay={0}>
            <Logo src={mainLogo} alt="Nob Hill Storage" />
            <BrandTagline>
              Albuquerque's premier climate-controlled storage facility. 
              Secure, convenient, and professionally managed.
            </BrandTagline>
            <SocialLinks>
              <SocialLink 
                href="https://www.facebook.com/nobhillstorage" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
              >
                <FiFacebook />
              </SocialLink>
              <SocialLink 
                href="https://www.instagram.com/nobhillstorage" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
              >
                <FiInstagram />
              </SocialLink>
            </SocialLinks>
          </BrandSection>

          {/* Quick Links */}
          <FooterSection $delay={100}>
            <SectionTitle>Quick Links</SectionTitle>
            <LinkList>
              <LinkItem>
                <Link to="/">Home <FiChevronRight /></Link>
              </LinkItem>
              <LinkItem>
                <Link to="/reservations">Reserve a Unit <FiChevronRight /></Link>
              </LinkItem>
              <LinkItem>
                <a href="#contact" onClick={handleContactClick}>Contact Us <FiChevronRight /></a>
              </LinkItem>
              <LinkItem>
                <a href="https://www.uhaul.com/Self-Storage/Nob-Hill-Storage-711038001/" target="_blank" rel="noopener noreferrer">
                  Pay Online <FiChevronRight />
                </a>
              </LinkItem>
            </LinkList>
          </FooterSection>

          {/* Contact Info */}
          <FooterSection $delay={200}>
            <SectionTitle>Contact</SectionTitle>
            <ContactList>
              <ContactItem href="tel:+15055854100">
                <FiPhone />
                <span>(505) 585-4100</span>
              </ContactItem>
              <ContactItem href="mailto:office@nobhillstorage.com">
                <FiMail />
                <span>office@nobhillstorage.com</span>
              </ContactItem>
              <ContactItem 
                href="https://www.google.com/maps/dir/?api=1&destination=4100+Central+Ave+SE,+Albuquerque,+NM+87108"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiMapPin />
                <span>4100 Central Ave SE<br />Albuquerque, NM 87108</span>
              </ContactItem>
            </ContactList>
          </FooterSection>

          {/* Hours */}
          <FooterSection $delay={300}>
            <SectionTitle>Hours</SectionTitle>
            <HoursGrid>
              <HoursRow>
                <span className="day">Office Hours</span>
              </HoursRow>
              <HoursRow>
                <span className="day">Mon–Fri</span>
                <span className="time">9:30am–6pm</span>
              </HoursRow>
              <HoursRow>
                <span className="day">Saturday</span>
                <span className="time">8:30am–5pm</span>
              </HoursRow>
              <HoursRow>
                <span className="day">Sunday</span>
                <span className="time">Closed</span>
              </HoursRow>
              <HoursRow style={{ marginTop: '12px' }}>
                <span className="day">Access Hours</span>
              </HoursRow>
              <HoursRow>
                <span className="day">Every Day</span>
                <span className="time">6am–10pm</span>
              </HoursRow>
            </HoursGrid>
          </FooterSection>
        </FooterGrid>

        <Divider />

        <BottomBar>
          <Copyright>
            © {new Date().getFullYear()} Nob Hill Storage. All rights reserved.
          </Copyright>
          
          <DeveloperCredit>
            Built with ♥ by
            <a href="https://codelabs88.com" target="_blank" rel="noopener noreferrer">
              <CodeLabsLogo src={codelabsLogo} alt="CodeLabs88" />
            </a>
          </DeveloperCredit>
        </BottomBar>
      </FooterContent>
    </FooterWrapper>
  );
};

export default Footer;