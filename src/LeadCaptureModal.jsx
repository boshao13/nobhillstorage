// // src/PromoModal.jsx
// import React, { useEffect, useRef, useState } from "react";
// import styled, { keyframes } from "styled-components";
// import emailjs from "@emailjs/browser";
// import headerImg from "./images/modalheader.png";
// import thankyouImg from "./images/thankyou.png"; // ✅ new thank-you image


// // ===== Config =====
// const STORAGE_KEY = "nh_promo_v6";
// const BUSINESS_NAME = "Nob Hill Storage";
// const PRIVACY_URL = "/privacy";
// const AUTO_OPEN_DELAY_MS = 600;

// const EMAILJS_SERVICE_ID = "service_z8yo3zn";
// const EMAILJS_TEMPLATE_ID = "template_iq7v4wv"; // combined welcome+coupon template
// const EMAILJS_PUBLIC_KEY = "FhNLnTAtmHTwmh26D";

// // Initialize EmailJS once
// emailjs.init({ publicKey: "FhNLnTAtmHTwmh26D" });

// const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(e || "").trim());

// // ===== Styles (unchanged except width/backdrop) =====
// const Backdrop = styled.div`
//   position: fixed; inset: 0; z-index: 1000;
//   background: rgba(0,0,0,0.6);
// `;
// const Shell = styled.div`
//   position: fixed;
//   inset: 0;
//   z-index: 1001;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   padding: 16px;
//   overflow-y: auto; /* allows scroll if modal is taller than viewport */
// `;

// const Card = styled.div`
//   width: 100%;
//   max-width: 720px;
//   background: #1a1a1a;
//   color: #fff;
//   border: 1px solid rgba(255,255,255,0.08);
//   border-radius: 14px;
//   box-shadow: 0 20px 60px rgba(0,0,0,0.45);
//   overflow: hidden;
//   margin: 0 auto; /* ✅ ensures it stays horizontally centered */
// `;

// const TYImage = styled.img`
//   width: 50vw;                 /* ✅ smaller width */
//   max-width: 420px;            /* limits image size on larger screens */
//   height: auto;
//   display: block;
//   margin: 30px auto 10px;      /* ✅ centered horizontally + extra top margin */
//   border-radius: 14px;

//   @media (max-width: 480px) {
//     width: 80vw;               /* more flexible on mobile */
//     max-width: none;
//     margin: 20px auto 8px;     /* slightly less margin on mobile */
//   }
// `;

// const HeaderImage = styled.img`
//   width: 90%;
//   height: auto;
//   display: block;
//   margin: 25px auto 0;       /* ✅ centers horizontally + top margin */
//   border-top-left-radius: 14px;
//   border-top-right-radius: 14px;
// `;

