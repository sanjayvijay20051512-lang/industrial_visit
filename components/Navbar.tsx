import React from 'react';
import { Plane } from 'lucide-react';
import { REGISTRATION_URL } from '../constants';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed w-full z-50 top-0 left-0">
      <div className="glass mx-4 mt-4 rounded-2xl shadow-lg transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-teal-600 p-2 rounded-lg text-white shadow-md shadow-teal-500/20">
                <Plane className="w-5 h-5" />
              </div>
              <span className="text-teal-950 font-bold text-xl tracking-tight hidden sm:block">IV 2026 Portal</span>
            </div>

            <div className="flex items-center">
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-teal-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-teal-700 transition-all shadow-md shadow-teal-600/20 active:scale-95"
              >
                Register Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;