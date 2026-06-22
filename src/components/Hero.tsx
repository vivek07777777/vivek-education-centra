import { motion } from 'motion/react';
import { Star, MapPin, Award, BookOpen, ChevronRight, Binary, Sparkles, Send, ShieldCheck, Atom } from 'lucide-react';

interface HeroProps {
  onOpenCounselingModal: () => void;
  onNavigateToSection: (sectionId: string) => void;
}

export default function Hero({ onOpenCounselingModal, onNavigateToSection }: HeroProps) {
  // Common formulas from Physics and Chemistry to float as premium vector decals
  const floatingFormulas = [
    { text: 'E = hν', top: '12%', left: '8%', delay: 0 },
    { text: 'F = -G(Mm)/r²', top: '75%', left: '12%', delay: 1.5 },
    { text: 'pV = nRT', top: '22%', left: '84%', delay: 0.8 },
    { text: '-ħ²/2m ∇²Ψ + VΨ = EΨ', top: '80%', left: '76%', delay: 2.2 },
    { text: 'pH = -log[H+]', top: '50%', left: '90%', delay: 1.2 },
  ];

  const floatingElements = [
    { name: 'Au', mass: '196.97', top: '15%', left: '42%', color: 'border-amber-500/30 text-amber-400 bg-amber-500/5', delay: 0.5 },
    { name: 'U', mass: '238.02', top: '65%', left: '45%', color: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/5', delay: 1.9 },
  ];

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center bg-navy-950 text-white overflow-hidden pt-36 pb-16 sm:pt-40 sm:pb-20 lg:pt-48 lg:pb-24 grid-bg px-4 sm:px-6 lg:px-8 border-b border-gold-500/10">
      {/* Background radial spotlights */}
      <div className="absolute top-1/4 left-1/4 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-gold-600/10 rounded-full blur-[120px] mix-blend-color-dodge -translate-x-1/2 -translate-y-1/2 pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-navy-500/15 rounded-full blur-[140px] mix-blend-color-dodge translate-x-1/2 translate-y-1/2 pointer-events-none animate-pulse-slow" />

      {/* Grid line accents */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/0 via-navy-950/40 to-navy-950 pointer-events-none" />

      {/* Floating vector formulas */}
      {floatingFormulas.map((f, i) => (
        <motion.div
          key={i}
          className="absolute font-mono text-[10px] sm:text-xs md:text-sm font-semibold tracking-wide text-white/10 select-none hidden md:inline-block pointer-events-none"
          style={{ top: f.top, left: f.left }}
          animate={{
            y: [0, -12, 0],
            opacity: [0.1, 0.22, 0.1],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: f.delay,
          }}
        >
          {f.text}
        </motion.div>
      ))}

      {/* Floating periodic table element cards */}
      {floatingElements.map((el, idx) => (
        <motion.div
          key={idx}
          className={`absolute pointer-events-none hidden lg:flex flex-col items-center justify-center w-14 h-14 border rounded-xl p-1 text-center font-mono select-none ${el.color}`}
          style={{ top: el.top, left: el.left }}
          animate={{
            y: [0, -10, 0],
            rotate: [0, 3, -3, 0],
          }}
          transition={{
            duration: 10 + idx * 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: el.delay,
          }}
        >
          <span className="text-[8px] opacity-40">{92 - idx * 13}</span>
          <span className="text-sm font-bold leading-none">{el.name}</span>
          <span className="text-[7px] font-medium opacity-65">{el.mass}</span>
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: HERO ESSENTIALS */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-400/10 border border-gold-500/20 text-gold-300 font-mono text-xs sm:text-sm font-medium tracking-wide shadow-md"
            >
              <Award className="w-4 h-4 text-gold-400 animate-spin-slow" />
              <span>Kota's Trusted Specialist NEET Coaching</span>
            </motion.div>

            {/* Giant Academic Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-[1.1]"
              >
                Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-yellow-200 to-gold-500">Physics & Chemistry</span> for NEET-UG
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-white/80 font-sans font-light max-w-xl leading-relaxed"
              >
                Expert guidance, high-octane conceptual clarity, and rigorous practical problem-solving designed meticulously in Kota to maximize your medical target.
              </motion.p>
            </div>

            {/* Action CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-3 sm:items-center"
            >
              <button
                id="hero-cta-enroll"
                onClick={onOpenCounselingModal}
                className="px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold rounded-xl tracking-wide shadow-xl hover:shadow-gold-500/30 transition-all duration-300 flex items-center justify-center gap-2 group text-base md:text-lg border border-gold-300/40"
              >
                <span>Enroll Now</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-200" />
              </button>
              <button
                id="hero-cta-counsel"
                onClick={() => onNavigateToSection('contact-form')}
                className="px-8 py-4 bg-navy-900 hover:bg-navy-850 text-white font-semibold rounded-xl tracking-wide border border-white/10 hover:border-gold-500/30 transition-all duration-300 flex items-center justify-center gap-2 text-base md:text-lg"
              >
                <span>Book Free Counseling</span>
              </button>
            </motion.div>

            {/* Premium Stat Badges Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/5"
            >
              {[
                { label: '4.9 ★ Rating', desc: 'Google / Reviews' },
                { label: 'Specialist Focus', desc: 'Physics & Chemistry' },
                { label: 'Kota Hub Location', desc: 'Landmark City, Kunadi' },
                { label: 'Elite Mentorship', desc: 'High NEET Selection' }
              ].map((stat, i) => (
                <div key={i} className="flex flex-col p-3 rounded-lg bg-navy-900/45 border border-white/5 hover:border-gold-500/10 transition-colors">
                  <span className="text-sm font-bold text-gold-400 font-display">{stat.label}</span>
                  <span className="text-[11px] text-white/60 tracking-wide font-medium mt-0.5">{stat.desc}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT COLUMN: KOTA CLASSROOM GRAPHIC DASHBOARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 relative mt-6 lg:mt-0"
          >
            {/* Main Interactive Canvas Shield */}
            <div className="relative mx-auto max-w-[440px] aspect-square rounded-3xl overflow-hidden glass-panel border border-gold-500/25 p-6 flex flex-col justify-between glow-navy">
              
              {/* Radial Light behind logo */}
              <div className="absolute top-[35%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-gold-500/20 blur-[50px] animate-pulse pointer-events-none" />

              {/* Header inside Graphic Card */}
              <div className="flex justify-between items-start relative z-10">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                </div>
                <div className="font-mono text-[9px] text-gold-300 uppercase tracking-widest bg-gold-400/10 px-2 py-0.5 rounded border border-gold-500/10">
                  CRACK NEET-UG
                </div>
              </div>

              {/* Rotating Bohr Atom & Chemical Bonding Articulator */}
              <div className="flex-grow flex flex-col items-center justify-center relative z-10 py-4">
                
                {/* Simulated Bohr orbit */}
                <div className="relative w-48 h-48 flex items-center justify-center">
                  <motion.div
                    className="absolute w-44 h-44 rounded-full border border-dashed border-white/10 flex items-center justify-center"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="absolute top-0 w-2.5 h-2.5 bg-gold-400 rounded-full glow-gold" />
                    <div className="absolute bottom-6 left-6 w-2 h-2 bg-yellow-300 rounded-full glow-gold" />
                  </motion.div>

                  <motion.div
                    className="absolute w-28 h-28 rounded-full border border-double border-gold-500/20 flex items-center justify-center"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="absolute right-0 w-2 h-2 bg-yellow-400 rounded-full" />
                  </motion.div>

                  {/* Nucleus with proton & neutron balls */}
                  <div className="absolute flex flex-col items-center">
                    <Atom className="w-12 h-12 text-gold-400 animate-pulse neon-glow-gold" />
                    <span className="text-[9px] font-mono mt-1 text-gold-300/80 font-bold uppercase tracking-wider">NEUTRON CORE</span>
                  </div>

                  {/* Interactive floating elements */}
                  <div className="absolute -top-4 -right-2 bg-navy-900/90 border border-gold-500/20 rounded-xl px-3 py-1 text-[10px] font-mono flex items-center gap-1.5 shadow-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>Bonding: H-O-H 104.5°</span>
                  </div>

                  <div className="absolute -bottom-2 -left-6 bg-navy-900/90 border border-gold-500/20 rounded-xl px-3 py-1 text-[10px] font-mono flex items-center gap-1.5 shadow-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span>g = 9.8 m/s²</span>
                  </div>
                </div>
              </div>

              {/* Status Dashboard with Real Selection Rates */}
              <div className="border-t border-gold-500/10 pt-4 mt-2 space-y-3 relative z-10 bg-navy-950/40 p-2.5 rounded-xl">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-white/60">Kota Hub Status:</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    ACTIVE ADMISSIONS
                  </span>
                </div>
                <div className="flex gap-2">
                  <div className="flex-1 bg-white/5 border border-white/5 rounded-lg p-2 text-center">
                    <div className="text-[9px] text-white/50 uppercase tracking-widest font-mono">Physics Focus</div>
                    <div className="text-xs font-bold text-gold-400 mt-0.5">Problem Solving</div>
                  </div>
                  <div className="flex-1 bg-white/5 border border-white/5 rounded-lg p-2 text-center">
                    <div className="text-[9px] text-white/50 uppercase tracking-widest font-mono">Chemistry Focus</div>
                    <div className="text-xs font-bold text-gold-400 mt-0.5">Reaction Mechanisms</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floaters on background */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 left-6 bg-navy-900/95 border border-gold-500/30 rounded-2xl p-4 shadow-2xl flex items-center gap-3"
            >
              <div className="p-2 bg-gold-400/10 rounded-xl text-gold-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Specialized</h4>
                <p className="text-[10px] text-white/60 font-medium">NEET Physics & Chemistry</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-4 right-6 bg-navy-900/95 border border-gold-500/30 rounded-2xl p-4 shadow-2xl flex items-center gap-3"
            >
              <div className="p-2 bg-navy-500/20 rounded-xl text-gold-300">
                <BookOpen className="w-6 h-6 text-gold-400" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Doubt Support</h4>
                <p className="text-[10px] text-white/60 font-medium">Daily & Post-Class Solves</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
