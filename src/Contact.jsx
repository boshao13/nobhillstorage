import styled, { keyframes } from "styled-components";
import { useEffect, useRef, useCallback, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { FiPhone, FiMapPin, FiMail, FiClock, FiSend, FiCheckCircle, FiShield, FiUsers } from "react-icons/fi";
import emailjs from "@emailjs/browser";
import siteIcon from "./images/icon.png";

// ===== Theme Constants =====
const THEME = {
  colors: {
    primary: "#ff6a00",
    primaryLight: "rgba(255,106,0,.15)",
    primaryGlow: "rgba(255,106,0,.30)",
    primaryDark: "#e55a00",
    
    bg: "#0d0d0d",
    bgAlt: "#141414",
    surface: "#1a1a1a",
    surfaceAlt: "#242424",
    surfaceHover: "#2a2a2a",
    
    text: "#e8e8e8",
    textMuted: "#b0b0b0",
    textDim: "#777777",
    
    border: "#333333",
    borderLight: "#444444",
    
    success: "#22c55e",
    successLight: "rgba(34,197,94,.15)",
    error: "#ef4444",
    errorLight: "rgba(239,68,68,.15)",
  },
  radius: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "20px",
    full: "9999px",
  },
  shadow: {
    sm: "0 2px 4px rgba(0,0,0,.3)",
    md: "0 4px 16px rgba(0,0,0,.4)",
    lg: "0 8px 32px rgba(0,0,0,.5)",
    card: "0 4px 20px rgba(0,0,0,.4)",
    glow: "0 4px 30px rgba(255,106,0,.25)",
  },
};

// ===== Animations =====
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// ===== Styled Components =====
const Wrapper = styled.section`
  padding: 80px 24px;
  background: ${THEME.colors.bg};
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  
  /* Grid pattern */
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
  
  /* Orange glow */
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 800px;
    height: 400px;
    background: radial-gradient(ellipse, rgba(255,106,0,.08) 0%, transparent 70%);
    pointer-events: none;
  }
`;

const HeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 48px;
  max-width: 700px;
  position: relative;
  z-index: 1;

  @media (max-width: 768px) {
    margin-bottom: 32px;
    padding: 0 16px;
  }
`;

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: ${THEME.colors.primary};
  border-radius: ${THEME.radius.full};
  font-size: 0.85rem;
  font-weight: 600;
  color: #e8e8e8;
  margin-bottom: 16px;
  
  svg { font-size: 14px; }
`;

const SectionHeader = styled.h2`
  font-family: "Inter", "Roboto", -apple-system, sans-serif;
  font-weight: 800;
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  line-height: 1.2;
  color: ${THEME.colors.text};
  margin: 0 0 12px 0;
`;

const SubHeader = styled.p`
  font-family: "Inter", "Roboto", -apple-system, sans-serif;
  font-weight: 400;
  font-size: 1.1rem;
  color: ${THEME.colors.textMuted};
  line-height: 1.5;
  margin: 0;
`;

/* --- Lead Form Card - Modern Redesign --- */
const LeadCard = styled.div`
  width: 100%;
  max-width: 1100px;
  border-radius: ${THEME.radius.xl};
  border: 1px solid ${THEME.colors.border};
  background: ${THEME.colors.surface};
  margin-top: 64px;
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  overflow: hidden;
  box-shadow: ${THEME.shadow.card};
  position: relative;
  z-index: 1;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const LeadLeftPanel = styled.div`
  padding: 48px 40px;
  background: linear-gradient(135deg, ${THEME.colors.primary} 0%, #ff8533 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  overflow: hidden;
  
  /* Decorative circles */
  &::before {
    content: '';
    position: absolute;
    top: -60px;
    right: -60px;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: rgba(255,255,255,.1);
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: -40px;
    left: -40px;
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background: rgba(255,255,255,.08);
  }

  @media (max-width: 900px) {
    padding: 32px 24px;
  }
`;

const LeadIconWrap = styled.div`
  width: 56px;
  height: 56px;
  border-radius: ${THEME.radius.lg};
  background: rgba(255,255,255,.2);
  backdrop-filter: blur(10px);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-bottom: 24px;
  position: relative;
  z-index: 1;
`;

const LeadHeader = styled.h3`
  font-family: "Inter", "Roboto", -apple-system, sans-serif;
  font-weight: 800;
  font-size: clamp(1.5rem, 3vw, 2rem);
  color: #fff;
  margin: 0 0 12px 0;
  line-height: 1.2;
  position: relative;
  z-index: 1;
`;

const LeadSubheader = styled.p`
  font-family: "Inter", "Roboto", -apple-system, sans-serif;
  font-size: 1rem;
  color: rgba(255,255,255,.85);
  margin: 0 0 24px 0;
  line-height: 1.6;
  position: relative;
  z-index: 1;
`;

const LeadFeatures = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  position: relative;
  z-index: 1;
`;

const LeadFeature = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(255,255,255,.9);
  font-size: 0.9rem;
  font-weight: 500;
  
  svg {
    font-size: 16px;
    color: #fff;
  }
`;

const LeadRightPanel = styled.div`
  padding: 48px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 900px) {
    padding: 32px 24px;
  }
