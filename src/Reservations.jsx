// src/Reservations.jsx
import React, { useEffect, useMemo, useState, useCallback } from "react";
import styled, { keyframes, css } from "styled-components";
import {
  FiCheck, FiChevronRight, FiChevronLeft, FiShield, FiLock,
  FiMapPin, FiPhone, FiBox, FiCalendar, FiUser,
  FiMail, FiHome, FiStar, FiAlertCircle,
  FiCheckCircle, FiZap, FiThumbsUp, 
  FiRefreshCw, FiCreditCard, FiEye, FiEyeOff, FiPackage,
  FiTool, FiInfo, FiPercent, FiGift
} from "react-icons/fi";
import Navbar from "./Navbar";
import Footer from "./Footer";

/* ═══════════════════════════════════════════════════════════════════════════
   THEME & CONSTANTS
   ═══════════════════════════════════════════════════════════════════════════ */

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
    borderDark: "#1a1a1a",
    
    success: "#22c55e",
    successLight: "rgba(34,197,94,.15)",
    warning: "#f59e0b",
    warningLight: "rgba(245,158,11,.15)",
    error: "#ef4444",
    errorLight: "rgba(239,68,68,.15)",
    
    accent: "#ff6a00",
    accentLight: "rgba(255,106,0,.15)",
    
    test: "#3b82f6",
    testLight: "rgba(59,130,246,.15)",
    
    discount: "#22c55e",
    discountLight: "rgba(34,197,94,.15)",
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
    glow: "0 0 40px rgba(255,106,0,.25)",
    card: "0 4px 20px rgba(0,0,0,.4)",
  },
};

const API_BASE = process.env.REACT_APP_API_BASE || "http://127.0.0.1:8081";
const ENTITY_ID = process.env.REACT_APP_ENTITY_ID || process.env.ENTITY_ID || 1;

const BUSINESS = {
  name: "Nob Hill Storage",
  phone: "(505) 585-4100",
};

// Discount configuration
const PROMO = {
  enabled: true,
  percentage: 20,
  months: 3,
  code: "WEB20",
  description: "20% OFF your first 3 months",
};

// Formspree configuration for cart abandonment
const FORMSPREE = {
  formId: process.env.REACT_APP_FORMSPREE_ID || "YOUR_FORMSPREE_ID",
  endpoint: "https://formspree.io/f/",
};

// Test mode configuration
const IS_DEV = typeof window !== 'undefined' && 
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

const TEST_MODE = {
  enabled: typeof window !== 'undefined' && 
    (new URLSearchParams(window.location.search).get('test') === '1' ||
     process.env.REACT_APP_TEST_MODE === 'true'),
  
  cards: {
    visa: "4111111111111111",
    mastercard: "5555555555554444",
    amex: "378282246310005",
    discover: "6011111111111117",
    decline: "4000000000000002",
  },
  
  contact: {
    firstName: "Test",
    lastName: "User",
    email: "office@nobhillstorage.com",
    phone: "(505) 555-0123",
    address1: "123 Central Ave NE",
    address2: "Suite 100",
    city: "Albuquerque",
    state: "NM",
    zip: "87106",
  },
  
  payment: {
    card: "4111 1111 1111 1111",
    expiry: "12/28",
    cvv: "123",
  },
};

// Size categories for grouping units
const SIZE_CATEGORIES = [
  { 
    id: "small", 
    label: "Small", 
    icon: "📦", 
    minSqft: 0, 
    maxSqft: 50,
    tagline: "Closet-sized",
  },
  { 
    id: "medium", 
    label: "Medium", 
    icon: "🛋️", 
    minSqft: 51, 
    maxSqft: 100,
    tagline: "Room-sized",
  },
  { 
    id: "large", 
    label: "Large", 
    icon: "🏠", 
    minSqft: 101, 
    maxSqft: 200,
    tagline: "Apartment-sized",
  },
  { 
    id: "xlarge", 
    label: "Extra Large", 
    icon: "🚛", 
    minSqft: 201, 
    maxSqft: 9999,
    tagline: "Garage-sized",
  },
];

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS",
  "KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY",
  "NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY"
];

/* ═══════════════════════════════════════════════════════════════════════════
   ANIMATIONS
   ═══════════════════════════════════════════════════════════════════════════ */

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.02); }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   API HELPERS
   ═══════════════════════════════════════════════════════════════════════════ */

async function fetchJSON(path) {
  const url = path.startsWith('http') ? path : `${API_BASE}${path}`;
  console.log(`[API] GET ${url}`);
  
  const res = await fetch(url, { 
    headers: { Accept: "application/json" },
  });
  
  const data = await res.json();
  console.log(`[API] Response:`, data);
  
  if (!res.ok) {
    throw new Error(data?.errorMessage || `HTTP ${res.status}`);
  }
  
  return data;
}

async function postJSON(path, body) {
  const url = path.startsWith('http') ? path : `${API_BASE}${path}`;
  console.log(`[API] POST ${url}`, body);
  
  const res = await fetch(url, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json", 
      Accept: "application/json" 
    },
    body: JSON.stringify(body),
  });
  
  const data = await res.json();
  console.log(`[API] Response:`, data);
  
  if (!res.ok || !data.success) {
    throw new Error(data?.errorMessage || "Request failed");
  }
  
  return data;
}

// Mock API for test mode
const mockAPI = {
  location: {
    success: true,
    location: {
      name: "Nob Hill Storage",
      phone: "(505) 585-4100",
      address: {
        addressLine1: "123 Central Ave NE",
        city: "Albuquerque",
        state: "NM",
        postalCode: "87106",
      },
      units: [
        {
          unitId: "test-unit-5x5",
          rentableObjectId: "test-rentable-5x5",
          unitSize: "5x5",
          width: 5,
          length: 5,
          height: 8,
          squareFootage: 25,
          cubicFootage: 200,
          monthly: 49,
          vacantUnits: 5,
          totalUnits: 10,
          unitFeature: { access: "Interior", climate: "Standard", doors: "Roll-Up" },
          insuranceOptions: [
            { insuranceId: "ins-1", description: "Basic Protection", monthlyRate: 12, coverageAmount: 2000 },
            { insuranceId: "ins-2", description: "Premium Protection", monthlyRate: 24, coverageAmount: 5000 },
          ],
        },
        {
          unitId: "test-unit-5x10",
          rentableObjectId: "test-rentable-5x10",
          unitSize: "5x10",
          width: 5,
          length: 10,
          height: 8,
          squareFootage: 50,
          cubicFootage: 400,
          monthly: 79,
          vacantUnits: 3,
          totalUnits: 8,
          unitFeature: { access: "Interior", climate: "Standard", doors: "Roll-Up" },
          insuranceOptions: [
            { insuranceId: "ins-1", description: "Basic Protection", monthlyRate: 12, coverageAmount: 2000 },
            { insuranceId: "ins-2", description: "Premium Protection", monthlyRate: 24, coverageAmount: 5000 },
          ],
        },
        {
          unitId: "test-unit-10x10",
          rentableObjectId: "test-rentable-10x10",
          unitSize: "10x10",
          width: 10,
          length: 10,
          height: 8,
          squareFootage: 100,
          cubicFootage: 800,
          monthly: 129,
          vacantUnits: 2,
          totalUnits: 6,
          unitFeature: { access: "Drive-Up", climate: "Climate Controlled", doors: "Roll-Up" },
          insuranceOptions: [
            { insuranceId: "ins-1", description: "Basic Protection", monthlyRate: 12, coverageAmount: 2000 },
            { insuranceId: "ins-2", description: "Premium Protection", monthlyRate: 24, coverageAmount: 5000 },
          ],
        },
        {
          unitId: "test-unit-10x15",
          rentableObjectId: "test-rentable-10x15",
          unitSize: "10x15",
          width: 10,
          length: 15,
          height: 10,
          squareFootage: 150,
          cubicFootage: 1500,
          monthly: 179,
          vacantUnits: 4,
          totalUnits: 5,
          unitFeature: { access: "Drive-Up", climate: "Climate Controlled", doors: "Roll-Up" },
          insuranceOptions: [
            { insuranceId: "ins-1", description: "Basic Protection", monthlyRate: 12, coverageAmount: 2000 },
            { insuranceId: "ins-2", description: "Premium Protection", monthlyRate: 24, coverageAmount: 5000 },
          ],
        },
        {
          unitId: "test-unit-10x20",
          rentableObjectId: "test-rentable-10x20",
          unitSize: "10x20",
          width: 10,
          length: 20,
          height: 10,
          squareFootage: 200,
          cubicFootage: 2000,
          monthly: 219,
          vacantUnits: 2,
          totalUnits: 4,
          unitFeature: { access: "Drive-Up", climate: "Climate Controlled", doors: "Roll-Up" },
          insuranceOptions: [
            { insuranceId: "ins-1", description: "Basic Protection", monthlyRate: 12, coverageAmount: 2000 },
            { insuranceId: "ins-2", description: "Premium Protection", monthlyRate: 24, coverageAmount: 5000 },
          ],
        },
        {
          unitId: "test-unit-10x30",
          rentableObjectId: "test-rentable-10x30",
          unitSize: "10x30",
          width: 10,
          length: 30,
          height: 12,
          squareFootage: 300,
          cubicFootage: 3600,
          monthly: 299,
          vacantUnits: 1,
          totalUnits: 2,
          unitFeature: { access: "Drive-Up", climate: "Climate Controlled", doors: "Roll-Up" },
          insuranceOptions: [
            { insuranceId: "ins-1", description: "Basic Protection", monthlyRate: 12, coverageAmount: 2000 },
            { insuranceId: "ins-2", description: "Premium Protection", monthlyRate: 24, coverageAmount: 5000 },
          ],
        },
      ],
    },
  },
  
  getCost: (unit, insurance, date) => ({
    success: true,
    costBreakDown: {
      rent: unit.monthly,
      rentTax: Math.round(unit.monthly * 0.07875 * 100) / 100,
      fees: 25,
      feesTax: 1.97,
      insurance: insurance?.monthlyRate || 0,
      insuranceTax: 0,
      moveInDeposit: 0,
      discountedRent: 0,
    },
    totalCost: Math.round((unit.monthly * 1.07875 + 25 + 1.97 + (insurance?.monthlyRate || 0)) * 100) / 100,
  }),
  
  reservation: (payload) => {
    if (payload.paymentInfo.creditCard === "4000000000000002") {
      return { success: false, errorMessage: "Card declined. Please try a different payment method." };
    }
    
    return {
      success: true,
      reservationNumber: `NHS-${Date.now().toString(36).toUpperCase()}`,
      moveInDate: payload.reservationDay,
      totalCost: 150.00,
      entity: ENTITY_ID,
    };
  },
};

