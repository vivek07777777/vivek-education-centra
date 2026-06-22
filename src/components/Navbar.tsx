import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, GraduationCap, Sparkles } from "lucide-react";

interface NavbarProps {
  onOpenCounselingModal: () => void;
}

export default function Navbar({ onOpenCounselingModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Background shift on scroll
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Calculate scroll progress percentage
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About Us", href: "#about-us" },
    { name: "Programs", href: "#courses" },
    { name: "Gallery", href: "#gallery" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Location", href: "#location" },
    { name: "FAQs", href: "#faqs" },
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    // Run in a small timeout to let mobile menu closing animations initiate and avoid scrolling stutter/interruption
    setTimeout(() => {
      if (href === "#" || href === "") {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
        return;
      }

      const id = href.startsWith("#") ? href.slice(1) : href;
      const element = document.getElementById(id);
      if (element) {
        // Calculate navbar height offset dynamically or fallback
        const navbar = document.getElementById("main-navbar");
        const offset = navbar ? navbar.offsetHeight : 82;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - offset;

        try {
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        } catch (err) {
          window.scrollTo(0, offsetPosition);
        }
      }
    }, 100);
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 w-full flex flex-col">
      {/* Top Banner (Mini News Bar / Notification) */}
      <div
        id="top-announcement"
        className={`bg-navy-950 text-gold-300 px-4 text-xs font-mono border-b border-gold-500/10 flex justify-between items-center relative transition-all duration-300 overflow-hidden ${
          scrolled
            ? "max-h-0 py-0 opacity-0 border-none"
            : "max-h-12 py-1.5 opacity-100"
        }`}
      >
        <div className="flex items-center gap-1.5 mx-auto sm:mx-0">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-semibold text-[10px] uppercase bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20">
            Admissions Open 2026-27
          </span>
          <span className="hidden sm:inline text-white/80">
            Batch commencing next Monday! Limited seats to guarantee individual
            focus.
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-white/90">
          <span className="flex items-center gap-1">
            <Phone className="w-3.5 h-3.5 text-gold-400" />
            <a
              href="tel:+918742022141"
              className="hover:text-gold-400 font-medium transition-colors"
            >
              +91 87420 22141
            </a>
          </span>
          <span className="text-gold-400/30">|</span>
          <span className="text-xs text-white/50">
            Kota's Elite Specialist Classroom
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        id="main-navbar"
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-navy-950/95 backdrop-blur-md shadow-2xl border-b border-gold-500/15 py-2.5"
            : "bg-navy-950 py-4 border-b border-white/5"
        }`}
      >
        {/* Scroll Progress Bar */}
        <div
          id="scroll-progress-indicator"
          className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-gold-500 via-yellow-400 to-gold-600 transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Dual Language Premium Branding */}
            <a
              href="#"
              onClick={(e) => handleLinkClick(e, "#")}
              className="flex items-center gap-2 xl:gap-3 group shrink-0"
            >
              <div className="relative p-1.5 xl:p-2.5 bg-gradient-to-br from-navy-800 to-navy-950 rounded-xl border border-gold-500/40 group-hover:border-gold-400 group-hover:glow-gold transition-all duration-300 shrink-0">
                <img
                  src="./logo.png"
                  alt="Vivek Education Centre"
                  className="w-10 h-10 xl:w-12 xl:h-12 object-contain"
                />
              </div>

              <div className="flex flex-col min-w-0">
                <span className="font-display text-xs xl:text-sm font-extrabold tracking-widest text-white leading-none whitespace-nowrap">
                  VIVEK EDUCATION CENTRE
                </span>
                <span className="text-[10px] text-white/60 tracking-wider font-mono font-medium mt-0.5 uppercase whitespace-nowrap hidden xl:inline-block">
                  Physics & Chemistry | NEET Specialist
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2.5 whitespace-nowrap">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="px-2 xl:px-3 py-2 text-xs xl:text-sm text-white/85 hover:text-gold-400 font-medium transition-all duration-200 rounded-lg hover:bg-white/5 whitespace-nowrap"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Premium action buttons */}
            <div className="hidden md:flex items-center gap-2 xl:gap-4 whitespace-nowrap">
              <a
                href="tel:+918742022141"
                className="flex items-center gap-1.5 px-2 xl:px-3 py-1.5 border border-white/10 hover:border-gold-500/30 rounded-lg text-xs xl:text-sm text-white/90 hover:text-gold-400 transition-all font-medium whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-gold-500" />
                <span>Call +91 87420 22141</span>
              </a>
              <motion.button
                id="cta-enroll-header"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenCounselingModal}
                className="px-3 xl:px-5 py-2.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold text-xs xl:text-sm rounded-xl tracking-wide shadow-lg hover:shadow-gold-500/20 transition-all duration-200 flex items-center gap-1.5 border border-gold-300/35 whitespace-nowrap"
              >
                Enroll Now
              </motion.button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center lg:hidden">
              <button
                id="btn-mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-white/80 hover:text-gold-400 focus:outline-none transition-colors border border-white/5 hover:bg-white/5"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Fullscreen Overlay Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden border-t border-gold-500/10 overflow-hidden bg-navy-950"
            >
              <div className="px-4 pt-3 pb-6 space-y-2 border-b border-gold-500/10">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="block px-4 py-3 rounded-xl text-base text-white/90 hover:text-gold-400 hover:bg-white/5 transition-all"
                  >
                    {link.name}
                  </a>
                ))}

                <div className="pt-4 border-t border-white/5 space-y-3">
                  <a
                    href="tel:+918742022141"
                    className="flex items-center justify-center gap-2.5 w-full py-3 px-4 border border-gold-500/20 hover:border-gold-400 rounded-xl text-white/90 hover:text-gold-400 text-center text-sm font-semibold bg-navy-900 transition-all"
                  >
                    <Phone className="w-4 h-4 text-gold-400" />
                    <span>Call +91 87420 22141</span>
                  </a>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenCounselingModal();
                    }}
                    className="w-full py-3 px-4 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 text-center text-sm font-bold rounded-xl shadow-lg transition-all border border-gold-400/20"
                  >
                    Enroll & Book Free Trial
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
}
