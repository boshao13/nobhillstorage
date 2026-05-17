import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import { FiMail, FiPhone, FiCheckCircle, FiUsers, FiChevronRight } from "react-icons/fi";
import tianaHeadshot from "./images/tiana.jpg";
import teriHeadshot from "./images/terry.jpg";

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
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulseRing = keyframes`
  0% { transform: scale(1); opacity: 0.3; }
  50% { transform: scale(1.05); opacity: 0.2; }
  100% { transform: scale(1); opacity: 0.3; }
`;

// ===== Page Layout =====
const Page = styled.div`
  min-height: 100vh;
  background: ${THEME.colors.bg};
  color: ${THEME.colors.text};
  position: relative;
  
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
  max-width: 1100px;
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
  padding: 140px 0 60px;
  text-align: center;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    top: 60px;
    left: 50%;
    transform: translateX(-50%);
    width: 600px;
    height: 300px;
    background: radial-gradient(ellipse, rgba(255,106,0,.08) 0%, transparent 70%);
    pointer-events: none;
  }
  
  @media (max-width: 768px) {
    padding: 120px 0 40px;
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 1;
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
  
  svg { font-size: 16px; }
`;

const HeroTitle = styled.h1`
  font-size: clamp(2.25rem, 5vw, 3.25rem);
  font-weight: 800;
  color: ${THEME.colors.text};
  margin: 0 0 20px;
  line-height: 1.1;
  
  span {
    color: ${THEME.colors.primary};
  }
`;

const HeroSubtitle = styled.p`
  font-size: clamp(1rem, 2vw, 1.1rem);
  color: ${THEME.colors.textMuted};
  max-width: 650px;
  margin: 0 auto;
  line-height: 1.7;
`;

// ===== Team Grid =====
const TeamSection = styled.section`
  padding: 40px 0 80px;
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;
  
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    max-width: 550px;
    margin: 0 auto;
  }
`;

const TeamCard = styled.article`
  background: ${THEME.colors.surface};
  border: 1px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.xxl};
  padding: 40px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: all 0.3s ease;
  animation: ${fadeUp} 0.6s ease both;
  animation-delay: ${props => props.$delay || 0}ms;
  
  &:hover {
    transform: translateY(-6px);
    border-color: ${THEME.colors.primary}44;
    box-shadow: ${THEME.shadow.card}, 0 0 40px rgba(255,106,0,.08);
  }
  
  @media (max-width: 768px) {
    padding: 32px 24px;
  }
`;

const HeadshotWrapper = styled.div`
  position: relative;
  margin-bottom: 24px;
`;

const HeadshotRing = styled.div`
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${THEME.colors.primary}, #ff8533);
  opacity: 0.3;
  animation: ${pulseRing} 3s ease-in-out infinite;
`;

const Headshot = styled.div`
  width: 200px;
  height: 200px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid ${THEME.colors.surface};
  position: relative;
  box-shadow: 0 8px 32px rgba(0,0,0,.4);
  
  @media (max-width: 768px) {
    width: 140px;
    height: 140px;
  }
`;

const HeadshotImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`;

const MemberName = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${THEME.colors.text};
  margin: 0 0 6px;
`;

const Role = styled.h3`
  font-size: 0.9rem;
  font-weight: 600;
  color: ${THEME.colors.primary};
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin: 0 0 20px;
`;

const Bio = styled.p`
  font-size: 0.95rem;
  color: ${THEME.colors.textMuted};
  line-height: 1.7;
  margin: 0 0 24px;
  text-align: left;
`;

const HighlightList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  width: 100%;
`;

const HighlightItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: ${THEME.colors.text};
  font-size: 0.9rem;
  padding: 10px 0;
  text-align: left;
  border-bottom: 1px solid ${THEME.colors.border};
  
  &:last-child {
    border-bottom: none;
  }
  
  svg {
    color: ${THEME.colors.primary};
    font-size: 16px;
    flex-shrink: 0;
    margin-top: 2px;
  }
`;

const ContactSection = styled.div`
  width: 100%;
  padding-top: 24px;
  border-top: 1px solid ${THEME.colors.border};
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ContactLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px 20px;
  background: ${THEME.colors.surfaceAlt};
  border: 1px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.md};
  color: ${THEME.colors.text};
  font-size: 0.95rem;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s ease;
  
  svg {
    color: ${THEME.colors.primary};
    font-size: 18px;
  }
  
  &:hover {
    background: ${THEME.colors.surfaceHover};
    border-color: ${THEME.colors.primary}44;
    color: ${THEME.colors.primary};
  }
`;

// ===== CTA Section =====
const CTASection = styled.section`
  padding: 0 0 80px;
`;