/* ═══════════════════════════════════════════════════════════════════════════
   UTILITIES
   ═══════════════════════════════════════════════════════════════════════════ */

const currency = (n) => typeof n === "number" ? `$${n.toFixed(0)}` : "—";
const currencyFull = (n) => typeof n === "number" ? n.toLocaleString("en-US", { style: "currency", currency: "USD" }) : "—";

const formatDate = (str) => {
  if (!str) return "—";
  return new Date(str).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
};

const getSqFt = (unit) => (Number(unit?.width) || 0) * (Number(unit?.length) || 0);

const getDateLimits = () => {
  const min = new Date(); min.setDate(min.getDate() + 1);
  const max = new Date(); max.setMonth(max.getMonth() + 3);
  return { min: min.toISOString().slice(0, 10), max: max.toISOString().slice(0, 10) };
};

const formatCard = (v) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
const formatExpiry = (v) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};
const getCardBrand = (n) => {
  const d = n.replace(/\D/g, "");
  if (/^4/.test(d)) return "VISA";
  if (/^5[1-5]/.test(d)) return "MC";
  if (/^3[47]/.test(d)) return "AMEX";
  if (/^6/.test(d)) return "DISC";
  return "";
};

const isValidCardNumber = (num) => {
  const digits = num.replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;
  
  let sum = 0;
  let isEven = false;
  
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i], 10);
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    isEven = !isEven;
  }
  
  return sum % 10 === 0;
};

// Calculate discounted price
const getDiscountedPrice = (price) => {
  if (!PROMO.enabled) return price;
  return Math.round(price * (1 - PROMO.percentage / 100));
};

const getSavings = (price) => {
  if (!PROMO.enabled) return 0;
  return Math.round(price * PROMO.percentage / 100 * PROMO.months);
};

/* ═══════════════════════════════════════════════════════════════════════════
   STYLED COMPONENTS - LAYOUT
   ═══════════════════════════════════════════════════════════════════════════ */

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
  
  & > * {
    position: relative;
    z-index: 1;
  }
`;

const MainContent = styled.main`
  /* No padding needed - PromoBanner or TestBanner handles spacing after navbar */
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  
  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;

const Section = styled.section`
  padding: 48px 0 80px;
  animation: ${fadeIn} 0.4s ease;
  
  @media (max-width: 768px) {
    padding: 32px 0 60px;
  }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   STYLED COMPONENTS - PROMO BANNER
   ═══════════════════════════════════════════════════════════════════════════ */

const PromoBanner = styled.div`
  background: linear-gradient(135deg, ${THEME.colors.success}, #16a34a);
  padding: 16px 24px;
  text-align: center;
  position: relative;
  overflow: hidden;
  margin-top: 72px; /* Account for fixed navbar */
  
  @media (max-width: 900px) {
    margin-top: 64px;
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      45deg,
      transparent,
      transparent 10px,
      rgba(255,255,255,.05) 10px,
      rgba(255,255,255,.05) 20px
    );
    pointer-events: none;
  }
`;

const PromoContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
  position: relative;
  z-index: 1;
`;

