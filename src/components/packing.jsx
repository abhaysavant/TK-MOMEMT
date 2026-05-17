// import { useState } from "react";

// const GOLD = "#C9971C";
// const GOLD_LIGHT = "#E8B52A";
// const DARK = "#1a1a1a";
// const SOFT_BG = "#f7f6f2";

// const packages = [
//   {
//     name: "Silver Package",
//     price: "₹24,499/-",
//     features: [
//       "One day photography",
//       "One traditional photo + One traditional video",
//       "One album of 30 Sheets",
//       "One traditional film in pendrive",
//       "All raw data at link on drive",
//     ],
//   },
//   {
//     name: "Golden Package",
//     price: "₹49,999/-",
//     features: [
//       "Two day photography",
//       "Lagan Sagai + Wedding",
//       "One traditional video + One traditional photo camera in each function",
//       "One highlight video",
//       "One reel for social media of wedding",
//       "One traditional film in pendrive",
//       "30 sheet album",
//       "100 edited pictures",
//       "10 photos for social media",
//     ],
//     highlight: true,
//   },
// ];

// const services = [
//   { label: "Wedding Photography", price: "₹25,000+" },
//   { label: "Event Photography", price: "₹8,000+" },
//   { label: "Birthday Shoots", price: "₹5,000+" },
//   { label: "Corporate Shoots", price: "₹3,000+" },
//   { label: "Baby Shoots", price: "₹4,000+" },
//   { label: "Candid Photography", price: "₹6,000+" },
//   { label: "Video Editing", price: "₹2,000+" },
//   { label: "Drone Shoots", price: "₹10,000+" },
//   { label: "Pre-Wedding Shoots", price: "₹15,000+" },
// ];

// const addons = [
//   "Photo Album Creation",
//   "Same Day Editing",
//   "Drone Coverage",
//   "Video Highlights",
//   "Extra Photographer",
//   "Photo Booth Setup",
//   "Live Streaming",
//   "Raw Photo Files",
// ];

// const CameraIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
//     <circle cx="12" cy="13" r="4"/>
//   </svg>
// );

// const CheckIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//     <polyline points="20 6 9 17 4 12"/>
//   </svg>
// );

// export default function AkshatPhotography() {
//   const [step, setStep] = useState(0); // 0=packages, 1=services, 2=date, 3=contact
//   const [selectedPackage, setSelectedPackage] = useState(null);
//   const [selectedService, setSelectedService] = useState(null);
//   const [selectedAddons, setSelectedAddons] = useState([]);
//   const [date, setDate] = useState("");
//   const [form, setForm] = useState({ name: "", email: "", mobile: "" });
//   const [submitted, setSubmitted] = useState(false);
//   const [errors, setErrors] = useState({});

//   const toggleAddon = (a) =>
//     setSelectedAddons((prev) =>
//       prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]
//     );

//   const validateContact = () => {
//     const e = {};
//     if (!form.name.trim()) e.name = "Full name is required";
//     if (!form.email.match(/^[^@]+@[^@]+\.[^@]+$/)) e.email = "Valid email required";
//     if (!form.mobile.match(/^\d{10}$/)) e.mobile = "10-digit mobile number required";
//     setErrors(e);
//     return Object.keys(e).length === 0;
//   };

//   const handleSubmit = () => {
//     if (validateContact()) setSubmitted(true);
//   };

//   const GoldBtn = ({ children, onClick, disabled, style = {} }) => (
//     <button onClick={onClick} disabled={disabled} style={{
//       background: disabled ? "#ccc" : `linear-gradient(135deg, ${GOLD_LIGHT}, ${GOLD})`,
//       color: "#fff", border: "none", borderRadius: 6, padding: "12px 28px",
//       fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 14,
//       cursor: disabled ? "not-allowed" : "pointer", letterSpacing: "0.04em",
//       boxShadow: disabled ? "none" : `0 4px 16px ${GOLD}50`,
//       transition: "all 0.2s", ...style
//     }}>{children}</button>
//   );

