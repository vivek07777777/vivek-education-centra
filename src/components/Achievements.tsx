import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  HelpCircle, 
  Star, 
  Users, 
  BookOpen, 
  ShieldCheck, 
  Sparkles,
  LibraryBig
} from 'lucide-react';
import { Achievement } from '../types';

export default function Achievements() {
  const achievements: Achievement[] = [
    {
      id: 'topics',
      label: 'Topics Covered',
      value: 500,
      suffix: '+',
      iconName: 'BookOpen',
      subtext: 'Rigorous complete syllabus'
    },
    {
      id: 'questions',
      label: 'Practice Questions',
      value: 1000,
      suffix: '+',
      iconName: 'HelpCircle',
      subtext: 'Exhaustive problem banks'
    },
    {
      id: 'rating',
      label: 'Student Rating',
      value: 4.9,
      suffix: '/5',
      iconName: 'Star',
      subtext: 'Flawless google response'
    },
    {
      id: 'reviews',
      label: 'Verified Reviews',
      value: 11,
      suffix: '+',
      iconName: 'Users',
      subtext: 'Authentic student feedback'
    }
  ];

  // Incremental ticker logic
  const [counts, setCounts] = useState<Record<string, number>>({
    topics: 0,
    questions: 0,
    rating: 0,
    reviews: 0
  });

  useEffect(() => {
    const duration = 2000; // ms
    const frameRate = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameRate);
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      
      const nextCounts = {
        topics: Math.round(progress * 500),
        questions: Math.round(progress * 1000),
        rating: Math.round((progress * 4.9) * 10) / 10,
        reviews: Math.round(progress * 11)
      };

      setCounts({
        topics: Math.min(nextCounts.topics, 500),
        questions: Math.min(nextCounts.questions, 1000),
        rating: Math.min(nextCounts.rating, 4.9),
        reviews: Math.min(nextCounts.reviews, 11)
      });

      if (frame >= totalFrames) {
        clearInterval(timer);
      }
    }, frameRate);

    return () => clearInterval(timer);
  }, []);

  const getIcon = (name: string) => {
    switch (name) {
      case 'BookOpen': return <BookOpen className="w-6 h-6 text-gold-400" />;
      case 'HelpCircle': return <HelpCircle className="w-6 h-6 text-gold-400" />;
      case 'Star': return <Star className="w-6 h-6 text-gold-400 fill-gold-400" />;
      case 'Users': return <Users className="w-6 h-6 text-gold-400" />;
      default: return <Sparkles className="w-6 h-6 text-gold-400" />;
    }
  };

  return (
    <section id="results" className="relative py-20 bg-white grid-bg-light border-b border-navy-100 px-4 sm:px-6 lg:px-8">
      {/* Abstract structural grid borders */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-50/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Dual Column Layout: Metric Narrative + Statistics Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Narrative Column */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold text-gold-700 uppercase tracking-widest flex items-center gap-1.5">
                <LibraryBig className="w-4 h-4 text-gold-600 animate-spin-slow" />
                <span>Success Milestones</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-navy-900 leading-tight">
                Our Student <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-600 to-amber-700">Success Framework</span> in Numbers
              </h2>
            </div>
            <p className="text-navy-700/80 font-sans font-light text-base sm:text-lg leading-relaxed">
              Every chapter in Physics & Chemistry undergoes meticulous drilling. Outperforming benchmarks in competitive examinations commences with transparent, measurable study milestones.
            </p>
            <div className="p-4 rounded-xl bg-navy-50 border border-navy-100 flex items-center gap-3.5">
              <div className="p-2.5 bg-gold-400/15 text-gold-800 rounded-lg">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <p className="text-xs sm:text-sm text-navy-800 font-bold leading-normal font-sans">
                100% Verified Google rating and student feedback logged from students in the Landmark City Area, Kota.
              </p>
            </div>
          </div>

          {/* Metric Grid Columns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {achievements.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-950 text-white shadow-xl hover:shadow-gold-500/10 border border-white/5 hover:border-gold-500/30 transition-all flex flex-col justify-between"
              >
                <div className="flex justify-between items-center mb-6">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                    {getIcon(item.iconName)}
                  </div>
                  <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">VEC METRIC</span>
                </div>

                <div className="space-y-1 text-left">
                  <div className="flex items-baseline font-mono text-3xl sm:text-4xl font-black text-white tracking-tight">
                    <span>{counts[item.id] || item.value}</span>
                    <span className="text-gold-400 ml-0.5">{item.suffix}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-display font-bold text-white/95">
                    {item.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 font-sans font-light">
                    {item.subtext}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
