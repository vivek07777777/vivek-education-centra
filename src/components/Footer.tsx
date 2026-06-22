import { GraduationCap, Phone, MapPin, Youtube, Facebook, Instagram, Twitter, ArrowUp, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigateToSection: (sectionId: string) => void;
}

export default function Footer({ onNavigateToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer id="footer" className="bg-navy-950 text-white pt-16 pb-8 border-t border-gold-500/10 relative overflow-hidden text-left">
      {/* Decorative vector overlays */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-500/5 rounded-full blur-[70px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid: Info columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-white/5 pb-10">
          
          {/* Column 1: Core Branding */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-navy-900 rounded-xl border border-gold-500/35">
                <GraduationCap className="w-6 h-6 text-gold-400" />
              </div>
              <div>
                <span className="font-devanagari text-base font-bold tracking-wide text-gold-400 block leading-tight">
                  विवेक एजुकेशन सेंटर
                </span>
                <span className="font-display text-sm font-extrabold tracking-wider text-white block uppercase">
                  VIVEK EDUCATION CENTRE
                </span>
              </div>
            </div>

            <p className="text-white/60 font-sans font-light text-sm leading-relaxed max-w-sm">
              Kota's dedicated premier coaching specialist for NEET-UG aspirants seeking absolute master-level confidence in Physics and Chemistry. Designed for excellence, backed by personal focus.
            </p>

            {/* Social icons */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-mono tracking-widest text-gold-400/80 uppercase font-black">
                Follow Academic Channels
              </h4>
              <div className="flex gap-2">
                {[
                  { icon: <Facebook className="w-4 h-4" />, href: 'https://facebook.com/vivekeducation' },
                  { icon: <Instagram className="w-4 h-4" />, href: 'https://instagram.com/vivekeducation' },
                  { icon: <Twitter className="w-4 h-4" />, href: 'https://twitter.com/vivekeducation' },
                  { icon: <Youtube className="w-4 h-4" />, href: 'https://youtube.com/vivekeducation' }
                ].map((soc, idx) => (
                  <a
                    key={idx}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-lg bg-navy-900 hover:bg-gold-500 hover:text-navy-950 border border-white/5 hover:border-gold-400 transition-all text-white/70"
                  >
                    {soc.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Program Quick Links */}
          <div className="lg:col-span-2.5 space-y-4">
            <h4 className="text-xs font-mono font-extrabold text-gold-400 uppercase tracking-widest border-l-2 border-gold-400 pl-2">
              NEET Programs
            </h4>
            <ul className="space-y-2 text-sm text-white/70 font-sans font-light">
              <li>
                <a href="#courses" onClick={(e) => { e.preventDefault(); onNavigateToSection('courses'); }} className="hover:text-gold-400 transition-colors">
                  NEET Physics Mastery
                </a>
              </li>
              <li>
                <a href="#courses" onClick={(e) => { e.preventDefault(); onNavigateToSection('courses'); }} className="hover:text-gold-400 transition-colors">
                  NEET Chemistry Excellence
                </a>
              </li>
              <li>
                <a href="#courses" onClick={(e) => { e.preventDefault(); onNavigateToSection('courses'); }} className="hover:text-gold-400 transition-colors">
                  2-Yr Foundation Course
                </a>
              </li>
              <li>
                <a href="#courses" onClick={(e) => { e.preventDefault(); onNavigateToSection('courses'); }} className="hover:text-gold-400 transition-colors">
                  1-Yr Intensive Target Batch
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Institute Link lists */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-extrabold text-gold-400 uppercase tracking-widest border-l-2 border-gold-400 pl-2">
              Institute Info
            </h4>
            <ul className="space-y-2 text-sm text-white/70 font-sans font-light">
              <li>
                <a href="#why-vec" onClick={(e) => { e.preventDefault(); onNavigateToSection('why-vec'); }} className="hover:text-gold-400 transition-colors">
                  Our Advantage
                </a>
              </li>
              <li>
                <a href="#about-us" onClick={(e) => { e.preventDefault(); onNavigateToSection('about-us'); }} className="hover:text-gold-400 transition-colors">
                  About Foundations
                </a>
              </li>
              <li>
                <a href="#results" onClick={(e) => { e.preventDefault(); onNavigateToSection('results'); }} className="hover:text-gold-400 transition-colors">
                  VEC Statistics
                </a>
              </li>
              <li>
                <a href="#testimonials" onClick={(e) => { e.preventDefault(); onNavigateToSection('testimonials'); }} className="hover:text-gold-400 transition-colors">
                  Student Verification
                </a>
              </li>
              <li>
                <a href="#faqs" onClick={(e) => { e.preventDefault(); onNavigateToSection('faqs'); }} className="hover:text-gold-400 transition-colors">
                  FAQ Centre
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Quick Access */}
          <div className="lg:col-span-2.5 space-y-4">
            <h4 className="text-xs font-mono font-extrabold text-gold-400 uppercase tracking-widest border-l-2 border-gold-400 pl-2">
              Campuse Desk
            </h4>
            <div className="space-y-3.5 text-xs sm:text-sm text-white/70 font-sans font-light">
              <div className="flex gap-2">
                <MapPin className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  C-91, Landmark City Kunadi,<br />
                  Kota, Rajasthan 324008
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold-500 flex-shrink-0" />
                <a href="tel:+918742022141" className="hover:text-gold-300 font-bold text-white transition-colors">
                  +91 87420 22141
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Lower Row: Back-To-Top and Copyright indicators */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40">
          <div className="space-y-1 text-center sm:text-left">
            <span>© {currentYear} Vivek Education Centre (विवेक एजुकेशन सेंटर), Kota. All rights reserved.</span>
            <p className="text-[10px] text-white/20">Target Keywords: NEET Coaching Kunadi Kota | Best Chemistry Coaching Kota | Best Physics Coaching Kota | Near Allen Samyak</p>
          </div>
          
          <button
            id="footer-back-to-top"
            onClick={handleScrollToTop}
            className="p-3 bg-navy-900 hover:bg-gold-500 hover:text-navy-950 border border-white/5 rounded-xl transition-all shadow-md flex items-center gap-2 font-display text-white"
          >
            <span className="font-bold text-[10px] uppercase">Back To Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