//   const GhostBtn = ({ children, onClick }) => (
//     <button onClick={onClick} style={{
//       background: "transparent", color: "#888", border: "1.5px solid #ddd",
//       borderRadius: 6, padding: "12px 28px",
//       fontFamily: "'Lato', sans-serif", fontWeight: 600, fontSize: 14,
//       cursor: "pointer", letterSpacing: "0.04em", transition: "all 0.2s"
//     }}>{children}</button>
//   );

//   const StepIndicator = () => (
//     <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 36 }}>
//       {["Package", "Service", "Date", "Contact"].map((s, i) => (
//         <div key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
//           <div style={{
//             width: 28, height: 28, borderRadius: "50%",
//             background: i <= step ? GOLD : "#e0ddd6",
//             color: i <= step ? "#fff" : "#999",
//             display: "flex", alignItems: "center", justifyContent: "center",
//             fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 12,
//             transition: "background 0.3s"
//           }}>{i + 1}</div>
//           <span style={{
//             fontFamily: "'Lato', sans-serif", fontSize: 12,
//             color: i <= step ? GOLD : "#aaa", fontWeight: i === step ? 700 : 400
//           }}>{s}</span>
//           {i < 3 && <div style={{ width: 24, height: 1.5, background: i < step ? GOLD : "#e0ddd6", transition: "background 0.3s" }} />}
//         </div>
//       ))}
//     </div>
//   );

//   // STEP 0: Packages
//   const PackagesStep = () => (
//     <div>
//       <div style={{ textAlign: "center", marginBottom: 48 }}>
//         <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 38, fontWeight: 700, color: DARK, margin: 0 }}>
//           Our Photography Packages
//         </h1>
//         <p style={{ fontFamily: "'Lato', sans-serif", color: "#777", marginTop: 12, fontSize: 16, lineHeight: 1.7 }}>
//           Choose from our thoughtfully curated packages designed to suit every occasion and budget.
//         </p>
//       </div>
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, maxWidth: 900, margin: "0 auto" }}>
//         {packages.map((pkg, i) => (
//           <div key={pkg.name} onClick={() => { setSelectedPackage(pkg.name); setStep(1); }} style={{
//             background: "#fff", borderRadius: 16, padding: "36px 32px",
//             border: `2px solid ${selectedPackage === pkg.name ? GOLD : "#ede9e0"}`,
//             cursor: "pointer", transition: "all 0.25s",
//             boxShadow: pkg.highlight ? `0 8px 32px ${GOLD}25` : "0 2px 16px rgba(0,0,0,0.06)",
//             position: "relative", overflow: "hidden"
//           }}>
//             {pkg.highlight && (
//               <div style={{
//                 position: "absolute", top: 16, right: -28, background: GOLD,
//                 color: "#fff", fontSize: 10, fontWeight: 800, padding: "4px 40px",
//                 transform: "rotate(45deg)", letterSpacing: "0.1em",
//                 fontFamily: "'Lato', sans-serif"
//               }}>POPULAR</div>
//             )}
//             <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: DARK, marginTop: 0, marginBottom: 20 }}>
//               {pkg.name}
//             </h2>
//             <ul style={{ listStyle: "none", padding: 0, margin: 0, marginBottom: 28 }}>
//               {pkg.features.map((f, j) => (
//                 <li key={j} style={{
//                   display: "flex", alignItems: "flex-start", gap: 10,
//                   marginBottom: 12, fontFamily: "'Lato', sans-serif",
//                   fontSize: 14, color: "#555", lineHeight: 1.5
//                 }}>
//                   <span style={{ marginTop: 2, flexShrink: 0 }}><CheckIcon /></span>
//                   {f}
//                 </li>
//               ))}
//             </ul>
//             <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: GOLD, fontWeight: 700, marginBottom: 20 }}>
//               {pkg.price}
//             </div>
//             <GoldBtn style={{ width: "100%" }} onClick={(e) => { e.stopPropagation(); setSelectedPackage(pkg.name); setStep(1); }}>
//               Book Package {i + 1}
//             </GoldBtn>
//           </div>
//         ))}
//       </div>
//     </div>
//   );

