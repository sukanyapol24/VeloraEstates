import { useState, useEffect, useRef } from "react";

const properties = [
  {
    id: 1,
    name: "The Obsidian Penthouse",
    location: "Mumbai, Maharashtra",
    city: "Mumbai",
    price: "₹18,40,00,000",
    priceShort: "₹18.4 Cr",
    beds: 4,
    baths: 5,
    sqft: "6,200",
    tag: "Penthouse",
    type: "Penthouse",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    description: "Sky-high luxury in the heart of South Mumbai. Floor-to-ceiling glass, private rooftop, and panoramic sea views from Worli to Marine Drive.",
    amenities: ["Private Rooftop", "Home Theatre", "Wine Cellar", "Concierge", "Valet Parking"],
    agent: "Isabelle Marchetti",
  },
  {
    id: 2,
    name: "Villa Aurum",
    location: "Bangalore, Karnataka",
    city: "Bangalore",
    price: "₹12,50,00,000",
    priceShort: "₹12.5 Cr",
    beds: 6,
    baths: 7,
    sqft: "9,400",
    tag: "Villa",
    type: "Villa",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    description: "A sprawling contemporary villa nestled in Whitefield, blending Brutalist architecture with lush tropical gardens and a resort-style pool.",
    amenities: ["Infinity Pool", "Smart Home", "Garden", "Gym", "Guest House"],
    agent: "Edward Harlow",
  },
  {
    id: 3,
    name: "Meridian Residence",
    location: "Pune, Maharashtra",
    city: "Pune",
    price: "₹8,20,00,000",
    priceShort: "₹8.2 Cr",
    beds: 5,
    baths: 4,
    sqft: "4,800",
    tag: "Bungalow",
    type: "Bungalow",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    description: "An elegant hillside bungalow in Koregaon Park with sweeping valley views, curated interiors, and a serene courtyard garden.",
    amenities: ["Courtyard Garden", "Study Library", "Terrace", "Solar Panels", "EV Charging"],
    agent: "Seraphina Voss",
  },
  {
    id: 4,
    name: "Palazzo Nero",
    location: "Hyderabad, Telangana",
    city: "Hyderabad",
    price: "₹10,80,00,000",
    priceShort: "₹10.8 Cr",
    beds: 5,
    baths: 6,
    sqft: "7,100",
    tag: "Estate",
    type: "Estate",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    description: "A palatial estate in Jubilee Hills inspired by Deccan architectural heritage, featuring hand-carved stone details and a private lake frontage.",
    amenities: ["Private Lake", "Helipad", "Tennis Court", "Home Spa", "Staff Quarters"],
    agent: "Marcus Ellington",
  },
  {
    id: 5,
    name: "The Verdant Sky Suite",
    location: "Mumbai, Maharashtra",
    city: "Mumbai",
    price: "₹6,30,00,000",
    priceShort: "₹6.3 Cr",
    beds: 3,
    baths: 3,
    sqft: "3,200",
    tag: "Sky Suite",
    type: "Apartment",
    img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    description: "An architectural triumph on Bandra's skyline — triple-glazed facades, Japanese-minimalist interiors, and a wraparound sky garden.",
    amenities: ["Sky Garden", "Concierge", "Pool Deck", "Yoga Studio", "Co-working Lounge"],
    agent: "Priya Nambiar",
  },
  {
    id: 6,
    name: "Casa Soleil",
    location: "Mangalore, Karnataka",
    city: "Mangalore",
    price: "₹5,10,00,000",
    priceShort: "₹5.1 Cr",
    beds: 5,
    baths: 5,
    sqft: "5,500",
    tag: "Coastal Villa",
    type: "Villa",
    img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
    description: "A stunning beachfront villa on the Mangalore coast, combining Kerala vernacular architecture with ultra-modern amenities and direct beach access.",
    amenities: ["Beach Access", "Boat Dock", "Outdoor Kitchen", "Meditation Pavilion", "Solar Pool"],
    agent: "Edward Harlow",
  },
  {
    id: 7,
    name: "The Azure Crown",
    location: "Mumbai, Maharashtra",
    city: "Mumbai",
    price: "₹22,00,00,000",
    priceShort: "₹22 Cr",
    beds: 5,
    baths: 6,
    sqft: "7,800",
    tag: "Penthouse",
    type: "Penthouse",
    img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    description: "Occupying the entire crown of a Worli skyscraper, this double-level penthouse commands 270° sea views with a private infinity pool and rooftop helipad.",
    amenities: ["Infinity Pool", "Helipad", "Private Lift", "Wine Room", "Butler Service"],
    agent: "Isabelle Marchetti",
  },
  {
    id: 8,
    name: "Silveroak Manor",
    location: "Bangalore, Karnataka",
    city: "Bangalore",
    price: "₹9,75,00,000",
    priceShort: "₹9.75 Cr",
    beds: 5,
    baths: 5,
    sqft: "6,600",
    tag: "Manor",
    type: "Villa",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    description: "A heritage-inspired manor in Sadashivanagar surrounded by old-growth silver oak trees, featuring a hand-laid stone exterior and bespoke Burmese teak interiors.",
    amenities: ["Private Library", "Orchard Garden", "Home Gym", "Steam Room", "Carriage House"],
    agent: "Rohan Mehta",
  },
  {
    id: 9,
    name: "Horizon Residences 12A",
    location: "Pune, Maharashtra",
    city: "Pune",
    price: "₹4,80,00,000",
    priceShort: "₹4.8 Cr",
    beds: 3,
    baths: 3,
    sqft: "2,900",
    tag: "Apartment",
    type: "Apartment",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    description: "A refined sky apartment in Kalyani Nagar with double-height living spaces, Italian marble flooring, and a panoramic wraparound balcony facing the Mula river.",
    amenities: ["Rooftop Lounge", "Concierge", "EV Charging", "Yoga Deck", "Smart Home"],
    agent: "Seraphina Voss",
  },
  {
    id: 10,
    name: "Nizam's Retreat",
    location: "Hyderabad, Telangana",
    city: "Hyderabad",
    price: "₹15,20,00,000",
    priceShort: "₹15.2 Cr",
    beds: 7,
    baths: 8,
    sqft: "11,200",
    tag: "Heritage Estate",
    type: "Estate",
    img: "https://images.unsplash.com/photo-1575517111478-7f6afd0973db?w=800&q=80",
    description: "A meticulously restored Indo-Saracenic estate in Banjara Hills, blending arched colonnades and Mughal gardens with contemporary smart-home technology.",
    amenities: ["Mughal Garden", "Swimming Pool", "Banquet Hall", "Polo Ground", "Helipad"],
    agent: "Marcus Ellington",
  },
  {
    id: 11,
    name: "The Pearl Cove Villa",
    location: "Mangalore, Karnataka",
    city: "Mangalore",
    price: "₹7,40,00,000",
    priceShort: "₹7.4 Cr",
    beds: 4,
    baths: 4,
    sqft: "4,200",
    tag: "Coastal Villa",
    type: "Villa",
    img: "https://images.unsplash.com/photo-1598228723793-52759bba239c?w=800&q=80",
    description: "Set on a private cove south of Mangalore, this whitewashed villa draws from Portuguese colonial design — shaded verandas, arched doorways, and a private tidal pool.",
    amenities: ["Private Beach", "Tidal Pool", "Boat House", "Outdoor Cinema", "Chef's Kitchen"],
    agent: "Priya Nambiar",
  },
  {
    id: 12,
    name: "The Coppergate Loft",
    location: "Bangalore, Karnataka",
    city: "Bangalore",
    price: "₹3,60,00,000",
    priceShort: "₹3.6 Cr",
    beds: 2,
    baths: 2,
    sqft: "1,980",
    tag: "Loft",
    type: "Apartment",
    img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    description: "A converted warehouse loft in Indiranagar with soaring 16-foot ceilings, exposed brick, steel-frame windows, and a rooftop terrace overlooking the CBD.",
    amenities: ["Rooftop Terrace", "Exposed Brick", "Designer Kitchen", "Co-work Studio", "Bike Storage"],
    agent: "Edward Harlow",
  },
  {
    id: 13,
    name: "Saffron Heights",
    location: "Mumbai, Maharashtra",
    city: "Mumbai",
    price: "₹14,90,00,000",
    priceShort: "₹14.9 Cr",
    beds: 4,
    baths: 5,
    sqft: "5,400",
    tag: "Luxury Apartment",
    type: "Apartment",
    img: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
    description: "Perched in Pali Hill, this Moroccan-influenced luxury apartment features hand-painted zellige tilework, a hammam spa, and a private garden terrace with city views.",
    amenities: ["Hammam Spa", "Garden Terrace", "Private Elevator", "Concierge", "Wine Cellar"],
    agent: "Isabelle Marchetti",
  },
  {
    id: 14,
    name: "Emerald Ridge Bungalow",
    location: "Pune, Maharashtra",
    city: "Pune",
    price: "₹6,90,00,000",
    priceShort: "₹6.9 Cr",
    beds: 4,
    baths: 4,
    sqft: "4,100",
    tag: "Bungalow",
    type: "Bungalow",
    img: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80",
    description: "A stone-clad hillside bungalow in Lavasa, surrounded by emerald forest, with a living meadow roof, geothermal heating, and a spring-fed infinity pool.",
    amenities: ["Living Roof", "Spring Pool", "Forest Trail Access", "Geothermal Heating", "Observatory"],
    agent: "Rohan Mehta",
  },
  {
    id: 15,
    name: "Indigo Shores Residency",
    location: "Hyderabad, Telangana",
    city: "Hyderabad",
    price: "₹8,50,00,000",
    priceShort: "₹8.5 Cr",
    beds: 4,
    baths: 4,
    sqft: "4,700",
    tag: "Lake Villa",
    type: "Villa",
    img: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&q=80",
    description: "An ultramodern lake villa on the shores of Hussain Sagar, featuring cantilevered glass volumes, a floating deck, and a private jetty — architecture as sculpture.",
    amenities: ["Private Jetty", "Floating Deck", "Rooftop Bar", "Smart Home", "Water Sports Dock"],
    agent: "Ananya Krishnan",
  },
];