const PromoIcon = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(255,255,255,.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #e8e8e8;
  animation: ${bounce} 2s ease infinite;
`;

const PromoText = styled.div`
  color: #e8e8e8;
  
  .headline {
    font-size: 1.25rem;
    font-weight: 800;
    letter-spacing: 0.5px;
  }
  
  .subtext {
    font-size: 0.9rem;
    opacity: 0.9;
    margin-top: 2px;
  }
  
  @media (max-width: 600px) {
    .headline { font-size: 1.1rem; }
    .subtext { font-size: 0.8rem; }
  }
`;

const PromoCode = styled.div`
  background: rgba(255,255,255,.15);
  border: 2px dashed rgba(255,255,255,.4);
  border-radius: ${THEME.radius.md};
  padding: 8px 16px;
  font-family: monospace;
  font-size: 1rem;
  font-weight: 700;
  color: #e8e8e8;
  letter-spacing: 2px;
`;

/* ═══════════════════════════════════════════════════════════════════════════
   STYLED COMPONENTS - TEST MODE BANNER
   ═══════════════════════════════════════════════════════════════════════════ */

const TestBanner = styled.div`
  background: linear-gradient(90deg, ${THEME.colors.test}, #6366f1);
  color: #e8e8e8;
  padding: 12px 24px;
  text-align: center;
  font-size: 0.9rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  
  svg { font-size: 18px; }
  
  a {
    color: #e8e8e8;
    text-decoration: underline;
    &:hover { opacity: 0.9; }
  }
`;

const TestCardSelector = styled.div`
  background: ${THEME.colors.testLight};
  border: 1px solid ${THEME.colors.test}33;
  border-radius: ${THEME.radius.md};
  padding: 16px;
  margin-bottom: 20px;
`;

const TestCardTitle = styled.div`
  font-size: 0.8rem;
  font-weight: 600;
  color: ${THEME.colors.test};
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  
  svg { font-size: 16px; }
`;

const TestCardOptions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const TestCardButton = styled.button`
  padding: 8px 12px;
  background: ${p => p.$selected ? THEME.colors.test : THEME.colors.surface};
  border: 1px solid ${p => p.$selected ? THEME.colors.test : THEME.colors.border};
  border-radius: ${THEME.radius.sm};
  color: ${p => p.$selected ? '#e8e8e8' : THEME.colors.text};
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover { border-color: ${THEME.colors.test}; }
  
  .brand { font-weight: 700; }
  .num { opacity: 0.7; font-family: monospace; margin-left: 4px; }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   STYLED COMPONENTS - HERO
   ═══════════════════════════════════════════════════════════════════════════ */

const Hero = styled.header`
  padding: 60px 24px;
  text-align: center;
  background: linear-gradient(180deg, ${THEME.colors.bgAlt} 0%, ${THEME.colors.bg} 100%);
  border-bottom: 1px solid ${THEME.colors.border};
  position: relative;
  overflow: hidden;
  
  /* When no banner above, add margin for navbar */
  ${p => p.$noTopBanner && `
    margin-top: 72px;
    
    @media (max-width: 900px) {
      margin-top: 64px;
    }
  `}
  
  &::after {
    content: '';
    position: absolute;
    top: -50%;
    left: 50%;
    transform: translateX(-50%);
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(255,106,0,.08) 0%, transparent 70%);
    pointer-events: none;
  }
`;

const HeroBadge = styled.span`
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
  position: relative;
  z-index: 1;
`;

const HeroTitle = styled.h1`
  font-size: clamp(2rem, 5vw, 2.75rem);
  font-weight: 800;
  margin: 0 0 12px;
  color: ${THEME.colors.text};
  position: relative;
  z-index: 1;
`;

const HeroSubtitle = styled.p`
  font-size: 1.1rem;
  color: ${THEME.colors.textMuted};
  max-width: 500px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

/* ═══════════════════════════════════════════════════════════════════════════
   STYLED COMPONENTS - DISCOUNT DISPLAY
   ═══════════════════════════════════════════════════════════════════════════ */

const DiscountCard = styled.div`
  background: linear-gradient(135deg, ${THEME.colors.successLight}, rgba(34,197,94,.05));
  border: 2px solid ${THEME.colors.success}44;
  border-radius: ${THEME.radius.xl};
  padding: 20px 24px;
  margin-bottom: 32px;
  display: flex;
  align-items: center;
  gap: 16px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  
  @media (max-width: 600px) {
    flex-direction: column;
    text-align: center;
  }
`;

const DiscountIconWrap = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: ${THEME.colors.success};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #e8e8e8;
  flex-shrink: 0;
`;

const DiscountInfo = styled.div`
  flex: 1;
  
  .title {
    font-size: 1.1rem;
    font-weight: 700;
    color: ${THEME.colors.success};
    margin-bottom: 4px;
  }
  
  .desc {
    font-size: 0.9rem;
    color: ${THEME.colors.textMuted};
  }
`;

const DiscountBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  background: ${THEME.colors.success};
  color: #e8e8e8;
  font-size: 0.75rem;
  font-weight: 700;
  border-radius: ${THEME.radius.full};
  margin-left: 8px;
  animation: ${pulse} 2s ease infinite;
`;

const PriceDisplay = styled.div`
  .original {
    font-size: 0.9rem;
    color: ${THEME.colors.textDim};
    text-decoration: line-through;
    margin-right: 8px;
  }
  
  .discounted {
    font-size: 1.5rem;
    font-weight: 800;
    color: ${THEME.colors.success};
  }
  
  .period {
    font-size: 0.85rem;
    color: ${THEME.colors.textMuted};
  }
  
  .savings {
    display: block;
    font-size: 0.8rem;
    color: ${THEME.colors.success};
    margin-top: 4px;
  }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   STYLED COMPONENTS - PROGRESS STEPS
   ═══════════════════════════════════════════════════════════════════════════ */

const ProgressWrap = styled.nav`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0;
  padding: 20px 24px;
  background: ${THEME.colors.surface};
  border-bottom: 1px solid ${THEME.colors.border};
`;

const StepItem = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background: none;
  border: none;
  cursor: ${p => p.$clickable ? "pointer" : "default"};
  opacity: ${p => (p.$active || p.$done) ? 1 : 0.5};
  transition: opacity 0.2s;
  
  &:hover { opacity: ${p => p.$clickable ? 1 : (p.$active || p.$done) ? 1 : 0.5}; }
  
  @media (max-width: 600px) {
    padding: 8px;
    .label { display: none; }
  }
`;

const StepCircle = styled.span`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.9rem;
  transition: all 0.3s;
  
  background: ${p => p.$done ? THEME.colors.success : p.$active ? THEME.colors.primary : THEME.colors.surfaceAlt};
  border: 2px solid ${p => p.$done ? THEME.colors.success : p.$active ? THEME.colors.primary : THEME.colors.border};
  color: ${p => (p.$done || p.$active) ? "#e8e8e8" : THEME.colors.textMuted};
  
  ${p => p.$active && css`box-shadow: 0 0 0 4px ${THEME.colors.primaryLight};`}
`;

const StepLabel = styled.span.attrs({ className: "label" })`
  font-weight: 600;
  font-size: 0.85rem;
  color: ${p => p.$active ? THEME.colors.text : THEME.colors.textMuted};
`;

const StepLine = styled.span`
  width: 32px;
  height: 2px;
  background: ${p => p.$done ? THEME.colors.success : THEME.colors.border};
  
  @media (max-width: 600px) { width: 16px; }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   STYLED COMPONENTS - SECTION HEADERS
   ═══════════════════════════════════════════════════════════════════════════ */

const SectionHead = styled.div`
  text-align: center;
  margin-bottom: 32px;
`;

const SectionTitle = styled.h2`
  font-size: 1.75rem;
  font-weight: 700;
  color: ${THEME.colors.text};
  margin: 0 0 8px;
`;

const SectionDesc = styled.p`
  font-size: 1rem;
  color: ${THEME.colors.textMuted};
  margin: 0;
`;

/* ═══════════════════════════════════════════════════════════════════════════
   STYLED COMPONENTS - SIZE CATEGORY CARDS
   ═══════════════════════════════════════════════════════════════════════════ */

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
`;

const CategoryCard = styled.button`
  position: relative;
  background: ${p => p.$selected ? THEME.colors.surfaceAlt : THEME.colors.surface};
  border: 2px solid ${p => p.$selected ? THEME.colors.primary : THEME.colors.border};
  border-radius: ${THEME.radius.xl};
  padding: 28px 24px;
  text-align: left;
  cursor: pointer;
  transition: all 0.25s ease;
  animation: ${fadeUp} 0.4s ease both;
  animation-delay: ${p => p.$delay || 0}ms;
  box-shadow: ${THEME.shadow.card};
  
  ${p => p.$selected && css`box-shadow: ${THEME.shadow.glow};`}
  ${p => p.$disabled && css`opacity: 0.5; cursor: not-allowed;`}
  
  &:hover:not(:disabled) {
    border-color: ${THEME.colors.primary};
    transform: translateY(-4px);
    box-shadow: ${THEME.shadow.lg};
  }
`;

const CategoryIcon = styled.div`
  font-size: 40px;
  margin-bottom: 12px;
`;

const CategoryLabel = styled.div`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${THEME.colors.text};
  margin-bottom: 2px;
`;

const CategoryTagline = styled.div`
  font-size: 0.85rem;
  color: ${THEME.colors.textMuted};
  margin-bottom: 16px;
`;

const CategoryMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding-top: 16px;
  border-top: 1px solid ${THEME.colors.border};
`;

const CategoryPrice = styled.div`
  .from { font-size: 0.75rem; color: ${THEME.colors.textMuted}; }
  .original { 
    font-size: 1rem; 
    color: ${THEME.colors.textDim}; 
    text-decoration: line-through;
    margin-right: 6px;
  }
  .amount { font-size: 1.5rem; font-weight: 800; color: ${THEME.colors.success}; }
  .period { font-size: 0.8rem; color: ${THEME.colors.textMuted}; }
`;

const CategoryAvail = styled.div`
  text-align: right;
  .count { font-size: 1.1rem; font-weight: 700; color: ${p => p.$low ? THEME.colors.warning : THEME.colors.success}; }
  .label { font-size: 0.75rem; color: ${THEME.colors.textMuted}; }
`;

const SelectedBadge = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 4px 10px;
  background: ${THEME.colors.primary};
  color: #e8e8e8;
  font-size: 0.7rem;
  font-weight: 700;
  border-radius: ${THEME.radius.full};
  display: flex;
  align-items: center;
  gap: 4px;
`;

/* ═══════════════════════════════════════════════════════════════════════════
   STYLED COMPONENTS - SPECIFIC SIZE SELECTOR
   ═══════════════════════════════════════════════════════════════════════════ */

const SizeSelector = styled.div`
  background: ${THEME.colors.bgAlt};
  border: 1px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.lg};
  padding: 24px;
  margin-bottom: 32px;
  animation: ${fadeUp} 0.3s ease;
`;

const SizeSelectorTitle = styled.div`
  font-weight: 600;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${THEME.colors.text};
`;

const SizeOptions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const SizeOption = styled.button`
  padding: 14px 20px;
  background: ${p => p.$selected ? THEME.colors.primary : THEME.colors.bg};
  border: 2px solid ${p => p.$selected ? THEME.colors.primary : THEME.colors.border};
  border-radius: ${THEME.radius.md};
  color: ${p => p.$selected ? "#e8e8e8" : THEME.colors.text};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: ${THEME.shadow.sm};
  
  &:hover {
    border-color: ${THEME.colors.primary};
    background: ${p => p.$selected ? THEME.colors.primary : THEME.colors.surfaceHover};
  }
  
  .size { display: block; font-size: 1.1rem; font-weight: 700; }
  .original { display: inline; font-size: 0.8rem; text-decoration: line-through; opacity: 0.6; }
  .price { display: inline; font-size: 0.85rem; color: ${p => p.$selected ? '#e8e8e8' : THEME.colors.success}; margin-left: 4px; }
  .avail { display: block; font-size: 0.75rem; opacity: 0.7; margin-top: 2px; }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   STYLED COMPONENTS - DATE PICKER
   ═══════════════════════════════════════════════════════════════════════════ */

const DatePickerBox = styled.div`
  max-width: 280px;
  margin: 0 auto 32px;
  text-align: center;
`;

const DateLabel = styled.label`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  color: ${THEME.colors.text};
  margin-bottom: 10px;
`;

const DateInput = styled.input`
  width: 100%;
  padding: 14px 16px;
  background: ${THEME.colors.surface};
  border: 2px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.md};
  color: ${THEME.colors.text};
  font-size: 1rem;
  text-align: center;
  box-shadow: ${THEME.shadow.sm};
  
  &:focus {
    outline: none;
    border-color: ${THEME.colors.primary};
    box-shadow: 0 0 0 3px ${THEME.colors.primaryLight};
  }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   STYLED COMPONENTS - INSURANCE CARDS
   ═══════════════════════════════════════════════════════════════════════════ */

const InsuranceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  max-width: 900px;
  margin: 0 auto;
`;

const InsuranceCard = styled.button`
  position: relative;
  background: ${p => p.$selected ? THEME.colors.surfaceAlt : THEME.colors.surface};
  border: 2px solid ${p => p.$selected ? THEME.colors.primary : THEME.colors.border};
  border-radius: ${THEME.radius.xl};
  padding: 28px 24px;
  text-align: center;
  cursor: pointer;
  transition: all 0.25s;
  box-shadow: ${p => p.$selected ? THEME.shadow.glow : THEME.shadow.card};
  
  ${p => p.$recommended && css`
    &::before {
      content: "Recommended";
      position: absolute;
      top: -12px;
      left: 50%;
      transform: translateX(-50%);
      padding: 6px 16px;
      background: linear-gradient(135deg, ${THEME.colors.primary}, #ff8533);
      color: #e8e8e8;
      font-size: 0.75rem;
      font-weight: 700;
      border-radius: ${THEME.radius.full};
      text-transform: uppercase;
      letter-spacing: 0.5px;
      box-shadow: 0 2px 8px rgba(255,106,0,.4);
    }
  `}
  
  &:hover { 
    border-color: ${THEME.colors.primary}; 
    transform: translateY(-4px);
    box-shadow: ${THEME.shadow.lg};
  }
`;

const InsuranceIcon = styled.div`
  width: 56px;
  height: 56px;
  margin: 0 auto 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${p => p.$active ? `linear-gradient(135deg, ${THEME.colors.primary}, #ff8533)` : THEME.colors.surfaceAlt};
  color: ${p => p.$active ? '#e8e8e8' : THEME.colors.textMuted};
  font-size: 24px;
  box-shadow: ${p => p.$active ? '0 4px 12px rgba(255,106,0,.35)' : 'none'};
`;

const InsuranceName = styled.div`
  font-size: 1.1rem;
  font-weight: 700;
  color: ${THEME.colors.text};
  margin-bottom: 8px;
`;

const InsurancePrice = styled.div`
  font-size: 1.75rem;
  font-weight: 800;
  color: ${THEME.colors.primary};
  margin-bottom: 16px;
  
  span { font-size: 0.9rem; color: ${THEME.colors.textMuted}; font-weight: 500; }
`;

const InsuranceCoverage = styled.div`
  font-size: 0.85rem;
  color: ${THEME.colors.textMuted};
  padding: 12px 16px;
  background: ${THEME.colors.bgAlt};
  border-radius: ${THEME.radius.md};
  border: 1px solid ${THEME.colors.border};
  
  strong { color: ${THEME.colors.text}; }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   STYLED COMPONENTS - FORMS
   ═══════════════════════════════════════════════════════════════════════════ */

const FormCard = styled.div`
  max-width: 600px;
  margin: 0 auto;
  background: ${THEME.colors.surface};
  border: 1px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.xl};
  padding: 32px;
  box-shadow: ${THEME.shadow.card};
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(${p => p.$cols || 2}, 1fr);
  gap: 16px;
  
  @media (max-width: 500px) { grid-template-columns: 1fr; }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  
  &.span-2 { grid-column: span 2; @media (max-width: 500px) { grid-column: span 1; } }
`;

const Label = styled.label`
  font-size: 0.85rem;
  font-weight: 600;
  color: ${THEME.colors.text};
  
  .req { color: ${THEME.colors.error}; }
`;

const Input = styled.input`
  padding: 12px 14px;
  background: ${THEME.colors.bgAlt};
  border: 2px solid ${p => p.$error ? THEME.colors.error : THEME.colors.border};
  border-radius: ${THEME.radius.md};
  color: ${THEME.colors.text};
  font-size: 1rem;
  transition: all 0.2s;
  
  &:focus { 
    outline: none; 
    border-color: ${p => p.$error ? THEME.colors.error : THEME.colors.primary}; 
    box-shadow: 0 0 0 3px ${p => p.$error ? THEME.colors.errorLight : THEME.colors.primaryLight};
    background: ${THEME.colors.surface};
  }
  &::placeholder { color: ${THEME.colors.textDim}; }
`;

const Select = styled.select`
  padding: 12px 14px;
  background: ${THEME.colors.bgAlt};
  border: 2px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.md};
  color: ${THEME.colors.text};
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s;
  
  &:focus { 
    outline: none; 
    border-color: ${THEME.colors.primary}; 
    box-shadow: 0 0 0 3px ${THEME.colors.primaryLight};
  }
  
  option {
    background: ${THEME.colors.surface};
    color: ${THEME.colors.text};
  }
`;

const InputWrap = styled.div`
  position: relative;
  
  .addon {
    position: absolute;
    right: 14px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 0.75rem;
    font-weight: 700;
    color: ${THEME.colors.primary};
  }
  
  .icon {
    position: absolute;
    right: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: ${THEME.colors.textMuted};
    cursor: pointer;
    &:hover { color: ${THEME.colors.text}; }
  }
`;

const Hint = styled.div`
  font-size: 0.75rem;
  color: ${p => p.$error ? THEME.colors.error : THEME.colors.textDim};
`;

const SecureNotice = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: ${THEME.colors.successLight};
  border: 1px solid ${THEME.colors.success}33;
  border-radius: ${THEME.radius.md};
  margin-top: 20px;
  font-size: 0.85rem;
  color: ${THEME.colors.textMuted};
  
  svg { color: ${THEME.colors.success}; font-size: 20px; flex-shrink: 0; }
`;

const AutoFillButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background: ${THEME.colors.primaryLight};
  border: 1px solid ${THEME.colors.primary}44;
  border-radius: ${THEME.radius.sm};
  color: ${THEME.colors.primary};
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 16px;
  transition: all 0.2s;
  
  &:hover { background: ${THEME.colors.primary}25; }
  
  svg { font-size: 14px; }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   STYLED COMPONENTS - SUMMARY
   ═══════════════════════════════════════════════════════════════════════════ */

const SummaryCard = styled.div`
  max-width: 700px;
  margin: 0 auto;
  background: ${THEME.colors.surface};
  border: 1px solid ${THEME.colors.border};
  border-radius: ${THEME.radius.xl};
  overflow: hidden;
  box-shadow: ${THEME.shadow.card};
`;

const SummaryHeader = styled.div`
  padding: 20px 24px;
  background: ${THEME.colors.surfaceAlt};
  border-bottom: 1px solid ${THEME.colors.border};
  
  h3 {
    margin: 0;
    font-size: 1.1rem;
    color: ${THEME.colors.text};
    display: flex;
    align-items: center;
    gap: 10px;
    svg { color: ${THEME.colors.primary}; }
  }
`;

const SummaryBody = styled.div`
  padding: 24px;
`;

const SummaryGroup = styled.div`
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid ${THEME.colors.border};
  
  &:last-child { margin-bottom: 0; padding-bottom: 0; border-bottom: none; }
  
  h4 {
    margin: 0 0 12px;
    font-size: 0.75rem;
    font-weight: 600;
    color: ${THEME.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  
  .label { color: ${THEME.colors.textMuted}; display: flex; align-items: center; gap: 8px; }
  .label svg { color: ${THEME.colors.primary}; font-size: 14px; }
  .value { font-weight: 600; color: ${THEME.colors.text}; }
  .discount { color: ${THEME.colors.success}; font-weight: 700; }
  .original { text-decoration: line-through; color: ${THEME.colors.textDim}; margin-right: 8px; }
`;

const SummaryDiscount = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  margin: 16px 0;
  background: ${THEME.colors.successLight};
  border: 1px solid ${THEME.colors.success}33;
  border-radius: ${THEME.radius.md};
  
  svg { color: ${THEME.colors.success}; font-size: 20px; }
  
  .text {
    flex: 1;
    .title { font-weight: 700; color: ${THEME.colors.success}; }
    .desc { font-size: 0.85rem; color: ${THEME.colors.textMuted}; }
  }
  
  .amount {
    font-size: 1.25rem;
    font-weight: 800;
    color: ${THEME.colors.success};
  }
`;

const SummaryTotal = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  margin-top: 16px;
  background: ${THEME.colors.surfaceAlt};
  border-radius: ${THEME.radius.md};
  border: 1px solid ${THEME.colors.primary}33;
  
  .label { font-size: 1rem; font-weight: 600; color: ${THEME.colors.text}; }
  .amount { font-size: 1.75rem; font-weight: 800; color: ${THEME.colors.primary}; }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   STYLED COMPONENTS - BUTTONS
   ═══════════════════════════════════════════════════════════════════════════ */

const ButtonRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-top: 40px;
  flex-wrap: wrap;
`;

const Button = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: ${p => p.$large ? "16px 32px" : "12px 24px"};
  border-radius: ${THEME.radius.md};
  font-weight: 700;
  font-size: ${p => p.$large ? "1rem" : "0.9rem"};
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;
  
  ${p => p.$primary && css`
    background: linear-gradient(135deg, ${THEME.colors.primary}, #ff8533);
    color: #e8e8e8;
    border-color: ${THEME.colors.primary};
    box-shadow: 0 2px 8px rgba(255,106,0,.25);
    
    &:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 16px rgba(255,106,0,.35);
    }
  `}
  
  ${p => p.$secondary && css`
    background: ${THEME.colors.bg};
    color: ${THEME.colors.text};
    border-color: ${THEME.colors.border};
    
    &:hover:not(:disabled) {
      border-color: ${THEME.colors.primary};
      color: ${THEME.colors.primary};
      background: ${THEME.colors.surfaceHover};
    }
  `}
  
  ${p => p.$ghost && css`
    background: transparent;
    color: ${THEME.colors.textMuted};
    border: none;
    padding: 8px 16px;
    
    &:hover { color: ${THEME.colors.text}; }
  `}
  
  &:disabled { opacity: 0.5; cursor: not-allowed; transform: none !important; }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   STYLED COMPONENTS - STATES
   ═══════════════════════════════════════════════════════════════════════════ */

const Loader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px;
  
  svg { font-size: 40px; color: ${THEME.colors.primary}; animation: ${spin} 1s linear infinite; }
  p { margin-top: 16px; color: ${THEME.colors.textMuted}; }
`;

const SpinningIcon = styled(FiRefreshCw)`
  animation: ${spin} 1s linear infinite;
`;

const ErrorBox = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  background: ${THEME.colors.errorLight};
  border: 1px solid ${THEME.colors.error}22;
  border-radius: ${THEME.radius.md};
  color: ${THEME.colors.error};
  margin-bottom: 24px;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  
  svg { flex-shrink: 0; margin-top: 2px; }
`;

const WarningBox = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  background: ${THEME.colors.warningLight};
  border: 1px solid ${THEME.colors.warning}22;
  border-radius: ${THEME.radius.md};
  color: #92400e;
  margin-bottom: 24px;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  font-size: 0.9rem;
  
  svg { flex-shrink: 0; margin-top: 2px; color: ${THEME.colors.warning}; }
`;

const SuccessPage = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 24px;
  text-align: center;
  background: ${THEME.colors.bg};
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: radial-gradient(circle, rgba(255,255,255,.02) 1px, transparent 1px);
    background-size: 32px 32px;
    pointer-events: none;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 20%;
    left: 50%;
    transform: translateX(-50%);
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(34,197,94,.12) 0%, transparent 70%);
    pointer-events: none;
  }
`;

const SuccessIcon = styled.div`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: ${THEME.colors.successLight};
  color: ${THEME.colors.success};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  margin-bottom: 24px;
  animation: ${pulse} 2s ease infinite;
  box-shadow: 0 8px 32px rgba(34,197,94,.3);
  position: relative;
  z-index: 1;
`;

const SuccessTitle = styled.h1`
  font-size: 2rem;
  font-weight: 800;
  color: ${THEME.colors.success};
  margin: 0 0 12px;
  position: relative;
  z-index: 1;
`;

const ConfirmBox = styled.div`
  background: ${THEME.colors.surface};
  border: 2px solid ${THEME.colors.success};
  border-radius: ${THEME.radius.xl};
  padding: 24px 40px;
  margin-bottom: 32px;
  box-shadow: ${THEME.shadow.lg};
  position: relative;
  z-index: 1;
`;

const ConfirmLabel = styled.div`
  font-size: 0.8rem;
  color: ${THEME.colors.textMuted};
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 4px;
`;

const ConfirmNumber = styled.div`
  font-size: 2rem;
  font-weight: 800;
  color: ${THEME.colors.primary};
  font-family: monospace;
`;

const TrustRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 32px;
  flex-wrap: wrap;
  padding: 32px 0;
  border-top: 1px solid ${THEME.colors.border};
  margin-top: 48px;
  position: relative;
  z-index: 1;
`;

const TrustItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${THEME.colors.textMuted};
  font-size: 0.85rem;
  
  svg { color: ${THEME.colors.success}; font-size: 18px; }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════════════════ */

export default function Reservations() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [useMockData, setUseMockData] = useState(false);
  
  const [units, setUnits] = useState([]);
  const [costResult, setCostResult] = useState(null);
  const [costLoading, setCostLoading] = useState(false);
  
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [selectedInsurance, setSelectedInsurance] = useState(null);
  const [moveInDate, setMoveInDate] = useState(getDateLimits().min);
  
  const [contact, setContact] = useState(
    TEST_MODE.enabled ? TEST_MODE.contact : {
      firstName: "", lastName: "", email: "", phone: "",
      address1: "", address2: "", city: "", state: "NM", zip: ""
    }
  );
  const [payment, setPayment] = useState(
    TEST_MODE.enabled ? TEST_MODE.payment : { card: "", expiry: "", cvv: "" }
  );
  const [showCvv, setShowCvv] = useState(false);
  
  const [success, setSuccess] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  
  const [abandonmentSent, setAbandonmentSent] = useState(false);

  // Load location data
  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    if (TEST_MODE.enabled) {
      console.log("[Reservations] Test mode active - using mock data");
      await new Promise(r => setTimeout(r, 500));
      setUnits(mockAPI.location.location.units);
      setUseMockData(true);
      setLoading(false);
      return;
    }
    
    try {
      const loc = await fetchJSON("/api/location");
      const list = loc?.location?.units || loc?.info?.units || [];
      
      if (list.length === 0) {
        throw new Error("No units returned from API");
      }
      
      setUnits(list.filter(u => (u.vacantUnits || 0) > 0));
      setUseMockData(false);
    } catch (e) {
      console.warn("[Reservations] API failed:", e.message);
      setError("Unable to load units. Please try again or call us at " + BUSINESS.phone);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  // Categorize units by size
  const categorizedUnits = useMemo(() => {
    const result = {};
    SIZE_CATEGORIES.forEach(cat => {
      const matching = units.filter(u => {
        const sqft = getSqFt(u);
        return sqft >= cat.minSqft && sqft <= cat.maxSqft;
      });
      const totalAvail = matching.reduce((sum, u) => sum + (u.vacantUnits || 0), 0);
      const minPrice = matching.length > 0 ? Math.min(...matching.map(u => u.monthly || 999)) : null;
      result[cat.id] = { ...cat, units: matching, totalAvail, minPrice };
    });
    return result;
  }, [units]);

  // Get units for selected category - COMBINED by size
  const categoryUnits = useMemo(() => {
    if (!selectedCategory) return [];
    const units = categorizedUnits[selectedCategory]?.units || [];
    
    const sizeMap = new Map();
    
    units.forEach(unit => {
      const key = `${unit.width}x${unit.length}`;
      if (!sizeMap.has(key)) {
        sizeMap.set(key, {
          ...unit,
          allUnits: [unit],
          totalVacant: unit.vacantUnits || 0,
        });
      } else {
        const existing = sizeMap.get(key);
        existing.allUnits.push(unit);
        existing.totalVacant += (unit.vacantUnits || 0);
        if (unit.monthly < existing.monthly) {
          existing.monthly = unit.monthly;
          existing.unitId = unit.unitId;
          existing.rentableObjectId = unit.rentableObjectId;
          existing.insuranceOptions = unit.insuranceOptions;
        }
      }
    });
    
    return Array.from(sizeMap.values()).sort((a, b) => {
      const aArea = a.width * a.length;
      const bArea = b.width * b.length;
      return aArea - bArea;
    });
  }, [selectedCategory, categorizedUnits]);

  // Auto-select first unit in category
  useEffect(() => {
    if (categoryUnits.length > 0 && !selectedUnit) {
      setSelectedUnit(categoryUnits[0]);
    }
  }, [categoryUnits, selectedUnit]);

  // Calculate cost when unit/insurance/date changes
  useEffect(() => {
    if (!selectedUnit) { setCostResult(null); return; }
    
    const calc = async () => {
      setCostLoading(true);
      try {
        if (useMockData) {
          await new Promise(r => setTimeout(r, 300));
          setCostResult(mockAPI.getCost(selectedUnit, selectedInsurance, moveInDate));
        } else {
          const params = new URLSearchParams({
            UnitId: selectedUnit.unitId || selectedUnit.rentableObjectId,
            ExpectedMoveInDate: new Date(moveInDate).toISOString(),
          });
          if (selectedInsurance?.insuranceId) {
            params.set("InsuranceId", selectedInsurance.insuranceId);
          }
          const result = await fetchJSON(`/api/movein/cost?${params}`);
          setCostResult(result);
        }
      } catch (e) { 
        console.error("[Cost calculation error]:", e);
        setCostResult({
          success: true,
          costBreakDown: {
            rent: selectedUnit.monthly,
            rentTax: selectedUnit.monthly * 0.07875,
            fees: 0,
            insurance: selectedInsurance?.monthlyRate || 0,
          },
          totalCost: selectedUnit.monthly * 1.07875 + (selectedInsurance?.monthlyRate || 0),
        });
      } finally {
        setCostLoading(false);
      }
    };
    
    calc();
  }, [selectedUnit, selectedInsurance, moveInDate, useMockData]);

  // Build insurance options from selected unit
  const insuranceOptions = useMemo(() => {
    const opts = selectedUnit?.insuranceOptions || [];
    return [
      { insuranceId: null, name: "No Protection", rate: 0, coverage: 0 },
      ...opts.map((o, i) => ({
        insuranceId: o.insuranceId,
        name: o.description || "Protection Plan",
        rate: o.monthlyRate || 0,
        coverage: o.coverageAmount || 2000,
        recommended: i === 0,
      })),
    ];
  }, [selectedUnit]);

  // Validation
  const isContactValid = useMemo(() => {
    const c = contact;
    return c.firstName && c.lastName && 
      c.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email) &&
      c.phone && c.phone.replace(/\D/g, "").length >= 10 &&
      c.address1 && c.city && c.state && 
      c.zip && c.zip.replace(/\D/g, "").length >= 5;
  }, [contact]);

  const isPaymentValid = useMemo(() => {
    const card = payment.card.replace(/\D/g, "");
    const exp = payment.expiry.replace(/\D/g, "");
    
    const isTestCard = TEST_MODE.enabled && Object.values(TEST_MODE.cards).includes(card);
    const cardValid = isTestCard || isValidCardNumber(card);
    
    return card.length >= 15 && cardValid && exp.length === 4 && payment.cvv.length >= 3;
  }, [payment]);

  // Cart abandonment tracking
  const sendAbandonmentNotification = useCallback(async () => {
    if (abandonmentSent || !isContactValid || success || FORMSPREE.formId === "YOUR_FORMSPREE_ID") {
      return;
    }
    
    try {
      const payload = {
        _subject: `🛒 Cart Abandoned - ${contact.firstName} ${contact.lastName}`,
        name: `${contact.firstName} ${contact.lastName}`,
        email: contact.email,
        phone: contact.phone,
        address: `${contact.address1}${contact.address2 ? ', ' + contact.address2 : ''}, ${contact.city}, ${contact.state} ${contact.zip}`,
        selectedUnit: selectedUnit ? `${selectedUnit.width}' × ${selectedUnit.length}' - ${currency(selectedUnit.monthly)}/mo` : 'None selected',
        insurance: selectedInsurance?.name || 'None',
        moveInDate: moveInDate,
        abandonedAtStep: step === 3 ? 'Contact Info' : step === 4 ? 'Payment' : step === 5 ? 'Review' : `Step ${step}`,
        timestamp: new Date().toISOString(),
        _template: "table",
      };
      
      await fetch(`${FORMSPREE.endpoint}${FORMSPREE.formId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      
      console.log("[Abandonment] Notification sent to ops team");
      setAbandonmentSent(true);
    } catch (e) {
      console.warn("[Abandonment] Failed to send notification:", e);
    }
  }, [abandonmentSent, isContactValid, success, contact, selectedUnit, selectedInsurance, moveInDate, step]);
  
  useEffect(() => {
    if (!isContactValid || step < 3 || success) return;
    
    const handleBeforeUnload = () => {
      if (!abandonmentSent && FORMSPREE.formId !== "YOUR_FORMSPREE_ID") {
        const payload = {
          _subject: `🛒 Cart Abandoned - ${contact.firstName} ${contact.lastName}`,
          name: `${contact.firstName} ${contact.lastName}`,
          email: contact.email,
          phone: contact.phone,
          selectedUnit: selectedUnit ? `${selectedUnit.width}' × ${selectedUnit.length}'` : 'None',
          abandonedAtStep: step === 3 ? 'Contact Info' : step === 4 ? 'Payment' : step === 5 ? 'Review' : `Step ${step}`,
          timestamp: new Date().toISOString(),
        };
        
        navigator.sendBeacon(
          `${FORMSPREE.endpoint}${FORMSPREE.formId}`,
          new Blob([JSON.stringify(payload)], { type: "application/json" })
        );
      }
    };
    
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && !abandonmentSent) {
        sendAbandonmentNotification();
      }
    };
    
    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isContactValid, step, success, abandonmentSent, contact, selectedUnit, sendAbandonmentNotification]);

  // Navigation
  const goTo = (n) => {
    if (n < step) return setStep(n);
    if (n === 2 && selectedUnit) setStep(2);
    else if (n === 3 && selectedUnit) setStep(3);
    else if (n === 4 && isContactValid) setStep(4);
    else if (n === 5 && isPaymentValid) setStep(5);
  };

  // Fill test data
  const fillTestContact = () => setContact(TEST_MODE.contact);
  const fillTestPayment = (cardType = "visa") => {
    const cardNum = TEST_MODE.cards[cardType] || TEST_MODE.cards.visa;
    setPayment({
      card: formatCard(cardNum),
      expiry: "12/28",
      cvv: cardType === "amex" ? "1234" : "123",
    });
  };

  // Submit reservation
  const handleSubmit = async () => {
    if (!selectedUnit || !isContactValid || !isPaymentValid) return;
    
    setSubmitting(true);
    setError(null);
    
    try {
      const payload = {
        unitId: selectedUnit.unitId || selectedUnit.rentableObjectId,
        insuranceId: selectedInsurance?.insuranceId || null,
        reservationDay: new Date(moveInDate).toISOString(),
        promoCode: PROMO.enabled ? PROMO.code : null,
        paymentInfo: {
          firstName: contact.firstName,
          lastName: contact.lastName,
          address1: contact.address1,
          address2: contact.address2 || "",
          city: contact.city,
          state: contact.state,
          zip: contact.zip.replace(/\D/g, ""),
          phone: contact.phone.replace(/\D/g, ""),
          email: contact.email,
          creditCard: payment.card.replace(/\D/g, ""),
          expirationMMYY: payment.expiry.replace(/\D/g, ""),
          csc: payment.cvv,
        },
      };
      
      let result;
      
      if (useMockData) {
        await new Promise(r => setTimeout(r, 1000));
        result = mockAPI.reservation({ paymentInfo: payload.paymentInfo });
        
        if (!result.success) {
          throw new Error(result.errorMessage);
        }
      } else {
        result = await postJSON(`/api/reservation`, payload);
      }
      
      setConfirmation({
        number: result.reservationNumber,
        date: result.moveInDate || moveInDate,
        total: result.totalCost || costResult?.totalCost,
        size: `${selectedUnit.width}x${selectedUnit.length}`,
      });
      setSuccess(true);
      
    } catch (e) {
      console.error("[Reservation error]:", e);
      setError(e.message || "Reservation failed. Please try again or call us.");
    } finally {
      setSubmitting(false);
    }
  };

  // Success page
  if (success && confirmation) {
    return (
      <SuccessPage>
        {TEST_MODE.enabled && useMockData && (
          <TestBanner style={{ position: 'absolute', top: 0, left: 0, right: 0 }}>
            <FiTool /> TEST MODE - This was a simulated reservation
          </TestBanner>
        )}
        <SuccessIcon><FiCheckCircle /></SuccessIcon>
        <SuccessTitle>Reservation Complete!</SuccessTitle>
        <p style={{ color: THEME.colors.textMuted, marginBottom: 24 }}>
          Thank you for choosing {BUSINESS.name}
        </p>
        <ConfirmBox>
          <ConfirmLabel>Confirmation Number</ConfirmLabel>
          <ConfirmNumber>{confirmation.number}</ConfirmNumber>
        </ConfirmBox>
        <p style={{ color: THEME.colors.textMuted, marginBottom: 24 }}>
          Confirmation sent to <strong style={{ color: THEME.colors.text }}>{contact.email}</strong>
        </p>
        <SummaryCard style={{ maxWidth: 400, marginBottom: 24, textAlign: 'left' }}>
          <SummaryBody>
            <SummaryRow>
              <span className="label"><FiBox /> Unit Size</span>
              <span className="value">{confirmation.size}'</span>
            </SummaryRow>
            <SummaryRow>
              <span className="label"><FiCalendar /> Move-In Date</span>
              <span className="value">{formatDate(confirmation.date)}</span>
            </SummaryRow>
            <SummaryRow>
              <span className="label"><FiCreditCard /> Amount Charged</span>
              <span className="value">{currencyFull(confirmation.total)}</span>
            </SummaryRow>
            {PROMO.enabled && (
              <SummaryRow>
                <span className="label"><FiGift /> Promo Applied</span>
                <span className="value discount">{PROMO.percentage}% OFF × {PROMO.months} months</span>
              </SummaryRow>
            )}
          </SummaryBody>
        </SummaryCard>
        <ButtonRow style={{ justifyContent: "center" }}>
          <Button $primary onClick={() => window.location.href = "/"}>
            <FiHome /> Return Home
          </Button>
        </ButtonRow>
        <p style={{ marginTop: 32, color: THEME.colors.textMuted, fontSize: "0.9rem" }}>
          Questions? Call <a href={`tel:${BUSINESS.phone}`} style={{ color: THEME.colors.primary }}>{BUSINESS.phone}</a>
        </p>
      </SuccessPage>
    );
  }

  const dateLimits = getDateLimits();

  return (
    <Page>
      <Navbar />
      
      {/* Promo Banner - directly after navbar with no gap */}
      {PROMO.enabled && (
        <PromoBanner>
          <PromoContent>
            <PromoIcon><FiGift /></PromoIcon>
            <PromoText>
              <div className="headline">{PROMO.percentage}% OFF Your First {PROMO.months} Months!</div>
              <div className="subtext">Exclusive online booking discount — automatically applied at checkout</div>
            </PromoText>
            <PromoCode>{PROMO.code}</PromoCode>
          </PromoContent>
        </PromoBanner>
      )}
      
      {TEST_MODE.enabled ? (
        <TestBanner style={!PROMO.enabled ? { marginTop: '72px' } : undefined}>
          <FiTool /> TEST MODE - Using mock data 
          <span style={{ opacity: 0.8, marginLeft: 8 }}>
            <a href="?" style={{ color: '#e8e8e8' }}>Exit test mode</a>
          </span>
        </TestBanner>
      ) : IS_DEV ? (
        <TestBanner style={{ 
          background: 'linear-gradient(90deg, #22c55e, #16a34a)',
          ...((!PROMO.enabled) ? { marginTop: '72px' } : {})
        }}>
          <FiCheckCircle /> LIVE MODE - Connected to WebSelfStorage API
          <span style={{ opacity: 0.8, marginLeft: 8 }}>
            <a href="?test=1" style={{ color: '#e8e8e8' }}>Switch to test mode</a>
          </span>
        </TestBanner>
      ) : null}
      
      <MainContent>
        <Hero $noTopBanner={!PROMO.enabled && !TEST_MODE.enabled && !IS_DEV}>
          <HeroBadge><FiZap /> Reserve Online & Save</HeroBadge>
          <HeroTitle>Find Your Storage Unit</HeroTitle>
          <HeroSubtitle>Secure, affordable storage in Albuquerque. Reserve in minutes.</HeroSubtitle>
        </Hero>

        <ProgressWrap>
          {["Size", "Protection", "Contact", "Payment", "Confirm"].map((label, i) => {
            const n = i + 1;
            const done = step > n;
            const active = step === n;
            const clickable = n < step;
            return (
              <React.Fragment key={n}>
                {i > 0 && <StepLine $done={done} />}
                <StepItem $active={active} $done={done} $clickable={clickable} onClick={() => clickable && goTo(n)}>
                  <StepCircle $active={active} $done={done}>{done ? <FiCheck /> : n}</StepCircle>
                  <StepLabel $active={active}>{label}</StepLabel>
                </StepItem>
              </React.Fragment>
            );
          })}
        </ProgressWrap>

        <Container>
          {/* STEP 1: Size Selection */}
          {step === 1 && (
            <Section>
              <SectionHead>
                <SectionTitle>Choose Your Size</SectionTitle>
                <SectionDesc>Select a category that fits your needs</SectionDesc>
              </SectionHead>

              {PROMO.enabled && (
                <DiscountCard>
                  <DiscountIconWrap><FiPercent /></DiscountIconWrap>
                  <DiscountInfo>
                    <div className="title">Online Booking Discount Applied!</div>
                    <div className="desc">Save {PROMO.percentage}% on your first {PROMO.months} months when you book online today</div>
                  </DiscountInfo>
                </DiscountCard>
              )}

              <DatePickerBox>
                <DateLabel><FiCalendar /> Move-In Date</DateLabel>
                <DateInput 
                  type="date" 
                  value={moveInDate} 
                  min={dateLimits.min} 
                  max={dateLimits.max} 
                  onChange={e => setMoveInDate(e.target.value)} 
                />
              </DatePickerBox>

              {loading ? (
                <Loader><FiRefreshCw /><p>Loading available units...</p></Loader>
              ) : error ? (
                <>
                  <ErrorBox><FiAlertCircle /><div>{error}</div></ErrorBox>
                  <ButtonRow style={{ justifyContent: 'center' }}>
                    <Button $secondary onClick={loadData}><FiRefreshCw /> Try Again</Button>
                  </ButtonRow>
                </>
              ) : (
                <>
                  {useMockData && (
                    <WarningBox>
                      <FiInfo />
                      <div>
                        <strong>Demo Mode:</strong> Showing sample units for testing. 
                        Connect your API for real inventory.
                      </div>
                    </WarningBox>
                  )}
                  
                  <CategoryGrid>
                    {SIZE_CATEGORIES.map((cat, i) => {
                      const data = categorizedUnits[cat.id];
                      const isSelected = selectedCategory === cat.id;
                      const hasUnits = data?.totalAvail > 0;
                      const originalPrice = data?.minPrice;
                      const discountedPrice = PROMO.enabled && originalPrice ? getDiscountedPrice(originalPrice) : originalPrice;
                      
                      return (
                        <CategoryCard
                          key={cat.id}
                          $selected={isSelected}
                          $disabled={!hasUnits}
                          $delay={i * 80}
                          onClick={() => { 
                            if (hasUnits) { 
                              setSelectedCategory(cat.id); 
                              setSelectedUnit(null); 
                            } 
                          }}
                          disabled={!hasUnits}
                        >
                          {isSelected && <SelectedBadge><FiCheck /> Selected</SelectedBadge>}
                          <CategoryIcon>{cat.icon}</CategoryIcon>
                          <CategoryLabel>
                            {cat.label}
                            {PROMO.enabled && <DiscountBadge><FiGift /> {PROMO.percentage}% OFF</DiscountBadge>}
                          </CategoryLabel>
                          <CategoryTagline>{cat.tagline}</CategoryTagline>
                          <CategoryMeta>
                            <CategoryPrice>
                              <div className="from">From</div>
                              {PROMO.enabled && originalPrice && (
                                <span className="original">{currency(originalPrice)}</span>
                              )}
                              <span className="amount">{discountedPrice ? currency(discountedPrice) : "—"}</span>
                              <span className="period">/mo</span>
                            </CategoryPrice>
                            <CategoryAvail $low={data?.totalAvail <= 3}>
                              <div className="count">{data?.totalAvail || 0}</div>
                              <div className="label">available</div>
                            </CategoryAvail>
                          </CategoryMeta>
                        </CategoryCard>
                      );
                    })}
                  </CategoryGrid>

                  {selectedCategory && categoryUnits.length > 1 && (
                    <SizeSelector>
                      <SizeSelectorTitle><FiPackage /> Select your size:</SizeSelectorTitle>
                      <SizeOptions>
                        {categoryUnits.map(unit => {
                          const key = `${unit.width}x${unit.length}`;
                          const isSelected = selectedUnit && 
                            selectedUnit.width === unit.width && 
                            selectedUnit.length === unit.length;
                          const availCount = unit.totalVacant || unit.vacantUnits || 0;
                          const discountedPrice = PROMO.enabled ? getDiscountedPrice(unit.monthly) : unit.monthly;
                          return (
                            <SizeOption key={key} $selected={isSelected} onClick={() => setSelectedUnit(unit)}>
                              <span className="size">{unit.width}' × {unit.length}'</span>
                              <div>
                                {PROMO.enabled && <span className="original">{currency(unit.monthly)}</span>}
                                <span className="price">{currency(discountedPrice)}/mo</span>
                              </div>
                              <span className="avail">{availCount} available</span>
                            </SizeOption>
                          );
                        })}
                      </SizeOptions>
                    </SizeSelector>
                  )}
                </>
              )}

              <ButtonRow>
                <Button $ghost onClick={() => window.history.back()}><FiChevronLeft /> Back</Button>
                <Button $primary $large disabled={!selectedUnit} onClick={() => setStep(2)}>
                  Continue <FiChevronRight />
                </Button>
              </ButtonRow>
            </Section>
          )}

          {/* STEP 2: Insurance */}
          {step === 2 && (
            <Section>
              <SectionHead>
                <SectionTitle>Protect Your Items</SectionTitle>
                <SectionDesc>Optional coverage for peace of mind</SectionDesc>
              </SectionHead>

              <InsuranceGrid>
                {insuranceOptions.map(ins => {
                  const isSelected = selectedInsurance?.insuranceId === ins.insuranceId || 
                    (!selectedInsurance && !ins.insuranceId);
                  return (
                    <InsuranceCard 
                      key={ins.insuranceId || "none"} 
                      $selected={isSelected} 
                      $recommended={ins.recommended} 
                      onClick={() => setSelectedInsurance(ins.insuranceId ? ins : null)}
                    >
                      <InsuranceIcon $active={!!ins.insuranceId}>
                        {ins.insuranceId ? <FiShield /> : <FiBox />}
                      </InsuranceIcon>
                      <InsuranceName>{ins.name}</InsuranceName>
                      <InsurancePrice>
                        {ins.rate > 0 ? (
                          <>{currency(ins.rate)}<span>/mo</span></>
                        ) : (
                          <span style={{ color: THEME.colors.textDim }}>$0</span>
                        )}
                      </InsurancePrice>
                      {ins.coverage > 0 && (
                        <InsuranceCoverage>Up to {currencyFull(ins.coverage)} coverage</InsuranceCoverage>
                      )}
                    </InsuranceCard>
                  );
                })}
              </InsuranceGrid>

              <ButtonRow>
                <Button $secondary onClick={() => setStep(1)}><FiChevronLeft /> Back</Button>
                <Button $primary $large onClick={() => setStep(3)}>Continue <FiChevronRight /></Button>
              </ButtonRow>
            </Section>
          )}

          {/* STEP 3: Contact */}
          {step === 3 && (
            <Section>
              <SectionHead>
                <SectionTitle>Your Information</SectionTitle>
                <SectionDesc>Enter your contact details</SectionDesc>
              </SectionHead>

              <FormCard>
                {TEST_MODE.enabled && (
                  <AutoFillButton onClick={fillTestContact}>
                    <FiZap /> Auto-fill test data
                  </AutoFillButton>
                )}
                
                <FormGrid>
                  <Field>
                    <Label>First Name <span className="req">*</span></Label>
                    <Input 
                      placeholder="John" 
                      value={contact.firstName} 
                      onChange={e => setContact({ ...contact, firstName: e.target.value })} 
                    />
                  </Field>
                  <Field>
                    <Label>Last Name <span className="req">*</span></Label>
                    <Input 
                      placeholder="Doe" 
                      value={contact.lastName} 
                      onChange={e => setContact({ ...contact, lastName: e.target.value })} 
                    />
                  </Field>
                  <Field>
                    <Label>Email <span className="req">*</span></Label>
                    <Input 
                      type="email" 
                      placeholder="john@example.com" 
                      value={contact.email} 
                      onChange={e => setContact({ ...contact, email: e.target.value })} 
                    />
                  </Field>
                  <Field>
                    <Label>Phone <span className="req">*</span></Label>
                    <Input 
                      type="tel" 
                      placeholder="(505) 555-1234" 
                      value={contact.phone} 
                      onChange={e => setContact({ ...contact, phone: e.target.value })} 
                    />
                  </Field>
                  <Field className="span-2">
                    <Label>Address <span className="req">*</span></Label>
                    <Input 
                      placeholder="123 Main St" 
                      value={contact.address1} 
                      onChange={e => setContact({ ...contact, address1: e.target.value })} 
                    />
                  </Field>
                  <Field className="span-2">
                    <Label>Apt / Suite</Label>
                    <Input 
                      placeholder="Optional" 
                      value={contact.address2} 
                      onChange={e => setContact({ ...contact, address2: e.target.value })} 
                    />
                  </Field>
                  <Field>
                    <Label>City <span className="req">*</span></Label>
                    <Input 
                      placeholder="Albuquerque" 
                      value={contact.city} 
                      onChange={e => setContact({ ...contact, city: e.target.value })} 
                    />
                  </Field>
                  <Field>
                    <Label>State <span className="req">*</span></Label>
                    <Select 
                      value={contact.state} 
                      onChange={e => setContact({ ...contact, state: e.target.value })}
                    >
                      {US_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                    </Select>
                  </Field>
                  <Field>
                    <Label>ZIP <span className="req">*</span></Label>
                    <Input 
                      placeholder="87108" 
                      value={contact.zip} 
                      onChange={e => setContact({ ...contact, zip: e.target.value })} 
                    />
                  </Field>
                </FormGrid>
              </FormCard>

              <ButtonRow>
                <Button $secondary onClick={() => setStep(2)}><FiChevronLeft /> Back</Button>
                <Button $primary $large disabled={!isContactValid} onClick={() => setStep(4)}>
                  Continue <FiChevronRight />
                </Button>
              </ButtonRow>
            </Section>
          )}

          {/* STEP 4: Payment */}
          {step === 4 && (
            <Section>
              <SectionHead>
                <SectionTitle>Payment</SectionTitle>
                <SectionDesc>Enter your card details</SectionDesc>
              </SectionHead>

              <FormCard>
                {TEST_MODE.enabled && (
                  <TestCardSelector>
                    <TestCardTitle><FiTool /> Test Cards</TestCardTitle>
                    <TestCardOptions>
                      <TestCardButton 
                        $selected={payment.card.replace(/\D/g, "") === TEST_MODE.cards.visa}
                        onClick={() => fillTestPayment("visa")}
                      >
                        <span className="brand">VISA</span>
                        <span className="num">4111...1111</span>
                      </TestCardButton>
                      <TestCardButton 
                        $selected={payment.card.replace(/\D/g, "") === TEST_MODE.cards.mastercard}
                        onClick={() => fillTestPayment("mastercard")}
                      >
                        <span className="brand">MC</span>
                        <span className="num">5555...4444</span>
                      </TestCardButton>
                      <TestCardButton 
                        $selected={payment.card.replace(/\D/g, "") === TEST_MODE.cards.amex}
                        onClick={() => fillTestPayment("amex")}
                      >
                        <span className="brand">AMEX</span>
                        <span className="num">3782...0005</span>
                      </TestCardButton>
                      <TestCardButton 
                        $selected={payment.card.replace(/\D/g, "") === TEST_MODE.cards.decline}
                        onClick={() => fillTestPayment("decline")}
                        style={{ borderColor: THEME.colors.error + '66' }}
                      >
                        <span className="brand" style={{ color: THEME.colors.error }}>DECLINE</span>
                        <span className="num">4000...0002</span>
                      </TestCardButton>
                    </TestCardOptions>
                  </TestCardSelector>
                )}
                
                <FormGrid $cols={1}>
                  <Field>
                    <Label>Card Number <span className="req">*</span></Label>
                    <InputWrap>
                      <Input 
                        placeholder="1234 5678 9012 3456" 
                        value={payment.card} 
                        onChange={e => setPayment({ ...payment, card: formatCard(e.target.value) })} 
                        maxLength={19} 
                      />
                      <span className="addon">{getCardBrand(payment.card)}</span>
                    </InputWrap>
                  </Field>
                  <FormGrid $cols={2}>
                    <Field>
                      <Label>Expiration <span className="req">*</span></Label>
                      <Input 
                        placeholder="MM/YY" 
                        value={payment.expiry} 
                        onChange={e => setPayment({ ...payment, expiry: formatExpiry(e.target.value) })} 
                        maxLength={5} 
                      />
                    </Field>
                    <Field>
                      <Label>CVV <span className="req">*</span></Label>
                      <InputWrap>
                        <Input 
                          type={showCvv ? "text" : "password"} 
                          placeholder="123" 
                          value={payment.cvv} 
                          onChange={e => setPayment({ ...payment, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })} 
                          maxLength={4} 
                        />
                        <span className="icon" onClick={() => setShowCvv(!showCvv)}>
                          {showCvv ? <FiEyeOff /> : <FiEye />}
                        </span>
                      </InputWrap>
                      <Hint>3-4 digits on back</Hint>
                    </Field>
                  </FormGrid>
                </FormGrid>
                <SecureNotice>
                  <FiLock />
                  <span>
                    Your payment is encrypted and processed securely.
                    {TEST_MODE.enabled && " (Test mode - no real charges)"}
                  </span>
                </SecureNotice>
              </FormCard>

              <ButtonRow>
                <Button $secondary onClick={() => setStep(3)}><FiChevronLeft /> Back</Button>
                <Button $primary $large disabled={!isPaymentValid} onClick={() => setStep(5)}>
                  Review <FiChevronRight />
                </Button>
              </ButtonRow>
            </Section>
          )}

          {/* STEP 5: Review & Confirm */}
          {step === 5 && (
            <Section>
              <SectionHead>
                <SectionTitle>Review & Confirm</SectionTitle>
                <SectionDesc>Verify your information before completing</SectionDesc>
              </SectionHead>

              {error && (
                <ErrorBox>
                  <FiAlertCircle />
                  <div><strong>Error:</strong> {error}</div>
                </ErrorBox>
              )}

              {TEST_MODE.enabled && useMockData && (
                <WarningBox>
                  <FiInfo />
                  <div>
                    <strong>Test Mode:</strong> This will create a simulated reservation. 
                    No real charges will be made.
                  </div>
                </WarningBox>
              )}

              <SummaryCard>
                <SummaryHeader>
                  <h3><FiBox /> Reservation Summary</h3>
                </SummaryHeader>
                <SummaryBody>
                  <SummaryGroup>
                    <h4>Unit Details</h4>
                    <SummaryRow>
                      <span className="label"><FiBox /> Size</span>
                      <span className="value">{selectedUnit?.width}' × {selectedUnit?.length}'</span>
                    </SummaryRow>
                    <SummaryRow>
                      <span className="label"><FiCalendar /> Move-In Date</span>
                      <span className="value">{formatDate(moveInDate)}</span>
                    </SummaryRow>
                    <SummaryRow>
                      <span className="label"><FiShield /> Protection</span>
                      <span className="value">{selectedInsurance?.name || "None"}</span>
                    </SummaryRow>
                  </SummaryGroup>

                  <SummaryGroup>
                    <h4>Contact Information</h4>
                    <SummaryRow>
                      <span className="label"><FiUser /> Name</span>
                      <span className="value">{contact.firstName} {contact.lastName}</span>
                    </SummaryRow>
                    <SummaryRow>
                      <span className="label"><FiMail /> Email</span>
                      <span className="value">{contact.email}</span>
                    </SummaryRow>
                    <SummaryRow>
                      <span className="label"><FiPhone /> Phone</span>
                      <span className="value">{contact.phone}</span>
                    </SummaryRow>
                    <SummaryRow>
                      <span className="label"><FiMapPin /> Address</span>
                      <span className="value">{contact.city}, {contact.state} {contact.zip}</span>
                    </SummaryRow>
                  </SummaryGroup>

                  <SummaryGroup>
                    <h4>Payment Method</h4>
                    <SummaryRow>
                      <span className="label"><FiCreditCard /> Card</span>
                      <span className="value">
                        {getCardBrand(payment.card)} •••• {payment.card.slice(-4)}
                      </span>
                    </SummaryRow>
                  </SummaryGroup>

                  {costResult?.costBreakDown && (
                    <SummaryGroup>
                      <h4>Cost Breakdown</h4>
                      <SummaryRow>
                        <span className="label">Monthly Rent</span>
                        <span className="value">
                          {PROMO.enabled && (
                            <span className="original">{currencyFull(costResult.costBreakDown.rent)}</span>
                          )}
                          {currencyFull(PROMO.enabled ? getDiscountedPrice(costResult.costBreakDown.rent) : costResult.costBreakDown.rent)}
                        </span>
                      </SummaryRow>
                      <SummaryRow>
                        <span className="label">Tax</span>
                        <span className="value">{currencyFull(costResult.costBreakDown.rentTax)}</span>
                      </SummaryRow>
                      {costResult.costBreakDown.fees > 0 && (
                        <SummaryRow>
                          <span className="label">Admin Fee</span>
                          <span className="value">{currencyFull(costResult.costBreakDown.fees)}</span>
                        </SummaryRow>
                      )}
                      {costResult.costBreakDown.insurance > 0 && (
                        <SummaryRow>
                          <span className="label">Insurance</span>
                          <span className="value">{currencyFull(costResult.costBreakDown.insurance)}</span>
                        </SummaryRow>
                      )}
                    </SummaryGroup>
                  )}

                  {PROMO.enabled && selectedUnit && (
                    <SummaryDiscount>
                      <FiGift />
                      <div className="text">
                        <div className="title">Web Booking Discount Applied!</div>
                        <div className="desc">{PROMO.percentage}% off for {PROMO.months} months</div>
                      </div>
                      <div className="amount">-{currencyFull(getSavings(selectedUnit.monthly))}</div>
                    </SummaryDiscount>
                  )}

                  <SummaryTotal>
                    <span className="label">Total Due Today</span>
                    <span className="amount">
                      {costLoading ? "..." : currencyFull(
                        PROMO.enabled && costResult?.totalCost 
                          ? costResult.totalCost - (selectedUnit?.monthly * PROMO.percentage / 100)
                          : costResult?.totalCost || selectedUnit?.monthly
                      )}
                    </span>
                  </SummaryTotal>
                </SummaryBody>
              </SummaryCard>

              <ButtonRow>
                <Button $secondary onClick={() => setStep(4)}><FiChevronLeft /> Back</Button>
                <Button $primary $large onClick={handleSubmit} disabled={submitting || costLoading}>
                  {submitting ? (
                    <>
                      <SpinningIcon /> 
                      Processing...
                    </>
                  ) : (
                    <>Complete Reservation <FiCheckCircle /></>
                  )}
                </Button>
              </ButtonRow>
            </Section>
          )}

          <TrustRow>
            <TrustItem><FiLock /> Secure Payment</TrustItem>
            <TrustItem><FiShield /> No Hidden Fees</TrustItem>
            <TrustItem><FiStar /> 4.8★ Rated</TrustItem>
            <TrustItem><FiThumbsUp /> Month-to-Month</TrustItem>
          </TrustRow>
        </Container>
      </MainContent>
      
      <Footer />
    </Page>
  );
}