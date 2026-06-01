"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

// Predefined mock products with high-fashion specs and images
const PRODUCTS = [
  {
    id: "stiletto",
    name: "Midnight Azure Stiletto",
    price: "₹4,999",
    category: "Party Wear",
    image: "/images/sleek_stiletto.png",
    accentColor: "#00E5FF",
    desc: "A futuristic digital-age silhouette combined with sleek runway height. Engineered with metallic strapping details and custom-molded comfort heels.",
    specs: {
      heel: "4 inches (100mm) custom stiletto heel",
      upper: "Ethically sourced premium microfiber patent leather",
      lining: "Ultra-breathable padded goat-skin lining",
      sole: "Ergonomic high-grip TPU composite outer sole",
      features: "Dual-locking metallic micro-straps, neon underglow silhouette"
    }
  },
  {
    id: "sandals",
    name: "Ethereal Gold Bloom",
    price: "₹6,499",
    category: "Wedding Sandals",
    image: "/images/wedding_sandals.png",
    accentColor: "#e9c349",
    desc: "Radiance for your special day. Features premium hand-sewn crystal clusters and gold glitter straps that reflect light from every conceivable angle.",
    specs: {
      heel: "3.2 inches (80mm) elegant kitten heel",
      upper: "Gold leaf mesh and hand-embroidered satin weave",
      lining: "Padded dual-density orthopedic foam",
      sole: "Soft brushed premium nubuck leather sole",
      features: "Rhinestone floral cluster buckle, secure stretch-sling ankle straps"
    }
  },
  {
    id: "belly",
    name: "Onyx Sleek Belly",
    price: "₹3,299",
    category: "Ladies Belly",
    image: "/images/ladies_belly.png",
    accentColor: "#9cf0ff",
    desc: "Refined comfort for every step. The classic ballerina flat reimagined with an architectural square-toe and sleek obsidian polish.",
    specs: {
      heel: "0.4 inches (10mm) daily low flat profile",
      upper: "Supple pebble-grain full-aniline calf leather",
      lining: "Antibacterial bamboo fiber mesh cushioning",
      sole: "High-flex vulcanized rubber driving sole",
      features: "Signature minimalist brass bar, slip-on comfort elastic collar"
    }
  },
  {
    id: "party",
    name: "Prism Silver Party",
    price: "₹5,799",
    category: "Party Wear",
    image: "/images/party_wear.png",
    accentColor: "#e5e2e1",
    desc: "Elegance that steals the spotlight. Holographic silver straps that change color depending on ambient lighting, mounted on a sleek geometric glass heel.",
    specs: {
      heel: "3.8 inches (95mm) crystal geometric block heel",
      upper: "Holographic TPU mesh with silver leather piping",
      lining: "Double-cushioned shock-absorbent footbed",
      sole: "Mirror-finish luxury synthetic sole",
      features: "Color-shifting strap prism coating, high-ankle support buckle"
    }
  }
];