const agents = [
  { id: 1, name: "Isabelle Marchetti", title: "Senior Estate Advisor", deals: "142 Deals Closed", location: "Mumbai", phone: "+91 98200 11234", email: "isabelle@veloraestates.in", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80", bio: "Specialist in ultra-premium Mumbai residences with over 15 years in high-value acquisitions." },
  { id: 2, name: "Edward Harlow", title: "Luxury Portfolio Director", deals: "98 Deals Closed", location: "Bangalore", phone: "+91 98200 22345", email: "edward@veloraestates.in", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80", bio: "Leading villa and estate transactions across Bangalore and coastal Karnataka." },
  { id: 3, name: "Seraphina Voss", title: "International Properties", deals: "211 Deals Closed", location: "Pune", phone: "+91 98200 33456", email: "seraphina@veloraestates.in", img: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80", bio: "Globally connected advisor handling cross-border acquisitions and luxury developments." },
  { id: 4, name: "Marcus Ellington", title: "Ultra-Prime Acquisitions", deals: "176 Deals Closed", location: "Hyderabad", phone: "+91 98200 44567", email: "marcus@veloraestates.in", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80", bio: "Hyderabad and South India's foremost authority on heritage estates and tech-corridor residences." },
  { id: 5, name: "Priya Nambiar", title: "Residential Excellence", deals: "134 Deals Closed", location: "Mangalore", phone: "+91 98200 55678", email: "priya@veloraestates.in", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80", bio: "Coastal property expert with deep knowledge of Kerala and Karnataka luxury residential markets." },
  { id: 6, name: "Rohan Mehta", title: "Premium Residences Specialist", deals: "89 Deals Closed", location: "Bangalore", phone: "+91 98200 66789", email: "rohan@veloraestates.in", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80", bio: "Bangalore's go-to advisor for contemporary villas and boutique residences in the city's most coveted micro-markets." },
  { id: 7, name: "Ananya Krishnan", title: "Waterfront Properties", deals: "63 Deals Closed", location: "Hyderabad", phone: "+91 98200 77890", email: "ananya@veloraestates.in", img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80", bio: "Specialist in lakefront and waterside luxury properties across Hyderabad and the Deccan Plateau." },
];

const stats = [
  { value: 2800, label: "Properties Listed", suffix: "+" },
  { value: 18, label: "Years of Excellence", suffix: "" },
  { value: 94, label: "Client Satisfaction", suffix: "%" },
  { value: 42, label: "Global Markets", suffix: "" },
];

const suggestions = [
  "Mumbai", "Bangalore", "Pune", "Hyderabad", "Mangalore",
  "Penthouse", "Villa", "Estate", "Bungalow", "Sky Suite",
  "Coastal Villa", "Apartment", "South Mumbai", "Whitefield",
  "Jubilee Hills", "Koregaon Park", "Bandra", "Loft", "Manor",
];

const reviews = [
  { id: 1, name: "Arjun & Meera Kapoor", location: "Mumbai", property: "The Obsidian Penthouse", rating: 5, text: "Velora transformed our property search from overwhelming to extraordinary. Isabelle's knowledge of South Mumbai's premium market is simply unmatched. We found our forever home within three viewings.", avatar: "AK" },
  { id: 2, name: "Vikram Nair", location: "Bangalore", property: "Villa Aurum", rating: 5, text: "Edward guided us through every step with patience and precision. The due-diligence process was meticulous and we felt completely taken care of. Velora is genuinely in a class of its own.", avatar: "VN" },
  { id: 3, name: "Sunita & Deepak Shetty", location: "Mangalore", property: "Casa Soleil", rating: 5, text: "We had been searching for a coastal home for two years. Priya found us Casa Soleil in under a month. The entire experience felt personal — not transactional. We cannot recommend Velora highly enough.", avatar: "SS" },
  { id: 4, name: "Rohit Singhania", location: "Hyderabad", property: "Palazzo Nero", rating: 5, text: "Marcus understood exactly what we wanted — something with history, grandeur, and modern comfort. Palazzo Nero exceeded every expectation. The Velora team's attention to detail is phenomenal.", avatar: "RS" },
  { id: 5, name: "Preethi Rao", location: "Pune", property: "Meridian Residence", rating: 5, text: "Seraphina's global perspective helped us navigate a complex cross-city acquisition with ease. She was responsive, knowledgeable, and a true advocate for our interests. An advisor you can trust completely.", avatar: "PR" },
  { id: 6, name: "Karthik & Divya Menon", location: "Bangalore", property: "The Coppergate Loft", rating: 5, text: "We wanted something unconventional and Edward delivered brilliantly. The Coppergate Loft is absolutely unique. Velora's curation is unparalleled — they truly understand refined, non-mainstream taste.", avatar: "KM" },
];

const faqs = [
  { q: "How does Velora curate its property portfolio?", a: "Every property listed on Velora undergoes a rigorous multi-point assessment by our senior advisors — evaluating architectural merit, location premium, legal title clarity, and lifestyle alignment. Only the top 3% of submissions make our portfolio." },
  { q: "What cities does Velora currently operate in?", a: "Velora operates across Mumbai, Bangalore, Pune, Hyderabad, and Mangalore, with select listings on the Konkan coast. We are expanding to Goa, Chennai, and Delhi NCR in 2026." },
  { q: "Is there a fee to engage a Velora advisor?", a: "There is no upfront advisory fee for buyers. Our advisors work on a transparent commission structure disclosed at the outset. All fees are agreed upon before any engagement begins." },
  { q: "Can Velora assist with international clients buying property in India?", a: "Absolutely. Our International Properties division, led by Seraphina Voss, specialises in cross-border acquisitions. We coordinate with NRI-compliant legal and banking partners to make the process seamless." },
  { q: "How long does a typical luxury acquisition take?", a: "For a straightforward acquisition, expect 4–8 weeks from first viewing to registration. Heritage or estate purchases with complex title histories may take 3–6 months. Our advisors manage every step end-to-end." },
  { q: "Does Velora offer property management post-purchase?", a: "Yes. Our Concierge & Estate Management division provides comprehensive post-purchase services — from household staffing and maintenance to rental management for investment properties." },
  { q: "Can I request a private viewing outside business hours?", a: "Of course. Our advisors accommodate viewings at your convenience, including evenings and weekends. Simply contact us via WhatsApp or call our concierge line to arrange a time." },
  { q: "What documentation is required to begin the buying process?", a: "To initiate a purchase, you'll need PAN card, Aadhaar, proof of income or wealth statement, and bank statements for the last 6 months. NRI clients require additional OCI/passport documentation." },
  { q: "Does Velora have a referral programme?", a: "Yes. Our Private Referral Programme rewards clients who introduce new buyers. Rewards are structured as a percentage of the transaction value and are paid post-registration. Ask your advisor for details." },
  { q: "How does Velora ensure the privacy of high-net-worth clients?", a: "Client confidentiality is paramount at Velora. We operate under strict NDA protocols for all parties involved. Listings can be shown privately without public disclosure, and all communications are fully encrypted." },
];

// ─── OFFICE DATA with real Google Maps search URLs ────────────────────────────
const offices = [
  {
    id: "mumbai",
    name: "Mumbai HQ",
    address: "Nariman Point, Mumbai, Maharashtra 400 021",
    desc: "Nariman Point HQ",
    phone: "+91 22 4000 1234",
    hours: "Mon–Sat, 9am–7pm",
    // SVG map position (percentage)
    x: 18,
    y: 52,
    // Real Google Maps URL
    mapsUrl: "https://www.google.com/maps/search/Nariman+Point,+Mumbai,+Maharashtra+400+021",
  },
  {
    id: "pune",
    name: "Pune Office",
    address: "Koregaon Park, Pune, Maharashtra 411 001",
    desc: "Koregaon Park Office",
    phone: "+91 20 4000 2345",
    hours: "Mon–Sat, 9am–7pm",
    x: 22,
    y: 58,
    mapsUrl: "https://www.google.com/maps/search/Koregaon+Park,+Pune,+Maharashtra",
  },
  {
    id: "bangalore",
    name: "Bangalore Office",
    address: "Indiranagar, Bangalore, Karnataka 560 038",
    desc: "Indiranagar Office",
    phone: "+91 80 4000 3456",
    hours: "Mon–Sat, 9am–7pm",
    x: 30,
    y: 68,
    mapsUrl: "https://www.google.com/maps/search/Indiranagar,+Bangalore,+Karnataka",
  },
  {
    id: "hyderabad",
    name: "Hyderabad Office",
    address: "Jubilee Hills, Hyderabad, Telangana 500 033",
    desc: "Jubilee Hills Office",
    phone: "+91 40 4000 4567",
    hours: "Mon–Sat, 9am–7pm",
    x: 38,
    y: 58,
    mapsUrl: "https://www.google.com/maps/search/Jubilee+Hills,+Hyderabad,+Telangana",
  },
  {
    id: "mangalore",
    name: "Mangalore Office",
    address: "Hampankatta, Mangalore, Karnataka 575 001",
    desc: "Coastal Office",
    phone: "+91 824 400 5678",
    hours: "Mon–Sat, 9am–6pm",
    x: 26,
    y: 65,
    mapsUrl: "https://www.google.com/maps/search/Hampankatta,+Mangalore,+Karnataka",
  },
];

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function useIntersection(ref, threshold = 0.2) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return visible;
}

function StatCard({ value, label, suffix, start, theme }) {
  const count = useCountUp(value, 2200, start);
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.5rem, 4vw, 4rem)", fontWeight: 300, color: "#D4AF37", letterSpacing: "-0.02em", lineHeight: 1 }}>
        {count.toLocaleString()}{suffix}
      </div>
      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: theme === "light" ? "#888" : "#7a7a7a", letterSpacing: "0.18em", textTransform: "uppercase", marginTop: "0.75rem" }}>{label}</div>
    </div>
  );
}

function EMICalculator({ theme }) {
  const [price, setPrice] = useState(10000000);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [term, setTerm] = useState(20);
  const [priceInput, setPriceInput] = useState("1,00,00,000");
  const [downInput, setDownInput] = useState("20");
  const [rateInput, setRateInput] = useState("8.5");
  const [termInput, setTermInput] = useState("20");

  const loan = price * (1 - down / 100);
  const monthlyRate = rate / 100 / 12;
  const n = term * 12;
  const emi = loan * (monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);

  const formatINR = (v) => {
    if (v >= 10000000) return `₹${(v / 10000000).toFixed(1)} Cr`;
    if (v >= 100000) return `₹${(v / 100000).toFixed(0)} L`;
    return `₹${v.toLocaleString("en-IN")}`;
  };

  const inputBg = theme === "light" ? "#f5f5f0" : "#0a0a0a";
  const inputBorder = theme === "light" ? "#ddd" : "#1e1e1e";
  const inputColor = theme === "light" ? "#1a1a1a" : "#e8e8e8";
  const labelColor = theme === "light" ? "#888" : "#7a7a7a";
  const resultBg = theme === "light" ? "rgba(212,175,55,0.06)" : "rgba(212,175,55,0.03)";
  const resultBorder = theme === "light" ? "#e8d57a40" : "#1e1e1e";

  const inputStyle = {
    background: inputBg, border: `1px solid ${inputBorder}`, outline: "none",
    padding: "0.45rem 0.75rem", borderRadius: "4px",
    fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", color: inputColor,
    width: "110px", textAlign: "right", transition: "border-color 0.3s",
  };

  const SliderRow = ({ label, value, min, max, step, onChange, format, inputVal, setInputVal, parseVal, minVal, maxVal }) => (
    <div style={{ marginBottom: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: labelColor, letterSpacing: "0.12em", textTransform: "uppercase" }}>{label}</span>
        <input
          type="text"
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
          onBlur={() => {
            const parsed = parseVal(inputVal);
            if (!isNaN(parsed) && parsed >= minVal && parsed <= maxVal) {
              onChange(parsed);
              setInputVal(format(parsed).replace("₹", "").replace(" Cr", "Cr").replace(" L", "L").trim());
            } else {
              setInputVal(format(value).replace("₹", "").trim());
            }
          }}
          style={inputStyle}
          onFocus={e => e.target.style.borderColor = "#D4AF37"}
        />
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => {
          const v = Number(e.target.value);
          onChange(v);
          setInputVal(format(v).replace("₹", "").trim());
        }}
        style={{
          width: "100%", appearance: "none", height: "1px",
          background: `linear-gradient(to right, #D4AF37 ${((value - min) / (max - min)) * 100}%, ${theme === "light" ? "#ddd" : "#2a2a2a"} ${((value - min) / (max - min)) * 100}%)`,
          outline: "none", cursor: "pointer",
        }}
      />
    </div>
  );

  return (
    <div>
      <SliderRow label="Property Value" value={price} min={2000000} max={200000000} step={500000}
        onChange={setPrice} format={formatINR}
        inputVal={priceInput} setInputVal={setPriceInput}
        parseVal={(v) => {
          const s = v.replace(/[₹,\s]/g, "").toLowerCase();
          if (s.endsWith("cr")) return parseFloat(s) * 10000000;
          if (s.endsWith("l")) return parseFloat(s) * 100000;
          return parseFloat(s);
        }}
        minVal={2000000} maxVal={200000000}
      />
      <SliderRow label="Down Payment (%)" value={down} min={10} max={60} step={5}
        onChange={setDown} format={(v) => `${v}%`}
        inputVal={downInput} setInputVal={setDownInput}
        parseVal={(v) => parseFloat(v.replace("%", ""))}
        minVal={10} maxVal={60}
      />
      <SliderRow label="Interest Rate" value={rate} min={6} max={15} step={0.1}
        onChange={setRate} format={(v) => `${v.toFixed(1)}%`}
        inputVal={rateInput} setInputVal={setRateInput}
        parseVal={(v) => parseFloat(v.replace("%", ""))}
        minVal={6} maxVal={15}
      />
      <SliderRow label="Loan Term" value={term} min={5} max={30} step={5}
        onChange={setTerm} format={(v) => `${v} yrs`}
        inputVal={termInput} setInputVal={setTermInput}
        parseVal={(v) => parseFloat(v.replace("yrs", "").replace("yr", ""))}
        minVal={5} maxVal={30}
      />
      <div style={{ marginTop: "2.5rem", padding: "2rem", border: `1px solid ${resultBorder}`, background: resultBg }}>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", color: labelColor, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Monthly EMI</div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3vw, 2.8rem)", fontWeight: 300, color: "#D4AF37", letterSpacing: "-0.02em" }}>
          ₹{Math.round(emi).toLocaleString("en-IN")}
        </div>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", color: theme === "light" ? "#aaa" : "#5a5a5a", marginTop: "0.5rem" }}>
          Loan: {formatINR(loan)} · {rate}% for {term} years
        </div>
      </div>
    </div>
  );
}

