import styled, { keyframes } from "styled-components";
import { useEffect, useRef, useState } from "react";
import heroVideoDesktop from "./videos/hero6_1080_optimized.mp4";
import heroVideoMobile from "./videos/hero6vertical_1080_optimized.mp4";
import heroPoster from "./videos/hero-poster.webp";
import mainLogo from "./images/mainlogowuhaul.png";

// Styled Components
const HeroContainer = styled.div`
  position: relative;
  height: 100svh;
  width: 100%;
  overflow: hidden;
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
`;

const MobileLineBreak = styled.span`
  display: none;
  @media (max-width: 768px) {
    display: inline;
  }
  &::before {
    content: "\\A";
    white-space: pre;
  }
`;

const VideoBackground = styled.video`
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
  z-index: -1;
`;

const Overlay = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
  background: rgba(0, 0, 0, 0.4);
`;

const Logo = styled.img`
  max-width: 550px;
  width: 90%;
  margin-bottom: 2rem;
  margin-top: 180px;

  @media (max-width: 768px) {
    max-width: 90vw;
    width: 100%;
    margin-bottom: 30px;
    margin-top: 100px;
  }
`;

const Subheading = styled.h2`
  color: white;
  font-size: 1.3rem;
  font-weight: 500;
  max-width: 500px;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    font-size: 1.1rem;
    max-width: 95%;
    font-weight: 600;
    margin-bottom: 20px;
  }
`;

const VisuallyHiddenH1 = styled.h1`
  position: absolute !important;
  height: 1px;
  width: 1px;
  overflow: hidden;
  clip: rect(1px, 1px, 1px, 1px);
  white-space: nowrap;
  border: 0;
  padding: 0;
  margin: -1px;
`;

const bounceClick = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(0.92); }
  100% { transform: scale(1); }
`;

/* ─── CTA Group ─── */

const CTAGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 30px;

  @media (max-width: 768px) {
    margin-top: 40px;
  }
`;

/* ─── Marquee ─── */

const marqueeScroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const MarqueeWrapper = styled.div`
  width: 520px;
  overflow: hidden;
  position: relative;
  margin-bottom: 0.6rem;
  height: 2rem;
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 25%,
    black 75%,
    transparent 100%
  );
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 25%,
    black 75%,
    transparent 100%
  );

  @media (max-width: 768px) {
    width: 92vw;
    height: 1.7rem;
    margin-bottom: 0.5rem;
  }
`;

const MarqueeTrack = styled.div`
  display: flex;
  width: max-content;
  animation: ${marqueeScroll} 22s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const MarqueeItem = styled.span`
  color: #ff6a00;
  font-size: 1.3rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  white-space: nowrap;
  padding: 0 0.85rem;
  line-height: 2rem;

  @media (max-width: 768px) {
    font-size: 1rem;
    padding: 0 0.65rem;
    line-height: 1.7rem;
  }
`;

const MarqueeSep = styled.span`
  color: rgba(255, 106, 0, 0.3);
  font-size: 0.45rem;
  line-height: 2rem;
  display: inline-flex;
  align-items: center;

  @media (max-width: 768px) {
    line-height: 1.7rem;
    font-size: 0.4rem;
  }
`;

const CTAAnchor = styled.a`
  background: repeating-linear-gradient(
    to bottom,
    #ff6a00,
    #ff6a00 8px,
    #e55d00 8px,
    #e55d00 16px
  );
  color: white;
  font-size: 1.2rem;
  padding: 1rem 4rem;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.2),
    inset 0 -1px 0 rgba(0, 0, 0, 0.3),
    0 2px 8px rgba(0, 0, 0, 0.3);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  text-decoration: none;

  @media (max-width: 768px) {
    font-size: 1rem;
    padding: 1rem 2.5rem;
    border-radius: 8px;
  }

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      to bottom,
      transparent 0px,
      transparent 7px,
      rgba(0, 0, 0, 0.1) 7px,
      rgba(0, 0, 0, 0.1) 8px,
      transparent 8px,
      transparent 15px,
      rgba(255, 255, 255, 0.1) 15px,
      rgba(255, 255, 255, 0.1) 16px
    );
    pointer-events: none;
    border-radius: inherit;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.2),
      inset 0 -1px 0 rgba(0, 0, 0, 0.3),
      0 4px 12px rgba(0, 0, 0, 0.4);
  }

  &.clicked {
    animation: ${bounceClick} 0.3s ease;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
    &:hover {
      transform: none;
      box-shadow: none;
    }
  }
`;

