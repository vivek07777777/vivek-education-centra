import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star, Quote, Sparkles, CheckCircle2 } from 'lucide-react';
import { Testimonial } from '../types';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const testimonials: Testimonial[] = [
    {
      id: 'rev-1',
      studentName: 'Aarav Sharma',
      batchName: 'NEET Physics Mastery Batch',
      rating: 5,
      snippet: 'Knowledgeable & Kind',
      testimonialText: 'My teacher is very knowledgeable, kind, and always ready to help students understand even the toughest topics. Learning becomes easy and enjoyable.',
      avatarSeed: 'Aarav',
      verified: true
    },
    {
      id: 'rev-2',
      studentName: 'Priyal Patel',
      batchName: 'NEET Physical & Organic Batch',
      rating: 5,
      snippet: 'Theory Made Exceptionally Simple',
      testimonialText: 'Our Physics and Chemistry teacher explains complex theories and numerical problems in a very simple and relatable manner. No long cramming needed.',
      avatarSeed: 'Priyal',
      verified: true
    },
    {
      id: 'rev-3',
      studentName: 'Kunal Verma',
      batchName: '1-Year Target Intensive Course',
      rating: 5,
      snippet: 'Absolute Inspiration',
      testimonialText: 'Thank you for your guidance, hard work, support, and inspiration throughout the year. You pushed my numerical precision to correct counts!',
      avatarSeed: 'Kunal',
      verified: true
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="relative py-20 lg:py-28 bg-navy-950 text-white overflow-hidden border-b border-gold-500/10">
      
      {/* Background Radial Ambiance */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[300px] bg-gold-400/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-400/10 border border-gold-500/20 rounded-full text-xs font-mono text-gold-300 uppercase tracking-widest">
            <Quote className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
            <span>Student Verification</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight">
            Loved By <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-yellow-200 to-gold-500">Kota NEET Aspirants</span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg font-light leading-relaxed font-sans">
            Read transparent reviews directly inspired by students preparing at landmarks across Kota.
          </p>
        </div>

        {/* Carousel Section */}
        <div className="max-w-4xl mx-auto relative px-4 pr-4 sm:px-12">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.35 }}
              className="glass-panel border border-gold-500/20 rounded-3xl p-6 sm:p-12 text-left relative glow-navy overflow-hidden"
            >
              {/* Giant Background Quote Mark */}
              <Quote className="absolute -bottom-6 -right-6 w-44 h-44 text-white/5 pointer-events-none select-none z-0" />

              <div className="relative z-10 space-y-8">
                {/* Stars and Verification Row */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex gap-1">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-gold-400 fill-gold-400" />
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-full font-mono font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>VERIFIED KOTA STUDENT RESPONDENT</span>
                  </div>
                </div>

                {/* Main feedback quotes */}
                <div className="space-y-3">
                  <h3 className="text-xl sm:text-2xl font-display font-black text-gold-400">
                    "{testimonials[activeIndex].snippet}"
                  </h3>
                  <p className="text-lg sm:text-xl text-white/80 font-light leading-relaxed font-sans italic">
                    "{testimonials[activeIndex].testimonialText}"
                  </p>
                </div>

                {/* Profile Card Footer */}
                <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold-400 bg-gradient-to-tr from-navy-800 to-navy-950 flex items-center justify-center font-display font-black text-gold-400 text-base shadow-md">
                    {testimonials[activeIndex].avatarSeed[0]}
                  </div>
                  <div>
                    <h4 className="text-base font-black text-white font-display">
                      {testimonials[activeIndex].studentName}
                    </h4>
                    <span className="text-xs text-white/50 font-mono">
                      {testimonials[activeIndex].batchName}
                    </span>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Controls */}
          <div className="flex items-center justify-between mt-8 max-w-[120px] mx-auto">
            <button
              id="testimonial-prev-btn"
              onClick={handlePrev}
              className="p-3 bg-navy-900 hover:bg-navy-800 border border-white/10 hover:border-gold-500/20 rounded-xl transition-all hover:text-gold-400"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === activeIndex ? 'w-6 bg-gold-400' : 'bg-white/20'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              id="testimonial-next-btn"
              onClick={handleNext}
              className="p-3 bg-navy-900 hover:bg-navy-800 border border-white/10 hover:border-gold-500/20 rounded-xl transition-all hover:text-gold-400"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