//   // STEP 1: Services
//   const ServicesStep = () => (
//     <div style={{ maxWidth: 660, margin: "0 auto" }}>
//       <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: DARK, marginBottom: 24 }}>
//         Select Your Photography Service
//       </h2>
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 32 }}>
//         {services.map((s) => (
//           <div key={s.label} onClick={() => setSelectedService(s.label)} style={{
//             background: selectedService === s.label ? `linear-gradient(135deg, ${GOLD_LIGHT}20, ${GOLD}15)` : "#fff",
//             border: `1.5px solid ${selectedService === s.label ? GOLD : "#e5e1d8"}`,
//             borderRadius: 10, padding: "14px 16px", cursor: "pointer",
//             transition: "all 0.2s", display: "flex", justifyContent: "space-between", alignItems: "center"
//           }}>
//             <div>
//               <div style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, fontSize: 13, color: DARK }}>{s.label}</div>
//               <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 12, color: GOLD, fontWeight: 700, marginTop: 4 }}>{s.price}</div>
//             </div>
//             <span style={{ color: selectedService === s.label ? GOLD : "#bbb" }}><CameraIcon /></span>
//           </div>
//         ))}
//       </div>

//       <div style={{ background: "#fff", borderRadius: 12, padding: "24px 24px", border: "1.5px solid #ede9e0", marginBottom: 28 }}>
//         <h3 style={{ fontFamily: "'Lato', sans-serif", fontSize: 13, fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 0, marginBottom: 16 }}>
//           Additional Services (Optional)
//         </h3>
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
//           {addons.map((a) => (
//             <label key={a} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
//               <input type="checkbox" checked={selectedAddons.includes(a)} onChange={() => toggleAddon(a)}
//                 style={{ accentColor: GOLD, width: 15, height: 15 }} />
//               <span style={{ fontFamily: "'Lato', sans-serif", fontSize: 13, color: "#555" }}>{a}</span>
//             </label>
//           ))}
//         </div>
//       </div>

//       <div style={{ display: "flex", justifyContent: "space-between" }}>
//         <GhostBtn onClick={() => setStep(0)}>Previous</GhostBtn>
//         <GoldBtn disabled={!selectedService} onClick={() => setStep(2)}>Next</GoldBtn>
//       </div>
//     </div>
//   );

//   // STEP 2: Date
//   const DateStep = () => (
//     <div style={{ maxWidth: 640, margin: "0 auto" }}>
//       <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: DARK, marginBottom: 8 }}>
//         Choose Your Date
//       </h2>
//       <p style={{ fontFamily: "'Lato', sans-serif", color: "#888", fontSize: 14, marginBottom: 28 }}>
//         Select the date for your photography session.
//       </p>
//       <div style={{ background: "#fff", borderRadius: 12, padding: "28px 28px", border: "1.5px solid #ede9e0", marginBottom: 28 }}>
//         <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{
//           width: "100%", padding: "14px 16px", border: "1.5px solid #e0ddd6",
//           borderRadius: 8, fontFamily: "'Lato', sans-serif", fontSize: 15,
//           color: date ? DARK : "#aaa", outline: "none", boxSizing: "border-box",
//           background: "#fafaf8"
//         }} />
//       </div>
//       <div style={{ display: "flex", justifyContent: "space-between" }}>
//         <GhostBtn onClick={() => setStep(1)}>Previous</GhostBtn>
//         <GoldBtn disabled={!date} onClick={() => setStep(3)}>Next</GoldBtn>
//       </div>
//     </div>
//   );