const ContactInfo = styled.div`
  margin-top: 4rem;
  text-align: center;
  color: white;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.7);

  @media (max-width: 768px) {
    margin-top: 4rem;
  }
`;

const PhoneNumber = styled.a`
  font-size: 1.4rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #ff8533;
  text-decoration: none;
  display: block;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    color: #ff6a00;
    transform: scale(1.05);
  }

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const Address = styled.a`
  font-size: 0.95rem;
  font-weight: 400;
  line-height: 1.4;
  opacity: 0.9;
  color: white;
  text-decoration: none;
  display: block;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    opacity: 1;
    color: #ff8533;
    transform: translateY(-1px);
  }

  @media (max-width: 768px) {
    font-size: 0.9rem;
    padding: 0 1rem;
  }
`;

// Marquee content — rendered twice in the track for seamless loop
const MARQUEE_TEXT = "AS LOW AS $45";
const REPEAT_COUNT = 12;

const MarqueeContent = () => (
  <>
    {Array.from({ length: REPEAT_COUNT }).map((_, i) => (
      <span key={i} style={{ display: "inline-flex", alignItems: "center" }}>
        <MarqueeItem>{MARQUEE_TEXT}</MarqueeItem>
        <MarqueeSep>&#9670;</MarqueeSep>
      </span>
    ))}
  </>
);

// Component
const Hero = () => {
  const videoRef = useRef(null);
  const [clicked, setClicked] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const tryPlay = () => v.play().catch(() => {});

    if (document.readyState === "complete") {
      tryPlay();
    } else {
      window.addEventListener("load", tryPlay, { once: true });
    }
  }, [isMobile]);

  const handleCTAClick = () => {
    setClicked(true);

    if (window.gtag) {
      window.gtag("event", "reserve_now_click", {
        event_category: "engagement",
        event_label: "Hero Section Button",
        value: 1,
      });
    }
  };

  return (
    <HeroContainer>
      <VideoBackground
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        poster={heroPoster}
        preload="auto"
        key={isMobile ? "mobile" : "desktop"}
      >
        <source
          src={isMobile ? heroVideoMobile : heroVideoDesktop}
          type="video/mp4"
        />
      </VideoBackground>

      <Overlay>
        <VisuallyHiddenH1>
          Nob Hill Storage | Climate-Controlled Storage in Nob Hill, Albuquerque
        </VisuallyHiddenH1>

        <Logo
          src={mainLogo}
          alt="Nob Hill Storage Logo"
          loading="eager"
          decoding="async"
          sizes="(max-width: 768px) 90vw, 550px"
        />

        <Subheading>
          Albuquerque's Premier Climate-Controlled Storage in the
          <MobileLineBreak /> Heart of Nob Hill
        </Subheading>

        <CTAGroup>
          <MarqueeWrapper>
            <MarqueeTrack>
              <MarqueeContent />
              <MarqueeContent />
            </MarqueeTrack>
          </MarqueeWrapper>

          <CTAAnchor
            href="https://www.uhaul.com/Locations/Self-Storage-near-Albuquerque-NM-87108/1038931/"
            target="_blank"
            rel="noopener noreferrer"
            className={clicked ? "clicked" : ""}
            onClick={handleCTAClick}
            aria-label="Reserve a storage unit via U-Haul"
          >
            Reserve Now
          </CTAAnchor>
        </CTAGroup>

        <ContactInfo>
          <PhoneNumber href="tel:505-585-4100">505-585-4100</PhoneNumber>
          <Address
            href="https://www.uhaul.com/Locations/Self-Storage-near-Albuquerque-NM-87108/1038931/"
            target="_blank"
            rel="noopener noreferrer"
          >
            4100 Central Ave SE
            <br />
            Albuquerque, NM 87108
          </Address>
        </ContactInfo>
      </Overlay>
    </HeroContainer>
  );
};

export default Hero;