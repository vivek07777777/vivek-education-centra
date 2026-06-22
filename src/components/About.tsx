import { motion } from 'motion/react';
import { 
  Award, 
  CheckCircle,
  Clock, 
  MapPin, 
  Activity, 
  Compass, 
  NotebookPen,
  FileCheck2,
  Atom,
  FlaskConical,
  Target
} from 'lucide-react';

export default function About() {
  const blueprintPoints = [
    {
      title: "Concept Clarity First",
      desc: "Every physical derivation and chemical formula is unpacked step-by-step to explain 'why' it works, eliminating blind rote learning."
    },
    {
      title: "Intensive Numerical Practice",
      desc: "Access daily hand-picked Kota problem sheets containing 15-20 crucial questions covering standard variables, edge cases, and past-year NEET traps."
    },
    {
      title: "Regular assessment & Feedback",
      desc: "Weekly diagnostic tests evaluate strength-areas versus friction-points, letting students re-align study patterns before minor exams."
    },
    {
      title: "Individual Nurturing & Focus",
      desc: "Interactive, limited-capacity classrooms ensure the teacher knows exactly where you are sliding on questions and remedies it in real-time."
    },
    {
      title: "Exam-Oriented Strategies",
      desc: "Master time-saving tricks, shortcut estimations, and strategic guestimations to safely tick maximum correct answers within the tight OMR clock."
    }
  ];

  return (
    <section id="about-us" className="relative py-20 lg:py-28 bg-white text-navy-950 overflow-hidden grid-bg-light px-4 sm:px-6 lg:px-8 border-b border-navy-100">
      
      {/* Premium accent glows */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-gold-400/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[350px] h-[350px] bg-navy-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT SIDE: PHILOSOPHY & BLUEPRINT */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-navy-500/5 border border-navy-900/10 rounded-full text-xs font-mono text-navy-700 uppercase tracking-widest"
              >
                <Target className="w-3.5 h-3.5 text-gold-600 animate-pulse" />
                <span>Core Philosophy</span>
              </motion.div>
              
              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight text-navy-900"
              >
                Building Rock-Solid <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-600 to-amber-700">NEET Foundations</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-navy-700/80 text-base sm:text-lg font-light leading-relaxed font-sans"
              >
                Vivek Education Centre is Kota's specialized academic greenhouse strictly dedicated to high-performance NEET preparation in Physics and Chemistry. We avoid large auditorium models to deliver elite personal instruction and premium doubt resolution.
              </motion.p>
            </div>

            {/* Teaching Methodology Bullet-Grid */}
            <div className="space-y-4 pt-2">
              {blueprintPoints.map((pt, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-4 p-4 rounded-xl hover:bg-navy-50/50 border border-transparent hover:border-navy-100 transition-colors group"
                >
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600">
                      <CheckCircle className="w-3.5 h-3.5" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold text-navy-950 tracking-tight group-hover:text-gold-700 transition-colors">
                      {pt.title}
                    </h4>
                    <p className="text-sm sm:text-base text-navy-700/70 font-light mt-1 font-sans">
                      {pt.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE: INTERACTIVE PORTRAIT ACADEMIC BLUEPRINT */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[460px] rounded-3xl overflow-hidden glass-panel-light p-6 sm:p-8 shadow-2xl border border-navy-100/80 bg-gradient-to-br from-white to-navy-50/40">
              
              {/* Card headers */}
              <div className="flex justify-between items-center pb-4 border-b border-navy-100/80 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  <span className="text-xs font-mono text-navy-500/80 font-bold uppercase tracking-wider ml-2">VEC KOTA ACADEMIC BOARD</span>
                </div>
                <div className="text-[10px] font-mono bg-navy-900 text-gold-300 py-1 px-2.5 rounded-md font-bold tracking-widest border border-gold-400/20 shadow-sm animate-pulse">
                  ESTD. KOTA
                </div>
              </div>

              {/* Graphical Content Slots */}
              <div className="space-y-6">
                
                {/* 1. Classroom Focus (Physics) Row */}
                <div className="p-4 rounded-xl bg-navy-950 text-white border border-gold-500/20 shadow-md">
                  <div className="flex justify-between items-start mb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-gold-400/10 rounded-lg border border-gold-500/30">
                        <Atom className="w-4 h-4 text-gold-400" />
                      </div>
                      <h5 className="font-display font-black text-sm tracking-wide text-gold-300 uppercase">PHYSICS DEPT. BLUEPRINT</h5>
                    </div>
                    <span className="text-[9px] font-mono bg-rose-500/20 text-rose-300 px-1.5 py-0.5 rounded uppercase font-semibold">Mechanics Elite</span>
                  </div>
                  <p className="text-xs text-white/70 font-sans font-light leading-snug">
                    Master vectors, kinetics & force equations. Daily Practice Problem (DPP) sets with 15+ mock tests.
                  </p>
                  <div className="flex gap-2 mt-3 text-[10px] font-mono text-white/55">
                    <span className="px-2 py-0.5 bg-white/5 rounded border border-white/5">Vectors</span>
                    <span className="px-2 py-0.5 bg-white/5 rounded border border-white/5">Newtonian mechanics</span>
                    <span className="px-2 py-0.5 bg-white/5 rounded border border-white/5">NEET Tips</span>
                  </div>
                </div>

                {/* 2. Chemistry Reaction Flow Row */}
                <div className="p-4 rounded-xl bg-navy-950 text-white border border-gold-500/20 shadow-md">
                  <div className="flex justify-between items-start mb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-gold-400/10 rounded-lg border border-gold-500/30">
                        <FlaskConical className="w-4 h-4 text-gold-400" />
                      </div>
                      <h5 className="font-display font-black text-sm tracking-wide text-gold-300 uppercase">CHEMISTRY DEPT. BLUEPRINT</h5>
                    </div>
                    <span className="text-[9px] font-mono bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded uppercase font-semibold">Organic Specialist</span>
                  </div>
                  <p className="text-xs text-white/70 font-sans font-light leading-snug">
                    Complete understanding of isomerism, reaction mechanism pathways, electronegativity models and inorganic structures.
                  </p>
                  <div className="flex gap-2 mt-3 text-[10px] font-mono text-white/55">
                    <span className="px-2 py-0.5 bg-white/5 rounded border border-white/5">GOC</span>
                    <span className="px-2 py-0.5 bg-white/5 rounded border border-white/5">Kinetics</span>
                    <span className="px-2 py-0.5 bg-white/5 rounded border border-white/5">OMR Analysis</span>
                  </div>
                </div>

                {/* 3. Core Milestones Visual Card */}
                <div className="p-4 rounded-xl bg-white border border-navy-100 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-navy-800 uppercase tracking-widest flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-navy-500" />
                      STUDY HOUR SPLIT
                    </span>
                    <span className="text-xs font-mono font-bold text-gold-600">DAILY SESSIONS</span>
                  </div>
                  <div className="space-y-2 pt-1">
                    <div>
                      <div className="flex justify-between text-[11px] font-bold text-navy-900 mb-1">
                        <span>Comprehensive Classroom Lectures</span>
                        <span>150 mins</span>
                      </div>
                      <div className="w-full h-2 bg-navy-100 rounded-full overflow-hidden">
                        <div className="w-[75%] h-full bg-navy-800 rounded-full" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] font-bold text-navy-900 mb-1">
                        <span>Personal Doubt Solving Support</span>
                        <span>60 mins</span>
                      </div>
                      <div className="w-full h-2 bg-navy-100 rounded-full overflow-hidden">
                        <div className="w-[40%] h-full bg-gold-500 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* floating badges */}
            <motion.div
              animate={{ rotate: [1, -2, 1], y: [0, -6, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -right-6 bg-amber-50 rounded-2xl p-4 border border-gold-300 shadow-xl max-w-[170px]"
            >
              <span className="text-[20px] font-bold text-amber-700 font-display">100%</span>
              <p className="text-[11px] text-amber-800 font-medium font-sans mt-0.5 leading-tight">Focus on competitive conceptual frameworks</p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