//   // STEP 3: Contact
//   const ContactStep = () => (
//     <div style={{ maxWidth: 640, margin: "0 auto" }}>
//       <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: DARK, marginBottom: 8 }}>
//         Your Details
//       </h2>
//       <p style={{ fontFamily: "'Lato', sans-serif", color: "#888", fontSize: 14, marginBottom: 28 }}>
//         We'll get back to you within 24 hours.
//       </p>
//       <div style={{ background: "#fff", borderRadius: 12, padding: "28px 28px", border: "1.5px solid #ede9e0", marginBottom: 28 }}>
//         {[
//           { key: "name", placeholder: "Full Name", type: "text" },
//           { key: "email", placeholder: "Email", type: "email" },
//           { key: "mobile", placeholder: "Mobile Number", type: "tel" },
//         ].map(({ key, placeholder, type }) => (
//           <div key={key} style={{ marginBottom: 16 }}>
//             <input
//               type={type}
//               placeholder={placeholder}
//               value={form[key]}
//               onChange={(e) => { setForm({ ...form, [key]: e.target.value }); setErrors({ ...errors, [key]: "" }); }}
//               style={{
//                 width: "100%", padding: "14px 16px",
//                 border: `1.5px solid ${errors[key] ? "#e05" : "#e0ddd6"}`,
//                 borderRadius: 8, fontFamily: "'Lato', sans-serif", fontSize: 15,
//                 color: DARK, outline: "none", boxSizing: "border-box", background: "#fafaf8"
//               }}
//             />
//             {errors[key] && <p style={{ color: "#e05", fontSize: 12, margin: "4px 0 0 4px", fontFamily: "'Lato', sans-serif" }}>{errors[key]}</p>}
//           </div>
//         ))}
//       </div>
//       <div style={{ display: "flex", justifyContent: "space-between" }}>
//         <GhostBtn onClick={() => setStep(2)}>Previous</GhostBtn>
//         <GoldBtn onClick={handleSubmit}>Submit Booking Request</GoldBtn>
//       </div>
//     </div>
//   );

//   // SUCCESS
//   const SuccessScreen = () => (
//     <div style={{ textAlign: "center", maxWidth: 520, margin: "60px auto" }}>
//       <div style={{
//         width: 80, height: 80, borderRadius: "50%",
//         background: `linear-gradient(135deg, ${GOLD_LIGHT}, ${GOLD})`,
//         display: "flex", alignItems: "center", justifyContent: "center",
//         margin: "0 auto 24px", boxShadow: `0 8px 28px ${GOLD}50`
//       }}>
//         <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//           <polyline points="20 6 9 17 4 12"/>
//         </svg>
//       </div>
//       <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, color: DARK, marginBottom: 12 }}>
//         Booking Request Sent!
//       </h2>
//       <p style={{ fontFamily: "'Lato', sans-serif", color: "#777", fontSize: 15, lineHeight: 1.7, marginBottom: 8 }}>
//         Thank you, <strong style={{ color: DARK }}>{form.name}</strong>! Your booking for <strong style={{ color: GOLD }}>{selectedPackage}</strong> has been received.
//       </p>
//       <p style={{ fontFamily: "'Lato', sans-serif", color: "#999", fontSize: 14 }}>
//         We'll reach out at <strong style={{ color: DARK }}>{form.email}</strong> within 24 hours.
//       </p>
//       <div style={{ marginTop: 32, background: "#fff", borderRadius: 12, padding: "20px 24px", border: "1.5px solid #ede9e0", textAlign: "left" }}>
//         <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 12, color: "#aaa", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Booking Summary</div>
//         {[
//           ["Package", selectedPackage],
//           ["Service", selectedService],
//           ["Date", date],
//           ["Addons", selectedAddons.length ? selectedAddons.join(", ") : "None"],
//         ].map(([k, v]) => (
//           <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontFamily: "'Lato', sans-serif", fontSize: 13 }}>
//             <span style={{ color: "#888" }}>{k}</span>
//             <span style={{ color: DARK, fontWeight: 600, maxWidth: "60%", textAlign: "right" }}>{v}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );

//   return (
//     <div style={{ minHeight: "100vh", background: SOFT_BG, fontFamily: "'Lato', sans-serif" }}>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Lato:wght@300;400;600;700;800&display=swap');
//         * { box-sizing: border-box; }
//         input[type=date]::-webkit-calendar-picker-indicator { opacity: 0.5; cursor: pointer; }
//         button:hover { opacity: 0.9; transform: translateY(-1px); }
//       `}</style>