`;

const FormTitle = styled.h4`
  font-family: "Inter", "Roboto", -apple-system, sans-serif;
  font-weight: 700;
  font-size: 1.1rem;
  color: ${THEME.colors.text};
  margin: 0 0 24px 0;
  display: flex;
  align-items: center;
  gap: 8px;
  
  span {
    font-size: 0.75rem;
    font-weight: 600;
    color: ${THEME.colors.primary};
    background: ${THEME.colors.primaryLight};
    padding: 4px 10px;
    border-radius: ${THEME.radius.full};
  }
`;

const LeadForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FieldsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  
  &.full-width {
    grid-column: span 2;
    
    @media (max-width: 600px) {
      grid-column: span 1;
    }
  }
`;

const Label = styled.label`
  font-family: "Inter", "Roboto", -apple-system, sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  color: ${THEME.colors.text};
  
  .req { color: ${THEME.colors.error}; margin-left: 2px; }
`;

const Input = styled.input`
  border-radius: ${THEME.radius.md};
  border: 2px solid ${THEME.colors.border};
  background: ${THEME.colors.bgAlt};
  color: ${THEME.colors.text};
  padding: 14px 16px;
  font-size: 1rem;
  font-family: "Inter", "Roboto", -apple-system, sans-serif;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${THEME.colors.primary};
    box-shadow: 0 0 0 3px ${THEME.colors.primaryLight};
    background: ${THEME.colors.surface};
  }

  &::placeholder {
    color: ${THEME.colors.textDim};
  }
`;

const LeadSubmitWrap = styled.div`
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const LeadButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: linear-gradient(135deg, ${THEME.colors.primary}, #ff8533);
  color: #e8e8e8;
  font-size: 1rem;
  padding: 16px 32px;
  border-radius: ${THEME.radius.md};
  border: none;
  font-weight: 700;
  cursor: pointer;
  font-family: "Inter", "Roboto", -apple-system, sans-serif;
  transition: all 0.2s ease;
  box-shadow: 0 4px 16px rgba(255,106,0,.3);
  width: 100%;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 24px rgba(255,106,0,.4);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
  
  svg { font-size: 18px; }
`;

const LeadNote = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.8rem;
  color: ${THEME.colors.textDim};
  
  svg { color: ${THEME.colors.success}; font-size: 14px; }
`;

const LeadStatus = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 20px;
  border-radius: ${THEME.radius.md};
  font-size: 0.9rem;
  font-weight: 500;
  background: ${props => props.$error ? THEME.colors.errorLight : THEME.colors.successLight};
  color: ${props => props.$error ? THEME.colors.error : THEME.colors.success};
  border: 1px solid ${props => props.$error ? THEME.colors.error + '22' : THEME.colors.success + '22'};
  
  svg { font-size: 18px; }
`;

/* --- Contact Card Grid --- */
const CardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 24px;
  width: 100%;
  max-width: 1100px;
  position: relative;
  z-index: 1;
  
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const ContactCard = styled.div`
  background: ${THEME.colors.surface};
  border: 1px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.xl};
  padding: 32px;
  display: flex;
  flex-direction: column;
  box-shadow: ${THEME.shadow.card};
  animation: ${fadeInUp} 0.5s ease both;
  animation-delay: 100ms;
`;

const CardTitle = styled.h3`
  font-family: "Inter", "Roboto", -apple-system, sans-serif;
  font-weight: 700;
  font-size: 1.25rem;
  color: ${THEME.colors.text};
  margin: 0 0 24px 0;
  display: flex;
  align-items: center;
  gap: 10px;
  
  svg { color: ${THEME.colors.primary}; }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid ${THEME.colors.borderLight};
  
  &:last-child { border-bottom: none; }
`;

