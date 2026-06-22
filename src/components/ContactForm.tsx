import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  Phone, 
  MapPin, 
  Calendar, 
  Sparkles, 
  CheckCircle, 
  Users, 
  Atom, 
  BookOpen, 
  ChevronRight,
  User,
  Smartphone,
  Mail,
  Sliders,
  X,
  FileBadge,
  Plus
} from 'lucide-react';
import { LeadInquiry } from '../types';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    emailAddress: '',
    targetYear: '2027' as '2027' | '2028' | 'Crash Course',
    preferredSubject: 'Physics & Chemistry' as 'Physics & Chemistry' | 'Physics Only' | 'Chemistry Only',
    currentClass: 'Class 11' as 'Class 11' | 'Class 12' | 'Dropper/Target',
    message: ''
  });

  const [inquiries, setInquiries] = useState<LeadInquiry[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [lastTicket, setLastTicket] = useState<string | null>(null);
  const [whatsappLink, setWhatsappLink] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  // Load old inquiries from localStorage to simulate real-time cloud leads persistence
  useEffect(() => {
    const saved = localStorage.getItem('vec_lead_inquiries');
    if (saved) {
      try {
        setInquiries(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // simple validation
    if (!formData.fullName.trim()) {
      setFormError('Please provide your full name');
      return;
    }
    if (!formData.mobileNumber.trim() || formData.mobileNumber.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number');
      return;
    }

    const ticketId = 'VEC-LEAD-' + Math.floor(100000 + Math.random() * 900000);

    const newInquiry: LeadInquiry = {
      id: ticketId,
      fullName: formData.fullName,
      mobileNumber: formData.mobileNumber,
      emailAddress: formData.emailAddress || undefined,
      targetYear: formData.targetYear,
      preferredSubject: formData.preferredSubject,
      currentClass: formData.currentClass,
      message: formData.message || undefined,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      status: 'Pending'
    };

    const updated = [newInquiry, ...inquiries];
    setInquiries(updated);
    localStorage.setItem('vec_lead_inquiries', JSON.stringify(updated));

    // Construct formatted WhatsApp message
    const whatsappMsg = `*New Counseling Request - VEC Kota*

 *Student Name:* ${formData.fullName}
 *Mobile Number:* ${formData.mobileNumber}
 *Email:* ${formData.emailAddress || 'Not Provided'}
 *Current Class:* ${formData.currentClass}
 *Preferred subjects:* ${formData.preferredSubject}
 *NEET Target Year:* ${formData.targetYear}
 *Ticket ID:* ${ticketId}
${formData.message ? `\n💬 *Remarks/Questions:* ${formData.message}` : ''}

_Submitted via Vivek Education Centre Portal_`;

    const formattedLink = `https://api.whatsapp.com/send?phone=918742022141&text=${encodeURIComponent(whatsappMsg)}`;

    setWhatsappLink(formattedLink);
    setLastTicket(ticketId);
    setSubmitted(true);

    // Attempt auto-redirect in new tab
    window.open(formattedLink, '_blank', 'noopener,noreferrer');

    // Reset inputs
    setFormData({
      fullName: '',
      mobileNumber: '',
      emailAddress: '',
      targetYear: '2027',
      preferredSubject: 'Physics & Chemistry',
      currentClass: 'Class 11',
      message: ''
    });
  };

  return (
    <section id="contact-form" className="relative py-20 lg:py-28 bg-white overflow-hidden grid-bg-light px-4 sm:px-6 lg:px-8 border-b border-navy-100">
      
      {/* Visual glowing points */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-gold-400/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[350px] h-[350px] bg-navy-500/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Large Conversion Call-to-Action Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-navy-900 to-navy-950 p-8 sm:p-12 mb-16 border border-gold-500/25 shadow-2xl relative overflow-hidden text-left flex flex-col md:flex-row items-center justify-between gap-8">
          {/* subtle background decor */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/10 rounded-full blur-[60px] pointer-events-none" />
          
          <div className="space-y-4 max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-400/10 border border-gold-500/20 rounded-full text-[11px] font-mono text-gold-300 uppercase tracking-widest leading-none">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>VEC Counseling Cell open 9 AM - 8 PM</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">
              Start Your NEET Academic Journey Today
            </h2>
            <p className="text-white/70 font-sans font-light text-sm sm:text-base leading-relaxed">
              Unlock supreme conceptual clarity in Physics and Chemistry. Connect with Kota's direct, personal instruction cells to guarantee seats. Let’s prepare together!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 relative z-10 w-full md:w-auto flex-shrink-0">
            <a
              id="cta-counseling-call"
              href="tel:+918742022141"
              className="px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 hover:from-gold-400 hover:to-gold-500 font-bold rounded-xl tracking-wider shadow-lg hover:shadow-gold-500/20 transition-all font-display duration-300 text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 fill-navy-950" />
              <span>Call +91 87420 22141</span>
            </a>
            <a
              id="cta-counseling-whatsapp"
              href="https://wa.me/918742022141"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white/5 border border-white/10 hover:border-gold-500/30 hover:bg-white/10 text-white font-semibold rounded-xl tracking-wide transition-all duration-300 text-center flex items-center justify-center gap-2"
            >
              <span>Instant WhatsApp Desk</span>
            </a>
          </div>
        </div>

        {/* Dual column: form and detail guidelines */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct inquiry filing box */}
          <div className="lg:col-span-7">
            <div id="booking-card" className="bg-white border border-navy-150 p-6 sm:p-10 rounded-3xl shadow-2xl relative overflow-hidden text-left">
              
              <div className="flex justify-between items-center pb-4 border-b border-navy-100 mb-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-display font-black text-navy-950">
                    Book Free Counseling Session
                  </h3>
                  <p className="text-xs sm:text-sm text-navy-600 font-sans font-normal mt-1">
                    Fill the formal academic slip below to lock in demo classes & expert counseling.
                  </p>
                </div>
                <BookOpen className="w-8 h-8 text-gold-600 hidden sm:inline" />
              </div>

              {/* Form success banner */}
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success-message"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-left space-y-4 mb-6"
                  >
                    <div className="flex items-center gap-2 text-emerald-800 font-bold">
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                      <span>Counseling Ticket Filed Successfully!</span>
                    </div>
                    <p className="text-sm text-emerald-700 font-sans leading-relaxed">
                      Thank you for choosing Vivek Education Centre, Kota. Your active ticket <strong className="font-mono text-xs uppercase px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-800 border border-emerald-500/20">{lastTicket}</strong> has been saved. 
                      <br /><br />
                      To confirm instantly with our direct seat advisory desk, please tap the WhatsApp confirmation button below to send your structured slip.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold tracking-wider uppercase transition-all inline-flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/10"
                      >
                        <span>Send to WhatsApp Now</span>
                      </a>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="px-5 py-3 bg-navy-50 hover:bg-navy-100 border border-navy-150 text-navy-800 rounded-xl text-xs font-bold tracking-wide transition-colors"
                      >
                        File Another Slip
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form key="input-form" onSubmit={handleSubmit} className="space-y-5">
                    {formError && (
                      <div className="p-3.5 bg-rose-50 rounded-xl border border-rose-150 text-xs text-rose-700 font-bold">
                        {formError}
                      </div>
                    )}

                    {/* Full Name & Mobile Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-bold text-navy-700 uppercase tracking-wide flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-navy-500" />
                          Student Full Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="e.g. Priyanshu Ranjan"
                          className="w-full px-4 py-3 rounded-xl bg-navy-50 border border-navy-150 focus:border-gold-600 text-sm focus:outline-none placeholder-navy-700/40 text-navy-950 font-sans font-medium transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-bold text-navy-700 uppercase tracking-wide flex items-center gap-1">
                          <Plus className="w-3.5 h-3.5 text-navy-400" />
                          Mobile Phone Number <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="tel"
                          name="mobileNumber"
                          required
                          value={formData.mobileNumber}
                          onChange={handleInputChange}
                          placeholder="e.g. 87420XXXXX"
                          className="w-full px-4 py-3 rounded-xl bg-navy-50 border border-navy-150 focus:border-gold-600 text-sm focus:outline-none placeholder-navy-700/40 text-navy-950 font-sans font-medium transition-all"
                        />
                      </div>
                    </div>

                    {/* Email Option */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-navy-700 uppercase tracking-wide flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-navy-500" />
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        name="emailAddress"
                        value={formData.emailAddress}
                        onChange={handleInputChange}
                        placeholder="e.g. studetname@gmail.com"
                        className="w-full px-4 py-3 rounded-xl bg-navy-50 border border-navy-150 focus:border-gold-600 text-sm focus:outline-none placeholder-navy-700/40 text-navy-950 font-sans font-medium transition-all"
                      />
                    </div>

                    {/* Dropper Class and Target Year Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-bold text-navy-700 uppercase tracking-wide">
                          Current Class Status
                        </label>
                        <select
                          name="currentClass"
                          value={formData.currentClass}
                          onChange={handleInputChange}
                          className="w-full px-3 py-3 rounded-xl bg-navy-50 border border-navy-150 focus:border-gold-600 text-xs sm:text-sm text-navy-950 focus:outline-none font-sans font-semibold transition-all h-[46px]"
                        >
                          <option value="Class 11">Class 11 Student</option>
                          <option value="Class 12">Class 12 Student</option>
                          <option value="Dropper/Target">Dropper / Target Batch</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-bold text-navy-700 uppercase tracking-wide">
                          Preferred Subject Series
                        </label>
                        <select
                          name="preferredSubject"
                          value={formData.preferredSubject}
                          onChange={handleInputChange}
                          className="w-full px-3 py-3 rounded-xl bg-navy-50 border border-navy-150 focus:border-gold-600 text-xs sm:text-sm text-navy-950 focus:outline-none font-sans font-semibold transition-all h-[46px]"
                        >
                          <option value="Physics & Chemistry">Physics & Chemistry Combo</option>
                          <option value="Physics Only">Physics Subject only</option>
                          <option value="Chemistry Only">Chemistry Subject only</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-bold text-navy-700 uppercase tracking-wide">
                          Target NEET Year
                        </label>
                        <select
                          name="targetYear"
                          value={formData.targetYear}
                          onChange={handleInputChange}
                          className="w-full px-3 py-3 rounded-xl bg-navy-50 border border-navy-150 focus:border-gold-600 text-xs sm:text-sm text-navy-950 focus:outline-none font-sans font-semibold transition-all h-[46px]"
                        >
                          <option value="2027">NEET-UG 2027</option>
                          <option value="2028">NEET-UG 2028</option>
                          <option value="Crash Course">Immediate Crash Course</option>
                        </select>
                      </div>

                    </div>

                    {/* Remarks Input */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-navy-700 uppercase tracking-wide">
                        Inquiry message or remarks (Optional)
                      </label>
                      <textarea
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Mention standard hours to reach you, target topics or details..."
                        className="w-full px-4 py-3 rounded-xl bg-navy-50 border border-navy-150 focus:border-gold-600 text-xs sm:text-sm focus:outline-none placeholder-navy-700/40 text-navy-950 font-sans font-medium transition-all resize-none"
                      />
                    </div>

                    {/* Submission Button */}
                    <div className="pt-2">
                      <button
                        id="submit-inquiry-btn"
                        type="submit"
                        className="w-full py-4 bg-navy-950 hover:bg-navy-900 text-white font-bold tracking-widest uppercase text-xs sm:text-sm rounded-xl transition-all shadow-xl hover:glow-navy flex items-center justify-center gap-2 group border border-white/5"
                      >
                        <span>Dispatch Counseling Request</span>
                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform text-gold-400" />
                      </button>
                    </div>

                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Historical Inquiry Log verification inside session */}
          <div className="lg:col-span-5 space-y-8">
            {/* Value Trust Points of VEC */}
            <div className="bg-navy-50 border border-navy-150 rounded-3xl p-6 sm:p-8 space-y-6 text-left shadow-md">
              <h4 className="font-display font-black text-xs text-navy-900 uppercase tracking-widest border-b border-navy-200 pb-2 flex items-center gap-1.5">
                <FileBadge className="w-4 h-4 text-gold-700" />
                VEC Admissions Checklist
              </h4>

              <div className="space-y-4">
                {[
                  { title: "Direct Contact verification", desc: "No middle agents. Your query reaches instructors and counselors directly." },
                  { title: "100% Free counseling session", desc: "First academic diagnostic mapping session with our principal specialized tutor is entirely complimentary." },
                  { title: "Demo seating guaranteed", desc: "Lock 3 risk-free trial classes immediately upon formal counseling clearance." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      <div className="w-4 h-4 rounded bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600">
                        <CheckCircle className="w-3 h-3" />
                      </div>
                    </div>
                    <div>
                      <h5 className="text-xs sm:text-sm font-bold text-navy-950 font-display leading-tight">{item.title}</h5>
                      <p className="text-xs text-navy-700/70 font-sans mt-0.5 leading-tight">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulated Live Lead counter/viewer for Parents to feel validation */}
            <div className="bg-navy-900 rounded-3xl p-6 text-left border border-gold-500/10 text-white">
              <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-4">
                <span className="text-xs font-mono font-bold text-gold-400 uppercase tracking-wide flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  YOUR DESK ENTRIES
                </span>
                <span className="text-[10px] font-mono text-white/40 uppercase">ACTIVE CODES</span>
              </div>

              {inquiries.length > 0 ? (
                <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="p-3 rounded-lg bg-navy-950 border border-white/5 space-y-1.5">
                      <div className="flex justify-between items-center text-[11px] font-mono">
                        <span className="text-gold-400 font-bold">{inq.id}</span>
                        <span className="text-white/40">{inq.createdAt}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-white">{inq.fullName}</span>
                        <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/25 uppercase font-semibold">
                          Dispatched
                        </span>
                      </div>
                      <div className="flex justify-between text-[10px] text-white/50">
                        <span>Class: {inq.currentClass}</span>
                        <span>Year: {inq.targetYear}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 text-white/40 text-xs font-sans">
                  No active registration logs. Submit the form above to initialize your VEC seat placement ticket.
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
