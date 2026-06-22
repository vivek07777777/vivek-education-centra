import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HelpCircle, 
  ChevronDown, 
  Plus, 
  Minus, 
  Sparkles, 
  ArrowRight,
  Search,
  BookOpen,
  ClipboardCheck,
  UserCheck
} from 'lucide-react';
import { FAQ } from '../types';

export default function FAQComponent() {
  const [activeFaqId, setActiveFaqId] = useState<string | null>('faq-1');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Enrolment' | 'Academic' | 'General'>('All');

  const faqs: FAQ[] = [
    {
      id: 'faq-1',
      category: 'General',
      question: 'Why choose Vivek Education Centre?',
      answer: 'Vivek Education Centre focuses solely on NEET-UG excellence in Physics and Chemistry. Unlike massive coaching mills with 150-200 students per batch, we offer limited capacity classrooms. This guarantees personal attention, conceptual clarity, rigorous custom numerical training, and direct access to top academic mentorship.'
    },
    {
      id: 'faq-2',
      category: 'Academic',
      question: 'Do you offer Physics and Chemistry separately?',
      answer: 'Yes, students have full flexibility. You can enroll in our comprehensive program (Physics + Chemistry Combo) or choose to attend individual subject specialist batches depending strictly on your specific preparation requirements.'
    },
    {
      id: 'faq-3',
      category: 'Academic',
      question: 'Is the coaching suitable for Class 11 students?',
      answer: 'Absolutely. We offer a dedicated 2-Year integrated Foundation Course designed specifically for Class 11 students. This course builds basic mathematical tools, core physical principles, and basic organic structures from scratch to cover their school Board syllabus while smoothly building a competitive NEET-UG edge.'
    },
    {
      id: 'faq-4',
      category: 'Academic',
      question: 'How are doubts solved?',
      answer: 'We maintain dedicated daily individual doubt-solving desks. Students can sit with their instructors prior to or post class-hours to review customized home sheets, resolve concept mismatches, and clarify exam mistakes in real-time.'
    },
    {
      id: 'faq-5',
      category: 'Academic',
      question: 'Are regular tests conducted?',
      answer: 'Yes, we conduct structured test cycles. Including weekly quick quizzes on individual modules, bi-weekly physical OMR-sheet mock exams, and complete curriculum trial series closely matching standard NEET environments.'
    },
    {
      id: 'faq-6',
      category: 'Enrolment',
      question: 'How can I enroll?',
      answer: 'Enrolling is simple. You can submit our "Book Free Counseling" inquiry form below, ring us directly on +91 87420 22141, or take a physical walk-in at our Landmark City campus (C-91, Landmark City Kunadi) to schedule a free counseling session and secure your batch seat.'
    }
  ];

  // Filtering faqs
  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories: ('All' | 'Enrolment' | 'Academic' | 'General')[] = ['All', 'Enrolment', 'Academic', 'General'];

  return (
    <section id="faqs" className="relative py-20 lg:py-28 bg-navy-950 text-white overflow-hidden border-b border-gold-500/10">
      
      {/* Background Ambiance spotlights */}
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[300px] bg-gold-400/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title row */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-400/10 border border-gold-500/20 rounded-full text-xs font-mono text-gold-300 uppercase tracking-widest">
            <HelpCircle className="w-4 h-4 text-gold-400" />
            <span>Academic FAQ Directory</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-yellow-200 to-gold-500">Academic Inquiries</span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg font-light leading-relaxed font-sans max-w-2xl mx-auto">
            Find immediate answers regarding course timelines, batches, daily doubt support desk patterns, and enrollment advantages.
          </p>
        </div>

        {/* Categories and search block */}
        <div className="space-y-6 mb-12">
          
          {/* Category Pills & Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Category tabs */}
            <div className="flex flex-wrap gap-1.5 justify-center md:justify-start">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-display font-bold border transition-all duration-300 ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 border-gold-400 font-extrabold shadow-md'
                      : 'bg-navy-900 text-white/70 hover:text-white border-white/5 hover:border-gold-500/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Keyword Search Field */}
            <div className="relative max-w-xs w-full mx-auto md:mx-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search FAQs..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-900 border border-white/5 focus:border-gold-500/30 text-xs sm:text-sm text-white/95 focus:outline-none placeholder-white/40 font-sans transition-all"
              />
            </div>

          </div>

        </div>

        {/* Collapsible Accordion Grid */}
        <div className="space-y-4 text-left">
          <AnimatePresence>
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, idx) => {
                const isOpen = activeFaqId === faq.id;
                return (
                  <motion.div
                    key={faq.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isOpen 
                        ? 'bg-navy-900/80 border-gold-500/25 shadow-2xl' 
                        : 'bg-navy-900/40 border-white/5 hover:border-gold-500/10'
                    }`}
                  >
                    {/* Header trigger button */}
                    <button
                      id={`faq-trigger-${faq.id}`}
                      onClick={() => setActiveFaqId(isOpen ? null : faq.id)}
                      className="w-full px-5 sm:px-8 py-5 flex items-center justify-between gap-4 text-left hover:text-gold-400 transition-colors focus:outline-none"
                    >
                      <span className="text-base sm:text-lg font-display font-bold text-white tracking-tight flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-gold-400 bg-gold-400/10 px-2 py-0.5 rounded border border-gold-500/10 whitespace-nowrap">
                          {faq.category}
                        </span>
                        {faq.question}
                      </span>
                      <span className="flex-shrink-0 p-1.5 rounded-lg bg-navy-950 border border-white/5 transition-colors">
                        {isOpen ? (
                          <Minus className="w-4 h-4 text-gold-400" />
                        ) : (
                          <Plus className="w-4 h-4 text-white/80" />
                        )}
                      </span>
                    </button>

                    {/* Answer collapsible container */}
                    {isOpen && (
                      <motion.div
                        id={`faq-content-${faq.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="px-5 sm:px-8 pb-6 text-sm sm:text-base text-white/70 leading-relaxed font-sans font-light border-t border-white/5 pt-4 bg-navy-950/40"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </motion.div>
                );
              })
            ) : (
              <div className="text-center py-12 bg-navy-900/20 rounded-2xl border border-dashed border-white/5">
                <span className="text-white/40 text-sm font-sans">No matching questions found in this category. Let us know your inquiry via the counseling form!</span>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
