import { useState, useRef } from "react";

// ===================== DATA =====================
const CATEGORIES = [
  { id: "concrete", label: "কংক্রিট ঢালাই", icon: "🏗️" },
  { id: "centering", label: "সেন্টারিং", icon: "🪜" },
  { id: "rod", label: "রড বাঁধাই", icon: "⚙️" },
  { id: "masonry", label: "গাঁথুনি", icon: "🧱" },
  { id: "plaster", label: "প্লাস্টার", icon: "🪣" },
  { id: "paint", label: "রং/পেইন্টিং", icon: "🖌️" },
  { id: "tiles", label: "টাইলস", icon: "🪟" },
  { id: "granite", label: "গ্রানাইট/মার্বেল", icon: "💎" },
  { id: "ceiling", label: "ফলস সিলিং", icon: "🏠" },
  { id: "carpentry", label: "প্লাইউড/কার্পেন্টার", icon: "🪚" },
  { id: "electric", label: "ইলেকট্রিক", icon: "⚡" },
  { id: "plumbing", label: "প্লাম্বিং", icon: "🚿" },
  { id: "sanitary", label: "সানিটারি", icon: "🚽" },
  { id: "ac", label: "AC Fitting", icon: "❄️" },
  { id: "welding", label: "গ্রিল/ওয়েল্ডিং", icon: "🔧" },
  { id: "aluminum", label: "অ্যালুমিনিয়াম", icon: "🪟" },
  { id: "waterproof", label: "Waterproofing", icon: "💧" },
  { id: "excavation", label: "মাটি খোদাই", icon: "⛏️" },
  { id: "demolition", label: "ভাঙ্গার কাজ", icon: "🔨" },
  { id: "other", label: "Other", icon: "➕" },
];

const LANGS = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "bn", label: "বাংলা", flag: "🇧🇩" },
  { code: "hi", label: "हिन्दी", flag: "🇮🇳" },
  { code: "kn", label: "ಕನ್ನಡ", flag: "🇮🇳" },
];

const ROLES = [
  { id: "owner", icon: "🏠", label: "Owner", sub: "মালিক", color: "#2563eb", bg: "#eff6ff" },
  { id: "contractor", icon: "👷", label: "Contractor", sub: "কন্ট্রাক্টর", color: "#059669", bg: "#ecfdf5" },
  { id: "worker", icon: "🔨", label: "Worker", sub: "ওয়ার্কার", color: "#ea580c", bg: "#fff7ed" },
  { id: "hardware", icon: "🏪", label: "Hardware", sub: "হার্ডওয়ার", color: "#7c3aed", bg: "#f5f3ff" },
];

const WORKERS = [
  { id:"w1", name:"Rajesh Kumar", role:"Contractor", cats:["গাঁথুনি","প্লাস্টার","কংক্রিট ঢালাই"], rating:4.8, reviews:124, workers:"12–15", location:"Koramangala, 2.1km", verified:true, badge:"green", exp:"8 বছর", jobs:47, phone:"+91 98765 11111", about:"১০+ বছর ধরে Bangalore-এ কাজ করছি।", reviews_list:[{by:"Amit Sharma",txt:"সময়মতো কাজ শেষ।",stars:5},{by:"Priya Nair",txt:"খুব পরিষ্কার কাজ।",stars:5},{by:"Ravi Kumar",txt:"ভালো কাজ।",stars:4}] },
  { id:"w2", name:"Abdul Gaffar", role:"Worker", cats:["টাইলস","গ্রানাইট/মার্বেল"], rating:4.5, reviews:89, workers:null, location:"Hassan, 5.3km", verified:true, badge:"green", exp:"10 বছর", jobs:203, phone:"+91 98765 22222", about:"টাইলস ও মার্বেল কাজে বিশেষজ্ঞ।", reviews_list:[{by:"Sunita Devi",txt:"টাইলস কাজ পারফেক্ট।",stars:5},{by:"Mahesh Gupta",txt:"দ্রুত ও দক্ষ।",stars:4}] },
  { id:"w3", name:"Suresh Nayak", role:"Contractor", cats:["ইলেকট্রিক","AC Fitting"], rating:4.2, reviews:56, workers:"8–10", location:"Mysore, 3.7km", verified:false, badge:"yellow", exp:"5 বছর", jobs:31, phone:"+91 98765 33333", about:"ইলেকট্রিক্যাল ও AC কাজে দক্ষ।", reviews_list:[{by:"Ravi Sharma",txt:"কাজ ঠিকঠাক।",stars:4}] },
  { id:"w4", name:"Mahesh Singh", role:"Worker", cats:["রং/পেইন্টিং","প্লাস্টার"], rating:4.7, reviews:201, workers:null, location:"Indiranagar, 1.2km", verified:true, badge:"green", exp:"12 বছর", jobs:289, phone:"+91 98765 44444", about:"পেইন্টিং ও প্লাস্টারে expert।", reviews_list:[{by:"Deepa Nair",txt:"বাড়ি দেখে মনে হচ্ছে নতুন!",stars:5},{by:"Arjun Reddy",txt:"চমৎকার কাজ।",stars:5}] },
];

const HARDWARE = [
  { id:"h1", name:"Sri Ganesh Hardware", cats:["সিমেন্ট","রড","বালি","ব্লক"], dist:"1.2km", rating:4.6, reviews:88, ad:true, phone:"+91 80 1234 5678", addr:"MG Road, Bangalore", timing:"৮AM–৯PM", offers:["সিমেন্টে 10% ছাড়","৫০ ব্যাগে ফ্রি ডেলিভারি"], badge:"green", reviews_list:[{by:"Rajesh Kumar",txt:"ভালো মানের সিমেন্ট।",stars:5}] },
  { id:"h2", name:"Ravi Tiles & Granite", cats:["টাইলস","গ্রানাইট","মার্বেল"], dist:"2.4km", rating:4.4, reviews:62, ad:false, phone:"+91 80 9876 5432", addr:"Koramangala, Bangalore", timing:"৯AM–৮PM", offers:["নতুন ইটালিয়ান কালেকশন","বাল্কে ছাড়"], badge:"green", reviews_list:[{by:"Priya Nair",txt:"সুন্দর কালেকশন।",stars:5}] },
  { id:"h3", name:"Lakshmi Electricals", cats:["তার","সুইচ","বোর্ড","LED"], dist:"0.8km", rating:4.7, reviews:110, ad:true, phone:"+91 80 5555 1234", addr:"HSR Layout, Bangalore", timing:"৯AM–৯PM", offers:["LED-তে 15% ছাড়"], badge:"green", reviews_list:[{by:"Suresh Nayak",txt:"সব ব্র্যান্ড পাওয়া যায়।",stars:5}] },
];

const JOB_POSTS = [
  { id:"j1", owner:"Amit Sharma", oRating:4.9, oJobs:8, oBadge:"green", oVerified:true, oPhone:"+91 99999 11111", location:"Koramangala, Bangalore", title:"3BHK ফ্লোরিং কাজ দরকার", cats:["টাইলস","গ্রানাইট/মার্বেল"], budget:"₹45,000–₹60,000", duration:"10–12 দিন", urgent:true, bids:7, posted:"২ ঘণ্টা আগে", desc:"আমার 3BHK ফ্ল্যাটে টাইলস ও গ্রানাইট কাজ দরকার। মোট ১২০০ sq ft।", img:"🏠" },
  { id:"j2", owner:"Priya Nair", oRating:4.7, oJobs:3, oBadge:"green", oVerified:true, oPhone:"+91 99999 22222", location:"Whitefield, Bangalore", title:"ছাদ ঢালাই + প্লাস্টার", cats:["কংক্রিট ঢালাই","প্লাস্টার"], budget:"₹1,20,000–₹1,50,000", duration:"3–4 সপ্তাহ", urgent:false, bids:12, posted:"৫ ঘণ্টা আগে", desc:"নতুন বাড়ির ছাদ ঢালাই এবং ভেতরে প্লাস্টার।", img:"🏗️" },
  { id:"j3", owner:"Ravi Malhotra", oRating:4.5, oJobs:5, oBadge:"yellow", oVerified:false, oPhone:"+91 99999 33333", location:"Jayanagar, Bangalore", title:"পুরো বাড়ি রং করতে হবে", cats:["রং/পেইন্টিং"], budget:"₹35,000–₹50,000", duration:"1–2 সপ্তাহ", urgent:false, bids:4, posted:"১ দিন আগে", desc:"৪ তলা বাড়ির ভেতরে ও বাইরে রং।", img:"🖌️" },
];

const OWNER_POSTS = [
  { id:"op1", owner:"Amit Sharma", title:"3BHK ফ্লোরিং", budget:"₹60,000", status:"looking", location:"Koramangala", bids:7 },
  { id:"op2", owner:"Priya Nair", title:"নতুন বাড়ি রং", budget:"₹40,000", status:"looking", location:"Whitefield", bids:3 },
  { id:"op3", owner:"Deepa Nair", title:"বাথরুম টাইলস", budget:"₹18,000", status:"looking", location:"Jayanagar", bids:5 },
];

const WORK_BOARD = [
  { id:"wb1", status:"running", label:"🔄 চলমান", color:"#2563eb", bg:"#eff6ff", job:"3BHK টাইলস কাজ", client:"Amit Sharma", progress:65, amount:"₹60,000", week:"সপ্তাহ ৩/৫", advance:"₹15,000 (এস্ক্রো)" },
  { id:"wb2", status:"next", label:"⏭ আসছে", color:"#059669", bg:"#ecfdf5", job:"ছাদ ঢালাই", client:"Priya Nair", progress:0, amount:"₹1,40,000", week:"শুরু: ১৫ জুলাই", advance:"₹30,000 (এস্ক্রো)" },
  { id:"wb3", status:"completed", label:"✅ সম্পন্ন", color:"#6b7280", bg:"#f9fafb", job:"প্লাস্টার কাজ", client:"Ravi Kumar", progress:100, amount:"₹35,000", week:"সম্পন্ন", advance:"—" },
  { id:"wb4", status:"cancelled", label:"❌ বাতিল", color:"#ef4444", bg:"#fef2f2", job:"রং কাজ", client:"Sunita Devi", progress:0, amount:"₹18,000", week:"বাতিল", advance:"ফেরত দেওয়া হয়েছে" },
];

const DAILY_BOOKINGS = [
  { id:"db1", owner:"Kiran Reddy", job:"ইলেকট্রিক ওয়্যারিং", date:"আজ", days:3, pay:"₹1,200/দিন", status:"confirmed", location:"BTM Layout" },
  { id:"db2", owner:"Sunita Mehta", job:"প্লাম্বিং ফিক্স", date:"কাল", days:1, pay:"₹900/দিন", status:"pending", location:"JP Nagar" },
];

