import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Compass, 
  Navigation, 
  Check, 
  Copy, 
  Sparkles,
  TrainFront,
  Bus
} from 'lucide-react';

export default function LocationAdvantage() {
  const [copied, setCopied] = useState(false);
  const fullAddress = "C-91, Landmark City Road, Near Allen Samyak, Kunadi, Electricity Board Area, Kota, Rajasthan 324008";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const destinations = [
    { name: 'Allen Samyak Campus', dist: 'Walking distance (50m)', time: '1 min walk' },
    { name: 'Kunadi Electricity Board Area', dist: 'Local Landmark', time: 'Immediate access' },
    { name: 'Kota Main Railway Station', dist: 'Approx 5.5 Kms', time: '12 min drive' },
    { name: ' Landmark Residency / Hostels', dist: 'Surrounding immediate area', time: '1-3 min walk' }
  ];

  return (
    <section id="location" className="relative py-20 lg:py-28 bg-white text-navy-950 overflow-hidden grid-bg-light px-4 sm:px-6 lg:px-8 border-b border-navy-100">
      
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-gold-400/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Title row */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-navy-500/5 border border-navy-900/10 rounded-full text-xs font-mono text-navy-700 uppercase tracking-widest">
            <MapPin className="w-4 h-4 text-gold-600" />
            <span>Landmark Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight text-navy-900">
            In the Heart of <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-600 to-amber-700">Kota's Education Hub</span>
          </h2>
          <p className="text-navy-700/80 text-base sm:text-lg font-light leading-relaxed font-sans max-w-2xl mx-auto">
            Conveniently situated right beside massive tutoring campuses like Allen Samyak in Landmark City, Kunadi. Absolute ease of access for local and outstation hostels.
          </p>
        </div>

        {/* Outer Split Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Address Card & Transit benefits */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="rounded-3xl bg-navy-950 text-white p-6 sm:p-8 border border-gold-500/25 shadow-2xl space-y-6 text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/5 rounded-full blur-[40px]" />
              
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs font-mono text-gold-400 font-bold uppercase tracking-widest">DIRECTIONS & LOCATION INFO</span>
              </div>

              {/* Address details */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white/5 rounded-lg border border-white/5 mt-0.5">
                    <MapPin className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-display text-white">VIVEK EDUCATION CENTRE</h3>
                    <p className="text-sm font-sans font-light text-white/70 mt-1 leading-relaxed">
                      C-91, Landmark City Road,<br />
                      Near Allen Samyak, Kunadi,<br />
                      Electricity Board Area, Kota, Rajasthan 324008
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/5 rounded-lg border border-white/5">
                    <Phone className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-mono tracking-wider text-white/40">Direct Helpline</h4>
                    <a href="tel:+918742022141" className="text-sm font-bold text-gold-300 hover:text-gold-400 transition-colors">+91 87420 22141</a>
                  </div>
                </div>
              </div>

              {/* Action buttons inside address card */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/5">
                <button
                  id="copy-address-btn"
                  onClick={copyToClipboard}
                  className="flex-1 py-3 px-4 bg-white/5 border border-white/5 hover:border-gold-500/35 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all hover:text-gold-400"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400">Address Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Full Address</span>
                    </>
                  )}
                </button>
                <a
                  id="nav-maps-btn"
                  href={`https://maps.google.com/?q=${encodeURIComponent("Kunadi Landmark City Nearby Allen Samyak, Kota")}`}
                  target="_blank"
                  rel="noreferrer referrer"
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 hover:from-gold-400 hover:to-gold-500 font-bold rounded-xl text-xs tracking-wider flex items-center justify-center gap-1 shadow-md transition-all font-display"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Navigate in Maps</span>
                </a>
              </div>
            </div>

            {/* Proximity schedule */}
            <div className="bg-navy-50 border border-navy-100 rounded-3xl p-6 sm:p-8 space-y-4 text-left">
              <h4 className="font-display font-black text-xs text-navy-900 uppercase tracking-widest border-b border-navy-200 pb-2 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-gold-600" />
                Proximity Roadmap
              </h4>
              <div className="space-y-3.5">
                {destinations.map((dest, idx) => (
                  <div key={idx} className="flex justify-between items-center gap-4 text-sm font-sans">
                    <span className="font-bold text-navy-950 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-600" />
                      {dest.name}
                    </span>
                    <span className="text-xs font-mono font-bold text-gold-800 bg-gold-400/10 px-2 py-0.5 rounded border border-gold-500/10 whitespace-nowrap">
                      {dest.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Custom Stylized Vector Proximity Map (Interactive Mockup) */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-navy-150 relative bg-navy-50 flex flex-col justify-between p-6 shadow-xl min-h-[400px]">
            
            {/* Custom stylized local grid mapping vector */}
            <div className="absolute inset-0 grid-bg opacity-30 select-nonepointer-events-none" />
            
            {/* Map lines, representations of local Kunadi streets */}
            <svg className="absolute inset-0 w-full h-full text-navy-900/10" xmlns="http://www.w3.org/2000/svg" pointerEvents="none">
              <path d="M -50 150 Q 200 120 600 280" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="8,8" />
              <path d="M 120 -50 Q 220 200 180 500" fill="none" stroke="currentColor" strokeWidth="6" />
              <path d="M 400 -50 Q 320 180 550 500" fill="none" stroke="currentColor" strokeWidth="3" />
              {/* Landmark city road */}
              <path d="M -50 280 Q 250 200 650 150" fill="none" stroke="#d4af37" strokeWidth="4" opacity="0.3" />
            </svg>

            {/* Interactive coordinates / tags representing Kota landmarks */}
            <div className="relative z-10 flex-grow flex flex-col justify-between h-full">
              
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono tracking-widest uppercase text-navy-500/80 bg-navy-100 px-2 py-1 rounded font-bold border border-navy-150">
                  SCHEMATIC LOCAL LAYOUT
                </span>
                <span className="text-[9px] font-mono text-emerald-600 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded font-bold">
                  ● KUNADI CAMPUS ZONE
                </span>
              </div>

              {/* Pins placed dynamically on screen */}
              <div className="relative w-full h-64">
                
                {/* Allen Samyak Campus Pin */}
                <div className="absolute top-[20%] left-[25%] -translate-x-1/2 -translate-y-1/2 bg-white/95 border border-navy-100 rounded-xl p-2.5 shadow-lg flex items-center gap-2 max-w-[170px] select-none text-left">
                  <div className="w-2 h-2 rounded-full bg-navy-500" />
                  <div>
                    <h5 className="text-[10px] font-black text-navy-950 leading-none">ALLEN SAMYAK</h5>
                    <p className="text-[8px] text-navy-500 mt-0.5 font-sans leading-none">Primary NEET Campus</p>
                  </div>
                </div>

                {/* VIVEK EDUCATION CENTRE (Target Pin) */}
                <motion.div 
                  animate={{ y: [-3, 3, -3] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-[48%] left-[55%] -translate-x-1/2 -translate-y-1/2 bg-navy-950 border-2 border-gold-400 rounded-2xl p-3 shadow-2xl flex items-center gap-3 max-w-[210px] select-none text-left glow-gold"
                >
                  <div className="p-1.5 bg-gold-400 rounded-lg text-navy-950">
                    <Navigation className="w-4 h-4 fill-navy-950" />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-black text-white font-display leading-tight flex items-center gap-1">
                      VIVEK EDUCATION CENTRE
                      <Sparkles className="w-3 h-3 text-gold-300 fill-gold-300 animate-pulse" />
                    </h5>
                    <p className="text-[9px] text-gold-300 mt-0.5 font-sans font-medium leading-none">For Physics & Chemistry Excellence</p>
                  </div>
                </motion.div>

                {/* Kunadi Electricity Board Pin */}
                <div className="absolute bottom-[15%] left-[70%] -translate-x-1/2 -translate-y-1/2 bg-white/95 border border-navy-100 rounded-xl p-2.5 shadow-lg flex items-center gap-2 max-w-[160px] select-none text-left">
                  <div className="w-2 h-2 rounded-full bg-navy-500/50" />
                  <div>
                    <h5 className="text-[10px] font-black text-navy-500/80 leading-none">ELECTRICITY BOARD</h5>
                    <span className="text-[8px] text-navy-400 font-mono">Area Zone</span>
                  </div>
                </div>

                {/* Local Residence and Hostels */}
                <div className="absolute top-[75%] left-[15%] -translate-x-1/2 -translate-y-1/2 bg-white/95 border border-navy-100 rounded-xl p-2.5 shadow-lg flex flex-col p-2 max-w-[150px] select-none text-left animate-pulse">
                  <span className="text-[10px] font-black text-navy-900 flex items-center gap-1 leading-none">
                    <TrainFront className="w-3 h-3 text-gold-600" />
                    HOSTELS / PG
                  </span>
                  <span className="text-[8px] text-navy-500 font-sans leading-none mt-1">100+ Premium Student Rooms</span>
                </div>

              </div>

              {/* Proximity Footer */}
              <div className="border-t border-navy-150 pt-3 flex items-center justify-between text-[11px] font-mono text-navy-700/70 mt-2">
                <span>Kota Coaching Proximity Matrix</span>
                <span className="text-gold-800 font-bold">ESTABLISHED ACCESS</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