// const Body = styled.div` padding: 20px 18px; `;
// const Subheading = styled.p`
//   margin: 8px 0 14px 0; color: #e8e8e8; font-size: 0.98rem; line-height: 1.4;
//   strong { color: #ffd199; font-weight: 800; }
// `;
// const Row = styled.div` display: grid; gap: 10px; grid-template-columns: 1fr; margin-top: 10px; `;
// const Label = styled.label` font-size: 0.92rem; color: #eaeaea; `;
// const Input = styled.input`
//   width: 100%; background: #141414; border: 1px solid rgba(255,255,255,0.14);
//   border-radius: 10px; padding: 11px 12px; color: #fff; font-size: 1rem; outline: none;
//   &:focus { border-color: #ff6a00; box-shadow: 0 0 0 3px rgba(255,106,0,0.16); }
// `;
// const CheckRow = styled.label`
//   display: flex; gap: 10px; align-items: flex-start; color: #dcdcdc; font-size: 0.9rem; line-height: 1.35;
//   input { margin-top: 2px; } a { color: #ffb86b; }
// `;
// const ErrorMsg = styled.div`
//   margin-top: 8px; background: #26120a; border: 1px solid #ff6a00;
//   color: #ffd8c2; border-radius: 10px; padding: 8px 10px; font-size: 0.9rem;
// `;
// const Footer = styled.div`
//   border-top: 1px solid rgba(255,255,255,0.08);
//   padding: 12px 18px; display: grid; grid-template-columns: 1fr auto; gap: 10px; align-items: center;
//   @media (max-width: 480px) { grid-template-columns: 1fr; }
// `;
// const Actions = styled.div` display: grid; grid-auto-flow: column; gap: 10px; justify-content: end; `;
// const bump = keyframes` 0%{transform:scale(1)}40%{transform:scale(.98)}100%{transform:scale(1)} `;
// const pulse = keyframes` 0%{box-shadow:0 0 0 0 rgba(255,106,0,.45)}100%{box-shadow:0 0 0 16px rgba(255,106,0,0)} `;
// const Primary = styled.button`
//   appearance: none; border: none; cursor: pointer;
//   background: linear-gradient(180deg, #ff6a00, #e55d00); color: #fff; font-weight: 800;
//   border-radius: 10px; padding: 10px 14px; letter-spacing: 0.2px;
//   transition: filter 0.15s ease, transform 0.05s ease;
//   &:hover{filter:brightness(1.05)} &:active{transform:translateY(1px)}
//   &:disabled{filter:grayscale(.5) opacity(.85); cursor:not-allowed}
//   &.anim-click{animation:${bump} 260ms ease} &.anim-sending{animation:${pulse} 1s ease-out infinite}
// `;
// const Ghost = styled.button`
//   appearance: none; cursor: pointer; background: transparent; color: #e8e8e8;
//   border: 1px solid rgba(255,255,255,0.16); border-radius: 10px; padding: 10px 14px; font-weight: 700;
//   transition: background 0.15s ease; &:hover{background:rgba(255,255,255,0.06)}
// `;
// const popIn = keyframes` 0%{opacity:0;transform:translateY(8px) scale(.98)}100%{opacity:1;transform:translateY(0) scale(1)} `;
// const TYWrap = styled.div` position: fixed; inset:0; z-index:1100; display:grid; place-items:center; padding:16px; `;
// const TYCard = styled.div`
//   width: min(640px, 92vw); background:#1a1a1a; color:#fff;
//   border: 1px solid rgba(255,255,255,0.1); border-radius:14px; box-shadow:0 18px 50px rgba(0,0,0,.55);
//   overflow:hidden; animation:${popIn} 220ms ease forwards;
// `;
// const TYHead = styled.div` padding:16px 18px 8px; font-weight:800; font-size:1.15rem; letter-spacing:.2px; `;
// const TYBody = styled.div` padding:0 18px 18px; color:#e9e9e9; p{margin:8px 0} `;
// const TYActions = styled.div` padding:12px 18px; border-top:1px solid rgba(255,255,255,0.08); display:flex; justify-content:flex-end; gap:10px; `;

// // ===== Component =====
// export default function PromoModal({
//   autoOpen = true,
//   openDelayMs = AUTO_OPEN_DELAY_MS,
//   businessName = BUSINESS_NAME,
//   storageKey = STORAGE_KEY,
//   privacyUrl = PRIVACY_URL,
// }) {
//   const [open, setOpen] = useState(false);
//   const [email, setEmail] = useState("");
//   const [agree, setAgree] = useState(true);
//   const [err, setErr] = useState("");
//   const [sending, setSending] = useState(false);
//   const [btnAnim, setBtnAnim] = useState(false);
//   const [showThanks, setShowThanks] = useState(false);

//   const emailRef = useRef(null);

//   useEffect(() => {
//     if (!autoOpen) return;
//     const gate = localStorage.getItem(storageKey);
//     if (gate) return;
//     const t = setTimeout(() => setOpen(true), openDelayMs);
//     return () => clearTimeout(t);
//   }, [autoOpen, openDelayMs, storageKey]);

//   useEffect(() => {
//     if (!open) return;
//     const t = setTimeout(() => emailRef.current?.focus(), 60);
//     const onKey = (e) => { if (e.key === "Escape") handleClose("dismissed"); };
//     window.addEventListener("keydown", onKey);
//     return () => { clearTimeout(t); window.removeEventListener("keydown", onKey); };
//   }, [open]);

//   const handleClose = (reason = "dismissed") => {
//     localStorage.setItem(storageKey, reason);
//     setOpen(false);
//   };

