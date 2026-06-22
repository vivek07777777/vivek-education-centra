import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Send, 
  CheckCircle, 
  User, 
  Phone, 
  Mail, 
  Sparkles,
  BookOpen,
  GraduationCap
} from 'lucide-react';
import { LeadInquiry } from '../types';

interface CounselingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CounselingModal({ isOpen, onClose }: CounselingModalProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    emailAddress: '',
    targetYear: '2027' as '2027' | '2028' | 'Crash Course',
    preferredSubject: 'Physics & Chemistry' as 'Physics & Chemistry' | 'Physics Only' | 'Chemistry Only',
    currentClass: 'Class 11' as 'Class 11' | 'Class 12' | 'Dropper/Target',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [whatsappLink, setWhatsappLink] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.fullName.trim()) {
      setError('Please provide your full name');
      return;
    }
    if (!formData.mobileNumber.trim() || formData.mobileNumber.length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }

    const tId = 'VEC-MODAL-' + Math.floor(100000 + Math.random() * 900000);
    
    const newInquiry: LeadInquiry = {
      id: tId,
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

    // Save to localStorage
    const saved = localStorage.getItem('vec_lead_inquiries');
    let queries: LeadInquiry[] = [];
    if (saved) {
      try {
        queries = JSON.parse(saved);
      } catch (err) {
        console.error(err);
      }
    }
    const updated = [newInquiry, ...queries];
    localStorage.setItem('vec_lead_inquiries', JSON.stringify(updated));

    // Also dispatch a custom storage event to update the other form lists on page
    window.dispatchEvent(new Event('storage'));

    // Construct formatted WhatsApp message
    const whatsappMsg = `* New Counseling Request - VEC Kota *

 *Student Name:* ${formData.fullName}
 *Mobile Number:* ${formData.mobileNumber}
 *Email:* ${formData.emailAddress || 'Not Provided'}
*Current Class:* ${formData.currentClass}
 *Preferred subjects:* ${formData.preferredSubject}
 *NEET Target Year:* ${formData.targetYear}
 *Ticket ID:* ${tId}
${formData.message ? `\n💬 *Remarks/Questions:* ${formData.message}` : ''}

_Submitted via Vivek Education Centre Portal_`;

    const formattedLink = `https://api.whatsapp.com/send?phone=918742022141&text=${encodeURIComponent(whatsappMsg)}`;

    setWhatsappLink(formattedLink);
    setTicketId(tId);
    setSubmitted(true);
    
    // Attempt auto-redirect in new tab
    window.open(formattedLink, '_blank', 'noopener,noreferrer');

    // clear form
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
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy-950/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ duration: 0.25 }}
            className="bg-white border border-navy-100 rounded-3xl w-full max-w-lg p-6 sm:p-8 relative overflow-hidden z-10 text-navy-950 text-left shadow-2xl bg-gradient-to-br from-white to-navy-50/50"
          >
            {/* Design accents */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gold-400/5 rounded-full blur-2xl pointer-events-none" />

            {/* Header */}
            <div className="flex justify-between items-start pb-4 border-b border-navy-150 mb-5 relative z-10">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-navy-900 rounded-lg text-gold-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-navy-900 tracking-tight leading-none">
                    Admission Counseling Booking
                  </h3>
                  <span className="text-xs text-navy-600 mt-1 block">Vivek Education Centre, Kota Desk</span>
                </div>
              </div>
              <button
                id="modal-close-btn"
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-navy-50 text-navy-800 transition-colors"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="relative z-10">
              {submitted ? (
                <div className="space-y-4 py-4 text-center sm:text-left">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto sm:mx-0">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-lg font-black text-navy-950 font-display">
                      Academic Ticket Dispatched!
                    </h4>
                    <p className="text-sm text-navy-700/80 leading-relaxed font-sans font-light">
                      Your admissions counselor slot has been locked successfully. Your ticket reference is <strong>{ticketId}</strong>. We have saved this on your device, and a specialist Kota representative will dial you in within 2 hours.
                    </p>
                  </div>
                  <div className="pt-4 flex flex-col gap-2.5">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm transition-all duration-200 text-center flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/10"
                    >
                      <span>Send via WhatsApp Now</span>
                    </a>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        onClose();
                      }}
                      className="w-full py-3 bg-navy-100 hover:bg-navy-200 text-navy-950 font-bold rounded-xl text-sm transition-colors"
                    >
                      Return to Website
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 bg-rose-50 text-rose-700 text-xs font-bold rounded-xl border border-rose-150">
                      {error}
                    </div>
                  )}

                  {/* Name field */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-navy-700 uppercase tracking-wide flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      Student Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Priyanshu Ranjan"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-navy-50 border border-navy-150 focus:border-gold-600 text-sm focus:outline-none placeholder-navy-700/30 text-navy-950 font-sans font-medium transition-all"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-navy-700 uppercase tracking-wide flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5" />
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      name="mobileNumber"
                      required
                      value={formData.mobileNumber}
                      onChange={handleInputChange}
                      placeholder="e.g. 87420 22141"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-navy-50 border border-navy-150 focus:border-gold-600 text-sm focus:outline-none placeholder-navy-700/30 text-navy-950 font-sans font-medium transition-all"
                    />
                  </div>

                  {/* Class selection dropdown */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-navy-700 uppercase tracking-wide block">
                        Current Class
                      </label>
                      <select
                        name="currentClass"
                        value={formData.currentClass}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2.5 rounded-xl bg-navy-50 border border-navy-150 focus:border-gold-600 text-xs sm:text-sm text-navy-950 focus:outline-none font-sans font-semibold transition-all h-[42px]"
                      >
                        <option value="Class 11">Class 11 Student</option>
                        <option value="Class 12">Class 12 Student</option>
                        <option value="Dropper/Target">Dropper / Target</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono font-bold text-navy-700 uppercase tracking-wide block">
                        Preferred Subjects
                      </label>
                      <select
                        name="preferredSubject"
                        value={formData.preferredSubject}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2.5 rounded-xl bg-navy-50 border border-navy-150 focus:border-gold-600 text-xs sm:text-sm text-navy-950 focus:outline-none font-sans font-semibold transition-all h-[42px]"
                      >
                        <option value="Physics & Chemistry">Physics & Chemistry Info</option>
                        <option value="Physics Only">Physics Only</option>
                        <option value="Chemistry Only">Chemistry Only</option>
                      </select>
                    </div>
                  </div>

                  {/* Target year Selection */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-navy-700 uppercase tracking-wide block">
                      Target NEET-UG Year
                    </label>
                    <select
                      name="targetYear"
                      value={formData.targetYear}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 rounded-xl bg-navy-50 border border-navy-150 focus:border-gold-600 text-xs sm:text-sm text-navy-950 focus:outline-none font-sans font-semibold transition-all h-[42px]"
                    >
                      <option value="2027">NEET-UG 2027 aspirant</option>
                      <option value="2028">NEET-UG 2028 aspirant</option>
                      <option value="Crash Course">Immediate Revision Crash</option>
                    </select>
                  </div>

                  {/* Message Option */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold text-navy-700 uppercase tracking-wide">
                      Any remarks or questions
                    </label>
                    <textarea
                      name="message"
                      rows={2}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="e.g. Schedule demo sessions"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-navy-50 border border-navy-150 focus:border-gold-600 text-xs sm:text-sm focus:outline-none placeholder-navy-700/30 text-navy-950 font-sans font-medium transition-all resize-none"
                    />
                  </div>

                  {/* CTA Buttons */}
                  <div className="pt-3 flex gap-3 text-sm">
                    <button
                      id="modal-submit-btn"
                      type="submit"
                      className="flex-1 py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 hover:from-gold-400 hover:to-gold-500 font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-1 leading-none border border-gold-400/20"
                    >
                      <span>File Ticket</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="py-3 px-4 bg-navy-50 hover:bg-navy-100 border border-navy-150 text-navy-800 font-semibold rounded-xl"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>

          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
