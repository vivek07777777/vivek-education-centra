import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Trust from './components/Trust';
import About from './components/About';
import Courses from './components/Courses';
import Gallery from './components/Gallery';
import Achievements from './components/Achievements';
import Testimonials from './components/Testimonials';
import LocationAdvantage from './components/LocationAdvantage';
import FAQComponent from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import CounselingModal from './components/CounselingModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  // Dynamic SEO Setup
  useEffect(() => {
    document.title = "Master Physics & Chemistry for NEET-UG | Vivek Education Centre, Kota";
    
    // Manage dynamic meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content', 
      'Master Physics and Chemistry for NEET-UG at Vivek Education Centre, Kota (विवेक एजुकेशन सेंटर). Premium personalized batches near Allen Samyak in Landmark City, Kunadi.'
    );

    // Manage dynamic keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute(
      'content', 
      'NEET Coaching in Kota, Best Physics Coaching in Kota, Best Chemistry Coaching in Kota, NEET Preparation Kota, Physics and Chemistry Coaching Kota, NEET Classes Near Allen Kota, NEET Coaching Landmark City Kota, Vivek Education Centre, विवेक एजुकेशन सेंटर, Kunadi Kota'
    );
  }, []);

  const handleNavigateToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 font-sans text-white selection:bg-gold-500 selection:text-navy-950 antialiased overflow-x-hidden">
      
      {/* Sticky Main Navbar */}
      <Navbar onOpenCounselingModal={() => setModalOpen(true)} />

      {/* Hero Header Presentation */}
      <Hero 
        onOpenCounselingModal={() => setModalOpen(true)}
        onNavigateToSection={handleNavigateToSection}
      />

      {/* Trust Section */}
      <Trust />

      {/* About Section */}
      <About />

      {/* Courses / Programs Syllabus Selector */}
      <Courses onOpenCounselingModal={() => setModalOpen(true)} />

      {/* Campus Tour & Study Ecosystem Gallery */}
      <Gallery />

      {/* Achievements Analytics Tickers */}
      <Achievements />

      {/* Testimonial Carousels */}
      <Testimonials />

      {/* Landmark Proximity Diagram / Advantage */}
      <LocationAdvantage />

      {/* FAQ accordion search folders */}
      <FAQComponent />

      {/* Lead Generation Form Hub & Call CTA */}
      <ContactForm />

      {/* Footer Branded Link List */}
      <Footer onNavigateToSection={handleNavigateToSection} />

      {/* Popup Counseling Modal trigger */}
      <CounselingModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />

    </div>
  );
}
