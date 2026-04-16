import React, { useEffect, useState, useRef } from "react";
import {
  TrendingUp,
  Target,
  Users,
  CheckCircle2,
  ArrowRight,
  Zap,
  BarChart3,
  Shield,
  Sparkles,
  ChevronDown,
  MessageCircle,
  Phone,
  Search,
  MousePointer,
  ShoppingCart,
  PlayCircle,
  Globe,
  Palette,
  Code,
  Smartphone,
  Gauge,
  Eye,
  Heart,
  Clock,
  Award,
  Star,
} from "lucide-react";

import img1 from "./assets/roasbadhao.png";
import img2 from "./assets/laseriberic.png";
import img3 from "./assets/invoicemint.png";
import img4 from "./assets/rudra.png";
import img5 from "./assets/famreiable.png";
import img6 from "./assets/bloomart.png";
import img7 from "./assets/chavi.png";
import Raushan from "./assets/raushan.jpeg"

/* ─────────────────────────────── DATA ─────────────────────────────── */
const problems = [
  { icon: "🎨", title: "Outdated Design", description: "Old-looking websites that push visitors away instead of converting them" },
  { icon: "📱", title: "Not Mobile-Friendly", description: "60%+ traffic is mobile — if your site isn't, you're losing customers" },
  { icon: "⚡", title: "Slow Loading Speed", description: "Every second delay kills conversions and hurts Google ranking" },
  { icon: "🎯", title: "No Clear CTA", description: "Visitors don't know what to do next — so they leave without taking action" },
  { icon: "🔍", title: "Poor SEO Structure", description: "Beautiful site but invisible on Google — no organic traffic" },
  { icon: "📝", title: "Low Conversion Rate", description: "Good traffic but no sales or leads — your site isn't persuading enough" },
];

const designServices = [
  { icon: <Palette className="w-7 h-7" />, title: "Custom Website Design", description: "Unique, brand-aligned designs that stand out from templates and connect with your audience" },
  { icon: <Code className="w-7 h-7" />, title: "Frontend Development", description: "Clean, fast React/Next.js code with smooth animations and optimal performance" },
  { icon: <Smartphone className="w-7 h-7" />, title: "Mobile-First Approach", description: "Flawless experience on every device — phones, tablets, desktops" },
  { icon: <Gauge className="w-7 h-7" />, title: "Speed Optimisation", description: "90+ PageSpeed scores — because fast sites rank higher and convert better" },
];

const solutions = [
  { icon: <Eye className="w-8 h-8" />, title: "UI/UX Strategy", description: "User-centered design that guides visitors naturally toward conversion — not just pretty pages" },
  { icon: <Heart className="w-8 h-8" />, title: "Conversion-Focused Design", description: "Strategic layout, colours, buttons, and copy designed to maximize leads and sales" },
  { icon: <Target className="w-8 h-8" />, title: "SEO-Ready Structure", description: "Clean code, proper headings, meta tags, and schema — built to rank from day one" },
  { icon: <TrendingUp className="w-8 h-8" />, title: "Performance Analytics", description: "Heatmaps, session recordings, and conversion tracking to continuously improve results" },
];

const industries = [
  { name: "Real Estate", icon: "🏢" },
  { name: "Healthcare", icon: "👨‍⚕️" },
  { name: "D2C Brands", icon: "🛍️" },
  { name: "Education", icon: "🎓" },
  { name: "Local Business", icon: "🏪" },
  { name: "Startups", icon: "🚀" },
  { name: "Agencies", icon: "📊" },
  { name: "E-commerce", icon: "🛒" },
];

const process = [
  { number: "01", title: "Discovery & Strategy", description: "Understanding your business, audience, goals — and mapping out the perfect site structure", icon: <Target className="w-6 h-6" /> },
  { number: "02", title: "Design & Wireframing", description: "Creating beautiful, conversion-optimized designs with mobile-first approach", icon: <Palette className="w-6 h-6" /> },
  { number: "03", title: "Development & Testing", description: "Clean React code, animations, speed optimisation, cross-browser testing", icon: <Code className="w-6 h-6" /> },
  { number: "04", title: "Launch & Track", description: "Smooth deployment with analytics setup — we monitor performance and iterate", icon: <BarChart3 className="w-6 h-6" /> },
];

const results = [
  { value: "2x", label: "Higher Conversions", metric: "Average increase after redesign" },
  { value: "50%", label: "Faster Load Time", metric: "Compared to old/template sites" },
  { value: "150+", label: "Websites Launched", metric: "Across 20+ industries" },
];

const guarantees = [
  { text: "Mobile-First Design" },
  { text: "90+ PageSpeed Score" },
  { text: "SEO-Ready Structure" },
  { text: "Conversion Tracking" },
  { text: "6 Months Support" },
  { text: "Unlimited Revisions" },
];

const faqs = [
  { question: "How long does it take to build a website?", answer: "A standard business website takes 2-4 weeks. E-commerce or custom web apps may take 4-8 weeks depending on complexity." },
  { question: "Do you use templates or build from scratch?", answer: "We build custom-coded React/Next.js sites from scratch — no templates. Your site will be unique, fast, and exactly as designed." },
  { question: "Will my website be mobile-friendly?", answer: "Absolutely. We follow a mobile-first approach — your site will look and work flawlessly on phones, tablets, and desktops." },
  { question: "Do you handle hosting and maintenance?", answer: "Yes — we can host on Vercel/Netlify (included) or your own server. We also offer maintenance packages post-launch." },
  { question: "Can you redesign my existing website?", answer: "Yes. We can audit your current site and redesign it completely while preserving SEO and content if needed." },
  { question: "What about SEO — will my site rank on Google?", answer: "We build with SEO best practices — clean code, fast speed, proper structure. This gives you a strong foundation for ranking." },
];

const testimonials = [
  { name: "Rahul Mehta", role: "Founder, BuildSpace", text: "They didn't just build a website — they built a conversion machine. Our leads doubled within 2 months of launch.", rating: 5 },
  { name: "Priya Sharma", role: "Director, HealClinic", text: "Finally a team that understands both design and performance. Our page speed went from 40 to 96.", rating: 5 },
  { name: "Amit Kumar", role: "CEO, HomeLane Realty", text: "The design is stunning and our clients constantly compliment us. Best investment we made this year.", rating: 5 },
];

