import styled, { keyframes } from "styled-components";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiShield, FiMapPin, FiThermometer, FiDollarSign, FiTruck, FiGrid, FiChevronLeft, FiChevronRight, FiCheckCircle } from "react-icons/fi";

import carousel2 from "./images/carousel2.jpg";
import carousel4 from "./images/carousel4.jpg";
import carousel6 from "./images/carousel6.jpg";
import carousel66 from "./images/carousel66.jpg";
import carousel7 from "./images/carousel7.webp";
import carousel8 from "./images/carousel8.jpg";
import carousel15 from "./images/Frame3.JPG";
import carousel9 from "./images/carousel9.jpg";
import carousel10 from "./images/carousel13.jpg";
import carousel11 from "./images/carousel11.jpg";
import carousel12 from "./images/carousel14.jpg";

// ===== Theme Constants =====
const THEME = {
  colors: {
    primary: "#ff6a00",
    primaryLight: "rgba(255,106,0,.15)",
    primaryGlow: "rgba(255,106,0,.30)",
    primaryDark: "#e55a00",
    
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
    
    success: "#22c55e",
  },
  radius: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "20px",
    xxl: "24px",
    full: "9999px",
  },
  shadow: {
    sm: "0 2px 4px rgba(0,0,0,.3)",
    md: "0 4px 16px rgba(0,0,0,.4)",
    lg: "0 8px 32px rgba(0,0,0,.5)",
    card: "0 4px 24px rgba(0,0,0,.4)",
    glow: "0 0 40px rgba(255,106,0,.2)",
  },
};

// ===== Animations =====
const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const scaleIn = keyframes`
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
`;

// ===== Page Layout =====
const Page = styled.div`
  min-height: 100vh;
  background: ${THEME.colors.bg};
  color: ${THEME.colors.text};
  position: relative;
  
  /* Subtle dot pattern */
  &::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: radial-gradient(circle, rgba(255,255,255,.02) 1px, transparent 1px);
    background-size: 32px 32px;
    pointer-events: none;
    z-index: 0;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  position: relative;
  z-index: 1;
  
  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;

// ===== Hero Section =====
const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 120px 0 80px;
  position: relative;
  
  @media (max-width: 768px) {
    padding: 100px 0 60px;
    min-height: auto;
  }
`;

const HeroContent = styled.div`
  text-align: center;
  margin-bottom: 48px;
  animation: ${fadeUp} 0.8s ease both;
`;

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: ${THEME.colors.primaryLight};
  border: 1px solid ${THEME.colors.primary}33;
  border-radius: ${THEME.radius.full};
  font-size: 0.85rem;
  font-weight: 600;
  color: ${THEME.colors.primary};
  margin-bottom: 24px;
`;

const HeroTitle = styled.h1`
  font-size: clamp(2.25rem, 5vw, 3.5rem);
  font-weight: 800;
  color: ${THEME.colors.text};
  margin: 0 0 20px;
  line-height: 1.1;
  
  span {
    color: ${THEME.colors.primary};
  }
`;

const HeroSubtitle = styled.p`
  font-size: clamp(1rem, 2vw, 1.15rem);
  color: ${THEME.colors.textMuted};
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.7;
`;

// ===== Carousel =====
const CarouselWrapper = styled.div`
  position: relative;
  border-radius: ${THEME.radius.xxl};
  overflow: hidden;
  background: ${THEME.colors.surface};
  box-shadow: ${THEME.shadow.lg};
  animation: ${scaleIn} 0.8s ease both;
  animation-delay: 0.2s;
  
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: ${THEME.radius.xxl};
    padding: 1px;
    background: linear-gradient(135deg, ${THEME.colors.primary}44, transparent 50%, ${THEME.colors.primary}22);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
    z-index: 10;
  }
`;

const CarouselInner = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  
  @media (max-width: 768px) {
    aspect-ratio: 4 / 3;
  }
`;

const CarouselTrack = styled.div`
  display: flex;
  height: 100%;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  transform: translateX(${props => props.$offset}%);
`;

const CarouselSlide = styled.div`
  min-width: 100%;
  height: 100%;
  position: relative;
`;

const CarouselImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const CarouselButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${props => props.$direction === 'prev' ? 'left: 16px;' : 'right: 16px;'}
  width: 48px;
  height: 48px;
  border-radius: ${THEME.radius.md};
  background: ${THEME.colors.surface};
  border: 1px solid ${THEME.colors.border};
  color: ${THEME.colors.text};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  transition: all 0.2s ease;
  z-index: 10;
  backdrop-filter: blur(10px);
  
  &:hover {
    background: ${THEME.colors.primary};
    border-color: ${THEME.colors.primary};
    transform: translateY(-50%) scale(1.05);
  }
  
  @media (max-width: 768px) {
    width: 40px;
    height: 40px;
    font-size: 18px;
    ${props => props.$direction === 'prev' ? 'left: 12px;' : 'right: 12px;'}
  }
