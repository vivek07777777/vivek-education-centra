import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Image as ImageIcon,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  LayoutGrid,
} from "lucide-react";

interface GalleryItem {
  id: number;
  category: "classroom" | "results";
  shortTitle: string;
  description: string;
  imageUrl: string;
}

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<
    "all" | "classroom" | "self-study" | "doubt" | "labs"
  >("all");
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
    null,
  );

  const filterCategories = [
    { value: "all", label: "All Campus View", hindiLabel: "संपूर्ण परिसर" },
    {
      value: "classroom",
      label: "Personalized Batches",
      hindiLabel: "स्मार्ट कक्षाएं",
    },
    {
      value: "self-study",
      label: "Self-Study Zones",
      hindiLabel: "स्वाध्याय कक्ष",
    },
    { value: "doubt", label: "1-on-1 Doubt Labs", hindiLabel: "शंका समाधान" },
    { value: "labs", label: "Practical Labs", hindiLabel: "प्रयोगशालाएँ" },
  ] as const;

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      category: "classroom",
      shortTitle: "Smart Interactive Lecture Hall",
      description:
        "Spacious air-conditioned interactive classroom near Allen Samyak. Advanced visualization tools deployed for core NEET Physics mechanics.",
      imageUrl: "./campus.png",
    },
    {
      id: 2,
      category: "classroom",
      shortTitle: "Smart Interactive Lecture Hall",
      description:
        "Spacious air-conditioned interactive classroom near Allen Samyak. Advanced visualization tools deployed for core NEET Physics mechanics.",
      imageUrl: "./campus2.png",
    },
    {
      id: 3,
      category: "results",
      shortTitle: "Consistent NEET Performance",
      description:
        "Students regularly achieve significant score improvements through structured Physics and Chemistry preparation programs.",
      imageUrl: "./result1.png",
    },
    {
      id: 4,
      category: "results",
      shortTitle: "Concept-to-Rank Methodology",
      description:
        "Our teaching approach focuses on deep conceptual clarity, helping students solve challenging NEET questions with confidence.",
      imageUrl: "./results.png",
    },
    {
      id: 5,
      category: "results",
      shortTitle: "Personalized Academic Growth",
      description:
        "Regular testing, performance analysis, and one-to-one guidance ensure continuous improvement for every aspirant.",
      imageUrl: "./results3.png",
    },
    {
      id: 6,
      category: "results",
      shortTitle: "Student Success Stories",
      description:
        "Numerous students have strengthened their Physics and Chemistry foundations and achieved their NEET goals with our support.",
      imageUrl: "./results4.png",
    },
  ];

  const filteredItems =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const handlePrev = () => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) =>
      prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1,
    );
  };

  const handleNext = () => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) =>
      prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0,
    );
  };

  return (
    <section
      id="gallery"
      className="py-24 bg-navy-950 border-b border-gold-500/10 relative overflow-hidden"
    >
      {/* Background graphic blur tags */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-navy-900/40 rounded-full blur-[140px] pointer-events-none -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold-600/5 rounded-full blur-[120px] pointer-events-none translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Bilingual Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold-500/10 border border-gold-500/20 rounded-full text-gold-400 text-xs font-mono mb-4">
            <ImageIcon className="w-3.5 h-3.5" />
            <span className="uppercase tracking-wider">
              Our Learning Atmosphere • हमारा परिवेश
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white mb-3">
            Campus Tour &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-200">
              Study Ecosystem
            </span>
          </h2>
          <p className="font-devanagari text-lg text-gold-300/90 font-medium mb-4">
            विवेक एजुकेशन सेंटर, लैंडमार्क सिटी कोटा — गुणवत्तापूर्ण पठन पाठन का
            वास्तविक चित्र
          </p>
          <p className="text-white/70 text-sm max-w-2xl mx-auto">
            Take a visual tour of our highly secure, air-conditioned campus
            situated inside Kunadi Landmark City, built directly adjacent to
            massive hostels and study hubs. No travel exhaustion, maximum
            classroom efficiency.
          </p>
        </div>

        {/* Filter Navigation Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filterCategories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 flex flex-col items-center gap-0.5 border ${
                activeFilter === cat.value
                  ? "bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 border-gold-400 shadow-lg shadow-gold-500/15"
                  : "bg-navy-900/60 text-white/80 border-white/5 hover:border-gold-500/30 hover:text-white hover:bg-navy-900"
              }`}
            >
              <span className="font-semibold tracking-wide">{cat.label}</span>
              <span
                className={`text-[10px] font-devanagari ${
                  activeFilter === cat.value
                    ? "text-navy-950/85"
                    : "text-gold-400/80"
                }`}
              >
                {cat.hindiLabel}
              </span>
            </button>
          ))}
        </div>

        {/* Gallery Grid Display */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6 }}
                className="group relative bg-navy-900/40 rounded-2xl overflow-hidden border border-white/5 hover:border-gold-500/40 hover:shadow-xl hover:shadow-gold-500/5 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image card wrapper */}
                <div className="relative aspect-[4/3] overflow-hidden bg-navy-950">
                  <img
                    src={item.imageUrl}
                    alt={item.shortTitle}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Category Pill Tag */}
                  <div className="absolute top-3 left-3 bg-navy-950/90 text-gold-400 text-[10px] font-mono px-2.5 py-1 rounded-full border border-gold-500/20 backdrop-blur-sm uppercase">
                    {item.category.replace("-", " ")}
                  </div>

                  {/* Click Magnifier Backdrop Mask */}
                  <div
                    onClick={() => setSelectedImageIndex(index)}
                    className="absolute inset-0 bg-navy-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-zoom-in"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="p-3 bg-gold-500 text-navy-950 rounded-full shadow-lg"
                    >
                      <Maximize2 className="w-5 h-5" />
                    </motion.div>
                  </div>
                </div>

                {/* Details Content Box */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="text-white font-bold text-sm tracking-wide leading-snug group-hover:text-gold-400 transition-colors">
                      {item.shortTitle}
                    </h4>
                    <p className="text-white/60 text-xs mt-2.5 leading-relaxed font-sans line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-white/40 uppercase">
                      VEC Kota Campus
                    </span>
                    <button
                      onClick={() => setSelectedImageIndex(index)}
                      className="text-xs font-semibold text-gold-400 hover:text-gold-300 flex items-center gap-1 transition-colors group/btn"
                    >
                      <span>Expand View</span>
                      <Maximize2 className="w-3 h-3 group-hover/btn:scale-110 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal Reader overlay */}
        <AnimatePresence>
          {selectedImageIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 z-55 flex flex-col justify-between p-4 md:p-8"
              style={{ zIndex: 9999 }}
            >
              {/* Top Bar inside modal */}
              <div className="flex justify-between items-center w-full max-w-7xl mx-auto pt-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/5 rounded-lg border border-white/10 text-gold-400">
                    <LayoutGrid className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-mono uppercase tracking-wider">
                      Item {selectedImageIndex + 1} of {filteredItems.length}
                    </p>
                    <p className="text-white/60 text-[10px] sm:text-xs">
                      Category:{" "}
                      {filteredItems[selectedImageIndex].category.toUpperCase()}
                    </p>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setSelectedImageIndex(null)}
                  className="p-2.5 bg-white/5 hover:bg-white/10 rounded-full text-white/80 hover:text-white transition-all border border-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Main Slider Panel */}
              <div className="flex items-center justify-between max-w-7xl mx-auto my-auto w-full gap-4">
                {/* Prev Button */}
                <button
                  onClick={handlePrev}
                  className="p-3 bg-white/5 hover:bg-gold-500 hover:text-navy-950 text-white rounded-full transition-all border border-white/10 shrink-0 hidden md:block"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Active Image container */}
                <div className="flex flex-col items-center max-w-4xl mx-auto flex-grow justify-center relative">
                  <motion.img
                    key={selectedImageIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    src={filteredItems[selectedImageIndex].imageUrl}
                    alt={filteredItems[selectedImageIndex].shortTitle}
                    referrerPolicy="no-referrer"
                    className="max-h-[60vh] sm:max-h-[65vh] object-contain rounded-2xl border border-white/10 shadow-2xl"
                  />

                  {/* Brief descriptions overlay */}
                  <div className="mt-6 text-center max-w-2xl px-4">
                    <h3 className="text-white text-lg sm:text-xl font-bold tracking-tight">
                      {filteredItems[selectedImageIndex].shortTitle}
                    </h3>
                    <p className="text-white/70 text-xs sm:text-sm mt-2 font-sans">
                      {filteredItems[selectedImageIndex].description}
                    </p>
                  </div>
                </div>

                {/* Next Button */}
                <button
                  onClick={handleNext}
                  className="p-3 bg-white/5 hover:bg-gold-500 hover:text-navy-950 text-white rounded-full transition-all border border-white/10 shrink-0 hidden md:block"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Bottom bar indicator / Mobile Navigation helpers */}
              <div className="flex justify-between items-center w-full max-w-7xl mx-auto pb-4 pt-3 border-t border-white/5">
                <div className="flex gap-2 md:hidden">
                  <button
                    onClick={handlePrev}
                    className="p-2.5 bg-white/5 text-white rounded-lg border border-white/10 hover:bg-white/10"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2.5 bg-white/5 text-white rounded-lg border border-white/10 hover:bg-white/10"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-[10px] sm:text-xs text-white/50 font-mono hidden sm:block">
                  ESC to close • Use arrows to navigate
                </p>

                <p className="text-gold-400 text-xs sm:text-sm font-semibold font-devanagari">
                  विवेक एजुकेशन सेंटर – कोटा
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