const TERMS = `NirmAI Terms & Conditions

১. সাধারণ নিয়ম
NirmAI একটি Construction Marketplace। এই platform ব্যবহার করে আপনি নিচের শর্তগুলো মেনে নিচ্ছেন।

২. Registration
• সঠিক মোবাইল নম্বর ও তথ্য দিতে হবে।
• একজন ব্যক্তি একটিই account রাখতে পারবেন।
• Aadhaar Verification করলে Verified badge পাবেন।

৩. Payment ও Escrow
• সমস্ত payment NirmAI Escrow-এর মাধ্যমে হবে।
• কাজ confirm হলে মালিক Advance দেবেন।
• প্রতি সপ্তাহে Payment Request করা যাবে।
• NirmAI Contractor/Worker থেকে 8–12% কমিশন নেবে।
• মালিকের Escrow-তে 3–5% চার্জ প্রযোজ্য।

৪. Cancellation নীতি
• কাজ শুরুর আগে বাতিল করলে Advance ফেরত পাবেন।
• প্রমাণ দেখিয়ে dispute করতে হবে।
• মিথ্যা claim করলে account suspend হবে।

৫. Trust & Safety
• 🟢 সবুজ = বিশ্বস্ত, 🟡 হলুদ = সতর্ক, 🔴 লাল = সমস্যা।
• নিয়ম লঙ্ঘন করলে প্রথমে সতর্কতা, তারপর block।
• Site Visit Service-এর জন্য অতিরিক্ত ফি প্রযোজ্য।

৬. Privacy
• আপনার তথ্য NirmAI সুরক্ষিত রাখবে।
• অন্য user-দের সাথে ব্যক্তিগত তথ্য শেয়ার করা হয় না।

৭. Dispute Resolution
• যেকোনো বিবাদে NirmAI-এর সিদ্ধান্ত চূড়ান্ত।
• Support team সবসময় সাহায্যের জন্য প্রস্তুত।

৮. Governing Law
এই Terms ভারতীয় আইন অনুযায়ী পরিচালিত।`;

// ===================== HELPERS =====================
const Badge = ({ type, small }) => {
  const map = { green:["🟢","#16a34a","#dcfce7","বিশ্বস্ত"], yellow:["🟡","#ca8a04","#fef9c3","সতর্ক"], red:["🔴","#dc2626","#fee2e2","সমস্যা"] };
  const [icon, color, bg, text] = map[type]||map.green;
  return <span style={{ background:bg, color, fontSize:small?10:11, fontWeight:700, padding:small?"2px 6px":"3px 9px", borderRadius:20 }}>{icon} {text}</span>;
};
const StarRow = ({ rating, count, small }) => (
  <span style={{ fontSize:small?11:13, color:"#374151" }}>
    <span style={{ color:"#f59e0b" }}>{"★".repeat(Math.floor(rating))}{"☆".repeat(5-Math.floor(rating))}</span>
    <span style={{ fontWeight:700, marginLeft:4 }}>{rating}</span>
    {count && <span style={{ color:"#9ca3af", fontWeight:400 }}> ({count})</span>}
  </span>
);
const Tag = ({ label, color="#2563eb", bg="#eff6ff" }) => (
  <span style={{ background:bg, color, fontSize:11, fontWeight:600, padding:"3px 10px", borderRadius:20 }}>{label}</span>
);

// Photo Upload Component
function PhotoUpload({ photo, setPhoto, size=80, label="ফটো যোগ করুন" }) {
  const ref = useRef();
  const handle = e => {
    const file = e.target.files[0];
    if (file) { const r = new FileReader(); r.onload = ev => setPhoto(ev.target.result); r.readAsDataURL(file); }
  };
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}>
      <div onClick={() => ref.current.click()} style={{ width:size, height:size, borderRadius:"50%", background:photo?"transparent":"#f1f5f9", border:`2px dashed ${photo?"transparent":"#cbd5e1"}`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", overflow:"hidden", position:"relative" }}>
        {photo ? <img src={photo} style={{ width:"100%", height:"100%", objectFit:"cover" }} alt="profile" /> : <div style={{ textAlign:"center" }}><div style={{ fontSize:28 }}>📷</div><div style={{ fontSize:10, color:"#94a3b8", marginTop:4 }}>{label}</div></div>}
        <div style={{ position:"absolute", bottom:0, right:0, background:"#2563eb", borderRadius:"50%", width:24, height:24, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13 }}>✏️</div>
      </div>
      <input ref={ref} type="file" accept="image/*" style={{ display:"none" }} onChange={handle} />
    </div>
  );
}