`;

const CarouselDots = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  z-index: 10;
  padding: 8px 16px;
  background: ${THEME.colors.surface}cc;
  backdrop-filter: blur(10px);
  border-radius: ${THEME.radius.full};
  border: 1px solid ${THEME.colors.border};
`;

const CarouselDot = styled.button`
  width: ${props => props.$active ? '24px' : '8px'};
  height: 8px;
  border-radius: ${THEME.radius.full};
  border: none;
  background: ${props => props.$active ? THEME.colors.primary : THEME.colors.textDim};
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
  
  &:hover {
    background: ${props => props.$active ? THEME.colors.primary : THEME.colors.textMuted};
  }
`;

// ===== Content Sections =====
const ContentSection = styled.section`
  padding: 80px 0;
  
  @media (max-width: 768px) {
    padding: 60px 0;
  }
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 48px;
  animation: ${fadeUp} 0.6s ease both;
`;

const SectionBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: ${THEME.colors.primaryLight};
  border-radius: ${THEME.radius.full};
  font-size: 0.8rem;
  font-weight: 600;
  color: ${THEME.colors.primary};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 16px;
`;

const SectionTitle = styled.h2`
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  color: ${THEME.colors.text};
  margin: 0 0 16px;
`;

const SectionSubtitle = styled.p`
  font-size: 1.05rem;
  color: ${THEME.colors.textMuted};
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

// ===== Content Cards =====
const ContentCard = styled.div`
  background: ${THEME.colors.surface};
  border: 1px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.xl};
  padding: 40px;
  margin-bottom: 32px;
  animation: ${fadeUp} 0.6s ease both;
  animation-delay: ${props => props.$delay || 0}ms;
  
  @media (max-width: 768px) {
    padding: 28px 24px;
  }
`;

const ContentCardTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${THEME.colors.text};
  margin: 0 0 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  
  svg {
    color: ${THEME.colors.primary};
  }
`;

const ContentText = styled.p`
  font-size: 1.05rem;
  color: ${THEME.colors.textMuted};
  line-height: 1.8;
  margin: 0 0 16px;
  
  &:last-child {
    margin-bottom: 0;
  }
  
  strong {
    color: ${THEME.colors.text};
    font-weight: 600;
  }
`;

// ===== Features Grid =====
const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  
  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const FeatureCard = styled.div`
  background: ${THEME.colors.surface};
  border: 1px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.xl};
  padding: 32px 28px;
  text-align: center;
  transition: all 0.3s ease;
  animation: ${fadeUp} 0.5s ease both;
  animation-delay: ${props => props.$delay || 0}ms;
  
  &:hover {
    transform: translateY(-4px);
    border-color: ${THEME.colors.primary}44;
    box-shadow: ${THEME.shadow.card}, 0 0 30px rgba(255,106,0,.1);
  }
`;

const FeatureIconWrap = styled.div`
  width: 64px;
  height: 64px;
  border-radius: ${THEME.radius.lg};
  background: linear-gradient(135deg, ${THEME.colors.primary}, #ff8533);
  color: #e8e8e8;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  margin: 0 auto 20px;
  box-shadow: 0 8px 24px rgba(255,106,0,.25);
`;

const FeatureTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 700;
  color: ${THEME.colors.text};
  margin: 0 0 10px;
`;

const FeatureText = styled.p`
  font-size: 0.95rem;
  color: ${THEME.colors.textMuted};
  line-height: 1.5;
  margin: 0;
`;

// ===== Stats Section =====
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-top: 48px;
  
  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  background: ${THEME.colors.surfaceAlt};
  border: 1px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.lg};
  padding: 28px 24px;
  text-align: center;
  transition: all 0.3s ease;
  animation: ${fadeUp} 0.5s ease both;
  animation-delay: ${props => props.$delay || 0}ms;
  
  &:hover {
    transform: translateY(-2px);
    border-color: ${THEME.colors.primary}33;
  }
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 800;
  color: ${THEME.colors.primary};
  line-height: 1;
  margin-bottom: 8px;
`;

const StatLabel = styled.div`
  font-size: 0.95rem;
  font-weight: 500;
  color: ${THEME.colors.textMuted};
`;

// ===== CTA Section =====
const CTASection = styled.section`
  padding: 80px 0;
  text-align: center;
`;

const CTACard = styled.div`
  background: linear-gradient(135deg, ${THEME.colors.surfaceAlt} 0%, ${THEME.colors.surface} 100%);
  border: 1px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.xxl};
  padding: 60px 40px;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, ${THEME.colors.primary}, #ff8533);
  }
  
  @media (max-width: 768px) {
    padding: 40px 24px;
  }
