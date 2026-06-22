import { motion } from 'motion/react';
import { 
  Atom, 
  FlaskConical, 
  BrainCircuit, 
  Users, 
  ClipboardCheck, 
  MessageSquareDiff, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { TrustCard } from '../types';

export default function Trust() {
  const trustFactors: TrustCard[] = [
    {
      id: 'physics',
      title: 'Specialized Physics Coaching',
      highlight: 'Mechanics to Modern Physics',
      description: 'Break downstream fears of numericals. We master fundamental Newton-concepts, vector algebra, and electromagnetic theories step-by-step.',
      iconName: 'Atom',
      bgGradient: 'from-amber-400/10 via-amber-300/5 to-transparent'
    },
    {
      id: 'chemistry',
      title: 'Expert Chemistry Guidance',
      highlight: 'Physical, Organic, Inorganic',
      description: 'Step into reaction pathways and chemical kinetics smoothly. We make periodic tables memorizable and reaction mechanisms intuitive.',
      iconName: 'FlaskConical',
      bgGradient: 'from-yellow-400/10 via-yellow-300/5 to-transparent'
    },
    {
      id: 'concept',
      title: 'Concept-Based Learning',
      highlight: 'Zero Memorization of Formulas',
      description: 'Learn physical derivations logically from first-principles. This helps solve brand new unforeseen question types in actual competitive exam scenarios.',
      iconName: 'BrainCircuit',
      bgGradient: 'from-teal-400/10 via-teal-300/5 to-transparent'
    },
    {
      id: 'attention',
      title: 'Personal Attention',
      highlight: 'Limited Batch Strength',
      description: 'Unlike overcrowded high-tier auditoriums in massive coaching mills, every single student sits on a frontline view and has constant direct support.',
      iconName: 'Users',
      bgGradient: 'from-indigo-400/10 via-indigo-300/5 to-transparent'
    },
    {
      id: 'tests',
      title: 'Regular Rigorous Tests',
      highlight: 'NEET-Mock Formats Always',
      description: 'OMR-based weekly quizzes, full curriculum mock papers, and comprehensive graphical diagnostic analytics to track topic-wise speed.',
      iconName: 'ClipboardCheck',
      bgGradient: 'from-rose-400/10 via-rose-300/5 to-transparent'
    },
    {
      id: 'doubts',
      title: 'Dedicated Doubt Support',
      highlight: 'Daily Individual Slots',
      description: 'Don’t carry back unsolved queries. Sit with teachers in specialized desk slots to eliminate gaps prior to your next mock test cycle.',
      iconName: 'MessageSquareDiff',
      bgGradient: 'from-emerald-400/10 via-emerald-300/5 to-transparent'
    }
  ];

  const getIcon = (name: string) => {
    switch (name) {
      case 'Atom': return <Atom className="w-8 h-8 text-gold-400" />;
      case 'FlaskConical': return <FlaskConical className="w-8 h-8 text-gold-400" />;
      case 'BrainCircuit': return <BrainCircuit className="w-8 h-8 text-gold-400" />;
      case 'Users': return <Users className="w-8 h-8 text-gold-400" />;
      case 'ClipboardCheck': return <ClipboardCheck className="w-8 h-8 text-gold-400" />;
      case 'MessageSquareDiff': return <MessageSquareDiff className="w-8 h-8 text-gold-400" />;
      default: return <ShieldCheck className="w-8 h-8 text-gold-400" />;
    }
  };

  return (
    <section id="why-vec" className="relative py-20 lg:py-28 bg-navy-950 px-4 sm:px-6 lg:px-8 border-b border-gold-500/10 overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-gold-600/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Title Block Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-400/10 border border-gold-500/20 rounded-full text-xs font-mono text-gold-300 uppercase tracking-widest"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>The VEC Advantage</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight"
          >
            Why Students Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-yellow-200 to-gold-500">Vivek Education Centre</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/60 text-base sm:text-lg font-light leading-relaxed font-sans"
          >
            Engineered exclusively to provide premium Kota education quality with the safety, focus, and dedicated nurture of personal batches.
          </motion.p>
        </div>

        {/* 3x2 High-converting Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {trustFactors.map((factor, idx) => (
            <motion.div
              key={factor.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="relative overflow-hidden group rounded-2xl border border-white/10 hover:border-gold-500/40 p-6 sm:p-8 bg-navy-900/60 backdrop-blur-md hover:glow-gold transition-all duration-300 flex flex-col justify-between"
            >
              {/* Background gradient hint */}
              <div className={`absolute inset-0 bg-gradient-to-br ${factor.bgGradient} opacity-5 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />

              {/* Grid dot indicator corner */}
              <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none opacity-10">
                <div className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-gold-400" />
                <div className="absolute top-4 right-8 w-1 h-1 rounded-full bg-gold-400" />
                <div className="absolute top-8 right-4 w-1 h-1 rounded-full bg-gold-400" />
              </div>

              {/* Content body */}
              <div className="space-y-6">
                <div className="inline-flex p-3.5 bg-navy-950 rounded-xl border border-white/5 group-hover:border-gold-500/30 transition-colors">
                  {getIcon(factor.iconName)}
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-mono text-gold-400 font-bold uppercase tracking-widest block">
                    {factor.highlight}
                  </span>
                  <h3 className="text-xl font-display font-bold text-white group-hover:text-gold-300 transition-colors">
                    {factor.title}
                  </h3>
                  <p className="text-sm sm:text-base text-white/70 leading-relaxed font-sans font-light">
                    {factor.description}
                  </p>
                </div>
              </div>

              {/* Link Indicator accent */}
              <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center text-xs font-mono opacity-60 group-hover:opacity-100 transition-opacity">
                <span className="text-white/40 group-hover:text-gold-400/50">VEC METHODOLOGY</span>
                <span className="text-gold-400 font-bold">EXCELLENCE</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