// Bottom Nav
function BottomNav({ tab, setTab, tabs }) {
  return (
    <div style={{ position:"absolute", bottom:0, left:0, right:0, height:62, background:"#fff", borderTop:"1px solid #f1f5f9", display:"flex", alignItems:"center" }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => setTab(t.id)} style={{ flex:1, background:"none", border:"none", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:2, color:tab===t.id?"#2563eb":"#9ca3af" }}>
          <span style={{ fontSize:20 }}>{t.icon}</span>
          <span style={{ fontSize:9, fontWeight:tab===t.id?800:500 }}>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

// ===================== SCREENS =====================
function Splash({ go }) {
  return (
    <div style={{ ...S.screen, background:"linear-gradient(160deg,#1e3a8a 0%,#065f46 100%)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
      <div style={{ fontSize:72, marginBottom:16 }}>🏗️</div>
      <div style={{ color:"#fff", fontSize:36, fontWeight:900, letterSpacing:2 }}>NirmAI</div>
      <div style={{ color:"rgba(255,255,255,0.65)", fontSize:13, margin:"6px 0 48px", textAlign:"center" }}>ভারতের সবচেয়ে বিশ্বস্ত Construction Marketplace</div>
      <button onClick={() => go("lang")} style={{ ...S.btn, width:200, background:"#fff", color:"#1e3a8a" }}>শুরু করুন →</button>
      <div style={{ color:"rgba(255,255,255,0.35)", fontSize:11, marginTop:24 }}>Secure • Transparent • Trusted</div>
    </div>
  );
}

function LangScreen({ go }) {
  return (
    <div style={S.screen}>
      <div style={S.topBar}><span style={S.logo}>NirmAI</span></div>
      <div style={{ padding:"60px 20px 24px" }}>
        <div style={S.h1}>ভাষা বেছে নিন</div>
        <div style={S.sub}>Select your preferred language</div>
        <div style={{ display:"flex", flexDirection:"column", gap:12, marginTop:24 }}>
          {LANGS.map(l => (
            <button key={l.code} onClick={() => go("phone")} style={{ ...S.card, display:"flex", alignItems:"center", gap:14, padding:"16px 18px", border:"1.5px solid #e5e7eb", cursor:"pointer", textAlign:"left" }}>
              <span style={{ fontSize:28 }}>{l.flag}</span>
              <span style={{ fontSize:17, fontWeight:700, color:"#111827" }}>{l.label}</span>
              <span style={{ marginLeft:"auto", color:"#d1d5db", fontSize:20 }}>›</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function PhoneScreen({ go }) {
  const [ph, setPh] = useState(""); const [sent, setSent] = useState(false); const [otp, setOtp] = useState("");
  return (
    <div style={S.screen}>
      <div style={S.topBar}><span style={S.logo}>NirmAI</span></div>
      <div style={{ padding:"60px 20px 24px" }}>
        <div style={{ fontSize:48, marginBottom:16 }}>📱</div>
        <div style={S.h1}>মোবাইল নম্বর</div>
        <div style={S.sub}>আপনার নম্বরে OTP পাঠানো হবে</div>
        <div style={{ position:"relative", marginTop:28, marginBottom:14 }}>
          <div style={{ position:"absolute", left:14, top:13, color:"#374151", fontWeight:700, fontSize:14 }}>+91</div>
          <input value={ph} onChange={e => setPh(e.target.value.replace(/\D/g,""))} maxLength={10} placeholder="10-digit mobile number" style={{ ...S.input, paddingLeft:52 }} />
        </div>
        {sent && (
          <div>
            <div style={{ fontSize:13, color:"#6b7280", marginBottom:8 }}>OTP পাঠানো হয়েছে</div>
            <input value={otp} onChange={e => setOtp(e.target.value)} maxLength={6} placeholder="• • • • • •" style={{ ...S.input, textAlign:"center", letterSpacing:12, fontSize:22, marginBottom:14 }} />
          </div>
        )}
        <button onClick={() => { if (!sent) setSent(true); else go("role"); }} style={{ ...S.btn, marginTop:8 }} disabled={ph.length<10&&!sent}>
          {sent ? "✓ Verify করুন" : "OTP পাঠান"}
        </button>
        {sent && <div style={{ textAlign:"center", color:"#9ca3af", fontSize:12, marginTop:12 }}>Demo-তে যেকোনো OTP দিন</div>}
      </div>
    </div>
  );
}

function RoleScreen({ go, setRole }) {
  return (
    <div style={S.screen}>
      <div style={S.topBar}><span style={S.logo}>NirmAI</span></div>
      <div style={{ padding:"60px 20px 24px" }}>
        <div style={S.h1}>আপনি কে?</div>
        <div style={S.sub}>আপনার role বেছে নিন</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginTop:24 }}>
          {ROLES.map(r => (
            <button key={r.id} onClick={() => { setRole(r.id); go("cats"); }} style={{ background:r.bg, border:`2px solid ${r.color}30`, borderRadius:18, padding:"22px 14px", display:"flex", flexDirection:"column", alignItems:"center", gap:8, cursor:"pointer" }}>
              <div style={{ width:52, height:52, borderRadius:"50%", background:r.color+"20", display:"flex", alignItems:"center", justifyContent:"center", fontSize:26 }}>{r.icon}</div>
              <div style={{ fontWeight:800, fontSize:15, color:r.color }}>{r.label}</div>
              <div style={{ fontSize:11, color:"#6b7280" }}>{r.sub}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function CatsScreen({ go, role }) {
  const [sel, setSel] = useState([]); const [labor, setLabor] = useState(""); const [agreed, setAgreed] = useState(false);
  const toggle = c => setSel(p => p.includes(c)?p.filter(x=>x!==c):[...p,c]);
  return (
    <div style={{ ...S.screen, overflowY:"auto" }}>
      <div style={S.topBar}><span style={S.logo}>NirmAI</span></div>
      <div style={{ padding:"60px 20px 32px" }}>
        <div style={S.h1}>ক্যাটাগরি</div>
        <div style={S.sub}>{role==="owner"?"কী ধরনের কাজ দরকার?":"আপনি কী কী কাজ করেন?"}</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginTop:18 }}>
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={() => toggle(c.id)} style={{ display:"flex", alignItems:"center", gap:5, padding:"7px 13px", borderRadius:24, border:"none", fontSize:12, fontWeight:600, cursor:"pointer", background:sel.includes(c.id)?"#2563eb":"#f3f4f6", color:sel.includes(c.id)?"#fff":"#374151" }}>
              <span>{c.icon}</span><span>{c.label}</span>
            </button>
          ))}
        </div>
        {role==="contractor" && (
          <div style={{ marginTop:20 }}>
            <div style={{ fontSize:13, fontWeight:700, color:"#374151", marginBottom:8 }}>👥 কতজন লেবার আছে?</div>
            <input value={labor} onChange={e => setLabor(e.target.value)} placeholder="যেমন: 15–20 জন" style={S.input} />
          </div>
        )}
        {/* Terms checkbox */}
        <div onClick={() => setAgreed(p=>!p)} style={{ display:"flex", alignItems:"flex-start", gap:10, marginTop:20, padding:"14px", background:"#f8fafc", borderRadius:12, border:`1.5px solid ${agreed?"#2563eb":"#e2e8f0"}`, cursor:"pointer" }}>
          <div style={{ width:22, height:22, borderRadius:6, background:agreed?"#2563eb":"#fff", border:`2px solid ${agreed?"#2563eb":"#cbd5e1"}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:1 }}>
            {agreed && <span style={{ color:"#fff", fontSize:14 }}>✓</span>}
          </div>
          <div style={{ fontSize:12, color:"#374151", lineHeight:1.6 }}>
            আমি NirmAI-এর <span style={{ color:"#2563eb", fontWeight:700, textDecoration:"underline" }}>Terms & Conditions</span> এবং <span style={{ color:"#2563eb", fontWeight:700, textDecoration:"underline" }}>Privacy Policy</span> পড়েছি এবং মেনে নিচ্ছি।
          </div>
        </div>
        <button onClick={() => go("home")} style={{ ...S.btn, marginTop:16 }} disabled={sel.length===0||!agreed}>
          সম্পন্ন করুন →
        </button>
      </div>
    </div>
  );
}

// =================== OWNER HOME ===================
function OwnerHome({ go, setViewPerson, setViewPost, photo }) {
  const [tab, setTab] = useState("home");
  const tabs = [{ id:"home",icon:"⊞",label:"Home" },{ id:"board",icon:"📋",label:"Work Board" },{ id:"msg",icon:"✉️",label:"Messages" },{ id:"profile",icon:"👤",label:"Profile" }];
  return (
    <div style={S.phone}>
      <div style={{ flex:1, overflowY:"auto", height:"calc(100% - 62px)" }}>
        {tab==="home" && <OwnerHomeTab go={go} setViewPerson={setViewPerson} setViewPost={setViewPost} photo={photo} />}
        {tab==="board" && <BoardTab go={go} />}
        {tab==="msg" && <MsgTab />}
        {tab==="profile" && <MyProfileTab role="owner" photo={photo} go={go} />}
      </div>
      <BottomNav tab={tab} setTab={setTab} tabs={tabs} />
    </div>
  );
}

function OwnerHomeTab({ go, setViewPerson, setViewPost, photo }) {
  return (
    <div style={{ paddingBottom:20 }}>
      <div style={{ background:"linear-gradient(135deg,#2563eb,#1d4ed8)", padding:"48px 20px 20px", color:"#fff" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ fontSize:11, opacity:0.75 }}>📍 Bangalore, Karnataka</div>
            <div style={{ fontSize:20, fontWeight:900, marginTop:2 }}>নমস্কার, Rahul 👋</div>
            <div style={{ fontSize:12, opacity:0.8 }}>🏠 Owner / মালিক</div>
          </div>
          <div onClick={() => {}} style={{ width:44, height:44, borderRadius:"50%", overflow:"hidden", border:"2px solid rgba(255,255,255,0.4)", cursor:"pointer" }}>
            {photo ? <img src={photo} style={{ width:"100%", height:"100%", objectFit:"cover" }} alt="" /> : <div style={{ width:"100%", height:"100%", background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>👤</div>}
          </div>
        </div>
        <div style={{ background:"rgba(255,255,255,0.95)", borderRadius:14, padding:"11px 16px", display:"flex", alignItems:"center", gap:10, marginTop:18 }}>
          <span style={{ color:"#9ca3af", fontSize:16 }}>🔍</span>
          <span style={{ color:"#9ca3af", fontSize:13 }}>Worker, Contractor বা Hardware খুঁজুন...</span>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Banners */}
        <div style={{ fontSize:13, fontWeight:700, color:"#374151", marginBottom:10 }}>📢 অফার</div>
        <div style={{ display:"flex", gap:10, overflowX:"auto", paddingBottom:4, marginBottom:16 }}>
          {[
            { store:HARDWARE[0], bg:"#1e3a8a", txt:"🎉 Sri Ganesh Hardware", sub:"সিমেন্টে 10% ছাড়!" },
            { store:HARDWARE[2], bg:"#7c3aed", txt:"⚡ Lakshmi Electricals", sub:"LED-তে 15% ছাড়" },
            { store:HARDWARE[1], bg:"#065f46", txt:"🪟 Ravi Tiles", sub:"নতুন কালেকশন এসেছে" },
          ].map((ad,i) => (
            <div key={i} onClick={() => { setViewPerson({...ad.store,type:"hardware"}); go("viewprofile"); }} style={{ minWidth:200, background:ad.bg, borderRadius:14, padding:"14px 16px", color:"#fff", flexShrink:0, cursor:"pointer" }}>
              <div style={{ fontSize:13, fontWeight:800 }}>{ad.txt}</div>
              <div style={{ fontSize:11, opacity:0.8, marginTop:4 }}>{ad.sub}</div>
            </div>
          ))}
        </div>
        {/* Actions */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:20 }}>
          <div style={{ background:"linear-gradient(135deg,#2563eb,#3b82f6)", borderRadius:16, padding:"18px 16px", color:"#fff" }}>
            <div style={{ fontSize:28, marginBottom:8 }}>👷</div>
            <div style={{ fontWeight:800, fontSize:14 }}>Worker খুঁজুন</div>
            <div style={{ fontSize:11, opacity:0.8 }}>দক্ষ কর্মী কাছেই আছে</div>
          </div>
          <div onClick={() => go("postjob")} style={{ background:"#fff", border:"2px dashed #cbd5e1", borderRadius:16, padding:"18px 16px", cursor:"pointer", position:"relative" }}>
            <div style={{ position:"absolute", top:10, right:10, background:"#059669", color:"#fff", borderRadius:"50%", width:22, height:22, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:900 }}>+</div>
            <div style={{ fontSize:28, marginBottom:8 }}>📋</div>
            <div style={{ fontWeight:800, fontSize:14, color:"#374151" }}>কাজ Post করুন</div>
            <div style={{ fontSize:11, color:"#6b7280" }}>দ্রুত Bid পান</div>
          </div>
        </div>
        {/* Services */}
        <div style={{ fontSize:14, fontWeight:800, color:"#111827", marginBottom:10 }}>🔧 Services</div>
        <div style={{ display:"flex", gap:12, overflowX:"auto", paddingBottom:4, marginBottom:20 }}>
          {CATEGORIES.slice(0,8).map(c => (
            <div key={c.id} style={{ flexShrink:0, display:"flex", flexDirection:"column", alignItems:"center", gap:5 }}>
              <div style={{ width:54, height:54, borderRadius:14, background:"#f1f5f9", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>{c.icon}</div>
              <div style={{ fontSize:10, color:"#374151", textAlign:"center", maxWidth:58, fontWeight:600 }}>{c.label.split("/")[0]}</div>
            </div>
          ))}
        </div>
        {/* Job Feed */}
        <div style={{ fontSize:14, fontWeight:800, color:"#111827", marginBottom:10 }}>📢 সাম্প্রতিক কাজের পোস্ট</div>
        {JOB_POSTS.map(post => (
          <div key={post.id} style={{ ...S.card, marginBottom:14, position:"relative", overflow:"hidden" }}>
            {post.urgent && <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:"#ef4444" }} />}
            <div style={{ display:"flex", gap:12 }}>
              <div style={{ width:48, height:48, borderRadius:12, background:"#eff6ff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, flexShrink:0 }}>{post.img}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:3, flexWrap:"wrap" }}>
                  <span onClick={() => { setViewPost(post); go("ownerprofile"); }} style={{ fontWeight:700, fontSize:13, color:"#2563eb", cursor:"pointer", textDecoration:"underline" }}>{post.owner}</span>
                  <Badge type={post.oBadge} small />
                  {post.urgent && <span style={{ background:"#fef2f2", color:"#dc2626", fontSize:9, padding:"2px 7px", borderRadius:8, fontWeight:800 }}>🔴 URGENT</span>}
                </div>
                <div style={{ fontWeight:700, fontSize:13, color:"#111827", marginBottom:3 }}>{post.title}</div>
                <div style={{ fontSize:11, color:"#6b7280", marginBottom:6 }}>📍 {post.location}</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:8 }}>{post.cats.map(c => <Tag key={c} label={c} />)}</div>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div>
                    <div style={{ fontSize:13, fontWeight:800, color:"#059669" }}>{post.budget}</div>
                    <div style={{ fontSize:10, color:"#9ca3af" }}>⏱ {post.duration} • 💬 {post.bids} bids</div>
                  </div>
                  <button onClick={() => { setViewPost(post); go("bid"); }} style={{ background:"#2563eb", color:"#fff", border:"none", borderRadius:10, padding:"8px 16px", fontSize:12, fontWeight:700, cursor:"pointer" }}>Bid করুন</button>
                </div>
              </div>
            </div>
          </div>
        ))}
        {/* Workers */}
        <div style={{ fontSize:14, fontWeight:800, color:"#111827", marginBottom:10 }}>👷 আশেপাশের Workers</div>
        {WORKERS.map(w => (
          <div key={w.id} onClick={() => { setViewPerson({...w,type:w.role.toLowerCase()}); go("viewprofile"); }} style={{ ...S.card, marginBottom:12, cursor:"pointer" }}>
            <div style={{ display:"flex", gap:12 }}>
              <div style={{ width:50, height:50, borderRadius:"50%", background:w.role==="Contractor"?"#dcfce7":"#fff7ed", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, flexShrink:0 }}>{w.role==="Contractor"?"👷":"🔨"}</div>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:6, flexWrap:"wrap" }}>
                  <span style={{ fontWeight:800, fontSize:14 }}>{w.name}</span>
                  <Badge type={w.badge} small />
                  {w.verified && <span style={{ background:"#dcfce7", color:"#166534", fontSize:9, padding:"2px 6px", borderRadius:8, fontWeight:700 }}>✓ Aadhaar</span>}
                </div>
                <div style={{ fontSize:11, color:"#6b7280" }}>📍 {w.location}</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:4, margin:"5px 0" }}>{w.cats.slice(0,2).map(c => <Tag key={c} label={c} color="#374151" bg="#f1f5f9" />)}</div>
                <div style={{ display:"flex", justifyContent:"space-between" }}><StarRow rating={w.rating} count={w.reviews} small /><span style={{ color:"#9ca3af", fontSize:18 }}>›</span></div>
              </div>
            </div>
          </div>
        ))}
        {/* Hardware */}
        <div style={{ fontSize:14, fontWeight:800, color:"#111827", marginBottom:10 }}>🏪 আশেপাশের Hardware</div>
        {HARDWARE.map(h => (
          <div key={h.id} onClick={() => { setViewPerson({...h,type:"hardware"}); go("viewprofile"); }} style={{ ...S.card, marginBottom:12, cursor:"pointer" }}>
            <div style={{ display:"flex", gap:12, alignItems:"center" }}>
              <div style={{ width:50, height:50, borderRadius:14, background:"#f5f3ff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, flexShrink:0 }}>🏪</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:800, fontSize:14 }}>{h.name} {h.ad&&<span style={{ background:"#fef3c7", color:"#92400e", fontSize:9, padding:"2px 6px", borderRadius:6, fontWeight:700 }}>AD</span>}</div>
                <div style={{ fontSize:11, color:"#6b7280" }}>📍 {h.dist} দূরে</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:4, margin:"5px 0" }}>{h.cats.slice(0,3).map(c => <Tag key={c} label={c} color="#7c3aed" bg="#f5f3ff" />)}</div>
                <div style={{ display:"flex", justifyContent:"space-between" }}><StarRow rating={h.rating} count={h.reviews} small /><span style={{ color:"#9ca3af", fontSize:18 }}>›</span></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// =================== CONTRACTOR HOME ===================
function ContractorHome({ go, setViewPerson, setViewPost, photo }) {
  const [tab, setTab] = useState("home");
  const tabs = [{ id:"home",icon:"⊞",label:"Home" },{ id:"board",icon:"📋",label:"Work Board" },{ id:"msg",icon:"✉️",label:"Messages" },{ id:"profile",icon:"👤",label:"Profile" }];
  return (
    <div style={S.phone}>
      <div style={{ height:"calc(100% - 62px)", overflowY:"auto" }}>
        {tab==="home" && <ContractorHomeTab go={go} setViewPerson={setViewPerson} setViewPost={setViewPost} photo={photo} />}
        {tab==="board" && <BoardTab go={go} />}
        {tab==="msg" && <MsgTab />}
        {tab==="profile" && <MyProfileTab role="contractor" photo={photo} go={go} />}
      </div>
      <BottomNav tab={tab} setTab={setTab} tabs={tabs} />
    </div>
  );
}

function ContractorHomeTab({ go, setViewPerson, setViewPost, photo }) {
  return (
    <div style={{ paddingBottom:20 }}>
      <div style={{ background:"linear-gradient(135deg,#059669,#047857)", padding:"48px 20px 20px", color:"#fff" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ fontSize:11, opacity:0.75 }}>📍 Bangalore, Karnataka</div>
            <div style={{ fontSize:20, fontWeight:900, marginTop:2 }}>নমস্কার, Rajesh 👋</div>
            <div style={{ fontSize:12, opacity:0.8 }}>👷 Contractor</div>
          </div>
          <div style={{ width:44, height:44, borderRadius:"50%", overflow:"hidden", border:"2px solid rgba(255,255,255,0.4)" }}>
            {photo ? <img src={photo} style={{ width:"100%", height:"100%", objectFit:"cover" }} alt="" /> : <div style={{ width:"100%", height:"100%", background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>👷</div>}
          </div>
        </div>
        <div style={{ background:"rgba(255,255,255,0.95)", borderRadius:14, padding:"11px 16px", display:"flex", gap:10, alignItems:"center", marginTop:18 }}>
          <span style={{ color:"#9ca3af" }}>🔍</span>
          <span style={{ color:"#9ca3af", fontSize:13 }}>কাজ বা মালিক খুঁজুন লোকেশন দিয়ে...</span>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:20 }}>
          {[["47","কাজ সম্পন্ন","#059669"],["⭐4.8","Rating","#f59e0b"],["15","লেবার","#2563eb"]].map(([v,l,c])=>(
            <div key={l} style={{ ...S.card, textAlign:"center", padding:"14px 8px" }}>
              <div style={{ fontSize:18, fontWeight:900, color:c }}>{v}</div>
              <div style={{ fontSize:10, color:"#6b7280", marginTop:3 }}>{l}</div>
            </div>
          ))}
        </div>
        {/* Job Feed from Owners */}
        <div style={{ fontSize:14, fontWeight:800, color:"#111827", marginBottom:10 }}>📢 মালিকদের কাজের পোস্ট</div>
        <div style={{ fontSize:12, color:"#6b7280", marginBottom:12 }}>আশেপাশের মালিকরা কাজ পোস্ট করেছেন — Bid করুন!</div>
        {JOB_POSTS.map(post => (
          <div key={post.id} style={{ ...S.card, marginBottom:14, position:"relative", overflow:"hidden" }}>
            {post.urgent && <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:"#ef4444" }} />}
            <div style={{ display:"flex", gap:12 }}>
              <div style={{ width:48, height:48, borderRadius:12, background:"#f0fdf4", display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, flexShrink:0 }}>{post.img}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:"flex", alignItems:"center", gap:6, flexWrap:"wrap", marginBottom:3 }}>
                  <span onClick={() => { setViewPost(post); go("ownerprofile"); }} style={{ fontWeight:700, fontSize:13, color:"#2563eb", cursor:"pointer", textDecoration:"underline" }}>{post.owner}</span>
                  <Badge type={post.oBadge} small />
                  {post.urgent && <span style={{ background:"#fef2f2", color:"#dc2626", fontSize:9, padding:"2px 7px", borderRadius:8, fontWeight:800 }}>🔴 URGENT</span>}
                </div>
                <div style={{ fontWeight:700, fontSize:13, marginBottom:3 }}>{post.title}</div>
                <div style={{ fontSize:11, color:"#6b7280", marginBottom:6 }}>📍 {post.location}</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:8 }}>{post.cats.map(c=><Tag key={c} label={c} color="#059669" bg="#f0fdf4" />)}</div>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div>
                    <div style={{ fontSize:13, fontWeight:800, color:"#059669" }}>{post.budget}</div>
                    <div style={{ fontSize:10, color:"#9ca3af" }}>⏱ {post.duration} • 💬 {post.bids} bids</div>
                  </div>
                  <button onClick={() => { setViewPost(post); go("bid"); }} style={{ background:"#059669", color:"#fff", border:"none", borderRadius:10, padding:"8px 16px", fontSize:12, fontWeight:700, cursor:"pointer" }}>Bid করুন</button>
                </div>
              </div>
            </div>
          </div>
        ))}
        {/* Nearby Owners */}
        <div style={{ fontSize:14, fontWeight:800, color:"#111827", marginBottom:10 }}>🏠 আশেপাশের মালিক</div>
        {OWNER_POSTS.map(op=>(
          <div key={op.id} style={{ ...S.card, marginBottom:10, cursor:"pointer" }} onClick={() => go("ownerprofile")}>
            <div style={{ display:"flex", gap:12, alignItems:"center" }}>
              <div style={{ width:46, height:46, borderRadius:"50%", background:"#eff6ff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>🏠</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:800, fontSize:14 }}>{op.owner}</div>
                <div style={{ fontSize:12, color:"#2563eb", fontWeight:600 }}>{op.title}</div>
                <div style={{ fontSize:11, color:"#6b7280" }}>📍 {op.location} • 💰 {op.budget}</div>
                <div style={{ fontSize:11, color:"#9ca3af" }}>💬 {op.bids} জন bid করেছে</div>
              </div>
              <span style={{ color:"#9ca3af", fontSize:18 }}>›</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// =================== WORKER HOME ===================
function WorkerHome({ go, setViewPerson, setViewPost, photo }) {
  const [tab, setTab] = useState("home");
  const tabs = [{ id:"home",icon:"⊞",label:"Home" },{ id:"board",icon:"📋",label:"Work Board" },{ id:"msg",icon:"✉️",label:"Messages" },{ id:"profile",icon:"👤",label:"Profile" }];
  return (
    <div style={S.phone}>
      <div style={{ height:"calc(100% - 62px)", overflowY:"auto" }}>
        {tab==="home" && <WorkerHomeTab go={go} setViewPerson={setViewPerson} setViewPost={setViewPost} photo={photo} />}
        {tab==="board" && <WorkerBoardTab go={go} />}
        {tab==="msg" && <MsgTab />}
        {tab==="profile" && <MyProfileTab role="worker" photo={photo} go={go} />}
      </div>
      <BottomNav tab={tab} setTab={setTab} tabs={tabs} />
    </div>
  );
}

function WorkerHomeTab({ go, setViewPost }) {
  return (
    <div style={{ paddingBottom:20 }}>
      <div style={{ background:"linear-gradient(135deg,#ea580c,#c2410c)", padding:"48px 20px 20px", color:"#fff" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ fontSize:11, opacity:0.75 }}>📍 Bangalore, Karnataka</div>
            <div style={{ fontSize:20, fontWeight:900, marginTop:2 }}>নমস্কার, Abdul 👋</div>
            <div style={{ fontSize:12, opacity:0.8 }}>🔨 Worker — টাইলস, গ্রানাইট</div>
          </div>
          <div style={{ width:44, height:44, borderRadius:"50%", background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>🔨</div>
        </div>
        <div style={{ display:"flex", gap:10, marginTop:14 }}>
          <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px 14px", textAlign:"center" }}>
            <div style={{ fontWeight:900, fontSize:20 }}>⭐4.5</div>
            <div style={{ fontSize:10, opacity:0.8 }}>Rating</div>
          </div>
          <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px 14px", textAlign:"center" }}>
            <div style={{ fontWeight:900, fontSize:20 }}>₹12,450</div>
            <div style={{ fontSize:10, opacity:0.8 }}>Wallet</div>
          </div>
          <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px 14px", textAlign:"center" }}>
            <div style={{ fontWeight:900, fontSize:20 }}>203</div>
            <div style={{ fontSize:10, opacity:0.8 }}>কাজ</div>
          </div>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Today's Booking */}
        <div style={{ fontSize:14, fontWeight:800, color:"#111827", marginBottom:10 }}>📅 আজকের Booking</div>
        {DAILY_BOOKINGS.map(b=>(
          <div key={b.id} style={{ ...S.card, marginBottom:12, borderLeft:`4px solid ${b.status==="confirmed"?"#059669":"#f59e0b"}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
              <span style={{ background:b.status==="confirmed"?"#f0fdf4":"#fef9c3", color:b.status==="confirmed"?"#166534":"#854d0e", fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:20 }}>{b.status==="confirmed"?"✅ Confirmed":"⏳ Pending"}</span>
              <span style={{ fontSize:13, fontWeight:800, color:"#059669" }}>{b.pay}</span>
            </div>
            <div style={{ fontWeight:800, fontSize:14, marginBottom:3 }}>{b.job}</div>
            <div style={{ fontSize:12, color:"#6b7280" }}>👤 {b.owner} • 📍 {b.location}</div>
            <div style={{ fontSize:11, color:"#9ca3af", marginTop:3 }}>📅 {b.date} • {b.days} দিন</div>
          </div>
        ))}
        {/* Available Jobs */}
        <div style={{ fontSize:14, fontWeight:800, color:"#111827", marginBottom:10 }}>🔍 আপনার জন্য কাজ</div>
        <div style={{ fontSize:12, color:"#6b7280", marginBottom:12 }}>আপনার skills-এর সাথে মিলে এমন কাজ</div>
        {JOB_POSTS.filter(p=>p.cats.some(c=>["টাইলস","গ্রানাইট/মার্বেল"].includes(c))).map(post=>(
          <div key={post.id} style={{ ...S.card, marginBottom:12 }}>
            <div style={{ fontWeight:700, fontSize:13, marginBottom:3 }}>{post.title}</div>
            <div style={{ fontSize:11, color:"#6b7280", marginBottom:6 }}>👤 {post.owner} • 📍 {post.location}</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:8 }}>{post.cats.map(c=><Tag key={c} label={c} color="#ea580c" bg="#fff7ed" />)}</div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ fontSize:13, fontWeight:800, color:"#059669" }}>{post.budget}</div>
              <button onClick={() => { setViewPost(post); go("bid"); }} style={{ background:"#ea580c", color:"#fff", border:"none", borderRadius:10, padding:"7px 14px", fontSize:12, fontWeight:700, cursor:"pointer" }}>Apply করুন</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WorkerBoardTab({ go }) {
  return (
    <div style={{ padding:"48px 16px 20px" }}>
      <div style={S.h1}>Work Board</div>
      <div style={S.sub}>আপনার সব কাজের ইতিহাস</div>
      <div style={{ marginTop:16 }}>
        {[
          { status:"running", label:"🔄 চলমান", color:"#ea580c", bg:"#fff7ed", job:"3BHK টাইলস", owner:"Amit Sharma", pay:"₹1,200/দিন", days:"৩ দিন চলছে" },
          { status:"completed", label:"✅ সম্পন্ন", color:"#6b7280", bg:"#f9fafb", job:"বাথরুম টাইলস", owner:"Priya Nair", pay:"₹1,200/দিন", days:"২ দিন" },
          { status:"completed", label:"✅ সম্পন্ন", color:"#6b7280", bg:"#f9fafb", job:"কিচেন গ্রানাইট", owner:"Ravi Kumar", pay:"₹1,500/দিন", days:"১ দিন" },
        ].map((item,i)=>(
          <div key={i} style={{ ...S.card, marginBottom:12, borderLeft:`4px solid ${item.color}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
              <span style={{ background:item.bg, color:item.color, fontSize:11, fontWeight:800, padding:"4px 12px", borderRadius:20 }}>{item.label}</span>
              <span style={{ fontSize:14, fontWeight:800, color:item.color }}>{item.pay}</span>
            </div>
            <div style={{ fontWeight:800, fontSize:14, marginBottom:3 }}>{item.job}</div>
            <div style={{ fontSize:12, color:"#6b7280" }}>👤 {item.owner} • {item.days}</div>
            {item.status==="running" && (
              <button onClick={() => go("payreq")} style={{ ...S.btn, marginTop:10, background:"#ea580c" }}>💰 Payment Request করুন</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// =================== HARDWARE HOME ===================
function HardwareHome({ go, setViewPerson, photo }) {
  const [tab, setTab] = useState("home");
  const tabs = [{ id:"home",icon:"⊞",label:"Home" },{ id:"orders",icon:"📦",label:"Orders" },{ id:"msg",icon:"✉️",label:"Messages" },{ id:"profile",icon:"👤",label:"Profile" }];
  return (
    <div style={S.phone}>
      <div style={{ height:"calc(100% - 62px)", overflowY:"auto" }}>
        {tab==="home" && <HardwareHomeTab go={go} setViewPerson={setViewPerson} photo={photo} />}
        {tab==="orders" && <HardwareOrders />}
        {tab==="msg" && <MsgTab />}
        {tab==="profile" && <MyProfileTab role="hardware" photo={photo} go={go} />}
      </div>
      <BottomNav tab={tab} setTab={setTab} tabs={tabs} />
    </div>
  );
}

function HardwareHomeTab({ go, setViewPerson }) {
  return (
    <div style={{ paddingBottom:20 }}>
      <div style={{ background:"linear-gradient(135deg,#7c3aed,#6d28d9)", padding:"48px 20px 20px", color:"#fff" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ fontSize:11, opacity:0.75 }}>📍 MG Road, Bangalore</div>
            <div style={{ fontSize:18, fontWeight:900, marginTop:2 }}>Sri Ganesh Hardware 🏪</div>
            <div style={{ fontSize:12, opacity:0.8 }}>সিমেন্ট • রড • বালি</div>
          </div>
          <div style={{ background:"rgba(255,255,255,0.2)", borderRadius:12, padding:"8px 12px", textAlign:"center" }}>
            <div style={{ fontWeight:900, fontSize:18 }}>⭐4.6</div>
            <div style={{ fontSize:9, opacity:0.8 }}>Rating</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:10, marginTop:14 }}>
          <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px 14px", textAlign:"center" }}>
            <div style={{ fontWeight:900, fontSize:20 }}>₹45,200</div>
            <div style={{ fontSize:10, opacity:0.8 }}>এই মাসের বিক্রি</div>
          </div>
          <div style={{ flex:1, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px 14px", textAlign:"center" }}>
            <div style={{ fontWeight:900, fontSize:20 }}>23</div>
            <div style={{ fontSize:10, opacity:0.8 }}>আজকের View</div>
          </div>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Post Ad */}
        <div style={{ ...S.card, marginBottom:16, background:"linear-gradient(135deg,#f5f3ff,#ede9fe)", border:"1px solid #c4b5fd" }}>
          <div style={{ fontSize:13, fontWeight:800, color:"#7c3aed", marginBottom:4 }}>📢 অফার Post করুন</div>
          <div style={{ fontSize:12, color:"#6b7280", marginBottom:12 }}>আপনার অফার মালিকদের screen-এ দেখানো হবে</div>
          <button style={{ ...S.btn, background:"#7c3aed" }}>+ নতুন অফার যোগ করুন</button>
        </div>
        {/* Nearby Owners Feed */}
        <div style={{ fontSize:14, fontWeight:800, color:"#111827", marginBottom:10 }}>🏠 আশেপাশের মালিক</div>
        <div style={{ fontSize:12, color:"#6b7280", marginBottom:12 }}>এদের কাছে আপনার পণ্য বিক্রি করুন</div>
        {OWNER_POSTS.map(op=>(
          <div key={op.id} style={{ ...S.card, marginBottom:12 }} onClick={() => go("ownerprofile")}>
            <div style={{ display:"flex", gap:12, alignItems:"center" }}>
              <div style={{ width:46, height:46, borderRadius:"50%", background:"#eff6ff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>🏠</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:800, fontSize:14 }}>{op.owner}</div>
                <div style={{ fontSize:12, color:"#7c3aed", fontWeight:600 }}>{op.title}</div>
                <div style={{ fontSize:11, color:"#6b7280" }}>📍 {op.location}</div>
              </div>
              <button style={{ background:"#7c3aed", color:"#fff", border:"none", borderRadius:10, padding:"7px 12px", fontSize:11, fontWeight:700, cursor:"pointer" }}>Message</button>
            </div>
          </div>
        ))}
        {/* Stats */}
        <div style={{ fontSize:14, fontWeight:800, color:"#111827", marginBottom:10 }}>📊 Subscription</div>
        <div style={{ ...S.card, background:"linear-gradient(135deg,#f0fdf4,#dcfce7)", border:"1px solid #86efac" }}>
          <div style={{ fontSize:12, fontWeight:700, color:"#166534" }}>✅ Monthly Subscription Active</div>
          <div style={{ fontSize:11, color:"#4ade80", marginTop:4 }}>পরবর্তী billing: ১ জুলাই ২০২৬</div>
          <div style={{ fontSize:20, fontWeight:900, color:"#15803d", marginTop:8 }}>₹999/মাস</div>
        </div>
      </div>
    </div>
  );
}

function HardwareOrders() {
  return (
    <div style={{ padding:"48px 16px 20px" }}>
      <div style={S.h1}>Orders</div>
      <div style={S.sub}>সব অর্ডারের ইতিহাস</div>
      {[
        { buyer:"Rajesh Kumar", item:"সিমেন্ট × 50 ব্যাগ", total:"₹12,500", status:"delivered", date:"আজ" },
        { buyer:"Priya Nair", item:"রড × 200 kg", total:"₹9,800", status:"pending", date:"কাল" },
        { buyer:"Amit Sharma", item:"বালি ৫ ট্রাক", total:"₹7,500", status:"delivered", date:"কাল" },
      ].map((o,i)=>(
        <div key={i} style={{ ...S.card, marginBottom:12, marginTop:i===0?16:0, borderLeft:`4px solid ${o.status==="delivered"?"#059669":"#f59e0b"}` }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
            <span style={{ background:o.status==="delivered"?"#f0fdf4":"#fef9c3", color:o.status==="delivered"?"#166534":"#854d0e", fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:20 }}>{o.status==="delivered"?"✅ Delivered":"⏳ Pending"}</span>
            <span style={{ fontSize:14, fontWeight:800, color:"#059669" }}>{o.total}</span>
          </div>
          <div style={{ fontWeight:800, fontSize:14 }}>{o.item}</div>
          <div style={{ fontSize:12, color:"#6b7280" }}>👤 {o.buyer} • 📅 {o.date}</div>
        </div>
      ))}
    </div>
  );
}

// =================== SHARED TABS ===================
function BoardTab({ go }) {
  const [filter, setFilter] = useState("all");
  const filters = [{ id:"all",label:"সব" },{ id:"running",label:"🔄 চলমান" },{ id:"next",label:"⏭ আসছে" },{ id:"completed",label:"✅ সম্পন্ন" },{ id:"cancelled",label:"❌ বাতিল" }];
  const items = filter==="all" ? WORK_BOARD : WORK_BOARD.filter(w=>w.status===filter);
  return (
    <div style={{ padding:"48px 16px 20px" }}>
      <div style={S.h1}>Work Board</div>
      <div style={S.sub}>সমস্ত কাজের ইতিহাস</div>
      <div style={{ display:"flex", gap:8, overflowX:"auto", paddingBottom:4, margin:"16px 0" }}>
        {filters.map(f=>(
          <button key={f.id} onClick={() => setFilter(f.id)} style={{ flexShrink:0, padding:"6px 14px", borderRadius:20, border:"none", fontSize:12, fontWeight:700, cursor:"pointer", background:filter===f.id?"#2563eb":"#f1f5f9", color:filter===f.id?"#fff":"#374151" }}>{f.label}</button>
        ))}
      </div>
      {items.map(item=>(
        <div key={item.id} style={{ ...S.card, marginBottom:14, borderLeft:`4px solid ${item.color}` }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
            <span style={{ background:item.bg, color:item.color, fontSize:11, fontWeight:800, padding:"4px 12px", borderRadius:20 }}>{item.label}</span>
            <span style={{ fontSize:14, fontWeight:800, color:item.color }}>{item.amount}</span>
          </div>
          <div style={{ fontWeight:800, fontSize:15, marginBottom:4 }}>{item.job}</div>
          <div style={{ fontSize:12, color:"#6b7280", marginBottom:4 }}>👤 {item.client} • {item.week}</div>
          <div style={{ fontSize:11, color:"#9ca3af", marginBottom:item.status==="running"?10:0 }}>💰 Advance: {item.advance}</div>
          {item.status==="running" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:6 }}><span style={{ fontWeight:600 }}>অগ্রগতি</span><span style={{ fontWeight:800 }}>{item.progress}%</span></div>
              <div style={{ background:"#e5e7eb", borderRadius:10, height:8 }}>
                <div style={{ background:item.color, height:8, borderRadius:10, width:`${item.progress}%` }} />
              </div>
              <button onClick={() => go("payreq")} style={{ ...S.btn, marginTop:12, background:"#059669" }}>💰 Payment Request করুন</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function MsgTab() {
  const msgs = [
    { name:"Amit Sharma", last:"কাজ কবে শুরু করবেন?", time:"২ মিনিট", unread:2, icon:"🏠" },
    { name:"Abdul Gaffar", last:"এই সপ্তায় ৬৫% শেষ। ₹30,000 চাই।", time:"১ ঘণ্টা", unread:1, icon:"👷" },
    { name:"NirmAI Support", last:"আপনার Aadhaar verification সম্পন্ন ✓", time:"কাল", unread:0, icon:"🤝" },
    { name:"Sri Ganesh Hardware", last:"সিমেন্টে 10% ছাড় আজই!", time:"কাল", unread:0, icon:"🏪" },
  ];
  const [open, setOpen] = useState(null); const [input, setInput] = useState(""); const [chats, setChats] = useState({});
  if (open!==null) {
    const m = msgs[open]; const history = chats[open]||[m.last];
    return (
      <div style={{ display:"flex", flexDirection:"column", height:"100%" }}>
        <div style={{ background:"#fff", borderBottom:"1px solid #f1f5f9", padding:"48px 16px 12px", display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={() => setOpen(null)} style={{ background:"none", border:"none", fontSize:22, cursor:"pointer" }}>‹</button>
          <div style={{ width:38, height:38, borderRadius:"50%", background:"#f1f5f9", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{m.icon}</div>
          <div><div style={{ fontWeight:800, fontSize:14 }}>{m.name}</div></div>
          <button onClick={() => {}} style={{ marginLeft:"auto", background:"#eff6ff", color:"#2563eb", border:"none", borderRadius:10, padding:"6px 12px", fontSize:11, fontWeight:700, cursor:"pointer" }}>💰 Pay Req</button>
        </div>
        <div style={{ flex:1, overflowY:"auto", padding:16, display:"flex", flexDirection:"column", gap:10 }}>
          {history.map((msg,i) => (
            <div key={i} style={{ alignSelf:i%2===0?"flex-start":"flex-end", background:i%2===0?"#f1f5f9":"#2563eb", color:i%2===0?"#111827":"#fff", padding:"10px 14px", borderRadius:14, maxWidth:"75%", fontSize:13 }}>{msg}</div>
          ))}
        </div>
        <div style={{ padding:"12px 16px", borderTop:"1px solid #f1f5f9", display:"flex", gap:8, background:"#fff" }}>
          <input value={input} onChange={e => setInput(e.target.value)} placeholder="Message লিখুন..." style={{ ...S.input, flex:1 }} onKeyDown={e => { if(e.key==="Enter"&&input.trim()){setChats(p=>({...p,[open]:[...(p[open]||[msgs[open].last]),input]}));setInput("");}}} />
          <button onClick={() => { if(input.trim()){setChats(p=>({...p,[open]:[...(p[open]||[msgs[open].last]),input]}));setInput("");}}} style={{ background:"#2563eb", border:"none", borderRadius:12, width:44, height:44, color:"#fff", fontSize:18, cursor:"pointer" }}>➤</button>
        </div>
      </div>
    );
  }
  return (
    <div style={{ padding:"48px 16px 20px" }}>
      <div style={S.h1}>Messages</div>
      <div style={{ marginTop:16 }}>
        {msgs.map((m,i)=>(
          <div key={i} onClick={() => setOpen(i)} style={{ ...S.card, marginBottom:10, display:"flex", alignItems:"center", gap:12, cursor:"pointer" }}>
            <div style={{ width:46, height:46, borderRadius:"50%", background:"#f1f5f9", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{m.icon}</div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                <span style={{ fontWeight:800, fontSize:14 }}>{m.name}</span>
                <span style={{ fontSize:11, color:"#9ca3af" }}>{m.time}</span>
              </div>
              <div style={{ fontSize:12, color:"#6b7280", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{m.last}</div>
            </div>
            {m.unread>0 && <div style={{ background:"#2563eb", color:"#fff", fontSize:10, fontWeight:800, borderRadius:"50%", width:20, height:20, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{m.unread}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function MyProfileTab({ role, photo: initPhoto, go }) {
  const [photo, setPhoto] = useState(initPhoto||null);
  const [withdraw, setWithdraw] = useState(false);
  const rc = ROLES.find(r=>r.id===role)||ROLES[0];
  const name = role==="contractor"?"Rajesh Kumar":role==="worker"?"Abdul Gaffar":role==="hardware"?"Sri Ganesh Hardware":"Rahul Verma";
  return (
    <div style={{ paddingBottom:20 }}>
      <div style={{ background:`linear-gradient(135deg,${rc.color},${rc.color}cc)`, padding:"48px 20px 28px", color:"#fff", textAlign:"center" }}>
        <div style={{ display:"flex", justifyContent:"center", marginBottom:12 }}>
          <div style={{ position:"relative" }}>
            <div style={{ width:80, height:80, borderRadius:"50%", overflow:"hidden", border:"3px solid rgba(255,255,255,0.5)" }}>
              {photo ? <img src={photo} style={{ width:"100%", height:"100%", objectFit:"cover" }} alt="" /> : <div style={{ width:"100%", height:"100%", background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:36 }}>{rc.icon}</div>}
            </div>
            <label style={{ position:"absolute", bottom:0, right:0, background:"#fff", borderRadius:"50%", width:26, height:26, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, cursor:"pointer", boxShadow:"0 2px 6px rgba(0,0,0,0.2)" }}>
              📷
              <input type="file" accept="image/*" style={{ display:"none" }} onChange={e => { const f=e.target.files[0]; if(f){const r=new FileReader();r.onload=ev=>setPhoto(ev.target.result);r.readAsDataURL(f);}}} />
            </label>
          </div>
        </div>
        <div style={{ fontWeight:900, fontSize:22 }}>{name}</div>
        <div style={{ opacity:0.8, fontSize:12, marginTop:3 }}>{rc.label}</div>
        <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:10, flexWrap:"wrap" }}>
          <span style={{ background:"rgba(255,255,255,0.2)", padding:"4px 12px", borderRadius:20, fontSize:12, fontWeight:700 }}>🟢 Trusted</span>
          <span style={{ background:"rgba(255,255,255,0.2)", padding:"4px 12px", borderRadius:20, fontSize:12, fontWeight:700 }}>✓ Aadhaar Verified</span>
        </div>
        <div style={{ display:"flex", justifyContent:"space-around", marginTop:20, background:"rgba(255,255,255,0.12)", borderRadius:16, padding:"14px 0" }}>
          {[["⭐4.8","Rating"],["124","Reviews"],["47","কাজ"]].map(([v,l])=>(
            <div key={l} style={{ textAlign:"center" }}><div style={{ fontWeight:900, fontSize:18 }}>{v}</div><div style={{ fontSize:10, opacity:0.75 }}>{l}</div></div>
          ))}
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {/* Wallet */}
        <div style={{ ...S.card, marginBottom:14, background:"linear-gradient(135deg,#f0fdf4,#dcfce7)", border:"1px solid #86efac" }}>
          <div style={{ fontSize:11, fontWeight:700, color:"#166534", marginBottom:4 }}>💰 WALLET</div>
          <div style={{ fontSize:32, fontWeight:900, color:"#15803d" }}>₹12,450</div>
          <div style={{ fontSize:11, color:"#4ade80", marginBottom:14 }}>Available Balance</div>
          {withdraw ? (
            <div>
              <input placeholder="Amount (₹)" style={{ ...S.input, marginBottom:10 }} />
              <input placeholder="UPI ID বা Bank নম্বর" style={{ ...S.input, marginBottom:10 }} />
              <button onClick={() => { alert("Withdrawal request সফল! ✅"); setWithdraw(false); }} style={{ ...S.btn, background:"#059669" }}>Withdraw Request করুন</button>
            </div>
          ) : (
            <button onClick={() => setWithdraw(true)} style={{ ...S.btn, background:"#059669" }}>💸 Withdraw করুন</button>
          )}
        </div>
        {/* Terms */}
        <div onClick={() => go("terms")} style={{ ...S.card, marginBottom:8, display:"flex", alignItems:"center", padding:"14px 16px", cursor:"pointer" }}>
          <span style={{ fontSize:18, marginRight:12 }}>📜</span>
          <span style={{ flex:1, fontSize:14, fontWeight:600 }}>Terms & Conditions</span>
          <span style={{ color:"#d1d5db", fontSize:20 }}>›</span>
        </div>
        {[{ icon:"📍",label:"Address ম্যানেজ করুন" },{ icon:"🔔",label:"Notification Settings" },{ icon:"🌐",label:"ভাষা পরিবর্তন করুন" },{ icon:"🔒",label:"Aadhaar Verification",badge:"✓ সম্পন্ন" },{ icon:"📞",label:"NirmAI Support" },{ icon:"🚪",label:"Logout",red:true }].map((item,i)=>(
          <div key={i} style={{ ...S.card, marginBottom:8, display:"flex", alignItems:"center", padding:"14px 16px", cursor:"pointer" }}>
            <span style={{ fontSize:18, marginRight:12 }}>{item.icon}</span>
            <span style={{ flex:1, fontSize:14, fontWeight:600, color:item.red?"#dc2626":"#374151" }}>{item.label}</span>
            {item.badge && <span style={{ background:"#dcfce7", color:"#166534", fontSize:10, padding:"2px 8px", borderRadius:8, fontWeight:700 }}>{item.badge}</span>}
            {!item.badge && <span style={{ color:"#d1d5db", fontSize:20 }}>›</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

// =================== DETAIL SCREENS ===================
function ViewProfile({ person, onBack }) {
  if (!person) return null;
  const isHW = person.type==="hardware";
  const color = isHW?"#7c3aed":person.role==="Contractor"?"#059669":"#ea580c";
  const icon = isHW?"🏪":person.role==="Contractor"?"👷":"🔨";
  return (
    <div style={{ ...S.screen, overflowY:"auto" }}>
      <button onClick={onBack} style={{ position:"absolute", top:12, left:12, background:"rgba(255,255,255,0.95)", border:"none", borderRadius:"50%", width:36, height:36, fontSize:18, cursor:"pointer", zIndex:10, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 2px 8px rgba(0,0,0,0.1)" }}>‹</button>
      <div style={{ background:`linear-gradient(135deg,${color},${color}cc)`, padding:"64px 20px 28px", color:"#fff", textAlign:"center" }}>
        <div style={{ width:80, height:80, borderRadius:"50%", background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:42, margin:"0 auto 12px" }}>{icon}</div>
        <div style={{ fontWeight:900, fontSize:22 }}>{person.name}</div>
        <div style={{ opacity:0.8, fontSize:12, marginTop:3 }}>{isHW?person.addr:person.role}</div>
        <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:10, flexWrap:"wrap" }}>
          {person.badge && <Badge type={person.badge} />}
          {person.verified && <span style={{ background:"rgba(255,255,255,0.2)", padding:"4px 12px", borderRadius:20, fontSize:12, fontWeight:700 }}>✓ Aadhaar</span>}
        </div>
        <div style={{ display:"flex", justifyContent:"space-around", marginTop:20, background:"rgba(255,255,255,0.12)", borderRadius:16, padding:"14px 0" }}>
          {person.rating && <div style={{ textAlign:"center" }}><div style={{ fontWeight:900, fontSize:18 }}>⭐{person.rating}</div><div style={{ fontSize:10, opacity:0.75 }}>{person.reviews} reviews</div></div>}
          {person.workers && <div style={{ textAlign:"center" }}><div style={{ fontWeight:900, fontSize:18 }}>👥{person.workers}</div><div style={{ fontSize:10, opacity:0.75 }}>লেবার</div></div>}
          {person.jobs && <div style={{ textAlign:"center" }}><div style={{ fontWeight:900, fontSize:18 }}>{person.jobs}</div><div style={{ fontSize:10, opacity:0.75 }}>কাজ</div></div>}
          {person.exp && <div style={{ textAlign:"center" }}><div style={{ fontWeight:900, fontSize:16 }}>{person.exp}</div><div style={{ fontSize:10, opacity:0.75 }}>অভিজ্ঞতা</div></div>}
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        {person.about && <div style={{ ...S.card, marginBottom:12 }}><div style={{ fontSize:12, fontWeight:700, marginBottom:8 }}>👤 পরিচয়</div><div style={{ fontSize:13, color:"#4b5563", lineHeight:1.6 }}>{person.about}</div></div>}
        {person.cats && <div style={{ ...S.card, marginBottom:12 }}><div style={{ fontSize:12, fontWeight:700, marginBottom:10 }}>{isHW?"📦 পণ্য":"🔨 কাজের ধরন"}</div><div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>{person.cats.map(c=><Tag key={c} label={c} color={color} bg={color+"15"} />)}</div></div>}
        {isHW && person.offers && <div style={{ ...S.card, marginBottom:12 }}><div style={{ fontSize:12, fontWeight:700, marginBottom:10 }}>🎉 অফার</div>{person.offers.map((o,i)=><div key={i} style={{ background:"#fef9c3", color:"#854d0e", padding:"8px 12px", borderRadius:10, fontSize:12, fontWeight:600, marginBottom:6 }}>🏷 {o}</div>)}</div>}
        <div style={{ ...S.card, marginBottom:12 }}>
          <div style={{ fontSize:12, fontWeight:700, marginBottom:10 }}>📋 তথ্য</div>
          {(person.location||person.addr) && <div style={{ fontSize:12, color:"#4b5563", marginBottom:5 }}>📍 {person.location||person.addr}</div>}
          {person.timing && <div style={{ fontSize:12, color:"#4b5563", marginBottom:5 }}>🕐 {person.timing}</div>}
          {person.phone && <div style={{ fontSize:12, color:"#4b5563" }}>📞 {person.phone}</div>}
        </div>
        {person.reviews_list && <div style={{ ...S.card, marginBottom:16 }}>
          <div style={{ fontSize:12, fontWeight:700, marginBottom:12 }}>⭐ Reviews</div>
          {person.reviews_list.map((r,i)=>(
            <div key={i} style={{ borderBottom:i<person.reviews_list.length-1?"1px solid #f1f5f9":"none", paddingBottom:i<person.reviews_list.length-1?12:0, marginBottom:i<person.reviews_list.length-1?12:0 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}><span style={{ fontWeight:700, fontSize:13 }}>{r.by}</span><span style={{ color:"#f59e0b" }}>{"★".repeat(r.stars)}</span></div>
              <div style={{ fontSize:12, color:"#4b5563", fontStyle:"italic" }}>"{r.txt}"</div>
            </div>
          ))}
        </div>}
        <button onClick={() => alert(`${person.name}-কে message পাঠানো হয়েছে! ✉️`)} style={S.btn}>✉️ Message করুন</button>
        {isHW && <button style={{ ...S.btn, background:"#7c3aed", marginTop:10 }}>🗺 Map-এ দেখুন</button>}
      </div>
    </div>
  );
}

function OwnerProfile({ post, onBack, go }) {
  if (!post) return null;
  return (
    <div style={{ ...S.screen, overflowY:"auto" }}>
      <button onClick={onBack} style={{ position:"absolute", top:12, left:12, background:"rgba(255,255,255,0.95)", border:"none", borderRadius:"50%", width:36, height:36, fontSize:18, cursor:"pointer", zIndex:10, display:"flex", alignItems:"center", justifyContent:"center" }}>‹</button>
      <div style={{ background:"linear-gradient(135deg,#2563eb,#1d4ed8)", padding:"64px 20px 28px", color:"#fff", textAlign:"center" }}>
        <div style={{ width:80, height:80, borderRadius:"50%", background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:42, margin:"0 auto 12px" }}>🏠</div>
        <div style={{ fontWeight:900, fontSize:22 }}>{post.owner}</div>
        <div style={{ opacity:0.8, fontSize:13 }}>Owner / মালিক</div>
        <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:10 }}>
          <Badge type={post.oBadge} />
          {post.oVerified && <span style={{ background:"rgba(255,255,255,0.2)", padding:"4px 12px", borderRadius:20, fontSize:12, fontWeight:700 }}>✓ Aadhaar</span>}
        </div>
        <div style={{ display:"flex", justifyContent:"space-around", marginTop:20, background:"rgba(255,255,255,0.12)", borderRadius:16, padding:"14px 0" }}>
          <div style={{ textAlign:"center" }}><div style={{ fontWeight:900, fontSize:18 }}>⭐{post.oRating}</div><div style={{ fontSize:10, opacity:0.75 }}>Rating</div></div>
          <div style={{ textAlign:"center" }}><div style={{ fontWeight:900, fontSize:18 }}>{post.oJobs}</div><div style={{ fontSize:10, opacity:0.75 }}>কাজ দিয়েছে</div></div>
          <div style={{ textAlign:"center" }}><div style={{ fontWeight:900, fontSize:16 }}>📞</div><div style={{ fontSize:9, opacity:0.75 }}>{post.oPhone}</div></div>
        </div>
      </div>
      <div style={{ padding:"16px" }}>
        <div style={{ ...S.card, marginBottom:12, border:"1px solid #dbeafe" }}>
          <div style={{ fontSize:12, fontWeight:700, marginBottom:10 }}>📋 পোস্ট করা কাজ</div>
          {post.urgent && <span style={{ background:"#fef2f2", color:"#dc2626", fontSize:10, fontWeight:800, padding:"3px 10px", borderRadius:10, marginBottom:8, display:"inline-block" }}>🔴 URGENT</span>}
          <div style={{ fontWeight:800, fontSize:15, marginBottom:4 }}>{post.title}</div>
          <div style={{ fontSize:12, color:"#6b7280", marginBottom:8 }}>📍 {post.location}</div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:10 }}>{post.cats.map(c=><Tag key={c} label={c} />)}</div>
          <div style={{ fontSize:13, color:"#374151", lineHeight:1.6, marginBottom:10 }}>{post.desc}</div>
          <div style={{ display:"flex", gap:12 }}>
            <div style={{ flex:1, background:"#f0fdf4", borderRadius:10, padding:"10px 12px", textAlign:"center" }}><div style={{ fontWeight:800, fontSize:14, color:"#059669" }}>{post.budget}</div><div style={{ fontSize:10, color:"#6b7280" }}>Budget</div></div>
            <div style={{ flex:1, background:"#eff6ff", borderRadius:10, padding:"10px 12px", textAlign:"center" }}><div style={{ fontWeight:800, fontSize:14, color:"#2563eb" }}>{post.duration}</div><div style={{ fontSize:10, color:"#6b7280" }}>Duration</div></div>
          </div>
        </div>
        <button onClick={() => alert("Message পাঠানো হয়েছে! ✉️")} style={{ ...S.btn, marginBottom:10 }}>✉️ Message করুন</button>
        <button onClick={() => go("bid")} style={{ ...S.btn, background:"#059669" }}>💰 Bid করুন</button>
      </div>
    </div>
  );
}

function BidScreen({ post, onBack }) {
  const [amt, setAmt] = useState(""); const [days, setDays] = useState(""); const [date, setDate] = useState(""); const [note, setNote] = useState(""); const [done, setDone] = useState(false);
  if (!post) return null;
  if (done) return (
    <div style={{ ...S.screen, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:16, textAlign:"center", padding:32 }}>
      <div style={{ fontSize:72 }}>🎉</div>
      <div style={{ fontWeight:900, fontSize:22 }}>Bid পাঠানো হয়েছে!</div>
      <div style={{ color:"#6b7280", fontSize:14 }}>{post.owner} শীঘ্রই দেখবেন।</div>
      <button onClick={onBack} style={S.btn}>← Home-এ ফিরুন</button>
    </div>
  );
  return (
    <div style={{ ...S.screen, overflowY:"auto" }}>
      <div style={{ padding:"48px 20px 32px" }}>
        <button onClick={onBack} style={{ background:"none", border:"none", fontSize:18, cursor:"pointer", marginBottom:16 }}>‹ Back</button>
        <div style={S.h1}>Bid করুন</div>
        <div style={{ ...S.card, marginBottom:20, background:"#f8faff", border:"1px solid #dbeafe" }}>
          {post.urgent && <span style={{ background:"#fef2f2", color:"#dc2626", fontSize:10, fontWeight:800, padding:"2px 8px", borderRadius:8, marginBottom:6, display:"inline-block" }}>🔴 URGENT</span>}
          <div style={{ fontWeight:800, fontSize:14, marginBottom:3 }}>{post.title}</div>
          <div style={{ fontSize:12, color:"#6b7280" }}>👤 {post.owner} • 📍 {post.location}</div>
          <div style={{ fontSize:13, fontWeight:800, color:"#059669", marginTop:6 }}>{post.budget}</div>
        </div>
        {[{ label:"আপনার রেট (₹) *", ph:"যেমন: 52000", val:amt, set:setAmt },{ label:"কত দিনে শেষ করবেন? *", ph:"যেমন: 10", val:days, set:setDays },].map(f=>(
          <div key={f.label} style={{ marginBottom:16 }}>
            <div style={{ fontSize:13, fontWeight:700, marginBottom:6 }}>{f.label}</div>
            <input value={f.val} onChange={e => f.set(e.target.value)} placeholder={f.ph} style={S.input} />
          </div>
        ))}
        <div style={{ marginBottom:16 }}>
          <div style={{ fontSize:13, fontWeight:700, marginBottom:6 }}>কবে শুরু করতে পারবেন? *</div>
          <input type="date" value={date} onChange={e => setDate(e.target.value)} style={S.input} />
        </div>
        <div style={{ marginBottom:20 }}>
          <div style={{ fontSize:13, fontWeight:700, marginBottom:6 }}>📝 বিশেষ কথা (optional)</div>
          <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="যেমন: আমার কাছে ১৫ জন অভিজ্ঞ লেবার আছে..." rows={3} style={{ ...S.input, resize:"none" }} />
        </div>
        <div style={{ background:"#fef9c3", borderRadius:12, padding:"12px 14px", marginBottom:20, border:"1px solid #fde047" }}>
          <div style={{ fontSize:12, fontWeight:700, color:"#854d0e" }}>💡 মনে রাখুন</div>
          <div style={{ fontSize:11, color:"#713f12", marginTop:4, lineHeight:1.6 }}>কাজ confirm হলে মালিক Advance দেবেন। কাজ শুরু না করলে Advance ফেরত যাবে।</div>
        </div>
        <button onClick={() => { if(amt&&days&&date) setDone(true); else alert("সব তথ্য পূরণ করুন।"); }} style={S.btn}>✅ Bid পাঠান</button>
      </div>
    </div>
  );
}

function PostJobScreen({ onBack }) {
  const [title, setTitle] = useState(""); const [cats, setCats] = useState([]); const [budget, setBudget] = useState(""); const [duration, setDuration] = useState(""); const [desc, setDesc] = useState(""); const [urgent, setUrgent] = useState(false); const [done, setDone] = useState(false);
  const toggle = c => setCats(p=>p.includes(c)?p.filter(x=>x!==c):[...p,c]);
  if (done) return (
    <div style={{ ...S.screen, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:16, textAlign:"center", padding:32 }}>
      <div style={{ fontSize:72 }}>✅</div>
      <div style={{ fontWeight:900, fontSize:22 }}>কাজ Post হয়েছে!</div>
      <div style={{ color:"#6b7280", fontSize:14 }}>Contractors শীঘ্রই Bid করবেন।</div>
      <button onClick={onBack} style={S.btn}>← Home-এ ফিরুন</button>
    </div>
  );
  return (
    <div style={{ ...S.screen, overflowY:"auto" }}>
      <div style={{ padding:"48px 20px 32px" }}>
        <button onClick={onBack} style={{ background:"none", border:"none", fontSize:18, cursor:"pointer", marginBottom:16 }}>‹ Back</button>
        <div style={S.h1}>কাজ Post করুন</div>
        {[{ label:"কাজের শিরোনাম *", ph:"যেমন: 3BHK টাইলস কাজ", val:title, set:setTitle },{ label:"বাজেট (₹) *", ph:"যেমন: 45000–60000", val:budget, set:setBudget },{ label:"কতদিনের মধ্যে লাগবে? *", ph:"যেমন: 10–12 দিন", val:duration, set:setDuration }].map(f=>(
          <div key={f.label} style={{ marginBottom:14 }}>
            <div style={{ fontSize:13, fontWeight:700, marginBottom:6 }}>{f.label}</div>
            <input value={f.val} onChange={e => f.set(e.target.value)} placeholder={f.ph} style={S.input} />
          </div>
        ))}
        <div style={{ marginBottom:14 }}>
          <div style={{ fontSize:13, fontWeight:700, marginBottom:6 }}>📋 কাজের ধরন *</div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
            {CATEGORIES.map(c=>(
              <button key={c.id} onClick={() => toggle(c.id)} style={{ padding:"5px 11px", borderRadius:20, border:"none", fontSize:11, fontWeight:600, cursor:"pointer", background:cats.includes(c.id)?"#2563eb":"#f1f5f9", color:cats.includes(c.id)?"#fff":"#374151" }}>{c.icon} {c.label}</button>
            ))}
          </div>
        </div>
        <div style={{ marginBottom:14 }}>
          <div style={{ fontSize:13, fontWeight:700, marginBottom:6 }}>📝 বিস্তারিত বিবরণ</div>
          <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="কাজ সম্পর্কে বিস্তারিত লিখুন..." rows={4} style={{ ...S.input, resize:"none" }} />
        </div>
        <div style={{ marginBottom:14 }}>
          <div style={{ fontSize:13, fontWeight:700, marginBottom:6 }}>📸 কাজের ছবি যোগ করুন</div>
          <label style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 14px", background:"#f8fafc", borderRadius:12, border:"2px dashed #cbd5e1", cursor:"pointer" }}>
            <span style={{ fontSize:24 }}>📷</span>
            <div><div style={{ fontSize:13, fontWeight:600, color:"#374151" }}>ছবি আপলোড করুন</div><div style={{ fontSize:11, color:"#9ca3af" }}>JPG, PNG — সর্বোচ্চ ৫টি</div></div>
            <input type="file" accept="image/*" multiple style={{ display:"none" }} />
          </label>
        </div>
        <div onClick={() => setUrgent(p=>!p)} style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 14px", background:urgent?"#fef2f2":"#f9fafb", borderRadius:12, border:`1.5px solid ${urgent?"#fca5a5":"#e5e7eb"}`, cursor:"pointer", marginBottom:20 }}>
          <div style={{ width:22, height:22, borderRadius:6, background:urgent?"#ef4444":"#e5e7eb", display:"flex", alignItems:"center", justifyContent:"center" }}>{urgent&&<span style={{ color:"#fff", fontSize:14 }}>✓</span>}</div>
          <div><div style={{ fontSize:13, fontWeight:700, color:urgent?"#dc2626":"#374151" }}>🔴 আর্জেন্ট পোস্ট</div><div style={{ fontSize:11, color:"#6b7280" }}>Feed-এর উপরে দেখাবে — অতিরিক্ত ফি</div></div>
        </div>
        <button onClick={() => { if(title&&budget&&cats.length>0) setDone(true); else alert("শিরোনাম, বাজেট ও ক্যাটাগরি দিন।"); }} style={S.btn}>📢 Post করুন</button>
      </div>
    </div>
  );
}

function PayReqScreen({ onBack }) {
  const [pct, setPct] = useState(""); const [amt, setAmt] = useState(""); const [note, setNote] = useState(""); const [done, setDone] = useState(false);
  if (done) return (
    <div style={{ ...S.screen, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:16, textAlign:"center", padding:32 }}>
      <div style={{ fontSize:72 }}>📨</div>
      <div style={{ fontWeight:900, fontSize:20 }}>Request পাঠানো হয়েছে!</div>
      <div style={{ color:"#6b7280", fontSize:14 }}>মালিক ও NirmAI team দুজনকেই জানানো হয়েছে।</div>
      <button onClick={onBack} style={S.btn}>← Work Board-এ ফিরুন</button>
    </div>
  );
  return (
    <div style={{ ...S.screen, overflowY:"auto" }}>
      <div style={{ padding:"48px 20px 32px" }}>
        <button onClick={onBack} style={{ background:"none", border:"none", fontSize:18, cursor:"pointer", marginBottom:16 }}>‹ Back</button>
        <div style={S.h1}>Payment Request</div>
        <div style={{ ...S.card, marginBottom:20, background:"#f0fdf4", border:"1px solid #86efac" }}>
          <div style={{ fontSize:12, color:"#166534", fontWeight:700, marginBottom:4 }}>চলমান কাজ</div>
          <div style={{ fontWeight:800, fontSize:15 }}>3BHK টাইলস কাজ</div>
          <div style={{ fontSize:12, color:"#6b7280" }}>👤 Amit Sharma • সপ্তাহ ৩/৫</div>
        </div>
        {[{ label:"এই সপ্তায় কত % কাজ শেষ? *", ph:"যেমন: 65", val:pct, set:setPct },{ label:"কত টাকা চাইছেন? (₹) *", ph:"যেমন: 30000", val:amt, set:setAmt }].map(f=>(
          <div key={f.label} style={{ marginBottom:14 }}>
            <div style={{ fontSize:13, fontWeight:700, marginBottom:6 }}>{f.label}</div>
            <input value={f.val} onChange={e => f.set(e.target.value)} placeholder={f.ph} style={S.input} />
          </div>
        ))}
        <div style={{ marginBottom:20 }}>
          <div style={{ fontSize:13, fontWeight:700, marginBottom:6 }}>📝 বিবরণ (optional)</div>
          <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="যেমন: এই সপ্তায় ৬৫% টাইলস শেষ হয়েছে..." rows={3} style={{ ...S.input, resize:"none" }} />
        </div>
        <div style={{ background:"#eff6ff", borderRadius:12, padding:"12px 14px", marginBottom:20 }}>
          <div style={{ fontSize:12, fontWeight:700, color:"#1e40af" }}>ℹ️ কীভাবে কাজ করে</div>
          <div style={{ fontSize:11, color:"#1d4ed8", marginTop:4, lineHeight:1.7 }}>এই request মালিক ও NirmAI দুজনেই দেখবেন। Approve হলে Wallet-এ টাকা আসবে।</div>
        </div>
        <button onClick={() => { if(pct&&amt) setDone(true); else alert("সব তথ্য পূরণ করুন।"); }} style={S.btn}>📨 Request পাঠান</button>
      </div>
    </div>
  );
}

function TermsScreen({ onBack }) {
  return (
    <div style={{ ...S.screen, overflowY:"auto" }}>
      <div style={S.topBar}>
        <button onClick={onBack} style={{ background:"none", border:"none", fontSize:20, cursor:"pointer", marginRight:10 }}>‹</button>
        <span style={S.logo}>Terms & Conditions</span>
      </div>
      <div style={{ padding:"60px 20px 32px" }}>
        <div style={{ background:"linear-gradient(135deg,#eff6ff,#dbeafe)", borderRadius:16, padding:"16px", marginBottom:20, border:"1px solid #bfdbfe" }}>
          <div style={{ fontSize:13, fontWeight:800, color:"#1e40af" }}>📜 NirmAI Terms & Conditions</div>
          <div style={{ fontSize:11, color:"#3730a3", marginTop:4 }}>সর্বশেষ আপডেট: জুন ২০২৬</div>
        </div>
        <div style={{ whiteSpace:"pre-wrap", fontSize:13, color:"#374151", lineHeight:1.9, ...S.card }}>{TERMS}</div>
        <button onClick={onBack} style={{ ...S.btn, marginTop:20 }}>✓ বুঝলাম</button>
      </div>
    </div>
  );
}

// =================== MAIN APP ===================
export default function App() {
  const [screen, setScreen] = useState("splash");
  const [role, setRole] = useState("owner");
  const [viewPerson, setViewPerson] = useState(null);
  const [viewPost, setViewPost] = useState(null);
  const [photo, setPhoto] = useState(null);

  const go = s => setScreen(s);

  const homeProps = { go, setViewPerson, setViewPost, photo };

  const screens = {
    splash: <Splash go={go} />,
    lang: <LangScreen go={go} />,
    phone: <PhoneScreen go={go} />,
    role: <RoleScreen go={go} setRole={setRole} />,
    cats: <CatsScreen go={go} role={role} />,
    home: role==="owner" ? <OwnerHome {...homeProps} /> : role==="contractor" ? <ContractorHome {...homeProps} /> : role==="worker" ? <WorkerHome {...homeProps} /> : <HardwareHome {...homeProps} />,
    viewprofile: <ViewProfile person={viewPerson} onBack={() => go("home")} />,
    ownerprofile: <OwnerProfile post={viewPost} onBack={() => go("home")} go={go} />,
    bid: <BidScreen post={viewPost} onBack={() => go("home")} />,
    postjob: <PostJobScreen onBack={() => go("home")} />,
    payreq: <PayReqScreen onBack={() => go("home")} />,
    terms: <TermsScreen onBack={() => go("home")} />,
  };

  return <div style={S.phone}>{screens[screen]||screens.home}</div>;
}

const S = {
  phone: { width:375, height:720, background:"#f8fafc", borderRadius:36, boxShadow:"0 32px 80px rgba(0,0,0,0.22)", overflow:"hidden", position:"relative", margin:"0 auto", fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" },
  screen: { width:"100%", height:"100%", overflowY:"auto", boxSizing:"border-box", position:"relative", background:"#f8fafc" },
  topBar: { position:"absolute", top:0, left:0, right:0, height:44, background:"rgba(255,255,255,0.97)", backdropFilter:"blur(10px)", display:"flex", alignItems:"center", padding:"0 20px", borderBottom:"1px solid #f1f5f9", zIndex:10 },
  logo: { fontWeight:900, fontSize:18, color:"#1e3a8a", letterSpacing:1 },
  h1: { fontSize:24, fontWeight:900, color:"#111827" },
  sub: { fontSize:13, color:"#6b7280", marginTop:4, lineHeight:1.5 },
  card: { background:"#fff", borderRadius:16, padding:16, boxShadow:"0 1px 6px rgba(0,0,0,0.06)", border:"1px solid #f1f5f9" },
  input: { width:"100%", padding:"12px 14px", borderRadius:12, border:"1.5px solid #e2e8f0", fontSize:14, outline:"none", boxSizing:"border-box", background:"#f8fafc", fontFamily:"inherit" },
  btn: { width:"100%", padding:"14px 0", background:"linear-gradient(135deg,#2563eb,#1d4ed8)", color:"#fff", border:"none", borderRadius:14, fontSize:15, fontWeight:800, cursor:"pointer" },
};