const ContactIconWrap = styled.div`
  width: 44px;
  height: 44px;
  border-radius: ${THEME.radius.md};
  background: ${THEME.colors.primaryLight};
  color: ${THEME.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const ContactLabel = styled.span`
  font-size: 0.8rem;
  font-weight: 600;
  color: ${THEME.colors.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const ContactValue = styled.span`
  font-size: 1rem;
  color: ${THEME.colors.text};
  line-height: 1.4;
`;

const ContactLink = styled.a`
  font-size: 1.1rem;
  font-weight: 600;
  color: ${THEME.colors.primary};
  text-decoration: none;
  transition: color 0.2s;
  
  &:hover { color: ${THEME.colors.primaryDark}; }
`;

const ActionButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 24px;
  background: ${props => props.$primary 
    ? `linear-gradient(135deg, ${THEME.colors.primary}, #ff8533)` 
    : THEME.colors.bg};
  color: ${props => props.$primary ? '#e8e8e8' : THEME.colors.text};
  border: 2px solid ${props => props.$primary ? THEME.colors.primary : THEME.colors.border};
  border-radius: ${THEME.radius.md};
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s;
  margin-top: 8px;
  
  ${props => props.$primary && `
    box-shadow: 0 4px 16px rgba(255,106,0,.25);
  `}
  
  &:hover {
    transform: translateY(-2px);
    ${props => props.$primary 
      ? `box-shadow: 0 6px 24px rgba(255,106,0,.35);`
      : `border-color: ${THEME.colors.primary}; color: ${THEME.colors.primary};`
    }
  }
  
  svg { font-size: 18px; }
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 16px;
  flex-wrap: wrap;
`;

/* --- Map Card --- */
const MapCard = styled.div`
  background: ${THEME.colors.surface};
  border: 1px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.xl};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: ${THEME.shadow.card};
  animation: ${fadeInUp} 0.5s ease both;
  animation-delay: 200ms;
`;

const MapWrapper = styled.div`
  width: 100%;
  aspect-ratio: 16 / 12;
  position: relative;
  
  @media (max-width: 900px) {
    aspect-ratio: 16 / 10;
  }
`;

const MapContainer = styled.div`
  height: 100%;
  width: 100%;
  position: absolute;
  top: 0;
  left: 0;
