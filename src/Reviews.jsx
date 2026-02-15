import React, { useMemo } from "react";
import styled, { keyframes } from "styled-components";
import { FiStar, FiExternalLink, FiCheckCircle } from "react-icons/fi";

// ===== Theme Constants =====
const THEME = {
  colors: {
    primary: "#ff6a00",
    primaryLight: "rgba(255,106,0,.15)",
    primaryGlow: "rgba(255,106,0,.30)",
    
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
    
    star: "#ff6a00",
    starEmpty: "#444444",
    
    success: "#22c55e",
    google: "#4285f4",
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
  },
};

// ===== Animations =====
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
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

const RatingOverview = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 24px;
  padding: 16px 24px;
  background: ${THEME.colors.surface};
  border: 1px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.lg};
`;

const RatingNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 800;
  color: ${THEME.colors.primary};
  line-height: 1;
`;

const RatingDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const RatingStars = styled.div`
  display: flex;
  gap: 2px;
  
  svg {
    font-size: 18px;
    color: ${THEME.colors.star};
  }
`;

const RatingCount = styled.span`
  font-size: 0.9rem;
  color: ${THEME.colors.textMuted};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  width: 100%;
  max-width: 1200px;
  position: relative;
  z-index: 1;
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const ReviewCard = styled.article`
  background: ${THEME.colors.surface};
  border: 1px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.xl};
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-shadow: ${THEME.shadow.card};
  transition: all 0.3s ease;
  animation: ${fadeUp} 0.5s ease both;
  animation-delay: ${props => props.$delay || 0}ms;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: ${THEME.shadow.lg};
    border-color: ${THEME.colors.primary}55;
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const AuthorInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Avatar = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${THEME.colors.primary}, #ff8533);
  color: #e8e8e8;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
  flex-shrink: 0;
`;

const AuthorDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const AuthorName = styled.span`
  font-weight: 600;
  color: ${THEME.colors.text};
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 6px;
  
  svg {
    color: ${THEME.colors.success};
    font-size: 14px;
  }
`;

const ReviewDate = styled.time`
  font-size: 0.85rem;
  color: ${THEME.colors.textDim};
`;

const SourceBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: ${props => props.$google ? '#4285f422' : THEME.colors.primaryLight};
  border: 1px solid ${props => props.$google ? '#4285f433' : THEME.colors.primary + '22'};
  color: ${props => props.$google ? '#4285f4' : THEME.colors.primary};
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: ${THEME.radius.full};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const Stars = styled.div`
  display: flex;
  gap: 3px;
  
  svg {
    font-size: 16px;
    color: ${THEME.colors.star};
    
    &.empty {
      color: ${THEME.colors.starEmpty};
    }
  }
`;

const Body = styled.blockquote`
  margin: 0;
  color: ${THEME.colors.text};
  font-size: 1rem;
  line-height: 1.6;
  flex-grow: 1;
  
  &::before {
    content: '"';
    color: ${THEME.colors.primary};
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 0;
    margin-right: 4px;
  }
  
  &::after {
    content: '"';
    color: ${THEME.colors.primary};
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 0;
    margin-left: 2px;
  }
`;

const CTAWrap = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 48px;
`;

const CTAButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 32px;
  background: linear-gradient(135deg, ${THEME.colors.primary}, #ff8533);
  color: #e8e8e8;
  font-size: 1rem;
  font-weight: 700;
  border: none;
  border-radius: ${THEME.radius.md};
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(255,106,0,.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 24px rgba(255,106,0,.4);
  }
  
  svg {
    font-size: 18px;
  }
`;

const TrustIndicators = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  margin-top: 32px;
  flex-wrap: wrap;
  
  @media (max-width: 640px) {
    gap: 16px;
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

// ===== Review Data =====
const REVIEWS = [
  {
    rating: 5,
    text:
      "This facility is safe and clean! Tiana is always very friendly and helpful. She does what she can to get you in a unit when you need it. As a busy mom and business owner, exceptional customer service like that helps me get things taken care of.",
    author: "Lea Craver",
    date: "2025-02-14",
    source: "Google",
  },
  {
    rating: 5,
    text:
      "I'm excited to see Tiana and Terri back in their new positions. They run a tight ship. They are the dynamic duo.",
    author: "Honest Giving",
    date: "2025-09-12",
    source: "Google",
  },
  {
    rating: 5,
    text:
      "The office staff and manager are very responsive and provide great service. We have been here for 4 years and the new management is so great to deal with!",
    author: "Katie Gentry-Funk",
    date: "2025-10-08",
    source: "Google",
  },
];

// ===== Utility Functions =====
const getInitials = (name) => {
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
};

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { 
    month: "short", 
    day: "numeric", 
    year: "numeric" 
  });
};

const renderStars = (rating) => {
  return Array.from({ length: 5 }, (_, i) => (
    <FiStar 
      key={i} 
      className={i < rating ? "" : "empty"}
      fill={i < rating ? THEME.colors.star : "none"}
    />
  ));
};

// ===== Component =====
const Reviews = () => {
  const aggregate = useMemo(() => {
    const count = REVIEWS.length;
    const sum = REVIEWS.reduce((acc, r) => acc + (r.rating || 0), 0);
    const rating = count ? Math.round((sum / count) * 10) / 10 : 0;
    return { rating, count };
  }, []);

  const jsonLd = useMemo(() => {
    const data = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Nob Hill Storage",
      url: "https://nobhillstorage.com",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: String(aggregate.rating),
        reviewCount: String(aggregate.count),
        bestRating: "5",
        worstRating: "1",
      },
      review: REVIEWS.map((r) => ({
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: String(r.rating),
          bestRating: "5",
          worstRating: "1",
        },
        reviewBody: r.text,
        author: { "@type": "Person", name: r.author },
        datePublished: r.date,
        publisher: { "@type": "Organization", name: r.source },
      })),
    };
    return JSON.stringify(data);
  }, [aggregate]);

  const track = (eventName, params) => {
    if (window.gtag) window.gtag("event", eventName, params);
  };

  return (
    <Wrapper aria-labelledby="reviews-heading">
      <HeaderContainer>
        <Badge>
          <FiStar fill="currentColor" /> Customer Reviews
        </Badge>
        <SectionHeader id="reviews-heading">
          Trusted by Albuquerque Locals
        </SectionHeader>
        <SubHeader>
          See what our customers say about their experience at Nob Hill Storage
        </SubHeader>
        

      </HeaderContainer>

      <Grid>
        {REVIEWS.map((review, idx) => (
          <ReviewCard
            key={idx}
            $delay={idx * 100}
            itemScope
            itemType="https://schema.org/Review"
            aria-label={`Review by ${review.author}`}
          >
            <CardHeader>
              <AuthorInfo>
                <Avatar>{getInitials(review.author)}</Avatar>
                <AuthorDetails>
                  <AuthorName>
                    <span itemProp="author">{review.author}</span>
                    <FiCheckCircle title="Verified Customer" />
                  </AuthorName>
                  <ReviewDate dateTime={review.date} itemProp="datePublished">
                    {formatDate(review.date)}
                  </ReviewDate>
                </AuthorDetails>
              </AuthorInfo>
              <SourceBadge $google={review.source === "Google"}>
                {review.source}
              </SourceBadge>
            </CardHeader>
            
            <Stars aria-label={`${review.rating} out of 5 stars`}>
              {renderStars(review.rating)}
            </Stars>
            
            <Body itemProp="reviewBody">{review.text}</Body>
          </ReviewCard>
        ))}
      </Grid>

      <CTAWrap>
        <CTAButton
          href="https://www.google.com/search?q=Nob+Hill+Storage+Reviews"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            track("click_reviews_cta", {
              event_category: "engagement",
              event_label: "Read More Reviews",
              value: 1,
            })
          }
          aria-label="Read more Nob Hill Storage reviews on Google"
        >
          Read All Reviews <FiExternalLink />
        </CTAButton>
      </CTAWrap>

      <TrustIndicators>
        <TrustItem>
          <FiCheckCircle /> Verified Reviews
        </TrustItem>
        <TrustItem>
          <FiCheckCircle /> Real Customers
        </TrustItem>
        <TrustItem>
          <FiCheckCircle /> 5-Star Rated
        </TrustItem>
      </TrustIndicators>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
    </Wrapper>
  );
};

export default Reviews;