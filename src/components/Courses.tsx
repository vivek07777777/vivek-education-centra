import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Atom, 
  FlaskConical, 
  BookOpen, 
  Calendar, 
  UserCheck, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  ClipboardList
} from 'lucide-react';
import { Course } from '../types';

interface CoursesProps {
  onOpenCounselingModal: () => void;
}

export default function Courses({ onOpenCounselingModal }: CoursesProps) {
  const [activeCourseId, setActiveCourseId] = useState<string>('physics-mastery');

  const courses: Course[] = [
    {
      id: 'physics-mastery',
      title: 'NEET Physics Mastery',
      subtitle: 'Crack the toughest section of NEET with graphical tools and logic mechanisms.',
      badge: 'Subject Specialist Series',
      tagline: 'Mechanics, Electrodynamics & Modern Physics',
      duration: 'Regular Evening Batches',
      suitability: 'Class 11, 12, & Repeater Students',
      accentColor: 'amber',
      features: [
        'Complete Mechanics & Kinematics mastery',
        'Special numerical short-tricks for rapid calculations',
        'Dedicated session on Error Analysis & Vernier Callipers',
        'In-depth study of electromagnetism and wave acoustics'
      ],
      subjects: [
        {
          name: 'Core Physics Modules',
          topics: ['Kinematics & Dynamics', 'Electrostatics & AC/DC', 'Ray Optics & Wave Theory', 'Molecules & Modern Physics']
        }
      ]
    },
    {
      id: 'chemistry-excellence',
      title: 'NEET Chemistry Excellence',
      subtitle: 'Complete balance of Physical equations, Organic mechanisms & Inorganic structures.',
      badge: 'Subject Specialist Series',
      tagline: 'Reactions, Periodic Trends & Formulas',
      duration: 'Regular Evening Batches',
      suitability: 'Class 11, 12, & Repeater Students',
      accentColor: 'yellow',
      features: [
        'Detailed Organic reaction path mapping',
        'Inorganic structures, blocks (s, p, d, f) mnemonics',
        'Physical Chemistry calculator & kinetics guides',
        'Step-by-step nomenclature mastery'
      ],
      subjects: [
        {
          name: 'Core Chemistry Modules',
          topics: ['General Organic Chemistry', 'Chemical Equilibrium & Thermodynamics', 'Coordination Compounds', 'Biomolecules & Haloalkanes']
        }
      ]
    },
    {
      id: 'foundation-program',
      title: 'VEC Foundation Program',
      subtitle: 'Two-year rigorous foundation building early edge advantages for competitive medical tests.',
      badge: '2-Year Integrated Syllabus',
      tagline: 'Class 11 Students Dual Board + NEET Prep',
      duration: 'Syllabus terms spanning April to Jan',
      suitability: 'Students moving from class 10 to 11',
      accentColor: 'indigo',
      features: [
        'Aligned with secondary high school board syllabi',
        'Initial base building of foundational math for physics',
        'Weekly testing & stress elimination seminars',
        'Early conceptual layout of NEET-level questions'
      ],
      subjects: [
        {
          name: 'Foundation Coverage',
          topics: ['Fundamentals of Physics', 'Inorganic Core bases', 'Class 11 School Boards Alignment', 'Weekly Cumulative Tests']
        }
      ]
    },
    {
      id: 'target-batch',
      title: 'Target / Repeater Batch',
      subtitle: 'High-speed high-drill curriculum centered around vigorous test series and revision loops.',
      badge: '1-Year Intensive Program',
      tagline: 'Class 12 Passed / Repeater Students Only',
      duration: 'Complete year-round master program',
      suitability: 'Class 12 passed dropper aspirants',
      accentColor: 'rose',
      features: [
        'Full syllabus wrap-up within 7 months',
        'Omni-directional revision & past 20 years past questions drills',
        'Special time-management and stress workshops',
        'Weekly OMR tests matching actual NEET environments closely'
      ],
      subjects: [
        {
          name: 'Target Drill Coverage',
          topics: ['Physics Full Syllabus Crash', 'Chemistry Full Syllabus Crash', 'Daily Class DPP Mock solving', 'OMR Speed Training']
        }
      ]
    }
  ];

  const activeCourse = courses.find(c => c.id === activeCourseId) || courses[0];

  return (
    <section id="courses" className="relative py-20 lg:py-28 bg-navy-900 text-white overflow-hidden border-b border-gold-500/10">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-gold-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-navy-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-400/10 border border-gold-500/20 rounded-full text-xs font-mono text-gold-300 uppercase tracking-widest">
            <ClipboardList className="w-4 h-4 text-gold-400" />
            <span>Academic Curriculum</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight">
            Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-yellow-200 to-gold-500">NEET-UG Programs</span> We Offer
          </h2>
          <p className="text-white/60 text-base sm:text-lg font-light leading-relaxed font-sans">
            Specialized tracks designed by experienced educators to align perfectly with the updated NEET syllabi and student needs.
          </p>
        </div>

        {/* Tab Selection Row */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {courses.map((course) => {
            const isActive = course.id === activeCourseId;
            return (
              <button
                key={course.id}
                onClick={() => setActiveCourseId(course.id)}
                className={`px-5 py-3 rounded-xl font-display font-bold text-sm tracking-wide transition-all duration-300 flex items-center gap-2.5 border ${
                  isActive 
                    ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 border-gold-400 glow-gold' 
                    : 'bg-navy-950/80 text-white/70 hover:text-white border-white/5 hover:border-gold-500/20'
                }`}
              >
                {course.id.includes('physics') && <Atom className="w-4 h-4" />}
                {course.id.includes('chemistry') && <FlaskConical className="w-4 h-4" />}
                {course.id.includes('foundation') && <BookOpen className="w-4 h-4" />}
                {course.id.includes('target') && <Sparkles className="w-4 h-4" />}
                <span>{course.title.replace('VEC ', '')}</span>
              </button>
            );
          })}
        </div>

        {/* Detailed Program Box (Interactive) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCourseId}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-navy-950/60 border border-gold-500/15 rounded-3xl p-6 sm:p-10 backdrop-blur-md"
          >
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-gold-400 uppercase tracking-widest bg-gold-400/10 px-3 py-1 rounded border border-gold-500/10">
                  {activeCourse.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
                  {activeCourse.title}
                </h3>
                <span className="text-white/60 text-sm sm:text-base font-medium italic block leading-relaxed font-sans">
                  "{activeCourse.tagline}"
                </span>
              </div>

              <p className="text-white/75 text-sm sm:text-base font-light leading-relaxed font-sans">
                {activeCourse.subtitle}
              </p>

              {/* Syllabus Topic Blocks */}
              <div className="space-y-4 pt-2">
                <h4 className="text-xs font-mono font-extrabold text-gold-300 uppercase tracking-widest">
                  Key Course Inclusions & Syllabus:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeCourse.subjects[0].topics.map((t, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-navy-900/60 border border-white/5">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                      <span className="text-xs sm:text-sm font-semibold text-white/90">{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA row */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-white/5">
                <button
                  onClick={onOpenCounselingModal}
                  className="px-6 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold rounded-xl tracking-wide shadow-lg hover:shadow-gold-400/20 transition-all font-display text-sm flex items-center justify-center gap-2 group"
                >
                  <span>Request Admission Info</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="flex items-center gap-3 justify-center sm:justify-start text-xs font-mono text-white/50">
                  <Calendar className="w-4 h-4 text-gold-400" />
                  <span>Commencing Weekly Batches</span>
                </div>
              </div>
            </div>

            {/* Right Course Advantage Column */}
            <div className="lg:col-span-5 bg-navy-900/85 border border-white/5 p-6 sm:p-8 rounded-2xl flex flex-col justify-between">
              <div className="space-y-6 text-left">
                <h4 className="font-display font-black text-xs text-white uppercase tracking-widest border-b border-white/5 pb-3">
                  Course Advantage Summary
                </h4>
                
                <div className="space-y-5">
                  {activeCourse.features.map((feature, idx) => (
                    <div key={idx} className="flex gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4 text-gold-400" />
                      </div>
                      <span className="text-sm sm:text-base text-white/80 font-sans font-light leading-snug">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 space-y-3.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/40">SATELLITE ACCESSIBILITY</span>
                  <span className="text-emerald-400 font-semibold">1:1 Doubts Included</span>
                </div>
                <div className="p-3 bg-navy-950 rounded-xl flex items-center justify-between">
                  <span className="text-xs font-mono text-white/50">Suitability:</span>
                  <span className="text-xs font-bold text-gold-300 font-display">{activeCourse.suitability}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