/* ─────────────────────── PORTFOLIO DATA ─────────────────────── */
const portfolioProjects = [
  {
    id: 1,
    title: "RoasBadhao",
    description: "High-converting landing page for a performance marketing agency featuring animated metrics, strong trust signals, and optimized lead funnels.",
    image: img1,
    tags: ["React", "Next.js", "TailwindCSS"],
    url: "https://roasbadhao.com",
    result: "+210% leads",
    year: "2025",
  },
  {
    id: 2,
    title: "LaserIberic",
    description: "Premium medical aesthetics website for the Spanish market with multilingual support, clean UI, and conversion-focused design.",
    image: img2,
    tags: ["WordPress", "WooCommerce", "E-commerce"],
    url: "https://laseriberic.es",
    result: "96 PageSpeed",
    year: "2026",
  },
  {
    id: 3,
    title: "InvoiceMint",
    description: "Modern SaaS invoicing platform with intuitive dashboard, structured data flow, and responsive UI for seamless billing experience.",
    image: img3,
    tags: ["Spring Boot", "JavaScript", "Bootstrap"],
    url: "https://invoicemint.in",
    result: "2k+ users",
    year: "2024",
  },
  {
    id: 4,
    title: "Rudra Hair Solutions",
    description: "Conversion-focused landing page for a hair clinic with mobile-first design, SEO optimization, and A/B tested CTAs.",
    image: img4,
    tags: ["React", "Framer Motion", "SEO"],
    url: "https://rudrahairsolutions.com",
    result: "3× bookings",
    year: "2026",
  },
  {
    id: 5,
    title: "Famrelible",
    description: "E-commerce store built for a family-focused brand with smooth UX, fast checkout, and optimized product pages.",
    image: img5,
    tags: ["Shopify", "Liquid", "E-commerce"],
    url: "https://famreliable.in",
    result: "+180% sales",
    year: "2024",
  },
  {
    id: 6,
    title: "Bloomart",
    description: "Modern Shopify-based e-commerce platform for lifestyle products with aesthetic UI and high conversion product layouts.",
    image: img6,
    tags: ["Shopify", "Liquid", "E-commerce"],
    url: "https://bloomart.in",
    result: "+150% orders",
    year: "2024",
  },
  {
    id: 7,
    title: "Chhavi IFF",
    description: "Filmfare-style awards website with cinematic UI, smooth animations, and engaging sections for films, nominations, and winners.",
    image: img7,
    tags: ["WordPress", "Animations", "UI/UX"],
    url: "https://chhaviiff.com",
    result: "High engagement",
    year: "2024",
  },
];

const trustItems = [
  "150+ Websites Delivered",
  "₹5Cr+ Revenue Generated for Clients",
  "96 Avg PageSpeed Score",
  "20+ Industries Served",
  "2× Avg Conversion Lift",
  "100% Client Satisfaction",
];

/* ─────────────────────── SOURCE DETECTION UTILITY ─────────────────────── */
/**
 * Detects traffic source in priority order:
 * 1. ?utm_source=google  → "google"
 * 2. ?utm_source=facebook → "facebook"
 * 3. ?source=whatsapp    → "whatsapp"
 * 4. document.referrer   → referrer hostname e.g. "instagram.com"
 * 5. current hostname    → e.g. "roasbadhao.com"
 * 6. fallback            → "direct"
 */
function detectSource() {
  try {
    const urlParams = new URLSearchParams(window.location.search);

    // UTM source (Google Ads, Meta Ads, etc.)
    const utmSource = urlParams.get("utm_source");
    if (utmSource) return utmSource.toLowerCase();

    // Custom source param
    const sourceParam = urlParams.get("source");
    if (sourceParam) return sourceParam.toLowerCase();

    // Referrer domain
    if (document.referrer) {
      const referrerHost = new URL(document.referrer).hostname.replace("www.", "");
      if (referrerHost) return referrerHost;
    }

    // Current hostname (which landing page)
    if (window.location.hostname && window.location.hostname !== "localhost") {
      return window.location.hostname.replace("www.", "");
    }

    return "direct";
  } catch {
    return "direct";
  }
}