//   const submit = async (e) => {
//     e.preventDefault();
//     setErr("");
//     setBtnAnim(true);
//     setTimeout(() => setBtnAnim(false), 280);

//     if (!emailOk(email)) { setErr("Please enter a valid email address."); return; }
//     if (!agree) { setErr("Please confirm consent to receive your code."); return; }

//     setSending(true);

//     try {
//       // Optional: demo local storage capture
//       const payload = {
//         email: String(email).trim(),
//         source: "promo_modal",
//         createdAt: new Date().toISOString(),
//       };
//       const list = JSON.parse(localStorage.getItem("nh_leads_demo") || "[]");
//       list.push(payload);
//       localStorage.setItem("nh_leads_demo", JSON.stringify(list));

//       // Only send the COMBINED template (welcome + coupon code is hardcoded in the template)
//       const params = {
//         to_email: email,
//         business_name: businessName,
//         support_email: "office@nobhillstorage.com",
//         support_phone: "(505) 585-4100",
//         location_name: "Albuquerque (Nob Hill)",
//         privacy_url: privacyUrl,
//         reservation_url: "https://nobhillstorage.com/reserve" // <-- use your real URL
//       };

//       const res = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params);
//       // If you wanted: console.log("EmailJS sent:", res.status, res.text);

//       localStorage.setItem(storageKey, "submitted");
//       setSending(false);
//       setOpen(false);
//       setShowThanks(true);
//     } catch (e) {
//       console.error("EmailJS error:", e?.status, e?.text || e); // prints exact server message
//       setSending(false);
//       setErr(e?.text || "We couldn't email the coupon right now. Please try again in a moment.");
//     }
//   };

//   return (
//     <>
//       {open && (
//         <>
//           <Backdrop onClick={() => handleClose("dismissed")} />
//           <Shell>
//             <Card onClick={(e) => e.stopPropagation()}>
//               <HeaderImage src={headerImg} alt={`${businessName} promotion`} />
//               <Body>
//                 <Subheading>
//                   Sign up for our email list and receive a <strong>$25 coupon</strong> for your next rental.
//                 </Subheading>

//                 <form onSubmit={submit} noValidate>
//                   <Row>
//                     <Label>
//                       Email
//                       <Input
//                         ref={emailRef}
//                         type="email"
//                         placeholder="you@email.com"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         autoComplete="email"
//                         aria-invalid={err && !emailOk(email) ? "true" : "false"}
//                       />
//                     </Label>

//                     <CheckRow>
//                       <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
//                       <span>
//                         Send me my coupon and occasional updates. You can unsubscribe anytime. Read our{" "}
//                         <a href={privacyUrl}>privacy policy</a>.
//                       </span>
//                     </CheckRow>

//                     {err && <ErrorMsg>{err}</ErrorMsg>}
//                   </Row>

//                   <Footer>
//                     <div />
//                     <Actions>
//                       <Ghost type="button" onClick={() => handleClose("dismissed")}>No thanks</Ghost>
//                       <Primary
//                         type="submit"
//                         disabled={sending}
//                         className={`${btnAnim ? "anim-click" : ""} ${sending ? "anim-sending" : ""}`}
//                       >
//                         {sending ? "Sending…" : "Send my coupon"}
//                       </Primary>
//                     </Actions>
//                   </Footer>
//                 </form>
//               </Body>
//             </Card>
//           </Shell>
//         </>
//       )}

//       {showThanks && (
//         <>
//           <Backdrop onClick={() => setShowThanks(false)} />
//           <TYWrap>
//             <TYCard onClick={(e) => e.stopPropagation()}>
// <TYImage src={thankyouImg} alt="Thank you" />


//               <TYHead>You're all set!</TYHead>
//               <TYBody>
//                 <p>Thanks for signing up. We’ve emailed your $25 coupon to <strong>{email}</strong>.</p>
//                 <p>If you don’t see it in a few minutes, check your spam folder.</p>
//               </TYBody>
//               <TYActions>
//                 <Primary onClick={() => setShowThanks(false)}>Close</Primary>
//               </TYActions>
//             </TYCard>
//           </TYWrap>
//         </>
//       )}
//     </>
//   );
// }
