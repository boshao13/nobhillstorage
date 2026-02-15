// import { useEffect, useState, useCallback } from "react";
// import styled, { keyframes } from "styled-components";
// import promoHeaderImage from "./images/20.png"; // ⭐ Image header

// const MODAL_STORAGE_KEY = "nhs_20off_seen_v3";

// // --- Animations ---
// const fadeIn = keyframes`
//   from { opacity: 0; transform: translateY(10px) scale(0.96); }
//   to { opacity: 1; transform: translateY(0) scale(1); }
// `;

// // --- Overlay ---
// const ModalOverlay = styled.div`
//   position: fixed;
//   inset: 0;
//   background: rgba(0,0,0,0.4); /* 👈 Reduced opacity */
//   backdrop-filter: blur(8px);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   padding: 1.5rem;
//   z-index: 9999;
// `;


// const ModalCard = styled.div`
//   position: relative;
//   max-width: 600px;     /* ⭐ Wider on desktop */
//   width: 100%;
//   padding: 1.5rem 1.6rem 1.4rem;
//   border-radius: 20px;

//   background: repeating-linear-gradient(
//     to bottom,
//     #0d0d0d,
//     #0d0d0d 10px,
//     #191919 10px,
//     #191919 20px
//   );
//   animation: ${fadeIn} 0.25s ease-out;
//   color: #f5f5f5;
//   box-shadow: 0 18px 45px rgba(0,0,0,0.75);

//   &::before {
//     content: "";
//     position: absolute;
//     inset: -2px;
//     border-radius: 24px;
//     z-index: -1;
//     background: conic-gradient(
//       from 140deg,
//       #ff6a00,
//       #ffb347,
//       #e55d00,
//       #ff6a00
//     );
//     opacity: 0.9;
//   }

//   /* Mobile keeps the original sizing */
//   @media (max-width: 768px) {
//     max-width: 100%;
//     padding: 1.4rem 1.25rem 1.25rem;
//   }
// `;


// // Close Button
// const CloseButton = styled.button`
//   position: absolute;
//   top: 10px;
//   right: 12px;
//   background: rgba(255, 255, 255, 0.06);
//   border-radius: 999px;
//   border: none;
//   width: 28px;
//   height: 28px;
//   color: white;
//   font-size: 17px;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   backdrop-filter: blur(6px);
//   transition: 0.15s;

//   &:hover {
//     transform: scale(1.07);
//     background: rgba(255, 255, 255, 0.12);
//   }
// `;

// // Header Image
// const HeaderImage = styled.img`
//   width: 100%;
//   display: block;
//   border-radius: 16px;
//   margin-bottom: 1rem;
// `;

// // Attention Grabbing Line
// const CatchyLine = styled.h2`
//   font-size: 1.45rem;
//   font-weight: 800;
//   color: #ff6a00;
//   text-align: center;
//   margin-bottom: 0.8rem;
//   text-transform: uppercase;
//   letter-spacing: 0.04em;
// `;

// // Subheadline
// const Subtitle = styled.p`
//   font-size: 0.95rem;
//   color: #d0d0d0;
//   text-align: center;
//   line-height: 1.55;
//   margin-bottom: 1.3rem;
// `;

// // Bullets
// const BulletList = styled.ul`
//   list-style: none;
//   padding: 0;
//   margin: 0 0 1.4rem;
// `;

// const BulletItem = styled.li`
//   padding-left: 1.4rem;
//   margin-bottom: 0.45rem;
//   font-size: 0.9rem;
//   color: #fafafa;
//   position: relative;

//   &::before {
//     content: "✓";
//     position: absolute;
//     left: 0;
//     color: #ff6a00;
//     font-weight: 700;
//   }
// `;

// // Buttons
// const ButtonRow = styled.div`
//   display: flex;
//   gap: 0.75rem;
//   margin-bottom: 0.4rem;
// `;

// const PrimaryButton = styled.a`
//   flex: 1;
//   background: linear-gradient(135deg, #ff941f, #ff6a00);
//   color: #1a120a;
//   font-weight: 600;
//   text-align: center;
//   padding: 0.75rem 1rem;
//   border-radius: 10px;
//   font-size: 0.95rem;
//   border: 1px solid #ff6a00;
//   text-decoration: none;
//   box-shadow: 0 10px 25px rgba(0,0,0,0.6);
//   transition: 0.16s;

//   &:hover {
//     transform: translateY(-2px);
//     filter: brightness(1.05);
//     box-shadow: 0 14px 30px rgba(0,0,0,0.75);
//   }
// `;

// const SecondaryButton = styled.button`
//   padding: 0.75rem 1.1rem;
//   border-radius: 10px;
//   border: 1px solid rgba(255,255,255,0.18);
//   background: rgba(0,0,0,0.3);
//   color: #ffffff;
//   font-size: 0.9rem;
//   min-width: 110px;
//   cursor: pointer;
//   transition: 0.16s;

//   &:hover {
//     background: rgba(255,255,255,0.07);
//     border-color: rgba(255,255,255,0.35);
//   }
// `;

// const FinePrint = styled.p`
//   font-size: 0.75rem;
//   color: #999;
//   text-align: center;
//   margin-top: 0.6rem;
// `;

// // --- Component ---
// const PromoModal = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   useEffect(() => {
//     const seen = localStorage.getItem(MODAL_STORAGE_KEY) === "true";
//     if (!seen) {
//       const timer = setTimeout(() => setIsOpen(true), 1500);
//       return () => clearTimeout(timer);
//     }
//   }, []);

//   const closeModal = useCallback(() => {
//     setIsOpen(false);
//     localStorage.setItem(MODAL_STORAGE_KEY, "true");
//   }, []);

//   if (!isOpen) return null;

//   const handlePrimaryClick = () => {
//     if (window.gtag) {
//       window.gtag("event", "promo_modal_click", {
//         event_category: "engagement",
//         event_label: "20% Promo Click",
//       });
//     }
//   };

//   return (
//     <ModalOverlay onClick={closeModal}>
//       <ModalCard onClick={(e) => e.stopPropagation()}>
//         <CloseButton onClick={closeModal}>×</CloseButton>

//         <HeaderImage src={promoHeaderImage} alt="20% Off" />

//         <CatchyLine>Unlock Premium Storage for Less</CatchyLine>

//         <Subtitle>
//           Get an exclusive <strong>20% OFF</strong> your first 3 months of climate-controlled storage in Nob Hill.
//         </Subtitle>

//         <BulletList>
//           <BulletItem>Secure, climate-controlled units</BulletItem>
//           <BulletItem>Located in the heart of Albuquerque</BulletItem>
//           <BulletItem>Easy drive-in access & friendly staff</BulletItem>
//         </BulletList>

//         <ButtonRow>
//           <PrimaryButton
//             href="https://www.uhaul.com/Locations/Self-Storage-near-Albuquerque-NM-87108/1038931/"
//             target="_blank"
//             rel="noopener noreferrer"
//             onClick={handlePrimaryClick}
//           >
//             See Available Units
//           </PrimaryButton>

//           <SecondaryButton onClick={closeModal}>
//             Maybe Later
//           </SecondaryButton>
//         </ButtonRow>

//         <FinePrint>*Discount applies to first 3 rental months.</FinePrint>
//       </ModalCard>
//     </ModalOverlay>
//   );
// };

// export default PromoModal;