export default function Home() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  
  // Shopping Drawer state
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("38");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutPlatform, setCheckoutPlatform] = useState(null);

  // Virtual Atelier state
  const [customMaterial, setCustomMaterial] = useState("Midnight Azure");
  const [customHardware, setCustomHardware] = useState("Brushed Gold");
  const [customEnv, setCustomEnv] = useState("Cyber Atelier");

  // Contact Form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  // Refs for Scroll reveal
  const sectionRefs = {
    hero: useRef(null),
    collections: useRef(null),
    "best-sellers": useRef(null),
    atelier: useRef(null),
    whyUs: useRef(null),
    story: useRef(null),
    reviews: useRef(null),
    contact: useRef(null),
  };

  // Particles
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate particles
    const tempParticles = [];
    for (let i = 0; i < 30; i++) {
      tempParticles.push({
        id: i,
        width: Math.random() * 3 + 1,
        height: Math.random() * 3 + 1,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 6,
        duration: Math.random() * 12 + 10,
      });
    }
    setParticles(tempParticles);

    // Scroll progress & Navbar glass transition
    const handleScroll = () => {
      const h = document.documentElement;
      const b = document.body;
      const st = h.scrollTop || b.scrollTop;
      const sh = h.scrollHeight || b.scrollHeight;
      const percent = (st / (sh - h.clientHeight)) * 100;
      setScrollPercent(percent);

      if (st > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Intersection Observer simulation for active nav link & reveal animations
      let currentSection = "hero";
      const scrollPosition = window.scrollY + window.innerHeight * 0.3;

      Object.keys(sectionRefs).forEach((key) => {
        const ref = sectionRefs[key].current;
        if (ref) {
          const offsetTop = ref.offsetTop;
          const offsetHeight = ref.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            currentSection = key;
          }
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Run once initially

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Submit Contact Form
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !email || !message) {
      showToast("Please fill out all fields.");
      return;
    }
    
    showToast("Thank you! Your boutique inquiry has been sent to our concierge.");
    setFullName("");
    setEmail("");
    setMessage("");
  };

  // Show Toast notification helper
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage("");
    }, 4500);
  };

  // Smooth Scroll action
  const scrollToSection = (id) => {
    const element = sectionRefs[id]?.current;
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Mock Redirect Checkout
  const handleCheckout = (platform) => {
    setCheckoutPlatform(platform);
    setCheckoutLoading(true);
    setTimeout(() => {
      setCheckoutLoading(false);
      setCheckoutPlatform(null);
      showToast(`Redirecting you securely to our verified HORIZONX store on ${platform}...`);
    }, 1800);
  };

  // Atelier details text based on customization selection
  const getAtelierDescription = () => {
    const details = {
      "Midnight Azure": "Deep cosmic cyan glow outlining the luxury carbon mesh heel structure.",
      "Gold Glitter": "Luxury 24K gold flaking accents embedded within the satin strap weaves.",
      "Onyx Obsidian": "Deep light-absorbent velvet-black finish for a stealth, high-fashion statement.",
      "Crimson Runway": "High-gloss ruby red accents designed to make a commanding visual statement."
    };
    return `${details[customMaterial]} Finished with custom ${customHardware} details. Visualized in the ${customEnv} atmosphere.`;
  };

  // Active customizer accent color helper
  const getCustomizerAccent = () => {
    switch (customMaterial) {
      case "Midnight Azure": return "rgba(0, 229, 255, 0.4)";
      case "Gold Glitter": return "rgba(233, 195, 73, 0.5)";
      case "Onyx Obsidian": return "rgba(255, 255, 255, 0.2)";
      case "Crimson Runway": return "rgba(239, 68, 68, 0.5)";
      default: return "rgba(0, 229, 255, 0.4)";
    }
  };

  return (
    <div className="relative flex flex-col min-h-screen">
      {/* Scroll Progress Bar */}
      <div id="scroll-progress" style={{ width: `${scrollPercent}%` }}></div>

      {/* Ambient background glows */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute w-[500px] h-[500px] rounded-full bg-secondary-fixed-dim/5 blur-[120px] -top-64 -left-64 animate-pulse"></div>
        <div className="absolute w-[500px] h-[500px] rounded-full bg-tertiary/5 blur-[120px] -bottom-64 -right-64 animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      {/* Top Navigation */}
      <nav
        id="main-nav"
        className={`fixed top-0 w-full z-50 flex justify-between items-center transition-all duration-500 py-4 px-margin-mobile md:px-margin-desktop ${
          scrolled
            ? "bg-surface/75 backdrop-blur-xl border-b border-white/10 shadow-[0_0_15px_rgba(0,229,255,0.05)]"
            : "bg-transparent border-b border-white/0"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8 md:w-10 md:h-10">
            <Image
              src="/horizonX.png"
              alt="HorizonX Logo"
              fill
              sizes="(max-width: 768px) 32px, 40px"
              className="object-contain"
              priority
            />
          </div>
          <span className="font-headline text-[22px] md:text-[28px] font-bold tracking-tighter text-on-surface">
            HORIZONX
          </span>
        </div>

        <div className="hidden md:flex gap-8 lg:gap-10">
          {[
            { id: "collections", label: "Collections" },
            { id: "best-sellers", label: "Best Sellers" },
            { id: "atelier", label: "Cyber Atelier" },
            { id: "story", label: "Our Story" },
            { id: "reviews", label: "Reviews" },
            { id: "contact", label: "Concierge" }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`font-body font-semibold text-[12px] uppercase tracking-widest relative py-1 transition-colors cursor-pointer ${
                activeSection === item.id ? "text-tertiary" : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-tertiary rounded-full animate-ping"></span>
              )}
            </button>
          ))}
        </div>

        <button
          onClick={() => scrollToSection("collections")}
          className="bg-tertiary text-on-tertiary-fixed font-body font-semibold text-[13px] tracking-wider uppercase px-5 py-2 active:scale-95 transition-all duration-300 border border-tertiary hover:bg-transparent hover:text-tertiary"
        >
          Shop Now
        </button>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        ref={sectionRefs.hero}
        className="relative min-h-screen py-28 md:py-36 flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/65 z-10"></div>
          <div
            className="w-full h-full bg-cover bg-center transition-transform duration-[15s] hover:scale-110"
            style={{ backgroundImage: "url('/images/hero_bg.png')" }}
          ></div>
        </div>

        {/* Floating Particles Container */}
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          {particles.map((p) => (
            <div
              key={p.id}
              className="particle-effect"
              style={{
                width: `${p.width}px`,
                height: `${p.height}px`,
                left: `${p.left}%`,
                top: `${p.top}%`,
                animation: `floatUp ${p.duration}s linear infinite`,
                animationDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-20 text-center px-margin-mobile md:px-margin-desktop max-w-5xl mt-12">
          <div className="relative w-28 h-28 md:w-36 md:h-36 mx-auto mb-8 logo-shimmer rounded-xl border border-white/10 shadow-[0_0_30px_rgba(0,229,255,0.12)] p-2 bg-black/45 overflow-hidden">
            <Image
              src="/horizonX.png"
              alt="HorizonX Luxury Icon"
              fill
              sizes="(max-width: 768px) 112px, 144px"
              className="object-contain"
            />
          </div>
          <h1 className="font-headline text-[38px] sm:text-[54px] md:text-[72px] font-bold text-on-surface mb-6 leading-[1.1] tracking-tight uppercase">
            Step Into Elegance.<br className="hidden sm:block" />Walk With Confidence.
          </h1>
          <p className="font-body text-[15px] sm:text-[18px] md:text-[20px] text-on-surface-variant mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            Experience the fusion of futuristic digital-age design and timeless bespoke craftsmanship. Curated luxury footwear for the modern visionary.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <button
              onClick={() => scrollToSection("collections")}
              className="w-full sm:w-auto bg-tertiary text-on-tertiary-fixed px-10 py-4 font-body font-semibold text-[13px] tracking-widest uppercase gold-glow transition-all duration-300 border border-tertiary hover:bg-transparent hover:text-tertiary cursor-pointer"
            >
              Shop Collection
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="w-full sm:w-auto glass-card text-on-surface border border-secondary-fixed-dim/30 px-10 py-4 font-body font-semibold text-[13px] tracking-widest uppercase hover:bg-secondary-fixed-dim/10 transition-all duration-300 cursor-pointer"
            >
              Marketplace Stores
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={() => scrollToSection("collections")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-on-surface-variant hover:text-tertiary animate-bounce z-20 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[36px] font-light">expand_more</span>
        </button>
      </section>

      {/* Thin Wood Divider */}
      <div className="wood-divider"></div>

      {/* Signature Collections Section */}
      <section
        id="collections"
        ref={sectionRefs.collections}
        className="relative py-28 px-margin-mobile md:px-margin-desktop bg-surface-container-lowest overflow-hidden"
      >
        <div className="ambient-glow"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="font-body font-bold text-[11px] text-tertiary tracking-widest uppercase block mb-2">
              The 2024 Editorial
            </span>
            <h2 className="font-headline text-[32px] md:text-[48px] font-semibold text-on-surface">
              Signature Collections
            </h2>
          </div>
          <button
            onClick={() => scrollToSection("best-sellers")}
            className="font-body font-bold text-[13px] text-tertiary flex items-center gap-2 hover:translate-x-2 transition-transform cursor-pointer"
          >
            Explore Best Sellers <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Card 1: Ladies Belly */}
          <div
            onClick={() => setSelectedProduct(PRODUCTS.find(p => p.id === "belly"))}
            className="group relative overflow-hidden glass-card rounded-none neon-border-blue cursor-pointer flex flex-col"
          >
            <div className="aspect-[0.8] w-full overflow-hidden relative bg-black/40">
              <Image
                src="/images/ladies_belly.png"
                alt="Ladies Belly Showcase"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover grayscale-[0.25] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 right-4 bg-surface/80 border border-white/10 px-3 py-1 font-body text-[10px] uppercase font-bold tracking-wider text-secondary">
                Flat Profile
              </div>
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-headline text-[24px] md:text-[28px] text-on-surface mb-2 font-medium">
                  Ladies Belly Flats
                </h3>
                <p className="font-body text-[14px] text-on-surface-variant mb-6 font-light leading-relaxed">
                  Refined comfort engineered for the metropolitan lifestyle. Handcrafted with ultra-supple calfskin leather.
                </p>
              </div>
              <div className="border-t border-white/5 pt-5 flex justify-between items-center">
                <span className="text-tertiary font-body font-bold text-[12px] tracking-widest uppercase flex items-center gap-2">
                  View Detail <span className="material-symbols-outlined text-[16px]">north_east</span>
                </span>
                <span className="font-headline font-bold text-[18px] text-on-surface">₹3,299</span>
              </div>
            </div>
          </div>

          {/* Card 2: Wedding Sandals */}
          <div
            onClick={() => setSelectedProduct(PRODUCTS.find(p => p.id === "sandals"))}
            className="group relative overflow-hidden glass-card rounded-none neon-border-blue cursor-pointer flex flex-col"
          >
            <div className="aspect-[0.8] w-full overflow-hidden relative bg-black/40">
              <Image
                src="/images/wedding_sandals.png"
                alt="Wedding Sandals Showcase"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover grayscale-[0.25] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 right-4 bg-tertiary/90 text-on-tertiary-fixed px-3 py-1 font-body text-[10px] uppercase font-bold tracking-wider">
                Bridal Special
              </div>
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-headline text-[24px] md:text-[28px] text-on-surface mb-2 font-medium">
                  Wedding Sandals
                </h3>
                <p className="font-body text-[14px] text-on-surface-variant mb-6 font-light leading-relaxed">
                  Stunning crystalline structures and shimmering gold finishes designed to radiate absolute royalty on your special day.
                </p>
              </div>
              <div className="border-t border-white/5 pt-5 flex justify-between items-center">
                <span className="text-tertiary font-body font-bold text-[12px] tracking-widest uppercase flex items-center gap-2">
                  View Detail <span className="material-symbols-outlined text-[16px]">north_east</span>
                </span>
                <span className="font-headline font-bold text-[18px] text-on-surface">₹6,499</span>
              </div>
            </div>
          </div>

          {/* Card 3: Party Wear */}
          <div
            onClick={() => setSelectedProduct(PRODUCTS.find(p => p.id === "stiletto"))}
            className="group relative overflow-hidden glass-card rounded-none neon-border-blue cursor-pointer flex flex-col"
          >
            <div className="aspect-[0.8] w-full overflow-hidden relative bg-black/40">
              <Image
                src="/images/party_wear.png"
                alt="Party Wear Showcase"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover grayscale-[0.25] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 right-4 bg-secondary/90 text-on-secondary px-3 py-1 font-body text-[10px] uppercase font-bold tracking-wider">
                Glamour heels
              </div>
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-headline text-[24px] md:text-[28px] text-on-surface mb-2 font-medium">
                  Party High Heels
                </h3>
                <p className="font-body text-[14px] text-on-surface-variant mb-6 font-light leading-relaxed">
                  Avant-garde lines meets runway height. Shimmering silver straps and light-shifting geometric heels that command the spotlight.
                </p>
              </div>
              <div className="border-t border-white/5 pt-5 flex justify-between items-center">
                <span className="text-tertiary font-body font-bold text-[12px] tracking-widest uppercase flex items-center gap-2">
                  View Detail <span className="material-symbols-outlined text-[16px]">north_east</span>
                </span>
                <span className="font-headline font-bold text-[18px] text-on-surface">₹5,799</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Best Sellers Section */}
      <section
        id="best-sellers"
        ref={sectionRefs["best-sellers"]}
        className="py-28 bg-surface-dim border-t border-white/5"
      >
        <div className="px-margin-mobile md:px-margin-desktop text-center mb-16">
          <span className="font-body font-bold text-[11px] text-secondary tracking-widest uppercase block mb-2">
            The Crowning Achievements
          </span>
          <h2 className="font-headline text-[32px] md:text-[46px] font-semibold text-on-surface">
            Curated Best Sellers
          </h2>
          <div className="w-24 h-[2px] bg-tertiary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-white/5">
          {PRODUCTS.map((prod) => (
            <div
              key={prod.id}
              onClick={() => setSelectedProduct(prod)}
              className="border-r border-b lg:border-b-0 border-white/5 p-8 group transition-all duration-300 hover:bg-surface-container-high cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="aspect-square bg-primary-container mb-6 overflow-hidden relative border border-white/5 rounded">
                  <div className="absolute top-4 left-4 bg-tertiary text-on-tertiary font-body font-bold text-[9px] px-2.5 py-1 uppercase tracking-widest z-10">
                    Best Seller
                  </div>
                  <Image
                    src={prod.image}
                    alt={prod.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="font-body font-bold text-[10px] text-on-surface-variant/80 uppercase tracking-widest block mb-1">
                  {prod.category}
                </span>
                <h4 className="font-headline text-[20px] text-on-surface group-hover:text-tertiary transition-colors mb-2 font-medium">
                  {prod.name}
                </h4>
              </div>
              <div className="flex justify-between items-center mt-6">
                <span className="text-tertiary font-body text-[12px] tracking-wider uppercase flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Inspect <span className="material-symbols-outlined text-[14px]">visibility</span>
                </span>
                <p className="text-tertiary font-headline font-bold text-[22px]">
                  {prod.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cyber Atelier Virtual Customizer Section */}
      <section
        id="atelier"
        ref={sectionRefs.atelier}
        className="relative py-28 px-margin-mobile md:px-margin-desktop bg-surface-container-lowest overflow-hidden border-t border-white/5"
      >
        <div
          className="absolute inset-0 opacity-10 pointer-events-none transition-all duration-700"
          style={{
            background: `radial-gradient(circle at 70% 50%, ${getCustomizerAccent()} 0%, transparent 50%)`,
          }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
          
          {/* Customizer Interface left */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <span className="font-body font-bold text-[11px] text-secondary tracking-widest uppercase block mb-2">
                Digital Atelier Experience
              </span>
              <h2 className="font-headline text-[32px] md:text-[48px] font-semibold text-on-surface leading-tight">
                Virtual Customizer
              </h2>
              <p className="font-body text-[15px] text-on-surface-variant font-light mt-4 leading-relaxed">
                Step into our virtual showroom. Toggle materials, custom hardware clusters, and ambient display chambers to design your dream vision.
              </p>
            </div>

            {/* Customizer Toggle Controls */}
            <div className="space-y-6">
              
              {/* Material Toggle */}
              <div>
                <span className="font-body font-bold text-[10px] text-on-surface-variant uppercase tracking-wider block mb-3">
                  1. Luxury Strap Material & Underglow Color
                </span>
                <div className="flex flex-wrap gap-3">
                  {[
                    { name: "Midnight Azure", color: "#00E5FF" },
                    { name: "Gold Glitter", color: "#e9c349" },
                    { name: "Onyx Obsidian", color: "#1e2020" },
                    { name: "Crimson Runway", color: "#ef4444" }
                  ].map((mat) => (
                    <button
                      key={mat.name}
                      onClick={() => setCustomMaterial(mat.name)}
                      className={`flex items-center gap-2 px-4 py-2 border font-body text-[12px] uppercase font-bold tracking-wider transition-all duration-300 ${
                        customMaterial === mat.name
                          ? "border-secondary text-secondary bg-secondary-container/5 shadow-[0_0_15px_rgba(0,229,255,0.15)]"
                          : "border-white/10 text-on-surface-variant hover:border-white/30"
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: mat.color }} />
                      {mat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hardware Toggle */}
              <div>
                <span className="font-body font-bold text-[10px] text-on-surface-variant uppercase tracking-wider block mb-3">
                  2. Architectural Buckle Hardware
                </span>
                <div className="flex flex-wrap gap-3">
                  {["Brushed Gold", "Polished Platinum", "Rhinestone Cluster"].map((hw) => (
                    <button
                      key={hw}
                      onClick={() => setCustomHardware(hw)}
                      className={`px-4 py-2 border font-body text-[12px] uppercase font-bold tracking-wider transition-all duration-300 ${
                        customHardware === hw
                          ? "border-tertiary text-tertiary bg-tertiary-container/5 shadow-[0_0_15px_rgba(233,195,73,0.15)]"
                          : "border-white/10 text-on-surface-variant hover:border-white/30"
                      }`}
                    >
                      {hw}
                    </button>
                  ))}
                </div>
              </div>

              {/* Environment Toggle */}
              <div>
                <span className="font-body font-bold text-[10px] text-on-surface-variant uppercase tracking-wider block mb-3">
                  3. Holographic Chamber Atmosphere
                </span>
                <div className="flex flex-wrap gap-3">
                  {["Cyber Atelier", "Imperial Hall", "Electric Runway"].map((env) => (
                    <button
                      key={env}
                      onClick={() => setCustomEnv(env)}
                      className={`px-4 py-2 border font-body text-[12px] uppercase font-bold tracking-wider transition-all duration-300 ${
                        customEnv === env
                          ? "border-white text-on-surface bg-white/5"
                          : "border-white/10 text-on-surface-variant hover:border-white/30"
                      }`}
                    >
                      {env}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <div className="p-6 bg-surface-container-low border border-white/5 rounded">
              <span className="font-body font-bold text-[10px] text-tertiary uppercase tracking-widest block mb-1">
                Custom Specifications Configured
              </span>
              <p className="font-body text-[14px] text-on-surface italic leading-relaxed">
                "{getAtelierDescription()}"
              </p>
              <div className="mt-4 flex gap-4 items-center">
                <span className="font-headline font-bold text-[24px] text-on-surface">₹6,999</span>
                <span className="text-[10px] font-body text-on-surface-variant/80 uppercase px-2 py-1 bg-white/5 rounded border border-white/5">
                  Bespoke Commission
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                showToast(`Custom order initialized: ${customMaterial} Shoe with ${customHardware} under ${customEnv}. Our boutique manager will contact you!`);
              }}
              className="w-full bg-tertiary text-on-tertiary-fixed font-body font-semibold text-[13px] tracking-widest uppercase py-4 gold-glow border border-tertiary hover:bg-transparent hover:text-tertiary transition-all duration-300 cursor-pointer"
            >
              Order Custom Composition
            </button>
          </div>

          {/* Customizer Visualizer right */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center relative">
            
            {/* Ambient chamber background simulator */}
            <div
              className={`w-full aspect-[1.2] rounded border transition-all duration-[1s] flex items-center justify-center relative overflow-hidden ${
                customEnv === "Cyber Atelier"
                  ? "bg-black border-cyan-400/20 shadow-[0_0_40px_rgba(0,229,255,0.05)]"
                  : customEnv === "Imperial Hall"
                  ? "bg-stone-950 border-amber-500/20 shadow-[0_0_40px_rgba(233,195,73,0.05)]"
                  : "bg-neutral-950 border-purple-500/20 shadow-[0_0_40px_rgba(168,85,247,0.05)]"
              }`}
            >
              {/* Background atmosphere aesthetics grid/flare */}
              <div className="absolute inset-0 pointer-events-none">
                {customEnv === "Cyber Atelier" && (
                  <div className="w-full h-full bg-[linear-gradient(rgba(0,229,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] opacity-40 animate-pulse" />
                )}
                {customEnv === "Imperial Hall" && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-full bg-gradient-to-b from-amber-500/10 to-transparent blur-3xl" />
                )}
                {customEnv === "Electric Runway" && (
                  <div className="absolute -inset-10 bg-[radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.15),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(239,68,68,0.1),transparent_45%)]" />
                )}
              </div>

              {/* Underglow accent rings */}
              <div
                className="absolute w-[340px] h-[340px] rounded-full blur-[80px] opacity-35 transition-all duration-[1s] animate-pulse"
                style={{
                  backgroundColor:
                    customMaterial === "Midnight Azure"
                      ? "#00E5FF"
                      : customMaterial === "Gold Glitter"
                      ? "#e9c349"
                      : customMaterial === "Onyx Obsidian"
                      ? "#333535"
                      : "#ef4444",
                }}
              />

              {/* The Shoe Image Showcase */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 z-10 transition-all duration-[0.8s] transform hover:scale-[1.03] drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]">
                <Image
                  src="/images/sleek_stiletto.png"
                  alt="Customized Footwear Showcase"
                  fill
                  sizes="(max-width: 768px) 256px, 320px"
                  className="object-contain transition-all duration-[0.8s]"
                  style={{
                    filter:
                      customMaterial === "Midnight Azure"
                        ? "hue-rotate(0deg) saturate(1.2)"
                        : customMaterial === "Gold Glitter"
                        ? "sepia(0.6) hue-rotate(15deg) brightness(1.1) saturate(1.3)"
                        : customMaterial === "Onyx Obsidian"
                        ? "grayscale(1) brightness(0.6)"
                        : "hue-rotate(140deg) saturate(1.8) brightness(0.9)",
                  }}
                />
              </div>

              {/* Visual overlays representing Hardware choice */}
              <div className="absolute bottom-6 left-6 z-20 flex items-center gap-3 bg-surface/85 backdrop-blur-md border border-white/10 px-4 py-2 rounded">
                <span className="material-symbols-outlined text-[16px] text-tertiary">workspace_premium</span>
                <span className="font-body text-[10px] uppercase font-bold tracking-wider text-on-surface">
                  Hardware: {customHardware}
                </span>
              </div>

              <div className="absolute top-6 right-6 z-20 flex items-center gap-3 bg-surface/85 backdrop-blur-md border border-white/10 px-4 py-2 rounded">
                <span className="material-symbols-outlined text-[16px] text-secondary">explore</span>
                <span className="font-body text-[10px] uppercase font-bold tracking-wider text-on-surface">
                  Env: {customEnv}
                </span>
              </div>
            </div>

            {/* Customizer Instructions */}
            <div className="mt-6 text-center">
              <p className="font-body text-[12px] text-on-surface-variant italic">
                Toggle options on the left to see the footwear render dynamically in real-time.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Thin Wood Divider */}
      <div className="wood-divider"></div>

      {/* Why Choose Us Section */}
      <section
        id="whyUs"
        ref={sectionRefs.whyUs}
        className="py-28 px-margin-mobile md:px-margin-desktop bg-primary-container relative"
      >
        <div className="text-center mb-20">
          <span className="font-body font-bold text-[11px] text-secondary-fixed-dim tracking-widest uppercase block mb-2">
            The HorizonX Advantage
          </span>
          <h2 className="font-headline text-[32px] md:text-[46px] font-semibold text-on-surface">
            Crafted for Infinite Excellence
          </h2>
          <div className="w-24 h-[2px] bg-tertiary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Premium Quality */}
          <div className="glass-card p-10 group hover:bg-surface-container-highest">
            <div className="w-12 h-12 bg-tertiary/10 flex items-center justify-center mb-8 border border-tertiary/20">
              <span className="material-symbols-outlined text-tertiary">diamond</span>
            </div>
            <h3 className="font-headline text-[22px] text-on-surface mb-4 font-medium">Premium Quality</h3>
            <p className="font-body text-[14px] text-on-surface-variant leading-relaxed font-light">
              Using only the finest, ethically sourced premium leather grains, durable velvet mesh weaves, and robust hardware configurations.
            </p>
          </div>

          {/* Card 2: Elegant Designs */}
          <div className="glass-card p-10 group hover:bg-surface-container-highest">
            <div className="w-12 h-12 bg-secondary-fixed-dim/10 flex items-center justify-center mb-8 border border-secondary-fixed-dim/20">
              <span className="material-symbols-outlined text-secondary-fixed-dim">draw</span>
            </div>
            <h3 className="font-headline text-[22px] text-on-surface mb-4 font-medium">Elegant Designs</h3>
            <p className="font-body text-[14px] text-on-surface-variant leading-relaxed font-light">
              Our footwear architecture acts as an artistic bridge, blending classic high-fashion silhouettes with sleek modern tech details.
            </p>
          </div>

          {/* Card 3: Comfort Engineering */}
          <div className="glass-card p-10 group hover:bg-surface-container-highest">
            <div className="w-12 h-12 bg-tertiary/10 flex items-center justify-center mb-8 border border-tertiary/20">
              <span className="material-symbols-outlined text-tertiary">spa</span>
            </div>
            <h3 className="font-headline text-[22px] text-on-surface mb-4 font-medium">Comfortable Wear</h3>
            <p className="font-body text-[14px] text-on-surface-variant leading-relaxed font-light">
              Ergonomically engineered padded insoles and shock-absorbent high-grip heels ensure your walk remains light and cloud-like.
            </p>
          </div>

          {/* Card 4: Verified Seller */}
          <div className="glass-card p-10 group hover:bg-surface-container-highest">
            <div className="w-12 h-12 bg-secondary-fixed-dim/10 flex items-center justify-center mb-8 border border-secondary-fixed-dim/20">
              <span className="material-symbols-outlined text-secondary-fixed-dim">verified</span>
            </div>
            <h3 className="font-headline text-[22px] text-on-surface mb-4 font-medium">Marketplace Trust</h3>
            <p className="font-body text-[14px] text-on-surface-variant leading-relaxed font-light">
              Official partner merchant on Amazon & Flipkart, ensuring secure transactions and 100% verified authentic product shipments.
            </p>
          </div>

          {/* Card 5: Fast Delivery */}
          <div className="glass-card p-10 group hover:bg-surface-container-highest">
            <div className="w-12 h-12 bg-tertiary/10 flex items-center justify-center mb-8 border border-tertiary/20">
              <span className="material-symbols-outlined text-tertiary">local_shipping</span>
            </div>
            <h3 className="font-headline text-[22px] text-on-surface mb-4 font-medium">Fast Global Delivery</h3>
            <p className="font-body text-[14px] text-on-surface-variant leading-relaxed font-light">
              Global logistics partners provide white-glove, secure transit packaging delivered straight to your residential doorstep in record time.
            </p>
          </div>

          {/* Card 6: Customer Concierge */}
          <div className="glass-card p-10 group hover:bg-surface-container-highest">
            <div className="w-12 h-12 bg-secondary-fixed-dim/10 flex items-center justify-center mb-8 border border-secondary-fixed-dim/20">
              <span className="material-symbols-outlined text-secondary-fixed-dim">sentiment_satisfied</span>
            </div>
            <h3 className="font-headline text-[22px] text-on-surface mb-4 font-medium">Client Concierge</h3>
            <p className="font-body text-[14px] text-on-surface-variant leading-relaxed font-light">
              A private, highly trained style consulting concierge team is ready to assist your exact order customizations and fashion styling 24/7.
            </p>
          </div>
        </div>
      </section>

      {/* Trust Badges Marketplace Bar */}
      <section className="py-16 bg-surface-container-lowest border-y border-white/5">
        <div className="px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 opacity-60 hover:opacity-100 transition-opacity duration-500">
          <div className="flex items-center gap-3">
            <span className="font-body font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">Available On</span>
            <span className="font-headline text-[22px] font-bold text-on-surface italic">Amazon</span>
          </div>
          <div className="h-8 w-[1px] bg-white/20 hidden md:block" />
          <div className="flex items-center gap-3">
            <span className="font-body font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">Available On</span>
            <span className="font-headline text-[22px] font-bold text-secondary-fixed-dim italic">Flipkart</span>
          </div>
          <div className="h-8 w-[1px] bg-white/20 hidden md:block" />
          <div className="flex items-center gap-2 text-tertiary">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            <span className="font-body font-bold text-[11px] uppercase tracking-widest">100% Genuine Luxury Handcraft</span>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section
        id="story"
        ref={sectionRefs.story}
        className="py-32 px-margin-mobile md:px-margin-desktop bg-surface-container-low overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03] pointer-events-none">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: "url('/images/hero_bg.png')" }}
          ></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 max-w-3xl">
            <span className="font-body font-bold text-[11px] text-tertiary uppercase tracking-widest block mb-3">
              The Heritage
            </span>
            <h2 className="font-headline text-[38px] md:text-[54px] font-semibold text-on-surface leading-tight mb-8">
              Crafting Tomorrow's Legacy
            </h2>
            <div className="wood-divider w-24 mb-10 opacity-70"></div>
            
            <div className="space-y-6 font-body text-[15px] md:text-[17px] text-on-surface-variant leading-relaxed font-light">
              <p>
                HorizonX was born from a singular vision: to redefine luxury footwear for the digital era without losing the ancient soul of master artisanal craftsmanship. Every single pair is a meticulous statement of intent, merging the tactile richness of premium materials with the sharp, clean lines of futuristic design.
              </p>
              <p>
                Our journey began inside a small traditional workshop, where historical stitching methods met an unyielding passion for modern material engineering. Today, we stand proud at the precise intersection of heritage and the technological horizon, creating footwear that isn't just worn—it is experienced.
              </p>
            </div>
            <div className="mt-12 relative w-20 h-20 opacity-40 grayscale invert">
              <Image
                src="/images/brand_stamp.png"
                alt="Brand Stamp Logo"
                fill
                sizes="80px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-5 relative w-full aspect-square border border-white/5 rounded p-3 bg-black/20">
            <div className="relative w-full h-full">
              <Image
                src="/images/brand_stamp.png"
                alt="Detailed Footwear Close-up"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover rounded grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Thin Wood Divider */}
      <div className="wood-divider"></div>

      {/* Reviews Section */}
      <section
        id="reviews"
        ref={sectionRefs.reviews}
        className="py-28 px-margin-mobile md:px-margin-desktop bg-primary-container relative"
      >
        <div className="text-center mb-16">
          <span className="font-body font-bold text-[11px] text-secondary tracking-widest uppercase block mb-2">
            The Impressions
          </span>
          <h2 className="font-headline text-[32px] md:text-[46px] font-semibold text-on-surface">
            Client Impressions
          </h2>
          <div className="w-24 h-[2px] bg-tertiary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Review 1 */}
          <div className="glass-card p-8 relative flex flex-col justify-between">
            <span className="material-symbols-outlined text-tertiary/15 text-[64px] absolute top-4 right-4 pointer-events-none">
              format_quote
            </span>
            <div>
              <div className="flex gap-1 text-tertiary mb-6">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                ))}
              </div>
              <p className="font-body text-[15px] text-on-surface mb-8 italic leading-relaxed font-light">
                "The craftsmanship of the Wedding Sandals is truly unparalleled. I've never felt more confident, radiant, and incredibly comfortable on such a massive milestone day."
              </p>
            </div>
            <div className="flex items-center gap-4 border-t border-white/5 pt-5">
              <div className="w-11 h-11 rounded-full bg-surface-variant flex items-center justify-center font-body font-bold text-[13px] text-tertiary border border-white/10">
                AR
              </div>
              <div>
                <h4 className="font-body font-bold text-[12px] uppercase tracking-wider text-on-surface">
                  Ananya R.
                </h4>
                <span className="text-[9px] font-body text-secondary uppercase font-bold tracking-widest">
                  Verified Buyer
                </span>
              </div>
            </div>
          </div>

          {/* Review 2 */}
          <div className="glass-card p-8 relative flex flex-col justify-between">
            <span className="material-symbols-outlined text-tertiary/15 text-[64px] absolute top-4 right-4 pointer-events-none">
              format_quote
            </span>
            <div>
              <div className="flex gap-1 text-tertiary mb-6">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                ))}
              </div>
              <p className="font-body text-[15px] text-on-surface mb-8 italic leading-relaxed font-light">
                "The HorizonX belly shoes are my ultimate daily essential now. They look like a custom high-end art exhibition piece but feel like running on soft clouds. Outstanding leather quality."
              </p>
            </div>
            <div className="flex items-center gap-4 border-t border-white/5 pt-5">
              <div className="w-11 h-11 rounded-full bg-surface-variant flex items-center justify-center font-body font-bold text-[13px] text-tertiary border border-white/10">
                SK
              </div>
              <div>
                <h4 className="font-body font-bold text-[12px] uppercase tracking-wider text-on-surface">
                  Sanya K.
                </h4>
                <span className="text-[9px] font-body text-secondary uppercase font-bold tracking-widest">
                  Verified Buyer
                </span>
              </div>
            </div>
          </div>

          {/* Review 3 */}
          <div className="glass-card p-8 relative flex flex-col justify-between">
            <span className="material-symbols-outlined text-tertiary/15 text-[64px] absolute top-4 right-4 pointer-events-none">
              format_quote
            </span>
            <div>
              <div className="flex gap-1 text-tertiary mb-6">
                {[1, 2, 3, 4].map((s) => (
                  <span key={s} className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                ))}
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 0" }}>
                  star_half
                </span>
              </div>
              <p className="font-body text-[15px] text-on-surface mb-8 italic leading-relaxed font-light">
                "The party wear stiletto collection is absolutely mind-blowing. The way the geometric glass heels and silver straps reflect laser club lights is magical. Extremely satisfied!"
              </p>
            </div>
            <div className="flex items-center gap-4 border-t border-white/5 pt-5">
              <div className="w-11 h-11 rounded-full bg-surface-variant flex items-center justify-center font-body font-bold text-[13px] text-tertiary border border-white/10">
                MP
              </div>
              <div>
                <h4 className="font-body font-bold text-[12px] uppercase tracking-wider text-on-surface">
                  Meera P.
                </h4>
                <span className="text-[9px] font-body text-secondary uppercase font-bold tracking-widest">
                  Verified Buyer
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thin Wood Divider */}
      <div className="wood-divider"></div>

      {/* Let's Connect (Concierge Contact) Section */}
      <section
        id="contact"
        ref={sectionRefs.contact}
        className="py-28 px-margin-mobile md:px-margin-desktop bg-surface-dim"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-body font-bold text-[11px] text-secondary tracking-widest uppercase block mb-2">
                Style Consultation & Care
              </span>
              <h2 className="font-headline text-[38px] md:text-[54px] font-semibold text-on-surface mb-6 leading-tight">
                Let's Connect
              </h2>
              <p className="font-body text-[15px] md:text-[17px] text-on-surface-variant font-light mb-12 leading-relaxed">
                Whether you seek private style consulting, sizing advice, or customized order dispatch, our 24/7 client concierge team is ready to serve.
              </p>
              
              <div className="space-y-6">
                <a href="tel:+919876543210" className="flex items-center gap-5 group max-w-sm">
                  <div className="w-14 h-14 glass-card flex items-center justify-center group-hover:border-secondary border border-white/5 rounded">
                    <span className="material-symbols-outlined text-secondary text-[24px]">chat_bubble</span>
                  </div>
                  <div>
                    <span className="font-body font-bold text-[10px] text-on-surface-variant uppercase tracking-wider block">
                      WhatsApp Style Desk
                    </span>
                    <p className="font-body font-semibold text-[16px] md:text-[18px] text-on-surface group-hover:text-secondary transition-colors">
                      +91 98765 43210
                    </p>
                  </div>
                </a>

                <a href="mailto:concierge@horizonx.luxury" className="flex items-center gap-5 group max-w-sm">
                  <div className="w-14 h-14 glass-card flex items-center justify-center group-hover:border-tertiary border border-white/5 rounded">
                    <span className="material-symbols-outlined text-tertiary text-[24px]">mail</span>
                  </div>
                  <div>
                    <span className="font-body font-bold text-[10px] text-on-surface-variant uppercase tracking-wider block">
                      Email Style Desk
                    </span>
                    <p className="font-body font-semibold text-[16px] md:text-[18px] text-on-surface group-hover:text-tertiary transition-colors">
                      concierge@horizonx.luxury
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="mt-12 flex gap-5">
              {["public", "share", "alternate_email"].map((icon, idx) => (
                <button
                  key={idx}
                  className="w-10 h-10 rounded bg-white/5 flex items-center justify-center border border-white/10 hover:border-tertiary text-on-surface hover:text-tertiary transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">{icon}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 glass-card p-8 md:p-12 relative rounded-none">
            <h3 className="font-headline text-[24px] text-on-surface mb-8 font-medium">Boutique Inquiry Form</h3>
            <form onSubmit={handleSubmit} className="space-y-10">
              
              <div className="relative">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-transparent border-0 border-b border-white/20 py-4 focus:ring-0 focus:border-secondary transition-all outline-none font-body text-[16px] peer placeholder-transparent"
                  placeholder="Full Name"
                  id="full-name"
                />
                <label
                  htmlFor="full-name"
                  className="absolute left-0 top-4 text-on-surface-variant text-[14px] uppercase tracking-wider font-body font-bold pointer-events-none transition-all peer-placeholder-shown:text-[16px] peer-placeholder-shown:top-4 peer-placeholder-shown:font-normal peer-focus:-top-4 peer-focus:text-[11px] peer-focus:text-secondary peer-focus:font-bold peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[11px]"
                >
                  Full Name
                </label>
              </div>

              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-0 border-b border-white/20 py-4 focus:ring-0 focus:border-secondary transition-all outline-none font-body text-[16px] peer placeholder-transparent"
                  placeholder="Email Address"
                  id="email-addr"
                />
                <label
                  htmlFor="email-addr"
                  className="absolute left-0 top-4 text-on-surface-variant text-[14px] uppercase tracking-wider font-body font-bold pointer-events-none transition-all peer-placeholder-shown:text-[16px] peer-placeholder-shown:top-4 peer-placeholder-shown:font-normal peer-focus:-top-4 peer-focus:text-[11px] peer-focus:text-secondary peer-focus:font-bold peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[11px]"
                >
                  Email Address
                </label>
              </div>

              <div className="relative">
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-transparent border-0 border-b border-white/20 py-4 focus:ring-0 focus:border-secondary transition-all outline-none font-body text-[16px] peer placeholder-transparent resize-none"
                  placeholder="Inquiry Details"
                  id="inquiry-message"
                />
                <label
                  htmlFor="inquiry-message"
                  className="absolute left-0 top-4 text-on-surface-variant text-[14px] uppercase tracking-wider font-body font-bold pointer-events-none transition-all peer-placeholder-shown:text-[16px] peer-placeholder-shown:top-4 peer-placeholder-shown:font-normal peer-focus:-top-4 peer-focus:text-[11px] peer-focus:text-secondary peer-focus:font-bold peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[11px]"
                >
                  Your Inquiry / Size Details
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-tertiary text-on-tertiary-fixed font-body font-bold text-[13px] tracking-widest uppercase py-5 gold-glow transition-all duration-300 border border-tertiary hover:bg-transparent hover:text-tertiary cursor-pointer"
              >
                Send Concierge Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-container-lowest py-20 px-margin-mobile md:px-margin-desktop w-full border-t border-tertiary-fixed-dim/20 flex flex-col items-center">
        <div className="flex items-center gap-3 mb-8">
          <div className="relative w-8 h-8">
            <Image
              src="/horizonX.png"
              alt="HorizonX Footwear Logo Footer"
              fill
              className="object-contain"
            />
          </div>
          <span className="font-headline text-[24px] font-bold tracking-tighter text-on-surface">
            HORIZONX
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-10 mb-12">
          {["Privacy Policy", "Terms of Service", "Shipping Info", "Amazon Store", "Flipkart Store"].map((link) => (
            <button
              key={link}
              onClick={() => showToast(`Opening ${link} terms...`)}
              className="font-body text-[13px] text-on-surface-variant hover:text-secondary transition-colors cursor-pointer"
            >
              {link}
            </button>
          ))}
        </div>

        <div className="wood-divider opacity-10 mb-8" />
        
        <p className="font-body text-[11px] text-on-surface-variant/50 text-center uppercase tracking-[0.2em]">
          © 2024 HORIZONX LUXURY FOOTWEAR. ALL RIGHTS RESERVED.
        </p>
      </footer>

      {/* Client shopping Drawer Overlay */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Backdrop */}
          <div
            onClick={() => setSelectedProduct(null)}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
          />

          {/* Drawer body */}
          <div className="relative w-full max-w-xl bg-surface border-l border-white/10 h-full flex flex-col z-10 shadow-2xl overflow-y-auto">
            
            {/* Header close button */}
            <div className="flex justify-between items-center p-6 border-b border-white/5">
              <span className="font-body font-bold text-[10px] text-tertiary uppercase tracking-widest">
                Luxury Inspect Drawer
              </span>
              <button
                onClick={() => setSelectedProduct(null)}
                className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[24px]">close</span>
              </button>
            </div>

            {/* Content body */}
            <div className="p-8 space-y-8 flex-1">
              
              {/* Product Visual */}
              <div className="relative aspect-square w-full bg-primary-container border border-white/5 rounded overflow-hidden">
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover"
                />
              </div>

              {/* Identity & Price */}
              <div>
                <span className="font-body font-bold text-[10px] text-secondary uppercase tracking-widest block mb-1">
                  {selectedProduct.category}
                </span>
                <h3 className="font-headline text-[32px] text-on-surface font-medium leading-tight">
                  {selectedProduct.name}
                </h3>
                <p className="text-tertiary font-headline font-bold text-[28px] mt-2">
                  {selectedProduct.price}
                </p>
              </div>

              {/* Description */}
              <div className="wood-divider opacity-10" />
              <p className="font-body text-[15px] text-on-surface-variant leading-relaxed font-light">
                {selectedProduct.desc}
              </p>

              {/* Size Selector */}
              <div className="space-y-3">
                <span className="font-body font-bold text-[10px] text-on-surface-variant uppercase tracking-wider block">
                  Select Size (EU Standard)
                </span>
                <div className="flex flex-wrap gap-2">
                  {["36", "37", "38", "39", "40", "41"].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 border font-body text-[13px] uppercase font-bold tracking-wider flex items-center justify-center transition-all ${
                        selectedSize === size
                          ? "border-tertiary text-tertiary bg-tertiary/5 font-black shadow-[0_0_15px_rgba(233,195,73,0.1)]"
                          : "border-white/10 text-on-surface-variant hover:border-white/30"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => showToast(`Check out our size chart. Size EU ${selectedSize} fits perfectly.`)}
                  className="text-[11px] font-body text-secondary hover:underline tracking-wider uppercase font-bold flex items-center gap-1 mt-2"
                >
                  <span className="material-symbols-outlined text-[14px]">straighten</span> Open Size Guide
                </button>
              </div>

              {/* Specifications list */}
              <div className="wood-divider opacity-10" />
              <div className="space-y-4">
                <span className="font-body font-bold text-[10px] text-on-surface-variant uppercase tracking-wider block">
                  Artisanal Specifications
                </span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px] font-body">
                  <div className="bg-white/5 p-3 rounded">
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-wider block mb-1">Heel Dimension</span>
                    <span className="font-semibold text-on-surface">{selectedProduct.specs.heel}</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded">
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-wider block mb-1">Upper Layer</span>
                    <span className="font-semibold text-on-surface">{selectedProduct.specs.upper}</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded">
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-wider block mb-1">Inner Lining</span>
                    <span className="font-semibold text-on-surface">{selectedProduct.specs.lining}</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded">
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-wider block mb-1">Grounding Sole</span>
                    <span className="font-semibold text-on-surface">{selectedProduct.specs.sole}</span>
                  </div>
                </div>

                <div className="bg-white/5 p-3 rounded text-[13px] font-body">
                  <span className="text-[10px] text-on-surface-variant uppercase tracking-wider block mb-1">Highlight Features</span>
                  <span className="font-semibold text-on-surface">{selectedProduct.specs.features}</span>
                </div>
              </div>

              {/* Direct Store Checkout Options */}
              <div className="wood-divider opacity-10" />
              <div className="space-y-4 pt-2 pb-6">
                <span className="font-body font-bold text-[10px] text-on-surface-variant uppercase tracking-wider block">
                  Verify & Buy via Authorized Platforms
                </span>

                {checkoutLoading ? (
                  <div className="bg-surface-container-low p-6 text-center border border-white/5 flex flex-col items-center gap-3">
                    <div className="w-8 h-8 rounded-full border-2 border-tertiary border-t-transparent animate-spin" />
                    <p className="font-body text-[13px] text-on-surface-variant uppercase tracking-widest animate-pulse">
                      Establishing Secure Handshake with {checkoutPlatform}...
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => handleCheckout("Amazon Store")}
                      className="flex-1 bg-white text-black font-body font-bold text-[13px] tracking-widest uppercase py-4 flex items-center justify-center gap-2 hover:bg-white/90 active:scale-95 transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">shopping_bag</span> Buy on Amazon
                    </button>
                    <button
                      onClick={() => handleCheckout("Flipkart Store")}
                      className="flex-1 bg-transparent border border-secondary text-secondary font-body font-bold text-[13px] tracking-widest uppercase py-4 flex items-center justify-center gap-2 hover:bg-secondary/10 active:scale-95 transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">verified</span> Buy on Flipkart
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-2 justify-center text-[11px] font-body text-on-surface-variant/60 uppercase">
                  <span className="material-symbols-outlined text-[13px] text-emerald-400">shield</span>
                  Secure verified merchant payment. Standard returns apply.
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Global Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] max-w-md w-full px-4">
          <div className="glass-card bg-surface/95 border-tertiary px-6 py-4 flex items-center gap-4 text-on-surface shadow-[0_0_20px_rgba(233,195,73,0.25)] rounded animate-slideIn">
            <span className="material-symbols-outlined text-tertiary">info</span>
            <p className="font-body text-[13px] font-medium leading-normal tracking-wide">
              {toastMessage}
            </p>
          </div>
        </div>
      )}

      {/* Float up keyframes in Javascript injected block to avoid css loaders bug */}
      <style jsx global>{`
        @keyframes floatUp {
          0% {
            opacity: 0;
            transform: translateY(100vh) scale(0.9);
          }
          10% {
            opacity: 0.35;
          }
          50% {
            opacity: 0.5;
            transform: translateY(50vh) scale(1.15);
          }
          90% {
            opacity: 0.35;
          }
          100% {
            opacity: 0;
            transform: translateY(-20vh) scale(0.9);
          }
        }
        
        @keyframes slideIn {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideIn {
          animation: slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}
