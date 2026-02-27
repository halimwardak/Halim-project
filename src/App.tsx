import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import VirtualConsultation from './components/VirtualConsultation';
import WhyChoose from './components/WhyChoose';
import PersonalizedSolutions from './components/PersonalizedSolutions';
import Specialties from './components/Specialties';
import Vision from './components/Vision';
import InnovativeSolutions from './components/InnovativeSolutions';
import StepByStep from './components/StepByStep';
import Testimonials from './components/Testimonials';
import Insights from './components/Insights';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Services from './pages/Services';
import Doctors from './pages/Doctors';
import Blog from './pages/Blog';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'services' | 'doctors' | 'blog'>('home');

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={setCurrentPage} currentPage={currentPage} />

      {currentPage === 'home' && (
        <>
          <Hero />
          <VirtualConsultation />
          <WhyChoose />
          <PersonalizedSolutions />
          <Specialties />
          <Vision />
          <InnovativeSolutions />
          <StepByStep />
          <Testimonials />
          <Insights />
          <FAQ />
        </>
      )}

      {currentPage === 'services' && <Services />}
      {currentPage === 'doctors' && <Doctors />}
      {currentPage === 'blog' && <Blog />}

      <Footer />
    </div>
  );
}

export default App;
