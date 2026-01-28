import React from 'react';
import { ArrowRight } from 'lucide-react';
import { REGISTRATION_URL } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1590050752117-23aae16087df?q=80&w=2000&auto=format&fit=crop"
          alt="Munnar Tea Gardens"
          className="w-full h-full object-cover transform scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-teal-950/40 via-sky-900/60 to-teal-950/80"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sky-100 text-sm mb-6 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          Feb 3rd – Feb 7th, 2026
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 tracking-tighter leading-tight drop-shadow-2xl">
          Industrial Visit <span className="text-cyan-400">2026</span>
        </h1>
        <p className="text-xl md:text-2xl text-sky-50 mb-12 max-w-2xl mx-auto leading-relaxed opacity-90 font-light">
          An extraordinary journey through the misty hills of <span className="font-bold">Munnar</span>, the historic ports of <span className="font-bold">Kochi</span>, and the thrills of <span className="font-bold">Wonderla</span>.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-teal-500 hover:bg-teal-400 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-teal-500/25 active:scale-95 flex items-center justify-center gap-2 group"
          >
            Register Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;