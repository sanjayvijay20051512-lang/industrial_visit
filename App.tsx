import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import Schedule from './components/Schedule';
import TripAssistant from './components/TripAssistant';
import Footer from './components/Footer';
import { REGISTRATION_URL } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white selection:bg-cyan-200 selection:text-teal-900">
      <Navbar />

      <main>
        <Hero />
        <Dashboard />
        <Schedule />
      </main>

      <TripAssistant />
      <Footer />

      {/* Floating Registration CTA for Mobile */}
      <div className="md:hidden fixed bottom-24 right-6 z-[55]">
        <a
          href={REGISTRATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-teal-600 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center animate-bounce border-4 border-white active:scale-90 transition-all"
        >
          <span className="text-[10px] font-black uppercase text-center leading-tight">Reg<br/>Now</span>
        </a>
      </div>
    </div>
  );
};

export default App;