function FloorPlan({ theme }) {
  const [activeRoom, setActiveRoom] = useState(null);
  const rooms = [
    { id: "living", label: "Living Room", x: 20, y: 20, w: 160, h: 120, area: "480 sq ft" },
    { id: "kitchen", label: "Kitchen", x: 200, y: 20, w: 120, h: 80, area: "320 sq ft" },
    { id: "dining", label: "Dining", x: 200, y: 120, w: 120, h: 60, area: "240 sq ft" },
    { id: "master", label: "Master Suite", x: 20, y: 160, w: 140, h: 100, area: "420 sq ft" },
    { id: "bed2", label: "Bedroom 2", x: 180, y: 200, w: 100, h: 80, area: "280 sq ft" },
    { id: "bath", label: "Bath", x: 170, y: 160, w: 60, h: 60, area: "180 sq ft" },
  ];
  const inactiveStroke = theme === "light" ? "#ccc" : "#2a2a2a";
  const inactiveFill = theme === "light" ? "rgba(212,175,55,0.04)" : "rgba(212,175,55,0.03)";
  const inactiveLabel = theme === "light" ? "#aaa" : "#5a5a5a";
  const inactiveArea = theme === "light" ? "#ccc" : "#3a3a3a";

  return (
    <div style={{ position: "relative" }}>
      <svg viewBox="0 0 340 300" style={{ width: "100%", maxWidth: "420px", display: "block" }}>
        {rooms.map((r) => (
          <g key={r.id} style={{ cursor: "pointer" }} onMouseEnter={() => setActiveRoom(r.id)} onMouseLeave={() => setActiveRoom(null)}>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="4"
              fill={activeRoom === r.id ? "rgba(212,175,55,0.12)" : inactiveFill}
              stroke={activeRoom === r.id ? "#D4AF37" : inactiveStroke}
              strokeWidth={activeRoom === r.id ? 1.5 : 1}
              style={{ transition: "all 0.3s ease" }}
            />
            <text x={r.x + r.w / 2} y={r.y + r.h / 2 - 6} textAnchor="middle" fill={activeRoom === r.id ? "#D4AF37" : inactiveLabel} fontSize="8" fontFamily="Inter" letterSpacing="0.05em" style={{ transition: "fill 0.3s ease" }}>{r.label}</text>
            <text x={r.x + r.w / 2} y={r.y + r.h / 2 + 10} textAnchor="middle" fill={activeRoom === r.id ? "#8a7830" : inactiveArea} fontSize="7" fontFamily="Inter" style={{ transition: "fill 0.3s ease" }}>{r.area}</text>
          </g>
        ))}
        <g transform="translate(305, 260)">
          <circle cx="0" cy="0" r="16" fill="none" stroke={inactiveStroke} strokeWidth="1" />
          <text x="0" y="-4" textAnchor="middle" fill="#D4AF37" fontSize="8" fontFamily="Playfair Display">N</text>
          <line x1="0" y1="-10" x2="0" y2="2" stroke="#D4AF37" strokeWidth="0.8" />
          <line x1="-10" y1="0" x2="10" y2="0" stroke={inactiveStroke} strokeWidth="0.5" />
        </g>
      </svg>
      <div style={{ marginTop: "1.5rem", fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", color: theme === "light" ? "#bbb" : "#5a5a5a", letterSpacing: "0.1em" }}>
        HOVER ROOMS TO EXPLORE — TOTAL: 1,920 SQ FT
      </div>
    </div>
  );
}

// ─── WORKING MAP SECTION ──────────────────────────────────────────────────────
function MapSection({ theme }) {
  const [hoveredCity, setHoveredCity] = useState(null);
  const [activeCity, setActiveCity] = useState(null);

  const bg = theme === "light" ? "#f0ede8" : "rgba(212,175,55,0.02)";
  const border = theme === "light" ? "#e5e0d8" : "#1a1a1a";
  const gridColor = theme === "light" ? "#e0dcD6" : "#1a1a1a";
  const outlineColor = theme === "light" ? "#ccc" : "#2a2a2a";
  const tooltipBg = theme === "light" ? "rgba(255,255,255,0.97)" : "rgba(11,11,11,0.95)";
  const tooltipBorder = theme === "light" ? "rgba(212,175,55,0.3)" : "rgba(212,175,55,0.2)";
  const tooltipTitle = theme === "light" ? "#c49b2f" : "#D4AF37";
  const tooltipSub = theme === "light" ? "#888" : "#5a5a5a";
  const labelColor = theme === "light" ? "#888" : "#5a5a5a";
  const hintColor = theme === "light" ? "#bbb" : "#3a3a3a";

  const activeOffice = offices.find(c => c.id === (hoveredCity || activeCity));

  return (
    <div style={{
      marginTop: "3rem", padding: "2rem", border: `1px solid ${border}`,
      background: bg, borderRadius: "8px", position: "relative", overflow: "hidden",
    }}>
      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", color: "#D4AF37", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
        Our Offices — Click a City to Open in Google Maps
      </div>

      <div style={{ position: "relative", height: "220px" }}>
        <svg viewBox="0 0 100 120" style={{ width: "100%", height: "100%", opacity: theme === "light" ? 0.8 : 0.6 }}>
          {/* Simplified India outline */}
          <path d="M28,8 L40,6 L55,10 L65,8 L72,14 L78,22 L80,32 L75,40 L78,50 L72,58 L68,68 L60,78 L55,88 L50,98 L46,106 L42,100 L38,90 L35,80 L28,72 L22,62 L18,52 L16,42 L18,32 L22,22 L28,14 Z"
            fill="none" stroke={outlineColor} strokeWidth="0.8" />
          {/* Grid lines */}
          {[20, 30, 40, 50, 60, 70, 80, 90, 100].map(y => (
            <line key={y} x1="10" y1={y} x2="90" y2={y} stroke={gridColor} strokeWidth="0.3" />
          ))}
          {[20, 30, 40, 50, 60, 70, 80].map(x => (
            <line key={x} x1={x} y1="5" x2={x} y2="115" stroke={gridColor} strokeWidth="0.3" />
          ))}
          {/* City dots */}
          {offices.map(city => {
            const isHovered = hoveredCity === city.id || activeCity === city.id;
            return (
              <g key={city.id}
                onMouseEnter={() => setHoveredCity(city.id)}
                onMouseLeave={() => setHoveredCity(null)}
                onClick={() => {
                  setActiveCity(city.id);
                  window.open(city.mapsUrl, "_blank", "noopener,noreferrer");
                }}
                style={{ cursor: "pointer" }}>
                {/* Pulsing ring on hover */}
                <circle cx={city.x} cy={city.y} r={isHovered ? 6 : 0}
                  fill="none" stroke="#D4AF37" strokeWidth="0.5"
                  opacity={isHovered ? 0.35 : 0}
                  style={{ transition: "all 0.4s ease" }}
                />
                {/* Main dot */}
                <circle cx={city.x} cy={city.y} r={isHovered ? 2.8 : 2}
                  fill={isHovered ? "#D4AF37" : "#8a7830"}
                  style={{ transition: "all 0.3s ease" }}
                />
                {/* Map pin indicator */}
                <line x1={city.x} y1={city.y - 2.8} x2={city.x} y2={city.y - 5.5}
                  stroke={isHovered ? "#D4AF37" : "transparent"}
                  strokeWidth="0.6"
                  style={{ transition: "all 0.3s ease" }}
                />
                <text x={city.x + 3.5} y={city.y + 1.2} fontSize="3.8" fill={isHovered ? "#D4AF37" : labelColor}
                  fontFamily="Inter" fontWeight={isHovered ? "500" : "400"}
                  style={{ transition: "fill 0.3s", userSelect: "none", pointerEvents: "none" }}>
                  {city.name}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Tooltip panel */}
        {(hoveredCity || activeCity) && activeOffice && (
          <div style={{
            position: "absolute", top: "6px", right: "6px",
            background: tooltipBg, border: `1px solid ${tooltipBorder}`,
            padding: "0.9rem 1.2rem", borderRadius: "6px",
            fontFamily: "'Inter', sans-serif", fontSize: "0.7rem",
            boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
            animation: "fadeIn 0.2s ease",
            minWidth: "180px",
          }}>
            <div style={{ color: tooltipTitle, letterSpacing: "0.08em", marginBottom: "0.3rem", fontWeight: 500, fontSize: "0.75rem" }}>
              {activeOffice.name}
            </div>
            <div style={{ color: tooltipSub, fontSize: "0.62rem", lineHeight: 1.6, marginBottom: "0.5rem" }}>
              {activeOffice.address}
            </div>
            <div style={{ color: tooltipSub, fontSize: "0.62rem", marginBottom: "0.6rem" }}>
              {activeOffice.phone} · {activeOffice.hours}
            </div>
            <a
              href={activeOffice.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.35rem",
                color: "#D4AF37", fontSize: "0.62rem", letterSpacing: "0.1em",
                textTransform: "uppercase", textDecoration: "none",
                fontWeight: 500, transition: "opacity 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.7"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M5 1C3.34 1 2 2.34 2 4c0 2.5 3 5 3 5s3-2.5 3-5c0-1.66-1.34-3-3-3z" stroke="#D4AF37" strokeWidth="0.8" fill="none"/>
                <circle cx="5" cy="4" r="1" fill="#D4AF37"/>
              </svg>
              Open in Maps ↗
            </a>
          </div>
        )}
      </div>

      {/* City quick-links row */}
      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
        {offices.map(o => (
          <a
            key={o.id}
            href={o.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHoveredCity(o.id)}
            onMouseLeave={() => setHoveredCity(null)}
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.3rem",
              fontFamily: "'Inter', sans-serif", fontSize: "0.62rem",
              letterSpacing: "0.1em", textTransform: "uppercase",
              color: hoveredCity === o.id ? "#D4AF37" : (theme === "light" ? "#aaa" : "#4a4a4a"),
              textDecoration: "none", transition: "color 0.25s",
              borderBottom: `1px solid ${hoveredCity === o.id ? "#D4AF37" : "transparent"}`,
              paddingBottom: "1px",
            }}
          >
            <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
              <path d="M5 1C3.34 1 2 2.34 2 4c0 2.5 3 5 3 5s3-2.5 3-5c0-1.66-1.34-3-3-3z"
                stroke={hoveredCity === o.id ? "#D4AF37" : (theme === "light" ? "#aaa" : "#4a4a4a")}
                strokeWidth="0.8" fill="none" style={{ transition: "stroke 0.25s" }} />
            </svg>
            {o.name}
          </a>
        ))}
      </div>

      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.62rem", color: hintColor, letterSpacing: "0.1em", marginTop: "0.75rem" }}>
        CLICK ANY CITY · OPENS GOOGLE MAPS IN NEW TAB
      </div>
    </div>
  );
}

function FAQSection({ theme }) {
  const [hoveredFaq, setHoveredFaq] = useState(null);
  const gridBg = theme === "light" ? "#e8e4de" : "#111";
  const itemBg = theme === "light" ? "#f5f2ed" : "#0e0e0e";
  const itemHoverBg = theme === "light" ? "rgba(212,175,55,0.06)" : "rgba(212,175,55,0.04)";
  const qColor = theme === "light" ? "#555" : "#9a9a9a";
  const qHoverColor = theme === "light" ? "#1a1a1a" : "#e8e8e8";
  const aColor = theme === "light" ? "#888" : "#5a5a5a";
  const numColor = theme === "light" ? "#ccc" : "#2a2a2a";
  const numHoverColor = "#D4AF37";
  const headingColor = theme === "light" ? "#1a1a1a" : "#f0ede8";
  const subColor = theme === "light" ? "#999" : "#5a5a5a";

  return (
    <div style={{ marginTop: "6rem", paddingTop: "5rem", borderTop: `1px solid ${theme === "light" ? "#e0dcd4" : "#111"}` }}>
      <div style={{ textAlign: "center", marginBottom: "4rem" }}>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1rem" }}>
          Knowledge Base
        </div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3vw, 2.8rem)", fontWeight: 300, color: headingColor }}>
          Frequently Asked <em style={{ color: "#D4AF37" }}>Questions</em>
        </h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", color: subColor, marginTop: "1rem" }}>
          Hover over any question to reveal the answer
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(480px, 1fr))", gap: "1px", background: gridBg, border: `1px solid ${gridBg}`, borderRadius: "12px", overflow: "hidden" }}>
        {faqs.map((faq, i) => (
          <div key={i}
            onMouseEnter={() => setHoveredFaq(i)}
            onMouseLeave={() => setHoveredFaq(null)}
            style={{
              background: hoveredFaq === i ? itemHoverBg : itemBg,
              padding: "2rem 2.5rem",
              cursor: "default",
              transition: "background 0.35s ease",
              position: "relative",
              overflow: "hidden",
            }}>
            <div style={{
              position: "absolute", left: 0, top: 0, bottom: 0, width: "2px",
              background: "#D4AF37",
              transform: hoveredFaq === i ? "scaleY(1)" : "scaleY(0)",
              transformOrigin: "top",
              transition: "transform 0.35s ease",
            }} />
            <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
              <span style={{
                fontFamily: "'Playfair Display', serif", fontSize: "0.9rem",
                color: hoveredFaq === i ? numHoverColor : numColor,
                fontWeight: 300, minWidth: "20px", marginTop: "1px",
                transition: "color 0.3s",
              }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontFamily: "'Playfair Display', serif", fontSize: "0.98rem",
                  color: hoveredFaq === i ? qHoverColor : qColor,
                  fontWeight: 400, marginBottom: "0.75rem",
                  transition: "color 0.3s",
                }}>
                  {faq.q}
                </div>
                <div style={{
                  fontFamily: "'Inter', sans-serif", fontSize: "0.82rem",
                  color: aColor, lineHeight: 1.85,
                  maxHeight: hoveredFaq === i ? "200px" : "0px",
                  overflow: "hidden",
                  opacity: hoveredFaq === i ? 1 : 0,
                  transform: hoveredFaq === i ? "translateY(0)" : "translateY(-8px)",
                  transition: "max-height 0.4s ease, opacity 0.35s ease, transform 0.35s ease",
                }}>
                  {faq.a}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── DARK/LIGHT TOGGLE ────────────────────────────────────────────────────────
function ThemeToggle({ theme, setTheme }) {
  const isDark = theme === "dark";
  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      style={{
        background: "none", border: `1px solid ${isDark ? "rgba(212,175,55,0.35)" : "rgba(180,160,80,0.4)"}`,
        cursor: "pointer", padding: "0.45rem 0.9rem",
        display: "flex", alignItems: "center", gap: "0.5rem",
        borderRadius: "4px", transition: "all 0.3s ease",
      }}
      onMouseEnter={e => { e.currentTarget.style.background = "rgba(212,175,55,0.08)"; }}
      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
    >
      <span style={{ fontSize: "0.85rem", lineHeight: 1 }}>{isDark ? "☀️" : "🌙"}</span>
      <span style={{
        fontFamily: "'Inter', sans-serif", fontSize: "0.62rem",
        color: isDark ? "#D4AF37" : "#b8960a",
        letterSpacing: "0.14em", textTransform: "uppercase",
      }}>
        {isDark ? "Light" : "Dark"}
      </span>
    </button>
  );
}

function Modal({ title, children, onClose, theme }) {
  useEffect(() => {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (scrollbarWidth) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    return () => { 
      document.documentElement.style.overflow = "";
      document.body.style.overflow = ""; 
      document.body.style.paddingRight = "";
    };
  }, []);
  const modalBg = theme === "light" ? "#faf8f4" : "#0e0e0e";
  const modalBorder = theme === "light" ? "#e0dcd4" : "#1e1e1e";
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.65)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }} onClick={onClose}>
      <div style={{ background: modalBg, border: `1px solid ${modalBorder}`, borderRadius: "12px", maxWidth: "640px", width: "100%", maxHeight: "80vh", overflowY: "auto", padding: "2.5rem" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 300, color: theme === "light" ? "#1a1a1a" : "#f0ede8" }}>{title}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: theme === "light" ? "#bbb" : "#4a4a4a", fontSize: "1.2rem", lineHeight: 1, padding: "0.25rem", transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color = "#D4AF37"}
            onMouseLeave={e => e.target.style.color = theme === "light" ? "#bbb" : "#4a4a4a"}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function PropertyPage({ property, onBack, onContact, theme }) {
  const [activeImg, setActiveImg] = useState(0);
  const imgs = [property.img, property.img + "&sat=-30", property.img + "&bri=10"];
  const bg = theme === "light" ? "#faf8f4" : "#0B0B0B";
  const tagBg = theme === "light" ? "rgba(212,175,55,0.1)" : "rgba(212,175,55,0.08)";
  const tagBorder = theme === "light" ? "rgba(212,175,55,0.3)" : "rgba(212,175,55,0.2)";
  const titleColor = theme === "light" ? "#1a1a1a" : "#f0ede8";
  const locColor = theme === "light" ? "#999" : "#5a5a5a";
  const divider = theme === "light" ? "#e8e4de" : "#1a1a1a";
  const metaColor = theme === "light" ? "#333" : "#e8e8e8";
  const metaLabel = theme === "light" ? "#999" : "#5a5a5a";
  const descColor = theme === "light" ? "#666" : "#5a5a5a";
  const amenityBorder = theme === "light" ? "#e0dcd4" : "#1e1e1e";
  const amenityColor = theme === "light" ? "#888" : "#9a9a9a";

  return (
    <div style={{ background: bg, minHeight: "100vh", paddingTop: "100px" }}>
      <div style={{ padding: "2rem 6%", maxWidth: "1400px", margin: "0 auto" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", color: locColor, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "3rem", display: "flex", alignItems: "center", gap: "0.5rem", padding: 0, transition: "color 0.3s" }}
          onMouseEnter={e => e.currentTarget.style.color = "#D4AF37"}
          onMouseLeave={e => e.currentTarget.style.color = locColor}>
          ← Back to Properties
        </button>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "5rem", alignItems: "start" }}>
          <div>
            <div style={{ borderRadius: "12px", overflow: "hidden", height: "480px", marginBottom: "1rem" }}>
              <img src={property.img} alt={property.name} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.9)" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "0.75rem" }}>
              {imgs.map((img, i) => (
                <div key={i} style={{ borderRadius: "8px", overflow: "hidden", height: "100px", cursor: "pointer", border: `1px solid ${activeImg === i ? "#D4AF37" : divider}`, transition: "border 0.3s" }} onClick={() => setActiveImg(i)}>
                  <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.75)" }} />
                </div>
              ))}
            </div>
          </div>
          <div>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.6rem", color: "#D4AF37", letterSpacing: "0.2em", textTransform: "uppercase", background: tagBg, padding: "0.3rem 0.8rem", border: `1px solid ${tagBorder}`, borderRadius: "4px" }}>{property.tag}</span>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 300, color: titleColor, marginTop: "1.2rem", marginBottom: "0.5rem", lineHeight: 1.15 }}>{property.name}</h1>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", color: locColor, letterSpacing: "0.08em", marginBottom: "1.8rem" }}>📍 {property.location}</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 300, color: "#D4AF37", marginBottom: "2rem" }}>{property.price}</div>
            <div style={{ display: "flex", gap: "2rem", marginBottom: "2.5rem", paddingBottom: "2rem", borderBottom: `1px solid ${divider}` }}>
              {[{ v: property.beds, l: "Bedrooms" }, { v: property.baths, l: "Bathrooms" }, { v: property.sqft, l: "Sq Ft" }].map(({ v, l }) => (
                <div key={l}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 300, color: metaColor }}>{v}</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", color: metaLabel, letterSpacing: "0.1em", textTransform: "uppercase" }}>{l}</div>
                </div>
              ))}
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", color: descColor, lineHeight: 1.9, marginBottom: "2.5rem" }}>{property.description}</p>
            <div style={{ marginBottom: "2.5rem" }}>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>Amenities</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                {property.amenities.map(a => (
                  <span key={a} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: amenityColor, letterSpacing: "0.08em", border: `1px solid ${amenityBorder}`, padding: "0.4rem 0.9rem", borderRadius: "4px" }}>{a}</span>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: "1rem" }}>
              <button onClick={() => onContact(property)} style={{ flex: 1, background: "#D4AF37", border: "none", cursor: "pointer", padding: "1rem", fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#0B0B0B", fontWeight: 500, borderRadius: "6px", transition: "opacity 0.2s" }}
                onMouseEnter={e => e.target.style.opacity = "0.85"}
                onMouseLeave={e => e.target.style.opacity = "1"}>Enquire Now</button>
              <button style={{ flex: 1, background: "none", border: `1px solid ${amenityBorder}`, cursor: "pointer", padding: "1rem", fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: locColor, borderRadius: "6px", transition: "all 0.3s" }}
                onMouseEnter={e => { e.target.style.borderColor = "#D4AF37"; e.target.style.color = "#D4AF37"; }}
                onMouseLeave={e => { e.target.style.borderColor = amenityBorder; e.target.style.color = locColor; }}>Schedule Visit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AgentsPage({ onContact, theme }) {
  const bg = theme === "light" ? "#faf8f4" : "#0B0B0B";
  const cardBg = theme === "light" ? "#fff" : "#0e0e0e";
  const cardBorder = theme === "light" ? "#ede9e2" : "#111";
  const cardHoverBorder = theme === "light" ? "#ddd" : "#1e1e1e";
  const titleColor = theme === "light" ? "#1a1a1a" : "#f0ede8";
  const nameColor = theme === "light" ? "#1a1a1a" : "#e8e8e8";
  const subColor = theme === "light" ? "#888" : "#5a5a5a";
  const dealsColor = theme === "light" ? "#bbb" : "#4a4a4a";
  const btnBorder = theme === "light" ? "#e0dcd4" : "#1e1e1e";
  const btnColor = theme === "light" ? "#aaa" : "#7a7a7a";

  return (
    <div style={{ background: bg, minHeight: "100vh", paddingTop: "120px", paddingBottom: "6rem" }}>
      <div style={{ padding: "0 6%", maxWidth: "1400px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "6rem" }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1rem" }}>Our Advisors</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.5rem, 4vw, 4rem)", fontWeight: 300, color: titleColor, marginBottom: "1.5rem" }}>Experts of Distinction</h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: subColor, maxWidth: "500px", margin: "0 auto", lineHeight: 1.85 }}>Each advisor brings decades of experience and an unmatched network across India's most prestigious property markets.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "2rem" }}>
          {agents.map((a) => (
            <div key={a.id} style={{ background: cardBg, borderRadius: "12px", overflow: "hidden", border: `1px solid ${cardBorder}`, transition: "border-color 0.4s, box-shadow 0.4s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = cardHoverBorder; e.currentTarget.style.boxShadow = "0 0 40px rgba(212,175,55,0.05)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = cardBorder; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ overflow: "hidden", height: "320px" }}>
                <img src={a.img} alt={a.name} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", filter: "grayscale(100%)", transition: "filter 0.6s ease, transform 0.5s ease" }}
                  onMouseEnter={e => { e.target.style.filter = "grayscale(0%)"; e.target.style.transform = "scale(1.04)"; }}
                  onMouseLeave={e => { e.target.style.filter = "grayscale(100%)"; e.target.style.transform = "scale(1)"; }}
                />
              </div>
              <div style={{ padding: "1.75rem" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: nameColor, marginBottom: "0.3rem" }}>{a.name}</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", color: subColor, letterSpacing: "0.06em", marginBottom: "0.25rem" }}>{a.title}</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", color: dealsColor, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>📍 {a.location}</div>
                <div style={{ width: "24px", height: "1px", background: "#D4AF37", marginBottom: "1rem" }} />
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", color: subColor, lineHeight: 1.75, marginBottom: "1.5rem" }}>{a.bio}</p>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", color: dealsColor, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.5rem" }}>{a.deals}</div>
                <button onClick={() => onContact({ agentName: a.name })} style={{ width: "100%", background: "none", border: `1px solid ${btnBorder}`, cursor: "pointer", padding: "0.8rem", fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", color: btnColor, borderRadius: "6px", transition: "all 0.3s" }}
                  onMouseEnter={e => { e.target.style.borderColor = "#D4AF37"; e.target.style.color = "#D4AF37"; }}
                  onMouseLeave={e => { e.target.style.borderColor = btnBorder; e.target.style.color = btnColor; }}>
                  Connect with {a.name.split(" ")[0]}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AboutUsPage({ onContact, theme }) {
  const bg = theme === "light" ? "#faf8f4" : "#0B0B0B";
  const cardBg = theme === "light" ? "#fff" : "#0e0e0e";
  const cardBorder = theme === "light" ? "#ede9e2" : "#111";
  const headingColor = theme === "light" ? "#1a1a1a" : "#f0ede8";
  const subColor = theme === "light" ? "#777" : "#5a5a5a";
  const divider = theme === "light" ? "#e8e4de" : "#111";
  const reviewText = theme === "light" ? "#666" : "#7a7a7a";
  const reviewName = theme === "light" ? "#1a1a1a" : "#e8e8e8";
  const reviewSub = theme === "light" ? "#bbb" : "#4a4a4a";
  const goldRingBorder = theme === "light" ? "rgba(212,175,55,0.3)" : "rgba(212,175,55,0.2)";
  const goldRingBg = theme === "light" ? "rgba(212,175,55,0.1)" : "rgba(212,175,55,0.08)";

  return (
    <div style={{ background: bg, minHeight: "100vh", paddingTop: "120px", paddingBottom: "6rem" }}>
      <div style={{ padding: "0 6%", maxWidth: "1400px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "6rem" }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1rem" }}>Our Story</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.5rem, 4vw, 4rem)", fontWeight: 300, color: headingColor, marginBottom: "1.5rem" }}>
            About <em style={{ color: "#D4AF37" }}>Velora Estates</em>
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.92rem", color: subColor, maxWidth: "640px", margin: "0 auto", lineHeight: 2 }}>
            Founded in 2007, Velora Estates has become India's foremost curator of ultra-luxury residences. We believe that a home is not merely a property — it is the physical expression of one's aspirations, values, and legacy.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2rem", marginBottom: "6rem" }}>
          {[
            { icon: "◈", title: "Curation", desc: "Every property in our portfolio passes a rigorous 47-point assessment. We reject 97% of submissions to maintain absolute exclusivity." },
            { icon: "◎", title: "Discretion", desc: "Our engagements are conducted under strict confidentiality. From first enquiry to final registration, your privacy is sacrosanct." },
            { icon: "◇", title: "Legacy", desc: "We don't just sell homes — we match discerning buyers with properties that will define their family's story for generations." },
          ].map(({ icon, title, desc }) => (
            <div key={title} style={{ padding: "2.5rem", border: `1px solid ${cardBorder}`, background: cardBg, borderRadius: "12px", textAlign: "center", transition: "border-color 0.4s, box-shadow 0.4s" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 0 40px rgba(212,175,55,0.05)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", color: "#D4AF37", marginBottom: "1.25rem" }}>{icon}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: headingColor, marginBottom: "0.75rem" }}>{title}</div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: subColor, lineHeight: 1.85 }}>{desc}</p>
            </div>
          ))}
        </div>

        <div style={{ width: "60px", height: "1px", background: "#D4AF37", margin: "0 auto 6rem" }} />

        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1rem" }}>Client Voices</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3vw, 2.8rem)", fontWeight: 300, color: headingColor }}>
            Stories of <em style={{ color: "#D4AF37" }}>Distinction</em>
          </h2>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "4rem", marginBottom: "5rem", paddingBottom: "4rem", borderBottom: `1px solid ${divider}` }}>
          {[{ v: "4.97", l: "Average Rating" }, { v: "761+", l: "Verified Reviews" }, { v: "94%", l: "Would Recommend" }].map(({ v, l }) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3vw, 3rem)", fontWeight: 300, color: "#D4AF37" }}>{v}</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: subColor, letterSpacing: "0.16em", textTransform: "uppercase", marginTop: "0.5rem" }}>{l}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "2rem", marginBottom: "5rem" }}>
          {reviews.map((r) => (
            <div key={r.id} style={{ background: cardBg, borderRadius: "12px", padding: "2.5rem", border: `1px solid ${cardBorder}`, transition: "border-color 0.4s, box-shadow 0.4s" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 0 40px rgba(212,175,55,0.05)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ display: "flex", gap: "0.3rem", marginBottom: "1.5rem" }}>
                {[...Array(r.rating)].map((_, i) => <span key={i} style={{ color: "#D4AF37", fontSize: "0.8rem" }}>★</span>)}
              </div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: reviewText, lineHeight: 1.9, marginBottom: "2rem", fontStyle: "italic" }}>"{r.text}"</p>
              <div style={{ width: "24px", height: "1px", background: "#D4AF37", marginBottom: "1.5rem" }} />
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: goldRingBg, border: `1px solid ${goldRingBorder}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", color: "#D4AF37", letterSpacing: "0.05em" }}>{r.avatar}</div>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem", color: reviewName }}>{r.name}</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", color: reviewSub, letterSpacing: "0.1em", marginTop: "0.2rem" }}>{r.location} · {r.property}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <FAQSection theme={theme} />

        <div style={{ textAlign: "center", marginTop: "6rem" }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)", fontWeight: 300, color: headingColor, marginBottom: "1rem" }}>Begin Your Own Story</div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: subColor, marginBottom: "2rem" }}>Join hundreds of discerning clients who found their perfect home through Velora.</p>
          <button onClick={() => onContact({})} style={{ background: "#D4AF37", border: "none", cursor: "pointer", padding: "1rem 3rem", fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0B0B0B", fontWeight: 500, borderRadius: "6px", transition: "opacity 0.2s" }}
            onMouseEnter={e => e.target.style.opacity = "0.85"}
            onMouseLeave={e => e.target.style.opacity = "1"}>
            Schedule a Consultation
          </button>
        </div>
      </div>
    </div>
  );
}

function ContactPage({ prefill = {}, theme }) {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", message: prefill.message || "",
    property: prefill.property || "", agent: prefill.agentName || "", budget: "", type: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const bg = theme === "light" ? "#faf8f4" : "#0B0B0B";
  const inputBg = theme === "light" ? "#fff" : "#0e0e0e";
  const inputBorder = theme === "light" ? "#e0dcd4" : "#1a1a1a";
  const inputColor = theme === "light" ? "#1a1a1a" : "#e8e8e8";
  const labelColor = theme === "light" ? "#999" : "#7a7a7a";
  const headingColor = theme === "light" ? "#1a1a1a" : "#f0ede8";
  const subColor = theme === "light" ? "#888" : "#5a5a5a";
  const prefillBg = theme === "light" ? "rgba(212,175,55,0.06)" : "rgba(212,175,55,0.04)";
  const prefillBorder = theme === "light" ? "rgba(212,175,55,0.25)" : "rgba(212,175,55,0.15)";
  const divider = theme === "light" ? "#e8e4de" : "#111";
  const addrColor = theme === "light" ? "#777" : "#5a5a5a";

  const handleSubmit = () => {
    if (!form.name || !form.email) return;
    
    // Create WhatsApp message
    const whatsappPhone = "918088147241";
    const message = `Hi, I'm interested in a property.\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nBudget: ${form.budget}\nMessage: ${form.message}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    
    // Show thank you message
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ background: bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
        <div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "3rem", fontWeight: 300, color: "#D4AF37", marginBottom: "1rem" }}>Thank You</div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: subColor, letterSpacing: "0.06em", lineHeight: 1.8 }}>Your enquiry has been received.<br />An advisor will contact you within 24 hours.</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: bg, minHeight: "100vh", paddingTop: "120px", paddingBottom: "6rem" }}>
      <div style={{ padding: "0 6%", maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ marginBottom: "4rem" }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1rem" }}>
            {prefill.agentName ? `Contact ${prefill.agentName}` : prefill.property ? "Property Enquiry" : "Get in Touch"}
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 300, color: headingColor, marginBottom: "1rem" }}>
            Begin Your <em style={{ color: "#D4AF37" }}>Conversation</em>
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", color: subColor, lineHeight: 1.85 }}>Our advisors provide discreet, personalised guidance for every acquisition.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
          {[
            { key: "name", label: "Full Name", placeholder: "Your name" },
            { key: "email", label: "Email Address", placeholder: "you@example.com" },
            { key: "phone", label: "Phone Number", placeholder: "+91 98xxx xxxxx" },
            { key: "budget", label: "Budget Range", placeholder: "e.g. ₹5–10 Cr" },
          ].map(({ key, label, placeholder }) => (
            <div key={key}>
              <label style={{ display: "block", fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: labelColor, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "0.6rem" }}>{label}</label>
              <input type="text" placeholder={placeholder} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
                style={{ width: "100%", background: inputBg, border: `1px solid ${inputBorder}`, outline: "none", padding: "0.9rem 1rem", borderRadius: "6px", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: inputColor, transition: "border-color 0.3s" }}
                onFocus={e => e.target.style.borderColor = "#D4AF37"}
                onBlur={e => e.target.style.borderColor = inputBorder}
              />
            </div>
          ))}
        </div>
        {(prefill.property || prefill.agentName) && (
          <div style={{ margin: "1.5rem 0", padding: "1rem 1.5rem", background: prefillBg, border: `1px solid ${prefillBorder}`, borderRadius: "6px" }}>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", color: "#D4AF37", letterSpacing: "0.1em" }}>
              {prefill.property ? `Enquiry for: ${prefill.property}` : `Connecting with: ${prefill.agentName}`}
            </div>
          </div>
        )}
        <div style={{ marginTop: "1.5rem" }}>
          <label style={{ display: "block", fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: labelColor, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "0.6rem" }}>Message</label>
          <textarea placeholder="Tell us about your requirements…" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={5}
            style={{ width: "100%", background: inputBg, border: `1px solid ${inputBorder}`, outline: "none", padding: "0.9rem 1rem", borderRadius: "6px", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: inputColor, resize: "vertical", transition: "border-color 0.3s" }}
            onFocus={e => e.target.style.borderColor = "#D4AF37"}
            onBlur={e => e.target.style.borderColor = inputBorder}
          />
        </div>
        <button onClick={handleSubmit} style={{ marginTop: "2rem", background: "#D4AF37", border: "none", cursor: "pointer", padding: "1rem 3rem", fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0B0B0B", fontWeight: 500, borderRadius: "6px", transition: "opacity 0.2s" }}
          onMouseEnter={e => e.target.style.opacity = "0.85"}
          onMouseLeave={e => e.target.style.opacity = "1"}>
          Send Enquiry
        </button>

        <div style={{ marginTop: "5rem", paddingTop: "3rem", borderTop: `1px solid ${divider}` }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "2rem", marginBottom: "0" }}>
            {[
              { label: "Headquarters", value: "Nariman Point, Mumbai\nMaharashtra 400 021" },
              { label: "Telephone", value: "+91 22 4000 1234\nMon–Sat, 9am–7pm" },
              { label: "Email", value: "acquisitions@velora.in\nconcierge@velora.in" },
            ].map(({ label, value }) => (
              <div key={label}>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", color: "#D4AF37", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.75rem" }}>{label}</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: addrColor, lineHeight: 1.8, whiteSpace: "pre-line" }}>{value}</div>
              </div>
            ))}
          </div>
          <MapSection theme={theme} />
        </div>
      </div>
    </div>
  );
}

function LegalPage({ title, children, theme }) {
  const bg = theme === "light" ? "#faf8f4" : "#0B0B0B";
  const headingColor = theme === "light" ? "#1a1a1a" : "#f0ede8";
  const bodyColor = theme === "light" ? "#666" : "#5a5a5a";
  const subHeadColor = theme === "light" ? "#333" : "#e8e8e8";
  return (
    <div style={{ background: bg, minHeight: "100vh", paddingTop: "120px", paddingBottom: "6rem" }}>
      <div style={{ padding: "0 6%", maxWidth: "860px", margin: "0 auto" }}>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1rem" }}>Legal</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, color: headingColor, marginBottom: "3rem" }}>{title}</h1>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", color: bodyColor, lineHeight: 2 }}>{children}</div>
      </div>
    </div>
  );
}