//       {/* Hero */}
//       <div style={{
//         background: "linear-gradient(135deg, #f9f7f2 0%, #f0ede3 100%)",
//         padding: "64px 48px 48px", textAlign: "center",
//         borderBottom: "1px solid #e8e3d8"
//       }}>
//         <p style={{ fontFamily: "'Lato', sans-serif", color: GOLD, fontSize: 12, fontWeight: 800, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
//          TK moments photography
//         </p>
//         <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, color: DARK, margin: 0, lineHeight: 1.2 }}>
//           Book Your Photography Session
//         </h1>
//         <p style={{ fontFamily: "'Lato', sans-serif", color: "#777", marginTop: 14, fontSize: 16, lineHeight: 1.7, maxWidth: 520, margin: "14px auto 0" }}>
//           Let's capture your special moments together. Fill out our booking form and we'll get back to you within 24 hours.
//         </p>
//       </div>

//       <div style={{ padding: "48px 48px 80px" }}>
//         {!submitted && <StepIndicator />}
//         {submitted ? <SuccessScreen /> : (
//           <>
//             {step === 0 && <PackagesStep />}
//             {step === 1 && <ServicesStep />}
//             {step === 2 && <DateStep />}
//             {step === 3 && <ContactStep />}
//           </>
//         )}
//       </div>
//     </div>
//   );
// }


import { useState } from "react";

const BOOKING = {
  id: "AKP-2026-04-8821",
  client: {
    name: "Fghj",
    phone: "+91 99999 99999",
    email: "ab@gmail.com",
    venue: "Sds Dv122",
    notes: "nm,",
  },
  package: "Wedding Photography",
  startTime: "8:00 AM",
  dates: ["Wed, 15 Apr 2026", "Fri, 17 Apr 2026", "Sat, 25 Apr 2026"],
  addons: ["Photo Album Creation", "Drone Coverage"],
  pricing: [
    { label: "Wedding Photography × 3 days", amount: "₹75,000" },
    { label: "Photo Album Creation", amount: "₹3,500" },
    { label: "Drone Coverage", amount: "₹5,000" },
    { label: "GST (18%)", amount: "₹15,030" },
  ],
  total: "₹98,530",
  advance: "₹29,559",
  timeline: [
    { date: "Wednesday, 15 Apr 2026", detail: "8:00 AM · Wedding Photography + Drone Coverage" },
    { date: "Friday, 17 Apr 2026", detail: "8:00 AM · Wedding Photography" },
    { date: "Saturday, 25 Apr 2026", detail: "8:00 AM · Wedding Photography · Photo Album delivery post-edit" },
  ],
};