/* ─────────────────────── STYLES ─────────────────────── */
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800;900&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --g:     #006039;
    --g2:    #008a52;
    --g3:    #00b86e;
    --g4:    #00d47d;
    --gold:  #c9a84c;
    --gold2: #f0c95e;
    --dark:  #010d08;
    --dark2: #031a0f;
    --dark3: #052918;
    --border: rgba(0,180,110,0.18);
  }

  html { scroll-behavior: smooth; }
  body { font-family: 'Inter', sans-serif; background: var(--dark); color: #e8f5ee; overflow-x: hidden; }
  body::before {
    content:''; position:fixed; inset:0; z-index:0; pointer-events:none; opacity:0.025;
    background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size:200px;
  }
  ::-webkit-scrollbar{width:4px;} ::-webkit-scrollbar-track{background:var(--dark);} ::-webkit-scrollbar-thumb{background:var(--g2);border-radius:4px;}

  .text-grad      { background:linear-gradient(135deg,var(--g3) 0%,var(--gold2) 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
  .text-grad-gold { background:linear-gradient(135deg,var(--gold) 0%,var(--gold2) 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
  .text-grad-red  { background:linear-gradient(135deg,#e05555 0%,#f0a040 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }

  .glow-line { width:80px; height:3px; background:linear-gradient(90deg,var(--g3),var(--gold2)); border-radius:99px; box-shadow:0 0 12px var(--g3); }

  .badge {
    display:inline-flex; align-items:center; gap:8px;
    background:rgba(0,96,57,0.2); border:1px solid rgba(0,180,110,0.3);
    backdrop-filter:blur(12px); padding:8px 20px; border-radius:99px;
    font-size:13px; font-weight:600; letter-spacing:0.04em; color:var(--g4);
  }

  .section { padding:100px 24px; }
  .container { max-width:1280px; margin:0 auto; }

  .section-label { font-size:12px; font-weight:700; letter-spacing:0.2em; text-transform:uppercase; color:var(--g3); margin-bottom:16px; }
  .section-title { font-size:clamp(2rem,4vw,3.2rem); font-weight:800; line-height:1.1; letter-spacing:-0.02em; color:#fff; margin-bottom:20px; }
  .section-desc  { color:#8ab09a; font-size:0.95rem; line-height:1.75; }

  /* Hero */
  .hero {
    position:relative; min-height:100vh;
    display:flex; align-items:center; overflow:hidden;
    background:
      radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,140,70,0.18) 0%, transparent 70%),
      radial-gradient(ellipse 60% 80% at 80% 80%, rgba(201,168,76,0.08) 0%, transparent 60%),
      var(--dark);
  }
  .hero-grid {
    position:absolute; inset:0; pointer-events:none;
    background-image:
      linear-gradient(rgba(0,180,110,0.06) 1px, transparent 1px),
      linear-gradient(90deg,rgba(0,180,110,0.06) 1px, transparent 1px);
    background-size:60px 60px;
    mask-image:radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent);
    animation:gridScroll 20s linear infinite;
  }
  @keyframes gridScroll { from{background-position:0 0;} to{background-position:60px 60px;} }

  .orb{position:absolute;border-radius:50%;filter:blur(80px);pointer-events:none;animation:orbFloat 8s ease-in-out infinite;}
  .orb1{width:500px;height:500px;background:radial-gradient(circle,rgba(0,140,70,0.25),transparent 70%);top:-10%;left:-10%;}
  .orb2{width:400px;height:400px;background:radial-gradient(circle,rgba(201,168,76,0.15),transparent 70%);bottom:0;right:-5%;animation-delay:3s;}
  .orb3{width:300px;height:300px;background:radial-gradient(circle,rgba(0,96,57,0.3),transparent 70%);top:40%;left:40%;animation-delay:1.5s;}
  @keyframes orbFloat{0%,100%{transform:translate(0,0) scale(1);}33%{transform:translate(30px,-20px) scale(1.05);}66%{transform:translate(-20px,15px) scale(0.97);}}

  .hero-inner{position:relative;z-index:2;max-width:1280px;padding:30px 48px;width:100%;}
  .hero-grid-layout{display:grid;gap:48px;align-items:center;}
  @media(min-width:900px){.hero-grid-layout{grid-template-columns:1fr 1fr;}}

  .hero h1{
    font-size:clamp(2.8rem,3.5vw,5rem);
    font-weight:900;line-height:1.05;letter-spacing:-0.03em;color:#fff;
    margin:24px 0;
  }
  .hero-sub{font-size:1.1rem;color:#a3c4b0;line-height:1.7;margin-bottom:32px;}

  .trust-row{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:36px;}
  .trust-pill-stat{
    background:rgba(0,96,57,0.15);border:1px solid rgba(0,180,110,0.2);
    backdrop-filter:blur(8px);border-radius:16px;padding:12px 20px;text-align:center;
  }
  .trust-pill-num{
    font-weight:800;font-size:1.4rem;
    background:linear-gradient(135deg,var(--g4),var(--gold2));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;display:block;
  }
  .trust-pill-label{font-size:0.72rem;color:#8ab09a;}

  .btn-primary{
    display:inline-flex;align-items:center;gap:10px;
    background:linear-gradient(135deg,var(--g) 0%,var(--g2) 60%,var(--g3) 100%);
    color:#fff;padding:16px 36px;border-radius:99px;
    font-weight:700;font-size:1rem;
    border:none;cursor:pointer;text-decoration:none;
    box-shadow:0 0 30px rgba(0,140,70,0.4);
    transition:transform 0.2s,box-shadow 0.2s;
  }
  .btn-primary:hover{transform:translateY(-2px) scale(1.03);box-shadow:0 0 50px rgba(0,180,110,0.6);}

  .btn-whatsapp{
    display:inline-flex;align-items:center;gap:10px;
    background:rgba(37,211,102,0.12);border:1.5px solid rgba(37,211,102,0.35);
    color:#25d366;padding:16px 36px;border-radius:99px;
    font-weight:700;font-size:1rem;
    cursor:pointer;text-decoration:none;
    transition:background 0.2s,border-color 0.2s,transform 0.2s;
  }
  .btn-whatsapp:hover{background:rgba(37,211,102,0.2);border-color:rgba(37,211,102,0.6);transform:translateY(-2px);}

  .form-card{
    background:rgba(0,30,15,0.7);
    border:1px solid rgba(0,180,110,0.22);
    backdrop-filter:blur(24px);
    border-radius:28px;padding:40px 36px;
    box-shadow:0 32px 80px rgba(0,0,0,0.4),0 0 0 1px rgba(0,180,110,0.08);
  }
  .form-title{font-weight:800;font-size:1.7rem;margin-bottom:6px;}
  .form-sub{color:#8ab09a;font-size:0.88rem;margin-bottom:28px;}
  .form-group{margin-bottom:16px;}
  .form-label{display:block;font-size:0.8rem;font-weight:600;color:#a3c4b0;margin-bottom:6px;letter-spacing:0.04em;}
  .form-input,.form-select{
    width:100%;background:rgba(0,96,57,0.08);
    border:1px solid rgba(0,180,110,0.18);
    border-radius:14px;padding:13px 16px;
    color:#e8f5ee;font-size:0.92rem;
    outline:none;transition:border-color 0.2s,box-shadow 0.2s;appearance:none;
  }
  .form-input:focus,.form-select:focus{border-color:var(--g3);box-shadow:0 0 0 3px rgba(0,180,110,0.12);}
  .form-input::placeholder{color:rgba(138,176,154,0.5);}
  .form-select option{background:#031a0f;color:#e8f5ee;}
  .form-row{display:grid;gap:16px;}
  @media(min-width:500px){.form-row{grid-template-columns:1fr 1fr;}}
  .btn-form-submit{
    width:100%;margin-top:8px;
    background:linear-gradient(135deg,var(--g) 0%,var(--g2) 60%,var(--g3) 100%);
    color:#fff;padding:16px;border-radius:14px;
    font-weight:800;font-size:1.05rem;
    border:none;cursor:pointer;
    box-shadow:0 0 30px rgba(0,140,70,0.4);
    transition:transform 0.2s,box-shadow 0.2s,opacity 0.2s;
  }
  .btn-form-submit:hover:not(:disabled){transform:translateY(-2px) scale(1.01);box-shadow:0 0 50px rgba(0,180,110,0.5);}
  .btn-form-submit:disabled{opacity:0.7;cursor:not-allowed;}
  .form-privacy{font-size:0.75rem;color:rgba(163,196,176,0.5);text-align:center;margin-top:12px;}
  .form-error{
    background:rgba(220,60,60,0.1);border:1px solid rgba(220,60,60,0.25);
    border-radius:12px;padding:12px 16px;margin-bottom:16px;
    color:#f08080;font-size:0.85rem;line-height:1.5;
  }

  .glass-card{
    background:rgba(0,96,57,0.07);border:1px solid var(--border);border-radius:28px;
    transition:transform 0.3s,border-color 0.3s,box-shadow 0.3s;
  }
  .glass-card:hover{transform:translateY(-6px);border-color:rgba(0,212,125,0.35);box-shadow:0 20px 60px rgba(0,96,57,0.25);}

  .prob-card{
    background:rgba(180,30,30,0.06);border:1px solid rgba(220,60,60,0.15);
    border-radius:24px;padding:32px 24px;
    transition:transform 0.3s,border-color 0.3s;
  }
  .prob-card:hover{transform:translateY(-4px);border-color:rgba(220,60,60,0.35);}

  .service-card{
    background:rgba(0,96,57,0.07);border:1px solid var(--border);
    border-radius:24px;padding:28px 24px;
    display:flex;align-items:flex-start;gap:18px;
    transition:transform 0.3s,border-color 0.3s,box-shadow 0.3s;
  }
  .service-card:hover{transform:translateY(-5px);border-color:rgba(0,212,125,0.4);box-shadow:0 16px 40px rgba(0,96,57,0.25);}
  .service-icon{
    width:56px;height:56px;flex-shrink:0;border-radius:16px;
    background:linear-gradient(135deg,var(--g),var(--g2));
    display:flex;align-items:center;justify-content:center;
    color:#fff;box-shadow:0 0 20px rgba(0,140,70,0.35);
    transition:transform 0.3s;
  }
  .service-card:hover .service-icon{transform:scale(1.1) rotate(-4deg);}

  .result-card{
    background:rgba(0,96,57,0.07);border:1px solid var(--border);
    border-radius:28px;padding:48px 28px;text-align:center;
    transition:transform 0.35s cubic-bezier(.22,.68,0,1.2),border-color 0.3s,box-shadow 0.3s;
  }
  .result-card:hover{transform:translateY(-8px) scale(1.03);border-color:rgba(0,212,125,0.4);box-shadow:0 24px 60px rgba(0,96,57,0.3);}
  .result-val{
    font-weight:900;
    font-size:clamp(3rem,6vw,4.5rem);line-height:1;
    background:linear-gradient(135deg,var(--g4),var(--gold2));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
    display:block;margin-bottom:8px;
  }

  .ind-chip{
    background:rgba(0,96,57,0.07);border:1px solid var(--border);
    border-radius:20px;padding:28px 20px;text-align:center;
    transition:transform 0.35s cubic-bezier(.22,.68,0,1.4),border-color 0.3s,box-shadow 0.3s;
  }
  .ind-chip:hover{transform:translateY(-6px) scale(1.06);border-color:rgba(0,212,125,0.4);box-shadow:0 20px 50px rgba(0,96,57,0.3);}
  .ind-chip-icon{font-size:2.8rem;display:block;margin-bottom:12px;transition:transform 0.3s;}
  .ind-chip:hover .ind-chip-icon{transform:scale(1.2);}

  .proc-card{
    position:relative;overflow:hidden;
    background:rgba(0,96,57,0.07);border:1px solid var(--border);
    border-radius:28px;padding:36px 28px;
    transition:transform 0.35s,border-color 0.3s,box-shadow 0.3s;
  }
  .proc-card:hover{transform:translateY(-6px);border-color:rgba(0,212,125,0.4);box-shadow:0 20px 50px rgba(0,96,57,0.2);}
  .proc-num{font-weight:900;font-size:5rem;color:rgba(0,180,110,0.1);line-height:1;margin-bottom:12px;transition:color 0.3s;}
  .proc-card:hover .proc-num{color:rgba(0,180,110,0.2);}

  .icon-wrap{
    width:72px;height:72px;border-radius:20px;
    background:linear-gradient(135deg,var(--g),var(--g2));
    display:flex;align-items:center;justify-content:center;
    color:#fff;margin-bottom:20px;
    box-shadow:0 0 24px rgba(0,140,70,0.35);
  }

  .grid-2{display:grid;gap:24px;} @media(min-width:900px){.grid-2{grid-template-columns:repeat(2,1fr);}}
  .grid-3{display:grid;gap:24px;} @media(min-width:600px){.grid-3{grid-template-columns:repeat(2,1fr);}} @media(min-width:900px){.grid-3{grid-template-columns:repeat(3,1fr);}}
  .grid-4{display:grid;gap:24px;} @media(min-width:600px){.grid-4{grid-template-columns:repeat(2,1fr);}} @media(min-width:900px){.grid-4{grid-template-columns:repeat(4,1fr);}}
  .grid-5{display:grid;gap:20px;} @media(min-width:600px){.grid-5{grid-template-columns:repeat(2,1fr);}} @media(min-width:900px){.grid-5{grid-template-columns:repeat(3,1fr);}} @media(min-width:1100px){.grid-5{grid-template-columns:repeat(4,1fr);}}
  .grid-6{display:grid;gap:20px;} @media(min-width:600px){.grid-6{grid-template-columns:repeat(2,1fr);}} @media(min-width:900px){.grid-6{grid-template-columns:repeat(3,1fr);}} @media(min-width:1100px){.grid-6{grid-template-columns:repeat(6,1fr);}}

  .guarantee-block{
    background:rgba(0,96,57,0.08);border:1px solid rgba(0,180,110,0.2);
    border-radius:28px;padding:64px 48px;text-align:center;
  }
  .guarantee-pill{
    background:rgba(0,96,57,0.12);border:1px solid rgba(0,180,110,0.2);
    border-radius:99px;padding:10px 24px;
    display:inline-flex;align-items:center;gap:8px;
    font-size:0.88rem;font-weight:600;color:#b0d4be;
  }

  .testimonial-card{
    background:rgba(0,96,57,0.07);border:1px solid var(--border);
    border-radius:28px;padding:32px 28px;
    transition:transform 0.3s,border-color 0.3s;
  }
  .testimonial-card:hover{transform:translateY(-5px);border-color:rgba(0,212,125,0.3);}
  .stars{display:flex;gap:4px;margin-bottom:16px;color:var(--gold2);}

  .founder-block{background:rgba(0,96,57,0.08);border:1px solid var(--border);border-radius:28px;padding:64px 48px;text-align:center;}
  .founder-avatar{
    width:96px;height:96px;border-radius:50%;
    background:linear-gradient(135deg,var(--g),var(--g2));
    display:flex;align-items:center;justify-content:center;
    font-weight:900;font-size:2rem;color:#fff;
    margin:0 auto 24px;
    box-shadow:0 0 40px rgba(0,140,70,0.45);
    border:3px solid rgba(0,180,110,0.3);
  }

  .faq-item{background:rgba(0,96,57,0.07);border:1px solid var(--border);border-radius:20px;overflow:hidden;margin-bottom:12px;transition:border-color 0.3s;}
  .faq-item.open{border-color:rgba(0,212,125,0.35);}
  .faq-btn{width:100%;padding:22px 28px;display:flex;justify-content:space-between;align-items:center;background:none;border:none;cursor:pointer;text-align:left;transition:background 0.2s;}
  .faq-btn:hover{background:rgba(0,96,57,0.08);}
  .faq-q{font-weight:700;font-size:1rem;color:#fff;padding-right:16px;}
  .faq-chevron{color:var(--g3);flex-shrink:0;transition:transform 0.3s;}
  .faq-chevron.open{transform:rotate(180deg);}
  .faq-answer{padding:0 28px 22px;color:#8ab09a;font-size:0.92rem;line-height:1.7;}

  .cta-section{
    padding:100px 24px;text-align:center;position:relative;overflow:hidden;
    background:linear-gradient(135deg,#003520 0%,#005030 40%,#003a22 100%);
  }
  .cta-section::before{
    content:'';position:absolute;inset:0;
    background-image:radial-gradient(circle at 2px 2px,rgba(0,180,110,0.12) 1px,transparent 0);
    background-size:40px 40px;
  }

  .divider{height:1px;background:linear-gradient(90deg,transparent,rgba(0,180,110,0.2),rgba(201,168,76,0.15),rgba(0,180,110,0.2),transparent);}

  .reveal{opacity:0;transform:translateY(40px);transition:opacity 0.7s ease,transform 0.7s ease;}
  .reveal.visible{opacity:1;transform:translateY(0);}
  .reveal-delay-1{transition-delay:0.1s;} .reveal-delay-2{transition-delay:0.2s;}
  .reveal-delay-3{transition-delay:0.3s;} .reveal-delay-4{transition-delay:0.4s;}
  .stagger>*:nth-child(1){transition-delay:0.05s;} .stagger>*:nth-child(2){transition-delay:0.15s;}
  .stagger>*:nth-child(3){transition-delay:0.25s;} .stagger>*:nth-child(4){transition-delay:0.35s;}
  .stagger>*:nth-child(5){transition-delay:0.45s;} .stagger>*:nth-child(6){transition-delay:0.55s;}

  .cursor-glow{position:fixed;width:400px;height:400px;background:radial-gradient(circle,rgba(0,140,70,0.06),transparent 70%);border-radius:50%;pointer-events:none;z-index:9999;transform:translate(-50%,-50%);transition:left 0.1s ease,top 0.1s ease;}

  /* ── Portfolio ── */
  @keyframes marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  @keyframes livePulse {
    0%,100% { box-shadow: 0 0 6px #00d47d; opacity: 1; }
    50%      { box-shadow: 0 0 14px #00d47d; opacity: 0.6; }
  }

  .pf-card {
    position: relative;
    border-radius: 20px;
    overflow: hidden;
    border: 1.5px solid rgba(0,180,110,0.15);
    transition: border-color 0.4s ease, box-shadow 0.4s ease, transform 0.4s cubic-bezier(0.22,1,0.36,1);
    background: rgba(3,26,15,0.85);
  }
  .pf-card:hover {
    border-color: rgba(0,212,125,0.55);
    box-shadow: 0 0 40px rgba(0,140,70,0.28), inset 0 0 20px rgba(0,180,110,0.04);
    transform: translateY(-6px);
  }
  .pf-img-wrap { position: relative; height: 220px; overflow: hidden; }
  .pf-img {
    width: 100%; height: 100%; object-fit: cover;
    transition: transform 0.7s cubic-bezier(0.22,1,0.36,1);
  }
  .pf-card:hover .pf-img { transform: scale(1.08); }
  .pf-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to bottom, rgba(1,13,8,0) 40%, rgba(1,13,8,0.75) 100%);
    transition: background 0.4s ease;
  }
  .pf-card:hover .pf-overlay {
    background: linear-gradient(to bottom, rgba(1,13,8,0.15) 0%, rgba(1,13,8,0.88) 100%);
  }
  .pf-result-badge {
    position: absolute; top: 12px; right: 12px;
    padding: 4px 12px; border-radius: 99px;
    background: rgba(0,212,125,0.18); border: 1px solid rgba(0,212,125,0.4);
    color: #00d47d; font-size: 11px; font-weight: 700;
    backdrop-filter: blur(8px);
    opacity: 0; transform: translateY(-8px);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }
  .pf-card:hover .pf-result-badge { opacity: 1; transform: translateY(0); }
  .pf-year-badge {
    position: absolute; top: 12px; left: 12px;
    padding: 4px 12px; border-radius: 99px;
    background: rgba(1,13,8,0.6); border: 1px solid rgba(255,255,255,0.1);
    color: rgba(255,255,255,0.5); font-size: 11px; font-weight: 600;
    backdrop-filter: blur(8px);
  }
  .pf-cta-btn {
    position: absolute; bottom: 14px; left: 50%; transform: translateX(-50%) translateY(12px);
    display: inline-flex; align-items: center; gap: 6px;
    padding: 9px 20px; border-radius: 99px;
    background: linear-gradient(135deg,#006039,#00b86e);
    color: #fff; font-size: 13px; font-weight: 700;
    white-space: nowrap; text-decoration: none;
    box-shadow: 0 0 24px rgba(0,140,70,0.5);
    opacity: 0; pointer-events: none;
    transition: opacity 0.35s ease 0.05s, transform 0.35s ease 0.05s;
  }
  .pf-card:hover .pf-cta-btn { opacity: 1; pointer-events: auto; transform: translateX(-50%) translateY(0); }
  .pf-body { padding: 20px 20px 22px; }
  .pf-tag {
    display: inline-block; font-size: 10px; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.16em;
    padding: 3px 10px; border-radius: 6px; margin-bottom: 10px;
    background: rgba(0,96,57,0.2); border: 1px solid rgba(0,180,110,0.25); color: #00d47d;
  }
  .pf-title { font-weight: 800; font-size: 1.1rem; color: #fff; margin-bottom: 8px; line-height: 1.3; }
  .pf-desc { font-size: 0.85rem; color: #6a9a7e; line-height: 1.65; margin-bottom: 14px; }
  .pf-tech-wrap { display: flex; flex-wrap: wrap; gap: 6px; }
  .pf-tech {
    font-size: 10px; font-weight: 600; padding: 4px 10px; border-radius: 6px;
    background: rgba(0,180,110,0.07); border: 1px solid rgba(0,180,110,0.15); color: #8ab09a;
  }

  .pf-grid {
    display: grid; gap: 24px;
    grid-template-columns: 1fr;
  }
  @media(min-width:640px)  { .pf-grid { grid-template-columns: repeat(2, 1fr); } }
  @media(min-width:1024px) { .pf-grid { grid-template-columns: repeat(3, 1fr); } }

  .marquee-wrap {
    position: relative; overflow: hidden; padding: 14px 0; margin: 48px 0;
    border-top: 1px solid rgba(0,180,110,0.12);
    border-bottom: 1px solid rgba(0,180,110,0.12);
  }
  .marquee-track {
    display: flex; gap: 48px; white-space: nowrap; width: max-content;
    animation: marquee 30s linear infinite;
  }
  .marquee-item {
    font-size: 13px; font-weight: 600; color: #6a9a7e;
    display: flex; align-items: center; gap: 10px;
  }
  .marquee-dot {
    display: inline-block; width: 6px; height: 6px; border-radius: 50%;
    background: #00d47d; box-shadow: 0 0 6px #00d47d;
    animation: livePulse 2s ease infinite;
  }
  .marquee-fade-l { position:absolute; inset-y:0; left:0; width:80px; background:linear-gradient(to right,#010d08,transparent); pointer-events:none; }
  .marquee-fade-r { position:absolute; inset-y:0; right:0; width:80px; background:linear-gradient(to left,#010d08,transparent); pointer-events:none; }

.founder-image{
height: 100%;
    width: 100%;
    border-radius: 50%;
}
  `;

/* ─────────────────────── HOOKS ─────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useCursorGlow() {
  useEffect(() => {
    const cursor = document.getElementById("cursor-glow");
    if (!cursor) return;
    const move = (e) => { cursor.style.left = e.clientX + "px"; cursor.style.top = e.clientY + "px"; };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
}

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ─────────────────────── LEAD FORM ─────────────────────── */
function LeadForm({ compact = false }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    business_type: "",
    city: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // ── Detect source automatically ──
    const source = detectSource();

    const payload = {
      name:          formData.name.trim(),
      phone:         formData.phone.trim(),
      business_type: formData.business_type,
      city:          formData.city.trim(),
      source,                               // ← sent to API → saved in DB
    };

    try {
      const res = await fetch("https://roasbadhao.com/api/lead.php", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        setError(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  /* ── Success screen ── */
  if (submitted) return (
    <div style={{ textAlign: "center", padding: "40px 20px" }}>
      <div style={{ fontSize: "3.5rem", marginBottom: 16 }}>🎉</div>
      <h3 style={{ fontWeight: 800, fontSize: "1.5rem", color: "#fff", marginBottom: 12 }}>
        Request Received!
      </h3>
      <p style={{ color: "#8ab09a", fontSize: "0.95rem" }}>
        We'll contact you within 24 hours to discuss your website project.
      </p>
    </div>
  );

  return (
    <>
      <h3 className="form-title text-grad" style={{ fontSize: compact ? "1.4rem" : "1.7rem" }}>
        {compact ? "Get Your Free Consultation" : "Let's Build Your Website"}
      </h3>
      <p className="form-sub">
        {compact
          ? "We'll get back to you within 24 hours"
          : "Fill the form and we'll discuss your website requirements"}
      </p>

      {/* Error banner */}
      {error && <div className="form-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        {/* Row 1 — Name + Phone */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              className="form-input"
              type="text"
              name="name"
              placeholder="Your full name"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Phone *</label>
            <input
              className="form-input"
              type="tel"
              name="phone"
              placeholder="+91 XXXXX XXXXX"
              required
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Row 2 — Business Type + City */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Business Type *</label>
            <select
              className="form-select"
              name="business_type"
              required
              value={formData.business_type}
              onChange={handleChange}
            >
              <option value="">Select type</option>
              <option value="real-estate">Real Estate</option>
              <option value="healthcare">Healthcare</option>
              <option value="d2c">D2C Brand</option>
              <option value="ecommerce">E-commerce</option>
              <option value="education">Education</option>
              <option value="startup">Startup</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">City *</label>
            <input
              className="form-input"
              type="text"
              name="city"
              placeholder="Your city"
              required
              value={formData.city}
              onChange={handleChange}
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn-form-submit"
          disabled={loading}
        >
          {loading ? "Submitting..." : "Get Free Consultation →"}
        </button>

        <p className="form-privacy">🔒 We respect your privacy. No spam, guaranteed.</p>
      </form>
    </>
  );
}

/* ─────────────────────── FAQ ─────────────────────── */
function FaqSection() {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ maxWidth: 780, margin: "0 auto" }}>
      {faqs.map((faq, i) => (
        <div key={i} className={`faq-item ${open === i ? "open" : ""}`}>
          <button className="faq-btn" onClick={() => setOpen(open === i ? null : i)}>
            <span className="faq-q">{faq.question}</span>
            <ChevronDown className={`faq-chevron ${open === i ? "open" : ""}`} style={{ width: 22, height: 22 }} />
          </button>
          {open === i && <div className="faq-answer">{faq.answer}</div>}
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────── PORTFOLIO CARD ─────────────────────── */
function PortfolioCard({ project, index, visible }) {
  return (
    <div
      className="pf-card"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(36px) scale(0.97)",
        transition: `opacity 0.6s ease ${index * 90}ms, transform 0.6s cubic-bezier(0.22,1,0.36,1) ${index * 90}ms`,
      }}
    >
      <div className="pf-img-wrap">
        <img src={project.image} alt={project.title} className="pf-img" loading="lazy" />
        <div className="pf-overlay" />
        <span className="pf-result-badge">{project.result}</span>
        <span className="pf-year-badge">{project.year}</span>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="pf-cta-btn"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
            <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
          View Live Site
        </a>
      </div>
      <div className="pf-body">
        <span className="pf-tag">Web</span>
        <h3 className="pf-title">{project.title}</h3>
        <p className="pf-desc">{project.description}</p>
        <div className="pf-tech-wrap">
          {project.tags.map((tag) => (
            <span key={tag} className="pf-tech">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────── PORTFOLIO SECTION ─────────────────────── */
function PortfolioSection() {
  const [headerRef, headerVisible] = useInView(0.2);
  const [gridRef, gridVisible]     = useInView(0.05);

  return (
    <section
      id="portfolio"
      style={{
        padding: "100px 24px",
        background: "var(--dark)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{
        position: "absolute", top: "-8%", left: "50%", transform: "translateX(-50%)",
        width: "700px", height: "380px",
        background: "radial-gradient(ellipse, rgba(0,140,70,0.1) 0%, transparent 70%)",
        pointerEvents: "none", filter: "blur(40px)",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div
          ref={headerRef}
          style={{
            textAlign: "center", marginBottom: 16,
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            marginBottom: 20, padding: "8px 20px", borderRadius: 99,
            background: "rgba(0,96,57,0.15)", border: "1px solid rgba(0,180,110,0.25)",
            color: "#00d47d", fontSize: 12, fontWeight: 700,
            letterSpacing: "0.18em", textTransform: "uppercase",
          }}>
            <span style={{
              display: "inline-block", width: 8, height: 8, borderRadius: "50%",
              background: "#00d47d", boxShadow: "0 0 8px #00d47d",
              animation: "livePulse 2s ease infinite",
            }} />
            Selected Work
          </div>

          <h2 style={{
            fontSize: "clamp(2.2rem,4.5vw,3.8rem)",
            fontWeight: 900, letterSpacing: "-0.03em",
            color: "#fff", lineHeight: 1.1, marginBottom: 16,
          }}>
            Work That{" "}
            <span style={{
              background: "linear-gradient(135deg,#00b86e 0%,#f0c95e 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>
              Wins Clients
            </span>
          </h2>
          <p style={{ color: "#6a9a7e", fontSize: "0.97rem", lineHeight: 1.75, maxWidth: 520, margin: "0 auto" }}>
            Every project is obsessed over — from pixel-perfect design to sub-second load times and measurable business results.
          </p>
        </div>

        {/* Trust Marquee */}
        <div style={{ opacity: headerVisible ? 1 : 0, transition: "opacity 0.7s ease 0.25s" }}>
          <div className="marquee-wrap">
            <div className="marquee-track">
              {[...trustItems, ...trustItems].map((item, i) => (
                <span key={i} className="marquee-item">
                  <span className="marquee-dot" />
                  {item}
                </span>
              ))}
            </div>
            <div className="marquee-fade-l" />
            <div className="marquee-fade-r" />
          </div>
        </div>

        {/* Grid */}
        <div ref={gridRef} className="pf-grid">
          {portfolioProjects.map((project, i) => (
            <PortfolioCard key={project.id} project={project} index={i} visible={gridVisible} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{
          textAlign: "center", marginTop: 72,
          opacity: gridVisible ? 1 : 0,
          transform: gridVisible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.7s ease 0.5s, transform 0.7s ease 0.5s",
        }}>
          <div style={{
            display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 12,
            marginBottom: 40, padding: "28px 36px", borderRadius: 20,
            background: "rgba(0,30,15,0.6)", border: "1px solid rgba(0,180,110,0.15)",
            backdropFilter: "blur(12px)", maxWidth: 500,
          }}>
            <div style={{ display: "flex", gap: 4 }}>
              {[1,2,3,4,5].map(s => (
                <Star key={s} style={{ width: 15, height: 15, fill: "#f0c95e", color: "#f0c95e" }} />
              ))}
            </div>
            <p style={{ color: "#a3c4b0", fontSize: "0.88rem", lineHeight: 1.7, fontStyle: "italic" }}>
              "They delivered a website that tripled our inbound leads in 60 days. Worth every rupee."
            </p>
            <div>
              <span style={{ fontWeight: 700, color: "#e8f5ee", fontSize: "0.88rem" }}>Rohan Kapoor</span>
              <span style={{ color: "#4a7a5e", fontSize: "0.78rem", marginLeft: 8 }}>CEO, UrbanNest Realty</span>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 14 }}>
            <a href="#consult-form" className="btn-primary">
              <span>Start Your Project</span>
              <ArrowRight style={{ width: 18, height: 18 }} />
            </a>
            <a href="https://wa.me/919911689427" target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <MessageCircle style={{ width: 18, height: 18 }} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── MAIN APP ─────────────────────── */
export default function App() {
  useReveal();
  useCursorGlow();

  return (
    <>
      <style>{globalCSS}</style>
      <div id="cursor-glow" className="cursor-glow" />
      <div style={{ position: "relative", zIndex: 1 }}>

        {/* ── HERO ── */}
        <section className="hero">
          <div className="hero-grid" />
          <div className="orb orb1" /><div className="orb orb2" /><div className="orb orb3" />

          <div className="hero-inner">
            <div className="hero-grid-layout">
              <div>
                <div className="badge reveal">
                  <Palette style={{ width: 16, height: 16 }} />
                  Website Design Experts
                </div>

                <h1 className="reveal reveal-delay-1">
                  We Build <span className="text-grad">High-Converting</span><br />
                  Websites That Actually<br />
                  <span className="text-grad-gold">Grow Your Business</span>
                </h1>

                <p className="hero-sub reveal reveal-delay-2">
                  No templates. No bloated code. Just <strong style={{ color: "var(--g4)" }}>custom-designed, mobile-first websites</strong> that load instantly, rank on Google, and turn visitors into paying customers.
                </p>

                <div className="trust-row reveal reveal-delay-2">
                  {[
                    { num: "150+", label: "Websites Launched" },
                    { num: "2x",   label: "Avg. Conversion Lift" },
                    { num: "96",   label: "Avg. PageSpeed Score" },
                  ].map((t, i) => (
                    <div key={i} className="trust-pill-stat">
                      <span className="trust-pill-num">{t.num}</span>
                      <span className="trust-pill-label">{t.label}</span>
                    </div>
                  ))}
                </div>

                <div className="reveal reveal-delay-3" style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                  <a href="#consult-form" className="btn-primary">
                    <span>Get Free Consultation</span>
                    <ArrowRight style={{ width: 18, height: 18 }} />
                  </a>
                  <a href="https://wa.me/919911689427" target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                    <MessageCircle style={{ width: 18, height: 18 }} />
                    WhatsApp Us
                  </a>
                </div>

                <div className="reveal reveal-delay-4" style={{ marginTop: 28, display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ display: "flex" }}>
                    {[1,2,3,4,5].map(i => <Star key={i} style={{ width: 18, height: 18, color: "#f0c95e", fill: "#f0c95e" }} />)}
                  </div>
                  <span style={{ color: "#8ab09a", fontSize: "0.85rem" }}>Trusted by 100+ businesses</span>
                </div>
              </div>

              <div className="form-card reveal reveal-delay-2">
                <LeadForm compact={false} />
              </div>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── SERVICES ── */}
        <section className="section" style={{ background: "var(--dark2)" }}>
          <div className="container">
            <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 64px" }}>
              <p className="section-label reveal">What We Build</p>
              <div className="glow-line reveal" style={{ margin: "0 auto 24px" }} />
              <h2 className="section-title reveal">Website Design <span className="text-grad">Services</span></h2>
              <p className="section-desc reveal">Custom-coded, conversion-focused websites for every need</p>
            </div>
            <div className="grid-2 stagger">
              {designServices.map((s, i) => (
                <div key={i} className="service-card reveal">
                  <div className="service-icon">{s.icon}</div>
                  <div>
                    <h3 style={{ fontWeight: 700, fontSize: "1.15rem", color: "#fff", marginBottom: 8 }}>{s.title}</h3>
                    <p style={{ color: "#8ab09a", fontSize: "0.9rem", lineHeight: 1.65 }}>{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── PROBLEMS ── */}
        <section className="section" style={{ background: "var(--dark)" }}>
          <div className="container">
            <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 60px" }}>
              <h2 className="section-title reveal">
                Is Your Current Website<br />
                <span className="text-grad-red">Hurting Your Business?</span>
              </h2>
              <p className="section-desc reveal">Common problems we fix for clients who come to us</p>
            </div>
            <div className="grid-3 stagger">
              {problems.map((p, i) => (
                <div key={i} className="prob-card reveal">
                  <div style={{ fontSize: "2.5rem", marginBottom: 16 }}>{p.icon}</div>
                  <h3 style={{ fontWeight: 700, fontSize: "1.05rem", color: "#fff", marginBottom: 8 }}>{p.title}</h3>
                  <p style={{ color: "#8a9a93", fontSize: "0.88rem", lineHeight: 1.6 }}>{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── SOLUTIONS ── */}
        <section className="section" style={{ background: "var(--dark2)" }}>
          <div className="container">
            <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 64px" }}>
              <p className="section-label reveal">Our Approach</p>
              <div className="glow-line reveal" style={{ margin: "0 auto 24px" }} />
              <h2 className="section-title reveal">How We Build <span className="text-grad">Websites That Work</span></h2>
            </div>
            <div className="grid-2 stagger">
              {solutions.map((s, i) => (
                <div key={i} className="glass-card reveal" style={{ padding: "36px 32px" }}>
                  <div className="icon-wrap">{s.icon}</div>
                  <h3 style={{ fontWeight: 700, fontSize: "1.3rem", color: "#fff", marginBottom: 12 }}>{s.title}</h3>
                  <p style={{ color: "#8ab09a", fontSize: "0.9rem", lineHeight: 1.65 }}>{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── RESULTS ── */}
        <section className="section" style={{ background: "var(--dark)" }}>
          <div className="container">
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 64px" }}>
              <p className="section-label reveal">Results That Matter</p>
              <div className="glow-line reveal" style={{ margin: "0 auto 24px" }} />
              <h2 className="section-title reveal">Real <span className="text-grad">Website Results</span></h2>
            </div>
            <div className="grid-3 stagger">
              {results.map((r, i) => (
                <div key={i} className="result-card reveal">
                  <span className="result-val">{r.value}</span>
                  <p style={{ fontWeight: 700, fontSize: "1.1rem", color: "#fff", marginBottom: 4 }}>{r.label}</p>
                  <p style={{ fontSize: "0.8rem", color: "#8ab09a" }}>{r.metric}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── GUARANTEES ── */}
        <section className="section" style={{ background: "var(--dark2)" }}>
          <div className="container">
            <div className="guarantee-block reveal">
              <div className="icon-wrap" style={{ margin: "0 auto 24px" }}>
                <Award style={{ width: 32, height: 32 }} />
              </div>
              <h2 className="section-title" style={{ marginBottom: 16 }}>
                What We <span className="text-grad">Guarantee</span>
              </h2>
              <p style={{ color: "#a3c4b0", fontSize: "1.05rem", maxWidth: 600, margin: "0 auto 32px", lineHeight: 1.7 }}>
                Every website we build comes with these promises — because we don't just design, we deliver results.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", maxWidth: 800, margin: "0 auto" }}>
                {guarantees.map((g, i) => (
                  <div key={i} className="guarantee-pill">
                    <CheckCircle2 style={{ width: 16, height: 16, color: "var(--g3)" }} />
                    {g.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── PORTFOLIO ── */}
        <PortfolioSection />

        <div className="divider" />

        {/* ── INDUSTRIES ── */}
        <section className="section" style={{ background: "var(--dark)" }}>
          <div className="container">
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 64px" }}>
              <p className="section-label reveal">Who We Serve</p>
              <div className="glow-line reveal" style={{ margin: "0 auto 24px" }} />
              <h2 className="section-title reveal">Industries <span className="text-grad">We Work With</span></h2>
            </div>
            <div className="grid-6 stagger">
              {industries.map((ind, i) => (
                <div key={i} className="ind-chip reveal">
                  <span className="ind-chip-icon">{ind.icon}</span>
                  <p style={{ fontWeight: 700, fontSize: "0.88rem", color: "#e8f5ee" }}>{ind.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── PROCESS ── */}
        <section className="section" style={{ background: "var(--dark2)" }}>
          <div className="container">
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 64px" }}>
              <p className="section-label reveal">How We Work</p>
              <div className="glow-line reveal" style={{ margin: "0 auto 24px" }} />
              <h2 className="section-title reveal">Our <span className="text-grad">4-Step Process</span></h2>
            </div>
            <div className="grid-4 stagger">
              {process.map((step, i) => (
                <div key={i} className="proc-card reveal">
                  <div className="proc-num">{step.number}</div>
                  <div className="icon-wrap" style={{ marginBottom: 16 }}>{step.icon}</div>
                  <h3 style={{ fontWeight: 700, fontSize: "1.15rem", color: "#fff", marginBottom: 10 }}>{step.title}</h3>
                  <p style={{ color: "#8ab09a", fontSize: "0.88rem", lineHeight: 1.65 }}>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── TESTIMONIALS ── */}
        <section className="section" style={{ background: "var(--dark)" }}>
          <div className="container">
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 64px" }}>
              <p className="section-label reveal">Client Love</p>
              <div className="glow-line reveal" style={{ margin: "0 auto 24px" }} />
              <h2 className="section-title reveal">What Our <span className="text-grad">Clients Say</span></h2>
            </div>
            <div className="grid-3 stagger">
              {testimonials.map((t, i) => (
                <div key={i} className="testimonial-card reveal">
                  <div className="stars">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} style={{ width: 18, height: 18, fill: "var(--gold2)", color: "var(--gold2)" }} />)}
                  </div>
                  <p style={{ color: "#d0e6da", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: 20 }}>"{t.text}"</p>
                  <div>
                    <p style={{ fontWeight: 700, color: "#fff", marginBottom: 2 }}>{t.name}</p>
                    <p style={{ fontSize: "0.8rem", color: "#8ab09a" }}>{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── BOTTOM FORM ── */}
        <section id="consult-form" className="section" style={{ background: "var(--dark2)" }}>
          <div className="container" style={{ maxWidth: 860 }}>
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }}>
              <p className="section-label reveal">Start Your Project</p>
              <div className="glow-line reveal" style={{ margin: "0 auto 24px" }} />
              <h2 className="section-title reveal">Ready to Build Your <span className="text-grad">Dream Website?</span></h2>
            </div>
            <div className="form-card reveal">
              <LeadForm compact={true} />
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── FOUNDER ── */}
        <section className="section" style={{ background: "var(--dark)" }}>
          <div className="container">
            <div className="founder-block reveal">
              <div className="founder-avatar">
                <img src={Raushan} alt="" className="founder-image"/>
              </div>
              <h2 className="section-title" style={{ marginBottom: 16 }}>
                Founded by <span className="text-grad">Raushan Saxena</span>
              </h2>
              <p style={{ color: "#a3c4b0", fontSize: "1.05rem", lineHeight: 1.75, maxWidth: 680, margin: "0 auto" }}>
                With 7+ years of experience in web design and development, Raushan has helped 150+ businesses establish a powerful online presence. His philosophy: beautiful design must be backed by performance and conversions.
              </p>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── FAQ ── */}
        <section className="section" style={{ background: "var(--dark2)" }}>
          <div className="container">
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 64px" }}>
              <p className="section-label reveal">FAQ</p>
              <div className="glow-line reveal" style={{ margin: "0 auto 24px" }} />
              <h2 className="section-title reveal">Frequently Asked <span className="text-grad">Questions</span></h2>
            </div>
            <div className="reveal"><FaqSection /></div>
          </div>
        </section>

        {/* ── FINAL CTA ── */}
        <div className="cta-section">
          <div className="orb orb1" style={{ left: "-15%", top: "-20%", opacity: 0.4 }} />
          <div className="orb orb2" style={{ right: "-15%", bottom: "-20%", opacity: 0.4 }} />
          <div style={{ position: "relative", zIndex: 2, maxWidth: 800, margin: "0 auto" }}>
            <div className="glow-line reveal" style={{ margin: "0 auto 28px" }} />
            <h2 className="section-title reveal" style={{ textAlign: "center", fontSize: "clamp(2rem,4vw,3.2rem)" }}>
              Let's Build Something<br />
              <span className="text-grad-gold">Beautiful & Profitable</span>
            </h2>
            <p className="reveal" style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.05rem", textAlign: "center", marginBottom: 48, lineHeight: 1.7 }}>
              Your website is your 24/7 salesperson. Make it count.
            </p>
            <div className="reveal" style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 16 }}>
              <a href="#consult-form" className="btn-primary" style={{ fontSize: "1.05rem", padding: "16px 40px" }}>
                <span>Start Your Project</span>
                <ArrowRight style={{ width: 20, height: 20 }} />
              </a>
              <a href="https://wa.me/919911689427" target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ fontSize: "1rem", padding: "16px 32px" }}>
                <MessageCircle style={{ width: 18, height: 18 }} />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}