`;

const CTATitle = styled.h2`
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 800;
  color: ${THEME.colors.text};
  margin: 0 0 16px;
`;

const CTAText = styled.p`
  font-size: 1.05rem;
  color: ${THEME.colors.textMuted};
  margin: 0 0 32px;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
`;

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 40px;
  background: linear-gradient(135deg, ${THEME.colors.primary}, #ff8533);
  color: #e8e8e8;
  font-size: 1.1rem;
  font-weight: 700;
  text-decoration: none;
  border-radius: ${THEME.radius.md};
  transition: all 0.2s ease;
  box-shadow: 0 4px 20px rgba(255,106,0,.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(255,106,0,.4);
  }
`;
const UHAUL_RESERVE_URL =
  "https://www.uhaul.com/Locations/Self-Storage-near-Albuquerque-NM-87108/1038931/";

// ===== Component =====
const About = () => {
  const url = "https://nobhillstorage.com/about";
  const [currentSlide, setCurrentSlide] = useState(0);
  const handleReserve = (e) => {
  e.preventDefault(); // stop React Router from going to /reservations
  window.open(UHAUL_RESERVE_URL, "_blank", "noopener,noreferrer"); // new tab
};

  const carouselImages = [
    { src: carousel2, alt: "Nob Hill Storage Facility" },
    { src: carousel4, alt: "Nob Hill Storage Facility" },
    { src: carousel6, alt: "Nob Hill Storage Facility" },
    { src: carousel66, alt: "Nob Hill Storage Facility" },
    { src: carousel7, alt: "Nob Hill Storage Facility" },
    { src: carousel8, alt: "Nob Hill Storage Facility" },
    { src: carousel15, alt: "Nob Hill Storage Facility" },
    { src: carousel9, alt: "Nob Hill Storage Facility" },
    { src: carousel10, alt: "Nob Hill Storage Facility" },
    { src: carousel11, alt: "Nob Hill Storage Facility" },
    { src: carousel12, alt: "Nob Hill Storage Facility" },
  ];
  
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  const goToSlide = (index) => setCurrentSlide(index);
  
  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: <FiShield />,
      title: "Highest Level Security",
      text: "Modern security systems protecting your valuables around the clock"
    },
    {
      icon: <FiMapPin />,
      title: "Prime Location",
      text: "Located in the heart of Albuquerque's historic Nob Hill neighborhood"
    },
    {
      icon: <FiThermometer />,
      title: "Climate Control",
      text: "Premier climate controlled facility to help protect your belongings"
    },
    {
      icon: <FiDollarSign />,
      title: "Straightforward Pricing",
      text: "Clear, transparent pricing with no bait and switch tactics"
    },
    {
      icon: <FiTruck />,
      title: "Indoor Parking",
      text: "Convenient indoor parking for easy loading and unloading"
    },
    {
      icon: <FiGrid />,
      title: "Wide Range of Sizes",
      text: "Unit sizes from 5x5 to 10x30 for all your storage needs"
    }
  ];

  return (
    <Page>
      <title>About Nob Hill Storage | Climate-Controlled Self Storage in Albuquerque</title>
      <meta
        name="description"
        content="Learn about Nob Hill Storage—secure, climate-controlled self storage in Albuquerque's Nob Hill with convenient access, straightforward pricing, and indoor parking."
      />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content="About Nob Hill Storage" />
      <meta
        property="og:description"
        content="Get to know our Albuquerque storage facility, climate control, and customer-first pricing at Nob Hill Storage in Nob Hill."
      />
      <meta property="og:image" content="https://nobhillstorage.com/og-image.png" />

      {/* Hero Section */}
      <HeroSection>
        <Container>
          <HeroContent>
            <Badge>
              <FiCheckCircle /> Since 2018
            </Badge>
            <HeroTitle>
              About <span>Nob Hill Storage</span>
            </HeroTitle>
            <HeroSubtitle>
              Whatever your storage needs are, you will enjoy peace of mind knowing your items are secure and no games will be played on raising your rent. We don't believe in the "bait and switch" rates of our competitors — at Nob Hill Storage you will always get clear, straightforward pricing on storage units in Albuquerque.
            </HeroSubtitle>
          </HeroContent>
          
          <CarouselWrapper>
            <CarouselInner>
              <CarouselTrack $offset={-currentSlide * 100}>
                {carouselImages.map((image, index) => (
                  <CarouselSlide key={index}>
                    <CarouselImage src={image.src} alt={image.alt} loading={index === 0 ? "eager" : "lazy"} />
                  </CarouselSlide>
                ))}
              </CarouselTrack>
              
              <CarouselButton $direction="prev" onClick={prevSlide} aria-label="Previous image">
                <FiChevronLeft />
              </CarouselButton>
              
              <CarouselButton $direction="next" onClick={nextSlide} aria-label="Next image">
                <FiChevronRight />
              </CarouselButton>
              
              <CarouselDots>
                {carouselImages.map((_, index) => (
                  <CarouselDot
                    key={index}
                    $active={index === currentSlide}
                    onClick={() => goToSlide(index)}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </CarouselDots>
            </CarouselInner>
          </CarouselWrapper>
        </Container>
      </HeroSection>

      {/* Our Facility Section */}
      <ContentSection>
        <Container>
          <ContentCard $delay={0}>
            <ContentCardTitle>
              <FiGrid /> Our Facility
            </ContentCardTitle>
            <ContentText>
              Opened in 2018, Nob Hill Storage is a modern, climate-controlled self storage facility in Albuquerque, NM. Our fully indoor building is located in the heart of the historic Nob Hill neighborhood, making it easy for residents and businesses across the city to access secure storage units without driving to the edge of town.
            </ContentText>
            <ContentText>
              We proudly offer a wide range of storage unit sizes—from 5x5 lockers to large 10x30 units—to accommodate everything from seasonal items and student storage to entire household moves or business inventory. Whether you need short-term storage during a move or long-term space for your belongings, our self storage in Albuquerque is designed to be simple, safe, and convenient.
            </ContentText>
          </ContentCard>

          <ContentCard $delay={100}>
            <ContentCardTitle>
              <FiMapPin /> Storage in Albuquerque, NM
            </ContentCardTitle>
            <ContentText>
              If you're searching online for <strong>"storage Albuquerque"</strong> or <strong>"storage units Albuquerque"</strong>, you're likely looking for more than just the cheapest option. You want a clean, secure place where your belongings are protected from New Mexico heat, dust, and temperature swings. Nob Hill Storage was built to offer a higher standard of indoor, climate-controlled storage right in the middle of the city.
            </ContentText>
            <ContentText>
              Our central location makes us a convenient choice for residents of Nob Hill, UNM, Downtown, Ridgecrest, and surrounding Albuquerque neighborhoods. Students, families, small business owners, and medical or legal professionals all trust our facility when they need reliable self storage in Albuquerque that doesn't feel like an afterthought.
            </ContentText>
            <ContentText>
              Whether you're downsizing, between homes, running out of garage space, or simply tired of clutter, our team is here to help you choose the right unit size and make move-in easy. The next time you type <strong>"self storage Albuquerque"</strong> or <strong>"storage units near me"</strong>, remember there's a secure, climate-controlled option waiting for you at Nob Hill Storage.
            </ContentText>
          </ContentCard>

          <StatsGrid>
            <StatCard $delay={0}>
              <StatNumber>2018</StatNumber>
              <StatLabel>Year Established</StatLabel>
            </StatCard>
            <StatCard $delay={50}>
              <StatNumber>100%</StatNumber>
              <StatLabel>Climate Controlled</StatLabel>
            </StatCard>
            <StatCard $delay={100}>
              <StatNumber>24/7</StatNumber>
              <StatLabel>Security Monitoring</StatLabel>
            </StatCard>
            <StatCard $delay={150}>
              <StatNumber>5★</StatNumber>
              <StatLabel>Customer Rating</StatLabel>
            </StatCard>
          </StatsGrid>
        </Container>
      </ContentSection>

      {/* Why Choose Us Section */}
      <ContentSection style={{ background: THEME.colors.bgAlt }}>
        <Container>
          <SectionHeader>
            <SectionBadge>Features</SectionBadge>
            <SectionTitle>Why Choose Nob Hill Storage</SectionTitle>
            <SectionSubtitle>
              We've built our facility and service around what matters most to our customers
            </SectionSubtitle>
          </SectionHeader>
          
          <FeaturesGrid>
            {features.map((feature, index) => (
              <FeatureCard key={index} $delay={index * 50}>
                <FeatureIconWrap>
                  {feature.icon}
                </FeatureIconWrap>
                <FeatureTitle>{feature.title}</FeatureTitle>
                <FeatureText>{feature.text}</FeatureText>
              </FeatureCard>
            ))}
          </FeaturesGrid>
        </Container>
      </ContentSection>

      {/* CTA Section */}
      <CTASection>
        <Container>
          <CTACard>
            <CTATitle>Ready to Get Started?</CTATitle>
            <CTAText>
              Reserve your storage unit today and experience the Nob Hill Storage difference.
            </CTAText>
<CTAButton to="#" onClick={handleReserve}>
  Reserve Now <FiChevronRight />
</CTAButton>

          </CTACard>
        </Container>
      </CTASection>
    </Page>
  );
};

export default About;