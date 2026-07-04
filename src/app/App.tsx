import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, MapPin, Phone, Clock, Star, ChevronDown, Utensils, Leaf } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logoImg from "@/imports/image.png";
import menuImg from "@/imports/unnamed__2_.jpg";

// ─── data ───────────────────────────────────────────────────────────────────

const NAV_LINKS = ["Home", "About", "Menu", "Biryanis", "Reviews", "Contact"];

const FEATURED_BIRYANIS = [
  {
    name: "Chicken Dum Biryani",
    desc: "Slow-cooked on dum with whole spices, caramelised onions & saffron rice.",
    price: "£8",
    tag: "Non-Veg",
    img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&h=700&fit=crop&auto=format",
  },
  {
    name: "Lamb Biryani",
    desc: "Tender slow-braised lamb layered with fragrant basmati and golden fried onions.",
    price: "£11",
    tag: "Non-Veg",
    img: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600&h=700&fit=crop&auto=format",
  },
  {
    name: "Paneer Biryani",
    desc: "Cottage cheese marinated in house spices, layered with aromatic saffron rice.",
    price: "£8",
    tag: "Veg",
    img: "https://images.unsplash.com/photo-1633945274309-2c16c9682a8c?w=600&h=700&fit=crop&auto=format",
  },
  {
    name: "Prawn Biryani",
    desc: "Juicy king prawns tossed in coastal spices, fragrant with fresh herbs.",
    price: "£12",
    tag: "Non-Veg",
    img: "https://images.unsplash.com/photo-1719239885399-f87d992e0f18?w=600&h=700&fit=crop&auto=format",
  },
  {
    name: "Buttu Biryani",
    desc: "A lavish all-veg platter — Murari's signature celebration biryani.",
    price: "£12",
    tag: "Veg",
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&h=700&fit=crop&auto=format",
  },
  {
    name: "Gongura Chicken Biryani",
    desc: "Andhra-style sorrel-leaf marinade gives this biryani its unmistakable tang.",
    price: "£10",
    tag: "Non-Veg",
    img: "https://images.unsplash.com/photo-1697155406055-2db32d47ca07?w=600&h=700&fit=crop&auto=format",
  },
];

const MENU_TABS = ["Veg Biryanis", "Non-Veg Biryanis", "Veg Starters", "Non-Veg Starters"];

const MENU_DATA: Record<string, { name: string; price: string }[]> = {
  "Veg Biryanis": [
    { name: "Veg Dum Biryani", price: "£7" },
    { name: "Paneer Biryani", price: "£8" },
    { name: "Mushroom Biryani", price: "£8" },
    { name: "Malai Paneer Biryani", price: "£8" },
    { name: "Gongura Paneer Biryani", price: "£9" },
    { name: "Gongura Mushroom Biryani", price: "£9" },
    { name: "Kaju Paneer Biryani", price: "£9" },
    { name: "Paneer 65 Biryani", price: "£9" },
    { name: "Gutti Vankaya Biryani", price: "£9" },
    { name: "Buttu Biryani (All Veg)", price: "£12" },
  ],
  "Non-Veg Biryanis": [
    { name: "Chicken Dum Biryani", price: "£8" },
    { name: "Chicken Mughlai Biryani", price: "£9" },
    { name: "Chicken Fry Piece Biryani", price: "£9" },
    { name: "Chicken Joint Biryani", price: "£10" },
    { name: "Chicken 65 Biryani", price: "£10" },
    { name: "Egg Biryani", price: "£8" },
    { name: "Gongura Egg Biryani", price: "£9" },
    { name: "Lamb Biryani", price: "£11" },
    { name: "Gongura Lamb Biryani", price: "£11" },
    { name: "Fish 65 Biryani", price: "£10" },
    { name: "Prawn Biryani", price: "£12" },
    { name: "Gongura Prawn Biryani", price: "£12" },
    { name: "Gongura Chicken Biryani", price: "£10" },
    { name: "Chicken Kheema Biryani", price: "£10" },
    { name: "Malai Lamb Biryani", price: "£12" },
    { name: "Malai Chicken Biryani", price: "£10" },
    { name: "Chicken Fry Dry Piece Biryani", price: "£11" },
    { name: "Lamb Biryani (All Cuts)", price: "£14" },
  ],
  "Veg Starters": [
    { name: "Paneer Majestic", price: "£8" },
    { name: "Paneer Manchurian", price: "£8" },
    { name: "Chilli Paneer", price: "£8" },
    { name: "Veg Manchurian", price: "£8" },
    { name: "Chilli Gobi", price: "£8" },
    { name: "Gobi Manchurian", price: "£8" },
    { name: "Chilli Mushroom", price: "£8" },
    { name: "Paneer 65", price: "£8" },
    { name: "Gobi 65", price: "£8" },
    { name: "Mushroom 65", price: "£9" },
    { name: "Mushroom Manchurian", price: "£9" },
    { name: "Crispy Paneer Bhajoda", price: "£9" },
    { name: "Paneer Fingers", price: "£9" },
    { name: "Honey Chilli Paneer", price: "£9" },
  ],
  "Non-Veg Starters": [
    { name: "Chicken 65", price: "£9" },
    { name: "Chicken Manchurian", price: "£9" },
    { name: "Chilli Chicken", price: "£9" },
    { name: "Chicken Majestic", price: "£9" },
    { name: "Kaju Chicken Pakoda", price: "£10" },
    { name: "Chicken Pakoda", price: "£9" },
    { name: "Honey Chilli Chicken", price: "£10" },
    { name: "Prawn Tawa Fry", price: "£10" },
    { name: "Chilli Prawns", price: "£12" },
    { name: "Prawn Ghee Roast", price: "£12" },
    { name: "Chicken Ghee Roast", price: "£10" },
    { name: "Apollo Fish", price: "£10" },
    { name: "Chilli Fish", price: "£11" },
    { name: "Fish Pakoda", price: "£11" },
    { name: "Egg 65", price: "£9" },
    { name: "Chicken Lollipops", price: "£10" },
    { name: "Chilli Wings", price: "£10" },
  ],
};