const CTACard = styled.div`
  background: linear-gradient(135deg, ${THEME.colors.surfaceAlt} 0%, ${THEME.colors.surface} 100%);
  border: 1px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.xxl};
  padding: 60px 40px;
  text-align: center;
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
const Team = () => {
  const url = "https://nobhillstorage.com/team";
const handleReserve = (e) => {
  e.preventDefault(); // stops React Router from going to /reservations
  window.open(UHAUL_RESERVE_URL, "_blank", "noopener,noreferrer"); // new tab
};

  const teamMembers = [
    {
      name: "Tiana Carnes",
      role: "General Manager",
      image: tianaHeadshot,
      bio: "Tiana brings 26 years of self-storage experience and is the friendly face behind day-to-day operations at Nob Hill Storage. Her deep industry knowledge and genuine care for customers make her a trusted resource for both long-term and first-time renters. With Tiana on site, you can trust that your storage experience will be smooth, supportive, and stress-free.",
      highlights: [
        "26 years of self-storage industry experience",
        "Expert in customer relations and storage solutions",
        "Supports both long-term and first-time renter needs",
        "On-site management and daily operations oversight"
      ]
    },
    {
      name: "Teri Roberts, A.M.",
      role: "Assistant Manager",
      image: teriHeadshot,
      bio: "With over 40 years of experience in the customer service industry, Teri has built her career on a foundation of genuine care, compassion, and respect for every customer. She believes great service means more than just meeting basic needs—it is about creating a welcoming, stress-free experience where people feel truly valued. At Nob Hill Storage, Teri strives to make every interaction simple, positive, and personable.",
      highlights: [
        "40+ years of customer service excellence",
        "Dedicated to creating welcoming experiences",
        "Expert in stress-free customer interactions",
        "Personable support for all renters"
      ]
    }
  ];

  return (
    <Page>
      <title>Meet the Team | Nob Hill Storage</title>
      <meta
        name="description"
        content="Meet the team behind Nob Hill Storage in Albuquerque—experienced, customer-focused professionals delivering secure, climate-controlled storage with straightforward pricing."
      />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content="Meet the Team | Nob Hill Storage" />
      <meta
        property="og:description"
        content="Get to know the people who keep your belongings safe and your experience smooth at Nob Hill Storage."
      />
      <meta property="og:image" content="https://nobhillstorage.com/og-image.png" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Meet the Team | Nob Hill Storage" />
      <meta
        name="twitter:description"
        content="Experienced, customer-first storage professionals in Albuquerque's Nob Hill."
      />
      <meta name="twitter:image" content="https://nobhillstorage.com/og-image.png" />

      {/* Hero Section */}
      <HeroSection>
        <Container>
          <HeroContent>
            <Badge>
              <FiUsers /> Our Team
            </Badge>
            <HeroTitle>
              Meet the <span>Team</span>
            </HeroTitle>
            <HeroSubtitle>
              At Nob Hill Storage, we believe exceptional service starts with an experienced, customer-focused team. Our leadership brings decades of combined knowledge in storage and customer care.
            </HeroSubtitle>
          </HeroContent>
        </Container>
      </HeroSection>

      {/* Team Grid */}
      <TeamSection>
        <Container>
          <TeamGrid>
            {teamMembers.map((member, index) => (
              <TeamCard key={member.name} $delay={index * 100}>
                <HeadshotWrapper>
                  <HeadshotRing />
                  <Headshot>
                    <HeadshotImage 
                      src={member.image} 
                      alt={`${member.name}, ${member.role} at Nob Hill Storage`}
                    />
                  </Headshot>
                </HeadshotWrapper>
                
                <MemberName>{member.name}</MemberName>
                <Role>{member.role}</Role>
                <Bio>{member.bio}</Bio>
                
                <HighlightList>
                  {member.highlights.map((highlight, i) => (
                    <HighlightItem key={i}>
                      <FiCheckCircle />
                      {highlight}
                    </HighlightItem>
                  ))}
                </HighlightList>
                
                <ContactSection>
                  <ContactLink
                    href="mailto:office@nobhillstorage.com"
                    aria-label="Email office at Nob Hill Storage"
                  >
                    <FiMail /> office@nobhillstorage.com
                  </ContactLink>
                  <ContactLink
                    href="tel:+15055854100"
                    aria-label="Call Nob Hill Storage"
                  >
                    <FiPhone /> (505) 585-4100
                  </ContactLink>
                </ContactSection>
              </TeamCard>
            ))}
          </TeamGrid>
        </Container>
      </TeamSection>

      {/* CTA Section */}
      <CTASection>
        <Container>
          <CTACard>
            <CTATitle>Ready to Get Started?</CTATitle>
            <CTAText>
              Our team is here to help you find the perfect storage solution.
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

export default Team;