export default function BookingConfirmation() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(BOOKING.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="min-h-screen bg-stone-50 py-10 px-4">
      <div className="max-w-xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-stone-900 tracking-tight">Booking Confirmation</h1>
          <button
            onClick={handleCopy}
            className="mt-1 inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-amber-600 transition-colors"
          >
            <span className="font-mono tracking-wide">{BOOKING.id}</span>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <rect x="5" y="5" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M3 11H2a1 1 0 01-1-1V2a1 1 0 011-1h8a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            {copied && <span className="text-green-600">Copied!</span>}
          </button>
        </div>

        {/* Step bar */}
        <div className="flex rounded-xl overflow-hidden border border-amber-100 mb-8 text-xs font-medium">
          {["Package", "Details", "Confirm"].map((s) => (
            <div key={s} className="flex-1 py-2.5 text-center bg-amber-400 text-amber-900">
              ✓ {s}
            </div>
          ))}
        </div>

        {/* Success banner */}
        <div className="flex items-center gap-4 bg-green-50 border border-green-200 rounded-2xl px-5 py-4 mb-6">
          <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center shrink-0">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path d="M4 10l5 5 7-8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-green-900">Booking confirmed!</p>
            <p className="text-xs text-green-700 mt-0.5">
              A confirmation email has been sent to <span className="font-medium">{BOOKING.client.email}</span>
            </p>
          </div>
        </div>

        {/* Client details */}
        <div className="bg-white border border-stone-100 rounded-2xl p-4 mb-4 shadow-sm">
          <p className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-3 pb-2.5 border-b border-stone-100">
            Client details
          </p>
          {[
            { label: "Name", value: BOOKING.client.name },
            { label: "Phone", value: BOOKING.client.phone },
            { label: "Email", value: BOOKING.client.email },
            { label: "Venue", value: BOOKING.client.venue },
            { label: "Notes", value: BOOKING.client.notes },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between items-start py-2 border-b border-stone-50 last:border-0">
              <span className="text-sm text-stone-400">{label}</span>
              <span className="text-sm font-medium text-stone-800 text-right max-w-[60%]">{value}</span>
            </div>
          ))}
        </div>

        {/* Package & services */}
        <div className="bg-white border border-stone-100 rounded-2xl p-4 mb-4 shadow-sm">
          <p className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-3 pb-2.5 border-b border-stone-100">
            Package &amp; services
          </p>
          <div className="flex justify-between items-start py-2 border-b border-stone-50">
            <span className="text-sm text-stone-400">Package</span>
            <span className="text-sm font-medium text-stone-800">{BOOKING.package}</span>
          </div>
          <div className="flex justify-between items-start py-2 border-b border-stone-50">
            <span className="text-sm text-stone-400">Start time</span>
            <span className="text-sm font-medium text-stone-800">{BOOKING.startTime} (each day)</span>
          </div>
          <div className="flex justify-between items-start py-2 border-b border-stone-50">
            <span className="text-sm text-stone-400">Dates</span>
            <div className="flex flex-wrap gap-1.5 justify-end max-w-[65%]">
              {BOOKING.dates.map((d) => (
                <span key={d} className="inline-block bg-amber-100 text-amber-800 text-xs px-3 py-1 rounded-full">
                  {d}
                </span>
              ))}
            </div>
          </div>
          <div className="flex justify-between items-start py-2">
            <span className="text-sm text-stone-400">Add-ons</span>
            <div className="flex flex-wrap gap-1.5 justify-end max-w-[65%]">
              {BOOKING.addons.map((a) => (
                <span key={a} className="inline-block bg-stone-100 text-stone-700 text-xs px-3 py-1 rounded-full border border-stone-200">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Event schedule */}
        <div className="bg-white border border-stone-100 rounded-2xl p-4 mb-4 shadow-sm">
          <p className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-3 pb-2.5 border-b border-stone-100">
            Event schedule
          </p>
          <div className="flex flex-col">
            {BOOKING.timeline.map((item, i) => (
              <div key={i} className="flex gap-3 pb-4 last:pb-0">
                <div className="flex flex-col items-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400 border-2 border-amber-400 mt-1 shrink-0" />
                  {i < BOOKING.timeline.length - 1 && (
                    <div className="w-px flex-1 bg-stone-100 mt-1" />
                  )}
                </div>
                <div className="pb-1">
                  <p className="text-sm font-semibold text-stone-800">{item.date}</p>
                  <p className="text-xs text-stone-400 mt-0.5">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment summary */}
        <div className="bg-white border border-stone-100 rounded-2xl p-4 mb-4 shadow-sm">
          <p className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-3 pb-2.5 border-b border-stone-100">
            Payment summary
          </p>
          {BOOKING.pricing.map((row, i) => (
            <div key={i} className="flex justify-between py-2 border-b border-stone-50 last:border-0">
              <span className="text-sm text-stone-500">{row.label}</span>
              <span className="text-sm text-stone-800">{row.amount}</span>
            </div>
          ))}
          <div className="flex justify-between items-center pt-3 mt-1 border-t border-stone-200">
            <span className="text-sm font-semibold text-stone-800">Total payable</span>
            <span className="text-xl font-bold text-amber-700">{BOOKING.total}</span>
          </div>
        </div>

        {/* Info note */}
        <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 text-xs text-amber-800 leading-relaxed mb-5">
          Our team will reach out within 24 hours to confirm the schedule and share payment instructions.
          A 30% advance (<span className="font-semibold">{BOOKING.advance}</span>) is required to secure your dates.
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button className="flex-1 py-3 rounded-xl border border-stone-200 text-sm text-stone-700 font-medium hover:bg-stone-100 transition-colors">
            Modify booking
          </button>
          <button className="flex-1 py-3 rounded-xl bg-amber-400 text-amber-900 text-sm font-semibold hover:bg-amber-500 transition-colors shadow-sm">
            Pay advance {BOOKING.advance} ↗
          </button>
        </div>

      </div>
    </div>
  );
}