function SitemapPage({ setPage, setFilteredProperties, handleSuggestionClick, theme }) {
  const bg = theme === "light" ? "#faf8f4" : "#0B0B0B";
  const headingColor = theme === "light" ? "#1a1a1a" : "#f0ede8";
  const linkColor = theme === "light" ? "#999" : "#7a7a7a";
  return (
    <div style={{ background: bg, minHeight: "100vh", paddingTop: "120px", paddingBottom: "6rem" }}>
      <div style={{ padding: "0 6%", maxWidth: "860px", margin: "0 auto" }}>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1rem" }}>Navigation</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, color: headingColor, marginBottom: "3rem" }}>Sitemap</h1>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "3rem" }}>
          {[
            { heading: "Main Pages", items: [{ label: "Home", action: () => setPage("home") }, { label: "All Properties", action: () => { setFilteredProperties(properties); setPage("properties"); } }, { label: "Our Agents", action: () => setPage("agents") }, { label: "About Us", action: () => setPage("about") }, { label: "Contact Us", action: () => setPage("contact") }] },
            { heading: "Cities", items: ["Mumbai", "Bangalore", "Pune", "Hyderabad", "Mangalore"].map(c => ({ label: c, action: () => handleSuggestionClick(c) })) },
            { heading: "Property Types", items: ["Penthouse", "Villa", "Estate", "Bungalow", "Apartment", "Loft"].map(t => ({ label: t, action: () => handleSuggestionClick(t) })) },
          ].map(({ heading, items }) => (
            <div key={heading}>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", color: "#D4AF37", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1.5rem" }}>{heading}</div>
              {items.map(({ label, action }) => (
                <div key={label} style={{ marginBottom: "0.8rem" }}>
                  <button onClick={action} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: linkColor, letterSpacing: "0.04em", padding: 0, transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = "#D4AF37"}
                    onMouseLeave={e => e.target.style.color = linkColor}>
                    {label}
                  </button>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PropertyCard({ p, onSelect, theme }) {
  const cardBg = theme === "light" ? "#fff" : "#0e0e0e";
  const cardBorder = theme === "light" ? "#ede9e2" : "#111";
  const titleColor = theme === "light" ? "#1a1a1a" : "#e8e8e8";
  const locColor = theme === "light" ? "#aaa" : "#5a5a5a";
  const metaColor = theme === "light" ? "#666" : "#9a9a9a";
  const metaLabel = theme === "light" ? "#bbb" : "#4a4a4a";

  return (
    <div onClick={onSelect} className="property-card" style={{ background: cardBg, cursor: "pointer", borderRadius: "12px", overflow: "hidden", border: `1px solid ${cardBorder}`, transition: "box-shadow 0.5s ease, border-color 0.4s ease, transform 0.3s ease", position: "relative" }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 0 40px rgba(212,175,55,0.08)"; e.currentTarget.style.borderColor = theme === "light" ? "#d4c080" : "#1e1e1e"; e.currentTarget.style.transform = "translateY(-3px)"; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = cardBorder; e.currentTarget.style.transform = "translateY(0)"; }}>
      <div style={{ overflow: "hidden", height: "260px", borderRadius: "12px 12px 0 0" }}>
        <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.8s ease", display: "block", filter: "brightness(0.85)" }}
          onMouseEnter={e => e.target.style.transform = "scale(1.04)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"}
        />
      </div>
      <div style={{ position: "absolute", top: "1.2rem", left: "1.2rem" }}>
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.6rem", color: "#D4AF37", letterSpacing: "0.2em", textTransform: "uppercase", background: "rgba(11,11,11,0.75)", padding: "0.3rem 0.7rem", backdropFilter: "blur(8px)", border: "1px solid rgba(212,175,55,0.2)", borderRadius: "4px" }}>{p.tag}</span>
      </div>
      <div style={{ padding: "1.75rem 1.75rem 2rem" }}>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 400, color: titleColor, marginBottom: "0.35rem", letterSpacing: "-0.01em" }}>{p.name}</h3>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", color: locColor, letterSpacing: "0.08em", marginBottom: "1.5rem" }}>📍 {p.location}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", fontWeight: 300, color: "#D4AF37" }}>{p.priceShort}</span>
          <div style={{ display: "flex", gap: "1.2rem" }}>
            {[{ label: p.beds, tag: "bd" }, { label: p.baths, tag: "ba" }, { label: p.sqft, tag: "ft²" }].map(({ label, tag }) => (
              <div key={tag} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: metaColor }}>{label}</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.58rem", color: metaLabel, letterSpacing: "0.08em" }}>{tag}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const move = (e) => { setPos({ x: e.clientX, y: e.clientY }); setVisible(true); };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseleave", leave); };
  }, []);
  return (
    <div style={{
      position: "fixed", pointerEvents: "none", zIndex: 9999,
      left: pos.x - 200, top: pos.y - 200,
      width: 400, height: 400,
      background: "radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 70%)",
      borderRadius: "50%",
      opacity: visible ? 1 : 0,
      transition: "opacity 0.3s ease",
    }} />
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function VeloraEstates() {
  const [theme, setTheme] = useState("dark");
  const [page, setPage] = useState("home");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [contactPrefill, setContactPrefill] = useState({});
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredProperties, setFilteredProperties] = useState(properties);
  const statsRef = useRef(null);
  const statsVisible = useIntersection(statsRef);
  const searchRef = useRef(null);
  const [modal, setModal] = useState(null);

  // Theme-derived colors
  const isDark = theme === "dark";
  const pageBg = isDark ? "#0B0B0B" : "#faf8f4";
  const navBg = (scrolled || page !== "home") ? (isDark ? "rgba(11,11,11,0.97)" : "rgba(248,245,240,0.97)") : "transparent";
  const navBorder = (scrolled || page !== "home") ? (isDark ? "#111" : "#e8e4de") : "none";
  const logoColor = isDark ? "#5a5a5a" : "#8a8078";
  const navLinkColor = isDark ? "#9a9a9a" : "#888";
  const headingColor = isDark ? "#f0ede8" : "#1a1a1a";
  const subColor = isDark ? "#5a5a5a" : "#888";
  const dividerColor = isDark ? "#111" : "#e8e4de";
  const cardBg = isDark ? "#0e0e0e" : "#fff";
  const cardBorder = isDark ? "#111" : "#ede9e2";
  const reviewText = isDark ? "#7a7a7a" : "#666";
  const reviewName = isDark ? "#e8e8e8" : "#1a1a1a";
  const reviewSub = isDark ? "#4a4a4a" : "#bbb";
  const btnBorder = isDark ? "#1e1e1e" : "#e0dcd4";
  const btnColor = isDark ? "#7a7a7a" : "#aaa";
  const statsLabelColor = isDark ? "#7a7a7a" : "#888";
  const goldRingBg = isDark ? "rgba(212,175,55,0.08)" : "rgba(212,175,55,0.1)";
  const goldRingBorder = isDark ? "rgba(212,175,55,0.2)" : "rgba(212,175,55,0.3)";
  const footerBg = isDark ? "#080808" : "#f0ede6";
  const footerText = isDark ? "#3a3a3a" : "#aaa";
  const footerLinkColor = isDark ? "#4a4a4a" : "#aaa";
  const footerLogoColor = isDark ? "#5a5a5a" : "#9a9078";
  const footerDesc = isDark ? "#4a4a4a" : "#aaa";
  const footerHeading = isDark ? "#D4AF37" : "#c49b2f";
  const searchBarBg = isDark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.15)";
  const searchBarBorder = isDark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.25)";
  const suggBg = isDark ? "rgba(11,11,11,0.97)" : "rgba(248,245,240,0.99)";
  const suggBorder = isDark ? "#1a1a1a" : "#e0dcd4";
  const suggColor = isDark ? "#7a7a7a" : "#888";
  const propertiesPageBg = isDark ? "#0B0B0B" : "#faf8f4";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => { if (searchRef.current && !searchRef.current.contains(e.target)) setShowSuggestions(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSearchInput = (val) => {
    setSearchQuery(val);
    if (val.length > 0) {
      const filtered = suggestions.filter(s => s.toLowerCase().includes(val.toLowerCase()));
      setSearchSuggestions(filtered.slice(0, 6));
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSearch = (query = searchQuery) => {
    setShowSuggestions(false);
    const q = query.toLowerCase();
    if (!q) { setFilteredProperties(properties); setPage("properties"); return; }
    const results = properties.filter(p =>
      p.name.toLowerCase().includes(q) || p.location.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) || p.type.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q)
    );
    setFilteredProperties(results);
    setPage("properties");
  };

  const handleSuggestionClick = (s) => { setSearchQuery(s); handleSearch(s); };
  const goContact = (prefill = {}) => { setContactPrefill(prefill); setPage("contact"); };

  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [page]);

  const navItems = ["Home", "Properties", "Agents", "About Us"];

  const renderPage = () => {
    if (page === "property" && selectedProperty)
      return <PropertyPage property={selectedProperty} onBack={() => { setPage("properties"); setFilteredProperties(properties); }} onContact={(p) => goContact({ property: p.name })} theme={theme} />;
    if (page === "agents") return <AgentsPage onContact={goContact} theme={theme} />;
    if (page === "about") return <AboutUsPage onContact={goContact} theme={theme} />;
    if (page === "contact") return <ContactPage prefill={contactPrefill} theme={theme} />;
    if (page === "privacy") return (
      <LegalPage title="Privacy Policy" theme={theme}>
        <p style={{ marginBottom: "1.5rem" }}><strong style={{ color: isDark ? "#9a9a9a" : "#555" }}>Last Updated: January 2026</strong></p>
        <p style={{ marginBottom: "1.5rem" }}>Velora Estates ("we", "our", "us") is committed to protecting the privacy and personal data of our clients and website visitors.</p>
        <h3 style={{ fontFamily: "'Playfair Display', serif", color: isDark ? "#e8e8e8" : "#333", fontWeight: 300, fontSize: "1.2rem", marginBottom: "1rem", marginTop: "2rem" }}>Information We Collect</h3>
        <p style={{ marginBottom: "1.5rem" }}>We collect information you voluntarily provide through our enquiry forms, including your name, email address, phone number, and property preferences.</p>
        <h3 style={{ fontFamily: "'Playfair Display', serif", color: isDark ? "#e8e8e8" : "#333", fontWeight: 300, fontSize: "1.2rem", marginBottom: "1rem", marginTop: "2rem" }}>How We Use Your Information</h3>
        <p style={{ marginBottom: "1.5rem" }}>Your data is used solely to respond to your enquiries, connect you with our advisors, and improve our services. We do not sell, rent, or share your personal information with third parties.</p>
        <p>For privacy-related queries: privacy@velora.in · Nariman Point, Mumbai, Maharashtra 400 021</p>
      </LegalPage>
    );
    if (page === "terms") return (
      <LegalPage title="Terms of Service" theme={theme}>
        <p style={{ marginBottom: "1.5rem" }}><strong style={{ color: isDark ? "#9a9a9a" : "#555" }}>Effective Date: January 2026</strong></p>
        <p style={{ marginBottom: "1.5rem" }}>By accessing or using the Velora Estates website and services, you agree to be bound by these Terms of Service.</p>
        <h3 style={{ fontFamily: "'Playfair Display', serif", color: isDark ? "#e8e8e8" : "#333", fontWeight: 300, fontSize: "1.2rem", marginBottom: "1rem", marginTop: "2rem" }}>Use of Services</h3>
        <p style={{ marginBottom: "1.5rem" }}>Our services are intended for individuals seeking to buy, sell, or lease luxury residential properties.</p>
        <h3 style={{ fontFamily: "'Playfair Display', serif", color: isDark ? "#e8e8e8" : "#333", fontWeight: 300, fontSize: "1.2rem", marginBottom: "1rem", marginTop: "2rem" }}>Governing Law</h3>
        <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Mumbai, Maharashtra.</p>
      </LegalPage>
    );
    if (page === "sitemap") return <SitemapPage setPage={setPage} setFilteredProperties={setFilteredProperties} handleSuggestionClick={handleSuggestionClick} theme={theme} />;
    if (page === "properties") return (
      <div style={{ background: propertiesPageBg, minHeight: "100vh", paddingTop: "120px" }}>
        <div style={{ padding: "0 6% 7rem", maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{ marginBottom: "4rem" }}>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1rem" }}>All Residences</div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,4vw,3.5rem)", fontWeight: 300, color: headingColor }}>
              {searchQuery ? `Results for "${searchQuery}"` : "Exceptional Properties"}
            </h1>
            {searchQuery && (
              <button onClick={() => { setSearchQuery(""); setFilteredProperties(properties); }} style={{ marginTop: "1rem", background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: subColor, letterSpacing: "0.1em", textTransform: "uppercase", padding: 0 }}
                onMouseEnter={e => e.target.style.color = "#D4AF37"}
                onMouseLeave={e => e.target.style.color = subColor}>
                ✕ Clear Search
              </button>
            )}
          </div>
          {filteredProperties.length === 0 ? (
            <div style={{ textAlign: "center", padding: "5rem 0", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: isDark ? "#3a3a3a" : "#ccc", letterSpacing: "0.1em" }}>No properties found for "{searchQuery}"</div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1.5rem" }}>
              {filteredProperties.map((p) => (
                <PropertyCard key={p.id} p={p} onSelect={() => { setSelectedProperty(p); setPage("property"); }} theme={theme} />
              ))}
            </div>
          )}
        </div>
      </div>
    );
    return renderHome();
  };

  const renderHome = () => (
    <div style={{ background: pageBg }}>
      {/* HERO */}
      <section style={{ position: "relative", height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&q=85)", backgroundSize: "cover", backgroundPosition: "center", filter: isDark ? "brightness(0.35)" : "brightness(0.5)", transform: "scale(1.04)" }} />
        <div style={{ position: "absolute", inset: 0, background: isDark ? "linear-gradient(to bottom, rgba(11,11,11,0.2) 0%, rgba(11,11,11,0) 40%, rgba(11,11,11,0.7) 100%)" : "linear-gradient(to bottom, rgba(250,248,244,0.3) 0%, rgba(250,248,244,0) 40%, rgba(250,248,244,0.8) 100%)" }} />

        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {[...Array(8)].map((_, i) => (
            <div key={i} style={{
              position: "absolute",
              left: `${10 + i * 11}%`,
              top: `${20 + (i % 3) * 25}%`,
              width: i % 2 === 0 ? "1px" : "2px",
              height: i % 2 === 0 ? "40px" : "20px",
              background: "linear-gradient(to bottom, rgba(212,175,55,0.6), transparent)",
              animation: `floatLine ${3 + i * 0.4}s ease-in-out infinite`,
              animationDelay: `${i * 0.6}s`,
              opacity: 0.3,
            }} />
          ))}
        </div>

        <div style={{ position: "relative", textAlign: "center", padding: "0 1.5rem", maxWidth: "900px" }}>
          <div className="fade-up-1" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.32em", textTransform: "uppercase", marginBottom: "1.8rem" }}>
            Curated Luxury · Architectural Excellence
          </div>
          <h1 className="fade-up-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(3rem, 7vw, 6.5rem)", fontWeight: 300, lineHeight: 1.08, color: "#f0ede8", letterSpacing: "-0.02em", marginBottom: "2.5rem" }}>
            Where Precision<br />
            <em style={{ fontStyle: "italic", color: "#D4AF37" }}>Meets</em> Prestige
          </h1>

          {/* Search Box */}
          <div className="fade-up-3" ref={searchRef} style={{ position: "relative", maxWidth: "580px", margin: "0 auto" }}>
            <div style={{ background: searchBarBg, backdropFilter: "blur(20px)", border: `1px solid ${searchBarBorder}`, display: "flex", alignItems: "center", padding: "0.5rem 0.5rem 0.5rem 1.5rem" }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, opacity: 0.4 }}>
                <circle cx="6.5" cy="6.5" r="5" stroke="#e8e8e8" strokeWidth="1.2" />
                <path d="M10.5 10.5L14 14" stroke="#e8e8e8" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <input type="text" placeholder="Search by location, property type…" value={searchQuery} onChange={e => handleSearchInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSearch()}
                style={{ flex: 1, background: "none", border: "none", outline: "none", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: "#e8e8e8", padding: "0.6rem 1rem", letterSpacing: "0.02em" }} />
              <button onClick={() => handleSearch()} style={{ background: "#D4AF37", border: "none", cursor: "pointer", padding: "0.75rem 1.8rem", fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0B0B0B", fontWeight: 500, transition: "opacity 0.2s" }}
                onMouseEnter={e => e.target.style.opacity = "0.85"}
                onMouseLeave={e => e.target.style.opacity = "1"}>
                Search
              </button>
            </div>
            {showSuggestions && searchSuggestions.length > 0 && (
              <div style={{ position: "absolute", top: "100%", left: 0, right: 0, zIndex: 200, background: suggBg, backdropFilter: "blur(20px)", border: `1px solid ${suggBorder}`, borderTop: "none" }}>
                {searchSuggestions.map((s, i) => (
                  <div key={i} onClick={() => handleSuggestionClick(s)} style={{ padding: "0.75rem 1.5rem", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: suggColor, letterSpacing: "0.06em", transition: "all 0.2s", display: "flex", alignItems: "center", gap: "0.75rem", borderBottom: i < searchSuggestions.length - 1 ? `1px solid ${suggBorder}` : "none" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(212,175,55,0.06)"; e.currentTarget.style.color = "#D4AF37"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = suggColor; }}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style={{ opacity: 0.4, flexShrink: 0 }}>
                      <circle cx="4" cy="4" r="3" stroke="currentColor" strokeWidth="1" />
                      <path d="M6.5 6.5L9 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                    </svg>
                    {s}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="fade-up-3" style={{ display: "flex", justifyContent: "center", gap: "2.5rem", marginTop: "2rem" }}>
            {["Mumbai", "Bangalore", "Pune", "Hyderabad"].map((city) => (
              <button key={city} onClick={() => handleSuggestionClick(city)} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#5a5a5a", letterSpacing: "0.1em", transition: "color 0.3s", padding: 0 }}
                onMouseEnter={e => e.target.style.color = "#D4AF37"}
                onMouseLeave={e => e.target.style.color = "#5a5a5a"}>
                {city}
              </button>
            ))}
          </div>
        </div>

        <div style={{ position: "absolute", bottom: "3rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.6rem", color: "#4a4a4a", letterSpacing: "0.2em", textTransform: "uppercase" }}>Scroll</div>
          <div style={{ width: "1px", height: "48px", background: "linear-gradient(to bottom, #D4AF37, transparent)", animation: "scrollPulse 2s ease-in-out infinite" }} />
        </div>
      </section>

      <div style={{ width: "60px", height: "1px", background: "#D4AF37", margin: "6rem auto 0" }} />

      {/* PROPERTY GALLERY */}
      <section style={{ padding: "5rem 6% 7rem", background: pageBg }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem" }}>
          <div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1rem" }}>Featured Residences</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 300, color: headingColor, letterSpacing: "-0.02em" }}>Exceptional Properties</h2>
          </div>
          <button onClick={() => { setFilteredProperties(properties); setPage("properties"); }} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", color: subColor, letterSpacing: "0.14em", textTransform: "uppercase", padding: 0, transition: "color 0.3s" }}
            onMouseEnter={e => e.target.style.color = "#D4AF37"}
            onMouseLeave={e => e.target.style.color = subColor}>
            View All →
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1.5rem" }}>
          {properties.slice(0, 6).map((p) => (
            <PropertyCard key={p.id} p={p} onSelect={() => { setSelectedProperty(p); setPage("property"); }} theme={theme} />
          ))}
        </div>
      </section>

      <div style={{ width: "60px", height: "1px", background: "#D4AF37", margin: "0 auto" }} />

      {/* EMI + FLOOR PLAN */}
      <section style={{ padding: "7rem 6%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8rem", alignItems: "center", background: pageBg }}>
        <div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1rem" }}>Finance Tool</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 2.5vw, 2.5rem)", fontWeight: 300, color: headingColor, marginBottom: "0.75rem", lineHeight: 1.2 }}>Your Mortgage,<br />Calculated</h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: subColor, lineHeight: 1.8, marginBottom: "3rem" }}>Tailor your financing with our precision EMI planner — built for high-value acquisitions.</p>
          <EMICalculator theme={theme} />
        </div>
        <div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1rem" }}>Floor Plans</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 2.5vw, 2.5rem)", fontWeight: 300, color: headingColor, marginBottom: "0.75rem", lineHeight: 1.2 }}>Explore Every<br />Dimension</h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: subColor, lineHeight: 1.8, marginBottom: "3rem" }}>Interact with architectural layouts to understand spatial flow before you visit.</p>
          <FloorPlan theme={theme} />
        </div>
      </section>

      {/* STATS */}
      <section ref={statsRef} style={{ padding: "5rem 6%", borderTop: `1px solid ${dividerColor}`, borderBottom: `1px solid ${dividerColor}`, background: pageBg }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2rem", maxWidth: "900px", margin: "0 auto" }}>
          {stats.map((s) => <StatCard key={s.label} value={s.value} label={s.label} suffix={s.suffix} start={statsVisible} theme={theme} />)}
        </div>
      </section>

      {/* REVIEWS TEASER */}
      <section style={{ padding: "7rem 6%", borderBottom: `1px solid ${dividerColor}`, background: pageBg }}>
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1rem" }}>Client Voices</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3vw, 2.8rem)", fontWeight: 300, color: headingColor }}>Stories of <em style={{ color: "#D4AF37" }}>Distinction</em></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "2rem" }}>
          {reviews.slice(0, 3).map((r) => (
            <div key={r.id} style={{ background: cardBg, borderRadius: "12px", padding: "2rem", border: `1px solid ${cardBorder}`, transition: "border-color 0.4s, box-shadow 0.4s" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 0 40px rgba(212,175,55,0.05)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ display: "flex", gap: "0.25rem", marginBottom: "1.2rem" }}>
                {[...Array(r.rating)].map((_, i) => <span key={i} style={{ color: "#D4AF37", fontSize: "0.75rem" }}>★</span>)}
              </div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", color: reviewText, lineHeight: 1.85, marginBottom: "1.5rem", fontStyle: "italic" }}>"{r.text.substring(0, 120)}…"</p>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.9rem", color: reviewName }}>{r.name}</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.62rem", color: reviewSub, letterSpacing: "0.1em", marginTop: "0.2rem" }}>{r.location}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <button onClick={() => setPage("about")} style={{ background: "none", border: `1px solid ${btnBorder}`, cursor: "pointer", padding: "0.9rem 2.5rem", fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", letterSpacing: "0.16em", textTransform: "uppercase", color: btnColor, borderRadius: "6px", transition: "all 0.3s" }}
            onMouseEnter={e => { e.target.style.borderColor = "#D4AF37"; e.target.style.color = "#D4AF37"; }}
            onMouseLeave={e => { e.target.style.borderColor = btnBorder; e.target.style.color = btnColor; }}>
            Read All Reviews →
          </button>
        </div>
      </section>

      {/* AGENTS */}
      <section style={{ padding: "7rem 6%", background: pageBg }}>
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1rem" }}>Our Advisors</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3vw, 2.8rem)", fontWeight: 300, color: headingColor }}>Experts of Distinction</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1.5rem" }}>
          {agents.map((a) => (
            <div key={a.id} style={{ background: cardBg, borderRadius: "12px", overflow: "hidden", cursor: "pointer", border: `1px solid ${cardBorder}`, transition: "border-color 0.4s, box-shadow 0.4s" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 0 40px rgba(212,175,55,0.06)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ overflow: "hidden", height: "280px", borderRadius: "12px 12px 0 0" }}>
                <img src={a.img} alt={a.name} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", filter: "grayscale(100%)", transition: "filter 0.6s ease, transform 0.5s ease" }}
                  onMouseEnter={e => { e.target.style.filter = "grayscale(0%)"; e.target.style.transform = "scale(1.04)"; }}
                  onMouseLeave={e => { e.target.style.filter = "grayscale(100%)"; e.target.style.transform = "scale(1)"; }}
                />
              </div>
              <div style={{ padding: "1.5rem" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", color: reviewName, marginBottom: "0.25rem" }}>{a.name}</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", color: subColor, letterSpacing: "0.06em", marginBottom: "0.5rem" }}>{a.title}</div>
                <div style={{ width: "24px", height: "1px", background: "#D4AF37", marginBottom: "0.5rem" }} />
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", color: reviewSub, letterSpacing: "0.1em", textTransform: "uppercase" }}>{a.deals}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <button onClick={() => setPage("agents")} style={{ background: "none", border: `1px solid ${btnBorder}`, cursor: "pointer", padding: "0.9rem 2.5rem", fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", letterSpacing: "0.16em", textTransform: "uppercase", color: btnColor, borderRadius: "6px", transition: "all 0.3s" }}
            onMouseEnter={e => { e.target.style.borderColor = "#D4AF37"; e.target.style.color = "#D4AF37"; }}
            onMouseLeave={e => { e.target.style.borderColor = btnBorder; e.target.style.color = btnColor; }}>
            Meet All Advisors →
          </button>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "8rem 6%", textAlign: "center", borderTop: `1px solid ${dividerColor}`, position: "relative", overflow: "hidden", background: pageBg }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "600px", height: "600px", background: "radial-gradient(circle, rgba(212,175,55,0.03) 0%, transparent 70%)", pointerEvents: "none", animation: "breathe 5s ease-in-out infinite" }} />
        <div style={{ position: "relative" }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1.5rem" }}>Begin Your Journey</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 4vw, 4rem)", fontWeight: 300, color: headingColor, lineHeight: 1.12, letterSpacing: "-0.02em", marginBottom: "1.75rem" }}>
            Your Next Address<br /><em style={{ color: "#D4AF37" }}>Awaits You</em>
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: subColor, maxWidth: "480px", margin: "0 auto 3rem", lineHeight: 1.85 }}>Our advisors are available to provide discreet, personalized guidance for your most important acquisition.</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => goContact({ message: "I would like to schedule a consultation." })} style={{ background: "#D4AF37", border: "none", cursor: "pointer", padding: "1rem 3rem", fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0B0B0B", fontWeight: 500, borderRadius: "6px", transition: "opacity 0.2s" }}
              onMouseEnter={e => e.target.style.opacity = "0.85"}
              onMouseLeave={e => e.target.style.opacity = "1"}>
              Schedule a Consultation
            </button>
            <button onClick={() => { setFilteredProperties(properties); setPage("properties"); }} style={{ background: "none", cursor: "pointer", padding: "1rem 2.5rem", fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: btnColor, fontWeight: 400, border: `1px solid ${btnBorder}`, borderRadius: "6px", transition: "all 0.3s" }}
              onMouseEnter={e => { e.target.style.borderColor = "#3a3a3a"; e.target.style.color = "#9a9a9a"; }}
              onMouseLeave={e => { e.target.style.borderColor = btnBorder; e.target.style.color = btnColor; }}>
              Explore Portfolio
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  const socialContent = {
    instagram: { title: "Velora on Instagram", handle: "@veloraestates", url: "https://instagram.com/veloraestates", desc: "Follow us for daily showcases of our most exclusive properties, behind-the-scenes architectural tours, and curated luxury lifestyle content.", icon: "📷" },
    linkedin: { title: "Velora on LinkedIn", handle: "Velora Estates", url: "https://linkedin.com/company/veloraestates", desc: "Connect with our team for market insights, investment analysis, and news from India's ultra-luxury property sector.", icon: "💼" },
    whatsapp: { title: "Chat on WhatsApp", handle: "+91 98200 00000", url: "https://wa.me/919820000000", desc: "Reach our concierge team instantly on WhatsApp. Available Monday to Saturday, 9am–7pm IST for immediate property enquiries.", icon: "💬" },
  };

  return (
    <div style={{ background: pageBg, color: isDark ? "#e8e8e8" : "#1a1a1a", minHeight: "100vh", fontFamily: "'Inter', sans-serif", transition: "background 0.4s ease, color 0.4s ease" }}>
      <CursorGlow />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400;500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatLine {
          0%, 100% { transform: translateY(0px); opacity: 0.3; }
          50% { transform: translateY(-18px); opacity: 0.6; }
        }
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.15); }
        }
        @keyframes breathe {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          50% { transform: translate(-50%, -50%) scale(1.15); opacity: 0.7; }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes borderGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(212,175,55,0); }
          50% { box-shadow: 0 0 20px 2px rgba(212,175,55,0.08); }
        }

        .fade-up-1 { animation: fadeUp 0.9s ease-out 0.2s both; }
        .fade-up-2 { animation: fadeUp 0.9s ease-out 0.45s both; }
        .fade-up-3 { animation: fadeUp 0.9s ease-out 0.7s both; }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0B0B0B; }
        ::-webkit-scrollbar-thumb { background: #1e1e1e; border-radius: 2px; }
        ::-webkit-scrollbar-thumb:hover { background: #D4AF37; }
        ::selection { background: rgba(212,175,55,0.2); }

        .logo-shimmer {
          background: linear-gradient(90deg, #9a8020 0%, #D4AF37 40%, #e8d57a 50%, #D4AF37 60%, #9a8020 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }

        input[type=range]::-webkit-slider-thumb {
          appearance: none; width: 14px; height: 14px;
          background: #D4AF37; border-radius: 50%; cursor: pointer;
          border: 2px solid #0B0B0B; box-shadow: 0 0 0 1px #D4AF37;
          transition: transform 0.2s ease;
        }
        input[type=range]::-webkit-slider-thumb:hover { transform: scale(1.3); }
        input[type=range]::-moz-range-thumb {
          width: 14px; height: 14px; background: #D4AF37;
          border-radius: 50%; cursor: pointer; border: 2px solid #0B0B0B;
        }

        .nav-link { position: relative; }
        .nav-link::after {
          content: ''; position: absolute; bottom: -2px; left: 0;
          width: 0; height: 1px; background: #D4AF37; transition: width 0.3s ease;
        }
        .nav-link:hover::after { width: 100%; }

        .page-enter { animation: fadeUp 0.5s ease-out both; }

        .property-card:hover {
          animation: borderGlow 2s ease-in-out infinite;
        }
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "1.5rem 5%", display: "flex", alignItems: "center", justifyContent: "space-between",
        background: navBg,
        borderBottom: navBorder !== "none" ? `1px solid ${navBorder}` : "none",
        backdropFilter: (scrolled || page !== "home") ? "blur(20px)" : "none",
        transition: "all 0.5s ease",
      }}>
        <button onClick={() => setPage("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.5rem", padding: 0 }}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <rect x="1" y="1" width="20" height="20" stroke="#D4AF37" strokeWidth="1" />
            <path d="M11 5L17 11L11 17L5 11Z" stroke="#D4AF37" strokeWidth="0.8" fill="none" />
          </svg>
          <span className="logo-shimmer" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 400, letterSpacing: "0.12em" }}>
            VELORA ESTATES
          </span>
        </button>

        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          {navItems.map((item) => {
            const pageKey = item === "About Us" ? "about" : item.toLowerCase();
            return (
              <button key={item} className="nav-link" onClick={() => {
                if (item === "Home") setPage("home");
                else if (item === "Properties") { setFilteredProperties(properties); setPage("properties"); }
                else if (item === "Agents") setPage("agents");
                else if (item === "About Us") setPage("about");
              }} style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "'Inter', sans-serif", fontSize: "0.72rem",
                color: page === pageKey ? "#D4AF37" : navLinkColor,
                letterSpacing: "0.16em", textTransform: "uppercase",
                transition: "color 0.3s", padding: 0,
              }}
                onMouseEnter={e => e.target.style.color = isDark ? "#e8e8e8" : "#1a1a1a"}
                onMouseLeave={e => e.target.style.color = page === pageKey ? "#D4AF37" : navLinkColor}>
                {item}
              </button>
            );
          })}

          {/* Theme Toggle */}
          <ThemeToggle theme={theme} setTheme={setTheme} />

          <button onClick={() => goContact({})} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", color: "#D4AF37", letterSpacing: "0.18em", textTransform: "uppercase", background: "none", cursor: "pointer", padding: "0.6rem 1.4rem", border: "1px solid rgba(212,175,55,0.35)", transition: "all 0.3s ease" }}
            onMouseEnter={e => { e.target.style.background = "rgba(212,175,55,0.08)"; e.target.style.boxShadow = "0 0 15px rgba(212,175,55,0.1)"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.boxShadow = "none"; }}>
            Enquire
          </button>
        </div>
      </nav>

      <div className="page-enter">
        {renderPage()}
      </div>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${dividerColor}`, padding: "3rem 6%", background: footerBg }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "3rem", marginBottom: "3rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <svg width="16" height="16" viewBox="0 0 22 22" fill="none">
                <rect x="1" y="1" width="20" height="20" stroke="#D4AF37" strokeWidth="1" />
                <path d="M11 5L17 11L11 17L5 11Z" stroke="#D4AF37" strokeWidth="0.8" fill="none" />
              </svg>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.9rem", fontWeight: 400, letterSpacing: "0.14em", color: footerLogoColor }}>VELORA ESTATES</span>
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", color: footerDesc, lineHeight: 1.8, maxWidth: "280px" }}>India's foremost curator of ultra-luxury residences. Serving discerning clients across Mumbai, Bangalore, Pune, Hyderabad and the Konkan coast.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "4rem" }}>
            {[
              { heading: "Navigate", links: [{ l: "Home", a: "home" }, { l: "Properties", a: "properties" }, { l: "Our Agents", a: "agents" }, { l: "About Us", a: "about" }, { l: "Contact Us", a: "contact" }] },
              { heading: "Cities", links: ["Mumbai", "Bangalore", "Pune", "Hyderabad", "Mangalore"].map(c => ({ l: c, city: c })) },
              { heading: "Legal", links: [{ l: "Privacy Policy", a: "privacy" }, { l: "Terms of Service", a: "terms" }, { l: "Sitemap", a: "sitemap" }] },
            ].map(({ heading, links }) => (
              <div key={heading}>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.62rem", color: footerHeading, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1.2rem" }}>{heading}</div>
                {links.map(({ l, a, city }) => (
                  <div key={l} style={{ marginBottom: "0.6rem" }}>
                    <button onClick={() => {
                      if (city) handleSuggestionClick(city);
                      else if (a === "home") setPage("home");
                      else if (a === "properties") { setFilteredProperties(properties); setPage("properties"); }
                      else if (a === "agents") setPage("agents");
                      else if (a === "about") setPage("about");
                      else if (a === "contact") goContact({});
                      else if (a === "privacy") setPage("privacy");
                      else if (a === "terms") setPage("terms");
                      else if (a === "sitemap") setPage("sitemap");
                    }} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", color: footerLinkColor, letterSpacing: "0.06em", padding: 0, transition: "color 0.3s" }}
                      onMouseEnter={e => e.target.style.color = "#D4AF37"}
                      onMouseLeave={e => e.target.style.color = footerLinkColor}>
                      {l}
                    </button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${dividerColor}`, paddingTop: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", color: footerText, letterSpacing: "0.1em" }}>© 2026 VELORA ESTATES · ALL RIGHTS RESERVED · RERA REG. MH-RERA-2026-001</div>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {["Instagram", "LinkedIn", "WhatsApp"].map(s => (
              <button key={s} onClick={() => setModal(s.toLowerCase())} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "0.62rem", color: footerLinkColor, letterSpacing: "0.12em", textTransform: "uppercase", padding: 0, transition: "color 0.3s" }}
                onMouseEnter={e => e.target.style.color = "#D4AF37"}
                onMouseLeave={e => e.target.style.color = footerLinkColor}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* SOCIAL MODAL */}
      {modal && socialContent[modal] && (
        <Modal title={socialContent[modal].title} onClose={() => setModal(null)} theme={theme}>
          <div style={{ textAlign: "center", padding: "1rem 0" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>{socialContent[modal].icon}</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", color: "#D4AF37", marginBottom: "1rem" }}>{socialContent[modal].handle}</div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: isDark ? "#5a5a5a" : "#888", lineHeight: 1.85, marginBottom: "2rem" }}>{socialContent[modal].desc}</p>
            <a href={socialContent[modal].url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", background: "#D4AF37", padding: "0.9rem 2.5rem", fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0B0B0B", fontWeight: 500, borderRadius: "6px", textDecoration: "none", transition: "opacity 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
              Visit Now →
            </a>
          </div>
        </Modal>
      )}
    </div>
  );
}