const REVIEWS = [
  {
    name: "Priya Sharma",
    rating: 5,
    text: "Absolutely incredible biryani — the Chicken Dum is cooked to perfection. The aroma alone takes you straight to Hyderabad. Best Indian restaurant in Coventry by far!",
    date: "June 2025",
  },
  {
    name: "James Mitchell",
    rating: 5,
    text: "Tried the Gongura Lamb Biryani on a friend's recommendation and it blew my mind. That tangy gongura flavour is unlike anything else I've had. Will be back every week.",
    date: "May 2025",
  },
  {
    name: "Anita Patel",
    rating: 5,
    text: "The Paneer Majestic and Prawn Biryani combo is unbeatable. Service is warm, portions are generous, and the food is utterly authentic. A hidden gem on Gosford Street.",
    date: "April 2025",
  },
  {
    name: "David Okonkwo",
    rating: 5,
    text: "I'm a biryani connoisseur and Murari ranks among the top three I've ever tried. The spice balance is masterful — flavourful without being overwhelming.",
    date: "March 2025",
  },
];

// ─── hooks ───────────────────────────────────────────────────────────────────

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── components ──────────────────────────────────────────────────────────────

function GoldDivider() {
  return (
    <div className="flex items-center gap-4 my-6">
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, #C9A84C)" }} />
      <Utensils size={16} style={{ color: "#C9A84C" }} />
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to left, transparent, #C9A84C)" }} />
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs tracking-[0.35em] uppercase font-medium mb-3" style={{ color: "#C9A84C", fontFamily: "'Cinzel', serif" }}>
      {children}
    </p>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (section: string) => {
    const id = section.toLowerCase().replace(/\s+/g, "-");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(8,6,4,0.96)"
          : "linear-gradient(to bottom, rgba(8,6,4,0.8), transparent)",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => scrollTo("home")} className="flex items-center gap-3">
          <ImageWithFallback
            src={logoImg}
            alt="Murari Restaurant logo"
            className="h-10 w-auto object-contain"
          />
        </button>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <motion.button
                onClick={() => scrollTo(link)}
                className="relative text-sm tracking-widest uppercase"
                style={{ fontFamily: "'Cinzel', serif", color: "#F2E0BC" }}
                whileHover="hover"
              >
                {link}
                <motion.span
                  variants={{
                    hover: { scaleX: 1, opacity: 1 },
                  }}
                  initial={{ scaleX: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="absolute -bottom-1 left-0 right-0 h-px origin-left"
                  style={{ background: "#C9A84C" }}
                />
              </motion.button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <motion.a
          href="tel:+441234567890"
          className="hidden lg:flex items-center gap-2 px-5 py-2 text-sm tracking-widest uppercase"
          style={{
            fontFamily: "'Cinzel', serif",
            color: "#080604",
            background: "#C9A84C",
            borderRadius: "2px",
          }}
          whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(201,168,76,0.4)" }}
          whileTap={{ scale: 0.97 }}
        >
          <Phone size={14} />
          Book a Table
        </motion.a>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2"
          style={{ color: "#C9A84C" }}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden lg:hidden"
            style={{ background: "rgba(8,6,4,0.98)", borderTop: "1px solid rgba(201,168,76,0.15)" }}
          >
            <ul className="flex flex-col px-6 py-6 gap-5">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <button
                    onClick={() => scrollTo(link)}
                    className="text-sm tracking-widest uppercase"
                    style={{ fontFamily: "'Cinzel', serif", color: "#F2E0BC" }}
                  >
                    {link}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* BG image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=1800&h=1200&fit=crop&auto=format"
          alt="Murari restaurant biryani hero"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(8,6,4,0.90) 0%, rgba(8,6,4,0.70) 50%, rgba(8,6,4,0.88) 100%)",
          }}
        />
        {/* Gold vignette bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{ background: "linear-gradient(to top, #080604, transparent)" }}
        />
      </div>

      {/* Floating spice particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 4 + i * 2,
            height: 4 + i * 2,
            background: "#C9A84C",
            opacity: 0.2 + i * 0.05,
            left: `${10 + i * 14}%`,
            top: `${20 + (i % 3) * 20}%`,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs tracking-[0.5em] uppercase mb-6" style={{ color: "#C9A84C", fontFamily: "'Cinzel', serif" }}>
            Authentic Indian Cuisine · Coventry
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <ImageWithFallback
            src={logoImg}
            alt="Murari"
            className="h-24 md:h-32 w-auto mx-auto object-contain"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-xl md:text-2xl font-light mb-6 leading-relaxed"
          style={{ fontFamily: "'Raleway', sans-serif", color: "#F2E0BC", letterSpacing: "0.08em" }}
        >
          Where every grain of rice tells<br />
          <em style={{ color: "#C9A84C" }}>a story of Andhra</em>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3 text-sm tracking-widest uppercase"
            style={{
              fontFamily: "'Cinzel', serif",
              background: "#C9A84C",
              color: "#080604",
              borderRadius: "2px",
              fontWeight: 600,
            }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(201,168,76,0.45)" }}
            whileTap={{ scale: 0.97 }}
          >
            Explore Menu
          </motion.button>
          <motion.button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3 text-sm tracking-widest uppercase"
            style={{
              fontFamily: "'Cinzel', serif",
              color: "#C9A84C",
              border: "1px solid rgba(201,168,76,0.5)",
              borderRadius: "2px",
            }}
            whileHover={{ borderColor: "#C9A84C", background: "rgba(201,168,76,0.08)" }}
            whileTap={{ scale: 0.97 }}
          >
            Find Us
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ color: "#C9A84C" }}
            className="flex justify-center"
          >
            <ChevronDown size={24} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── About ───────────────────────────────────────────────────────────────────

function About() {
  const { ref, inView } = useInView();
  return (
    <section id="about" ref={ref} className="py-28 px-6 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Image stack */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden" style={{ borderRadius: "2px" }}>
            <img
              src="https://images.unsplash.com/photo-1760982685506-f7a12e0eb0fc?w=800&h=900&fit=crop&auto=format"
              alt="Saffron and cardamom spices"
              className="w-full h-96 lg:h-[520px] object-cover"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(8,6,4,0.6) 0%, transparent 60%)" }}
            />
          </div>
          {/* Gold accent corner */}
          <div
            className="absolute -bottom-4 -right-4 w-24 h-24"
            style={{ border: "2px solid #C9A84C", opacity: 0.5, borderRadius: "2px" }}
          />
          <div
            className="absolute -top-4 -left-4 w-16 h-16"
            style={{ border: "2px solid #C9A84C", opacity: 0.3, borderRadius: "2px" }}
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionLabel>Our Story</SectionLabel>
          <h2
            className="text-4xl lg:text-5xl font-semibold mb-6 leading-tight"
            style={{ fontFamily: "'Cinzel', serif", color: "#F2E0BC" }}
          >
            The Soul of
            <br />
            <span style={{ color: "#C9A84C" }}>Andhra Pradesh</span>
            <br />
            in Coventry
          </h2>
          <GoldDivider />
          <p
            className="text-base leading-8 mb-5"
            style={{ fontFamily: "'Raleway', sans-serif", color: "#9A8B6A", fontWeight: 300 }}
          >
            Murari was born from a deep love for the layered, fragrant biryanis of Andhra Pradesh. Every recipe we serve carries generations of tradition — slow-cooked with patience, whole spices, and a reverence for authentic flavour.
          </p>
          <p
            className="text-base leading-8 mb-8"
            style={{ fontFamily: "'Raleway', sans-serif", color: "#9A8B6A", fontWeight: 300 }}
          >
            Nestled on Gosford Street in the heart of Coventry, we bring the vibrant tastes of South India — from our signature Gongura-leaf biryanis to hand-crafted starters — to every table we serve.
          </p>

          <div className="grid grid-cols-3 gap-6">
            {[
              { num: "50+", label: "Dishes" },
              { num: "5★", label: "Rated" },
              { num: "100%", label: "Authentic" },
            ].map(({ num, label }) => (
              <div key={label} className="text-center" style={{ borderLeft: "1px solid rgba(201,168,76,0.2)", paddingLeft: "1rem" }}>
                <p className="text-2xl font-bold" style={{ fontFamily: "'Cinzel', serif", color: "#C9A84C" }}>{num}</p>
                <p className="text-xs tracking-widest uppercase mt-1" style={{ color: "#9A8B6A", fontFamily: "'Raleway', sans-serif" }}>{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Featured Biryanis ───────────────────────────────────────────────────────

function FeaturedBiryanis() {
  const { ref, inView } = useInView(0.1);
  return (
    <section id="biryanis" ref={ref} className="py-24 px-6" style={{ background: "#0D0B07" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <SectionLabel>Our Specialities</SectionLabel>
          <h2
            className="text-4xl lg:text-5xl font-semibold"
            style={{ fontFamily: "'Cinzel', serif", color: "#F2E0BC" }}
          >
            Signature <span style={{ color: "#C9A84C" }}>Biryanis</span>
          </h2>
          <GoldDivider />
          <p
            className="text-base max-w-xl mx-auto"
            style={{ fontFamily: "'Raleway', sans-serif", color: "#9A8B6A", fontWeight: 300, lineHeight: "1.9" }}
          >
            Slow-cooked on dum in sealed vessels, each biryani is a ceremony — layers of basmati, marinated protein, caramelised onions and saffron-infused steam.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_BIRYANIS.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="relative overflow-hidden group cursor-pointer"
              style={{ background: "#110E08", borderRadius: "2px", border: "1px solid rgba(201,168,76,0.12)" }}
            >
              <div className="overflow-hidden h-56">
                <motion.img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(to top, rgba(8,6,4,0.7) 0%, transparent 60%)" }}
                />
              </div>
              {/* Tag */}
              <div className="absolute top-3 right-3">
                <span
                  className="flex items-center gap-1 px-2 py-1 text-xs tracking-widest uppercase"
                  style={{
                    fontFamily: "'Cinzel', serif",
                    background: item.tag === "Veg" ? "rgba(34,120,34,0.85)" : "rgba(140,30,30,0.85)",
                    color: "#fff",
                    borderRadius: "2px",
                    fontSize: "0.6rem",
                  }}
                >
                  {item.tag === "Veg" ? <Leaf size={9} /> : <Utensils size={9} />}
                  {item.tag}
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3
                    className="text-base font-semibold leading-snug"
                    style={{ fontFamily: "'Cinzel', serif", color: "#F2E0BC" }}
                  >
                    {item.name}
                  </h3>
                  <span
                    className="text-base font-bold shrink-0"
                    style={{ fontFamily: "'Cinzel', serif", color: "#C9A84C" }}
                  >
                    {item.price}
                  </span>
                </div>
                <p className="text-sm leading-6" style={{ fontFamily: "'Raleway', sans-serif", color: "#9A8B6A", fontWeight: 300 }}>
                  {item.desc}
                </p>
              </div>

              {/* Gold bottom line on hover */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-px"
                style={{ background: "#C9A84C", scaleX: 0, transformOrigin: "left" }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Menu ────────────────────────────────────────────────────────────────────

function MenuSection() {
  const { ref, inView } = useInView(0.1);
  const [activeTab, setActiveTab] = useState("Veg Biryanis");

  return (
    <section id="menu" ref={ref} className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <SectionLabel>Full Menu</SectionLabel>
          <h2
            className="text-4xl lg:text-5xl font-semibold"
            style={{ fontFamily: "'Cinzel', serif", color: "#F2E0BC" }}
          >
            What We <span style={{ color: "#C9A84C" }}>Serve</span>
          </h2>
          <GoldDivider />
          <p className="text-sm mb-2" style={{ fontFamily: "'Raleway', sans-serif", color: "#9A8B6A" }}>
            119 Gosford Street, Coventry, CV1 5DL
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {MENU_TABS.map((tab) => (
            <motion.button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-5 py-2 text-xs tracking-widest uppercase relative overflow-hidden"
              style={{
                fontFamily: "'Cinzel', serif",
                borderRadius: "2px",
                border: `1px solid ${activeTab === tab ? "#C9A84C" : "rgba(201,168,76,0.2)"}`,
                color: activeTab === tab ? "#080604" : "#9A8B6A",
                background: activeTab === tab ? "#C9A84C" : "transparent",
              }}
              whileHover={{ borderColor: "#C9A84C" }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.2 }}
            >
              {tab}
            </motion.button>
          ))}
        </div>

        {/* Menu items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid sm:grid-cols-2 gap-x-12 gap-y-0"
            style={{ border: "1px solid rgba(201,168,76,0.12)", borderRadius: "2px", padding: "2rem" }}
          >
            {MENU_DATA[activeTab].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center justify-between py-3 group"
                style={{ borderBottom: "1px solid rgba(201,168,76,0.07)" }}
              >
                <span
                  className="text-sm group-hover:text-amber-200 transition-colors duration-200"
                  style={{ fontFamily: "'Raleway', sans-serif", color: "#F2E0BC", fontWeight: 400 }}
                >
                  {item.name}
                </span>
                <div className="flex items-center gap-2 ml-4 shrink-0">
                  <div className="flex-1 h-px" style={{ width: "2rem", background: "rgba(201,168,76,0.2)" }} />
                  <span
                    className="text-sm font-semibold"
                    style={{ fontFamily: "'Cinzel', serif", color: "#C9A84C" }}
                  >
                    {item.price}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Full menu image reference */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-xs tracking-widest uppercase mb-4" style={{ fontFamily: "'Cinzel', serif", color: "#9A8B6A" }}>
            Full Printed Menu
          </p>
          <div
            className="overflow-hidden mx-auto max-w-2xl"
            style={{ border: "1px solid rgba(201,168,76,0.2)", borderRadius: "2px" }}
          >
            <ImageWithFallback
              src={menuImg}
              alt="Murari full food menu"
              className="w-full object-contain"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Reviews ─────────────────────────────────────────────────────────────────

function Reviews() {
  const { ref, inView } = useInView(0.1);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % REVIEWS.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="reviews"
      ref={ref}
      className="py-24 px-6"
      style={{ background: "#0D0B07" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <SectionLabel>What Guests Say</SectionLabel>
          <h2
            className="text-4xl lg:text-5xl font-semibold"
            style={{ fontFamily: "'Cinzel', serif", color: "#F2E0BC" }}
          >
            Guest <span style={{ color: "#C9A84C" }}>Reviews</span>
          </h2>
          <GoldDivider />
        </motion.div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {REVIEWS.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              whileHover={{ y: -4 }}
              className="p-8 relative"
              style={{
                background: "#110E08",
                border: `1px solid ${active === i ? "rgba(201,168,76,0.4)" : "rgba(201,168,76,0.1)"}`,
                borderRadius: "2px",
                transition: "border-color 0.5s ease",
              }}
            >
              {/* Quote mark */}
              <div
                className="absolute top-6 right-8 text-6xl leading-none select-none"
                style={{ color: "rgba(201,168,76,0.12)", fontFamily: "'Cinzel', serif" }}
              >
                "
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(r.rating)].map((_, si) => (
                  <Star key={si} size={14} fill="#C9A84C" stroke="none" />
                ))}
              </div>

              <p
                className="text-sm leading-7 mb-6 italic"
                style={{ fontFamily: "'Raleway', sans-serif", color: "#C8B899", fontWeight: 300 }}
              >
                "{r.text}"
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold" style={{ fontFamily: "'Cinzel', serif", color: "#F2E0BC" }}>
                    {r.name}
                  </p>
                  <p className="text-xs mt-0.5" style={{ fontFamily: "'Raleway', sans-serif", color: "#9A8B6A" }}>
                    {r.date}
                  </p>
                </div>
                <div className="flex gap-1">
                  {REVIEWS.map((_, di) => (
                    <button
                      key={di}
                      onClick={() => setActive(di)}
                      className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                      style={{ background: di === active ? "#C9A84C" : "rgba(201,168,76,0.25)" }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact & Location ───────────────────────────────────────────────────────

function Contact() {
  const { ref, inView } = useInView();
  return (
    <section id="contact" ref={ref} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <SectionLabel>Visit Us</SectionLabel>
          <h2
            className="text-4xl lg:text-5xl font-semibold"
            style={{ fontFamily: "'Cinzel', serif", color: "#F2E0BC" }}
          >
            Find <span style={{ color: "#C9A84C" }}>Murari</span>
          </h2>
          <GoldDivider />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            {[
              {
                icon: <MapPin size={20} style={{ color: "#C9A84C" }} />,
                label: "Address",
                lines: ["119 Gosford Street", "Coventry, CV1 5DL", "United Kingdom"],
              },
              {
                icon: <Clock size={20} style={{ color: "#C9A84C" }} />,
                label: "Opening Hours",
                lines: [
                  "Mon – Thu: 12:00 – 22:30",
                  "Fri – Sat: 12:00 – 23:00",
                  "Sunday: 12:00 – 22:00",
                ],
              },
              {
                icon: <Phone size={20} style={{ color: "#C9A84C" }} />,
                label: "Reservations",
                lines: ["Walk-ins welcome", "Call ahead for large groups"],
              },
            ].map(({ icon, label, lines }) => (
              <div key={label} className="flex gap-5">
                <div
                  className="w-10 h-10 flex items-center justify-center shrink-0 mt-0.5"
                  style={{ border: "1px solid rgba(201,168,76,0.3)", borderRadius: "2px" }}
                >
                  {icon}
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase mb-1" style={{ fontFamily: "'Cinzel', serif", color: "#C9A84C" }}>
                    {label}
                  </p>
                  {lines.map((l) => (
                    <p key={l} className="text-sm leading-6" style={{ fontFamily: "'Raleway', sans-serif", color: "#9A8B6A", fontWeight: 300 }}>
                      {l}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            <motion.a
              href="https://maps.google.com/?q=119+Gosford+Street,+Coventry,+CV1+5DL"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm tracking-widest uppercase"
              style={{
                fontFamily: "'Cinzel', serif",
                border: "1px solid rgba(201,168,76,0.4)",
                color: "#C9A84C",
                borderRadius: "2px",
              }}
              whileHover={{ background: "rgba(201,168,76,0.1)", borderColor: "#C9A84C" }}
              whileTap={{ scale: 0.97 }}
            >
              <MapPin size={14} />
              Get Directions
            </motion.a>
          </motion.div>

          {/* Map embed */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
            style={{ border: "1px solid rgba(201,168,76,0.2)", borderRadius: "2px", height: "420px" }}
          >
            <iframe
              title="Murari Restaurant Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2437.5!2d-1.5032678!3d52.4065188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48774bfde8e1d109%3A0x9c555c998e6f6a06!2sMurari!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer
      className="py-12 px-6 text-center"
      style={{
        background: "#050403",
        borderTop: "1px solid rgba(201,168,76,0.15)",
      }}
    >
      <div className="max-w-4xl mx-auto">
        <ImageWithFallback
          src={logoImg}
          alt="Murari"
          className="h-12 w-auto mx-auto object-contain mb-6 opacity-80"
        />
        <p className="text-xs tracking-widest uppercase mb-2" style={{ fontFamily: "'Cinzel', serif", color: "#C9A84C" }}>
          Authentic Indian Cuisine
        </p>
        <p className="text-xs mb-6" style={{ fontFamily: "'Raleway', sans-serif", color: "#9A8B6A" }}>
          119 Gosford Street, Coventry, CV1 5DL
        </p>

        <div className="flex justify-center gap-8 mb-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
              className="text-xs tracking-widest uppercase hover:opacity-100 transition-opacity"
              style={{ fontFamily: "'Cinzel', serif", color: "#9A8B6A", opacity: 0.7 }}
            >
              {link}
            </button>
          ))}
        </div>

        <div style={{ height: "1px", background: "rgba(201,168,76,0.1)", marginBottom: "1.5rem" }} />
        <p className="text-xs" style={{ fontFamily: "'Raleway', sans-serif", color: "#9A8B6A", opacity: 0.5 }}>
          © {new Date().getFullYear()} Murari Restaurant. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div
      className="min-h-screen"
      style={{ background: "#080604", fontFamily: "'Raleway', sans-serif" }}
    >
      <style>{`
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #080604; }
        ::-webkit-scrollbar-thumb { background: rgba(201,168,76,0.3); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(201,168,76,0.6); }
      `}</style>
      <Navbar />
      <Hero />
      <About />
      <FeaturedBiryanis />
      <MenuSection />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
}