`;

const MapFooter = styled.div`
  padding: 20px 24px;
  background: ${THEME.colors.surfaceAlt};
  border-top: 1px solid ${THEME.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  
  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const AddressText = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  color: ${THEME.colors.text};
  font-weight: 500;
  
  svg { color: ${THEME.colors.primary}; font-size: 20px; }
`;

/* --- Trust Indicators --- */
const TrustRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  margin-top: 48px;
  flex-wrap: wrap;
  position: relative;
  z-index: 1;
  
  @media (max-width: 640px) {
    gap: 20px;
  }
`;

const TrustItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${THEME.colors.textMuted};
  font-size: 0.9rem;
  
  svg {
    color: ${THEME.colors.success};
    font-size: 18px;
  }
`;

// --- Mapbox Token ---
mapboxgl.accessToken = process.env.REACT_APP_MAPBOX_TOKEN;

const LOCATION = { lng: -106.59838, lat: 35.079039, zoom: 14 };

// --- Component ---
const Contact = () => {
  const mapContainer = useRef(null);
  const formRef = useRef(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [statusError, setStatusError] = useState(false);

  const track = useCallback((eventName, params) => {
    if (window.gtag) window.gtag("event", eventName, params);
  }, []);

  const handleLeadSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (!formRef.current) return;

      setIsSubmitting(true);
      setStatusMsg("");
      setStatusError(false);

      const SERVICE_ID = "service_z8yo3zn";
      const TEMPLATE_ID = "template_yrcrxei";
      const PUBLIC_KEY = "FhNLnTAtmHTwmh26D";

      emailjs
        .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
        .then(() => {
          setIsSubmitting(false);
          setStatusMsg("Thanks! We'll reach out to you very soon.");
          setStatusError(false);
          formRef.current.reset();

          track("lead_form_submit", {
            event_category: "lead",
            event_label: "Contact Page Lead Form",
            value: 1,
          });
        })
        .catch((error) => {
          console.error("EmailJS error:", error);
          setIsSubmitting(false);
          setStatusMsg("Something went wrong. Please try again or give us a call.");
          setStatusError(true);
        });
    },
    [track]
  );

  useEffect(() => {
    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: [LOCATION.lng, LOCATION.lat],
      zoom: LOCATION.zoom,
      pitch: 0,
      bearing: 0,
      antialias: true,
    });

    setTimeout(() => map.resize(), 0);

    const wrapperEl = mapContainer.current?.parentElement;
    const ro = new ResizeObserver(() => map.resize());
    if (wrapperEl) ro.observe(wrapperEl);

    map.on("load", () => {
      const el = document.createElement("div");
      el.style.position = "relative";
      el.style.width = "48px";
      el.style.height = "72px";
      el.style.zIndex = "1";

      const pin = document.createElement("div");
      pin.innerHTML = `
        <svg viewBox="0 0 40 72" width="40" height="72" style="display:block;">
          <defs>
            <filter id="shadow" x="-30%" y="-20%" width="160%" height="150%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" flood-opacity="0.25"/>
            </filter>
            <linearGradient id="pinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#ff6a00"/>
              <stop offset="100%" style="stop-color:#ff8533"/>
            </linearGradient>
          </defs>
          <path filter="url(#shadow)"
            d="M20 0C9 0 0 9 0 20c0 13 12 28 18 35a2.5 2.5 0 0 0 4 0C28 48 40 33 40 20 40 9 31 0 20 0z"
            fill="url(#pinGradient)"/>
        </svg>
      `;
      pin.style.position = "absolute";
      pin.style.bottom = "0";
      pin.style.left = "50%";
      pin.style.transform = "translateX(-50%)";

      const logoWrapper = document.createElement("div");
      logoWrapper.style.position = "absolute";
      logoWrapper.style.top = "10px";
      logoWrapper.style.left = "50%";
      logoWrapper.style.transform = "translateX(-50%)";
      logoWrapper.style.width = "24px";
      logoWrapper.style.height = "24px";
      logoWrapper.style.borderRadius = "50%";
      logoWrapper.style.background = "#e8e8e8";
      logoWrapper.style.display = "flex";
      logoWrapper.style.alignItems = "center";
      logoWrapper.style.justifyContent = "center";
      logoWrapper.style.overflow = "hidden";
      logoWrapper.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";

      const logo = document.createElement("img");
      logo.src = siteIcon;
      logo.alt = "Nob Hill Storage";
      logo.style.width = "18px";
      logo.style.height = "18px";
      logo.style.objectFit = "contain";
      logo.style.pointerEvents = "none";

      logoWrapper.appendChild(logo);
      el.appendChild(pin);
      el.appendChild(logoWrapper);

      new mapboxgl.Marker({ element: el, anchor: "bottom" })
        .setLngLat([LOCATION.lng, LOCATION.lat])
        .addTo(map);
    });

    return () => {
      ro.disconnect();
      map.remove();
    };
  }, []);

  return (
    <Wrapper>
      <title>Contact | Nob Hill Storage | Albuquerque, NM</title>
      <meta
        name="description"
        content="Contact Nob Hill Storage in Albuquerque. Call, email, or visit us for storage solutions."
      />
      <link rel="canonical" href="https://nobhillstorage.com/contact" />

      <HeaderContainer>
        <Badge>
          <FiMapPin /> Contact Us
        </Badge>
        <SectionHeader>
 We're Here For You. Always.
        </SectionHeader>
        <SubHeader>
          Experience concierge-level service at Albuquerque's premier storage facility.
        </SubHeader>
      </HeaderContainer>

      {/* Contact Cards Grid */}
      <CardGrid>
        <ContactCard>
          <CardTitle>
            <FiPhone /> Get in Touch
          </CardTitle>
          
          <ContactItem>
            <ContactIconWrap>
              <FiPhone />
            </ContactIconWrap>
            <ContactInfo>
              <ContactLabel>Phone</ContactLabel>
              <ContactLink
                href="tel:+15055854100"
                onClick={() => track("click_phone", { event_category: "engagement", event_label: "Contact Phone" })}
              >
                (505) 585-4100
              </ContactLink>
            </ContactInfo>
          </ContactItem>

          <ContactItem>
            <ContactIconWrap>
              <FiMail />
            </ContactIconWrap>
            <ContactInfo>
              <ContactLabel>Email</ContactLabel>
              <ContactLink
                href="mailto:office@nobhillstorage.com"
                onClick={() => track("click_email", { event_category: "engagement", event_label: "Contact Email" })}
              >
                office@nobhillstorage.com
              </ContactLink>
            </ContactInfo>
          </ContactItem>

          <ContactItem>
            <ContactIconWrap>
              <FiClock />
            </ContactIconWrap>
            <ContactInfo>
              <ContactLabel>Office Hours</ContactLabel>
              <ContactValue>
                Mon–Fri: 9:30am – 6pm<br />
                Sat: 8:30am – 5pm<br />
                Sun: Closed
              </ContactValue>
            </ContactInfo>
          </ContactItem>

          <ContactItem>
            <ContactIconWrap>
              <FiClock />
            </ContactIconWrap>
            <ContactInfo>
              <ContactLabel>Access Hours</ContactLabel>
              <ContactValue>6am – 10pm every day</ContactValue>
            </ContactInfo>
          </ContactItem>

          <ButtonRow>
            <ActionButton
              href="tel:+15055854100"
              $primary
              onClick={() => track("click_phone_button", { event_category: "engagement" })}
            >
              <FiPhone /> Call Now
            </ActionButton>
            <ActionButton
              href="mailto:office@nobhillstorage.com"
              onClick={() => track("click_email_button", { event_category: "engagement" })}
            >
              <FiMail /> Send Email
            </ActionButton>
          </ButtonRow>
        </ContactCard>

        <MapCard>
          <MapWrapper>
            <MapContainer ref={mapContainer} />
          </MapWrapper>
          <MapFooter>
            <AddressText>
              <FiMapPin />
              4100 Central Ave SE, Albuquerque, NM 87108
            </AddressText>
            <ActionButton
              href="https://www.google.com/maps/dir/?api=1&destination=4100+Central+Ave+SE,+Albuquerque,+NM+87108"
              target="_blank"
              rel="noopener noreferrer"
              $primary
              onClick={() => track("click_directions", { event_category: "engagement" })}
            >
              <FiMapPin /> Get Directions
            </ActionButton>
          </MapFooter>
        </MapCard>
      </CardGrid>

      {/* <TrustRow>
        <TrustItem>
          <FiCheckCircle /> Climate Controlled
        </TrustItem>
        <TrustItem>
          <FiCheckCircle /> 24/7 Surveillance
        </TrustItem>
        <TrustItem>
          <FiCheckCircle /> Easy Access
        </TrustItem>
      </TrustRow> */}

      {/* Lead Capture Card - Modern Two-Panel Design */}
      <LeadCard>
        <LeadLeftPanel>
          {/* <LeadIconWrap>
            <FiUsers />
          </LeadIconWrap> */}
          <LeadHeader>
            Not sure what size you need?
          </LeadHeader>
          <LeadSubheader>
            Let our storage experts help you find the perfect unit for your needs. We'll reach out with personalized recommendations.
          </LeadSubheader>
          <LeadFeatures>
            <LeadFeature>
              <FiCheckCircle /> Free consultation - no obligation
            </LeadFeature>
            <LeadFeature>
              <FiCheckCircle /> Expert size recommendations
            </LeadFeature>
            <LeadFeature>
              <FiCheckCircle /> Response within 24 hours
            </LeadFeature>
          </LeadFeatures>
        </LeadLeftPanel>
        
        <LeadRightPanel>
          <FormTitle>
            Get in Touch <span>Quick Form</span>
          </FormTitle>
          
          <LeadForm ref={formRef} onSubmit={handleLeadSubmit}>
            <FieldsGrid>
              <Field>
                <Label htmlFor="name">Name<span className="req">*</span></Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  required
                />
              </Field>

              <Field>
                <Label htmlFor="phone">Phone<span className="req">*</span></Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="(505) 555-5555"
                  required
                />
              </Field>

              <Field className="full-width">
                <Label htmlFor="email">Email<span className="req">*</span></Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </Field>
            </FieldsGrid>

            <input type="hidden" name="source_page" value="Nob Hill Storage Contact Page" />

            <LeadSubmitWrap>
              <LeadButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : (
                  <>
                    Request a Call Back <FiSend />
                  </>
                )}
              </LeadButton>

              {statusMsg && (
                <LeadStatus $error={statusError}>
                  {statusError ? null : <FiCheckCircle />}
                  {statusMsg}
                </LeadStatus>
              )}

              <LeadNote>
                <FiShield /> We respect your privacy — no spam, ever.
              </LeadNote>
            </LeadSubmitWrap>
          </LeadForm>
        </LeadRightPanel>
      </LeadCard>
    </Wrapper>
  );
};

export default Contact;