import React from 'react';
import { Share2, MapPin, Mail, Phone, ExternalLink, Instagram } from 'lucide-react';
import { REGISTRATION_URL } from '../constants';

const Footer: React.FC = () => {
  const handleShare = async () => {
    const shareData = {
      title: 'Industrial Visit 2026',
      text: 'Join us for the IV 2026 to Munnar, Kochi, and Wonderla!',
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert('Portal link copied to clipboard!');
      }
    } catch (err) {
      console.error('Sharing failed', err);
    }
  };

  return (
    <footer className="bg-teal-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-cyan-400">IV 2026 Portal</h3>
            <p className="text-teal-100/60 leading-relaxed font-medium">
              Official information gateway for the 2026 Industrial Visit. Travel smart, stay informed, and explore horizons!
            </p>
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl transition-all text-sm font-bold"
            >
              <Share2 className="w-4 h-4" />
              Share Portal
            </button>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold text-lg">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-teal-100/70 font-medium">
                <MapPin className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>Dept. of Artificial Intelligence and Data Science & IT</span>
              </div>
              <div className="flex items-center gap-3 text-teal-100/70 font-medium">
                <Mail className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>aievents2k@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-teal-100/70 font-medium">
                <Phone className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>9840023145</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold text-lg">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-teal-100/70 hover:text-cyan-400 transition-colors">Home</a></li>
              <li><a href="#dashboard" className="text-teal-100/70 hover:text-cyan-400 transition-colors">Dashboard</a></li>
              <li>
                <a
                  href={REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 flex items-center gap-1 font-bold group"
                >
                  Register Now
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold text-lg">Stay Updated</h4>
            <p className="text-teal-100/60 text-sm">Follow our official Instagram for live trip updates.</p>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                      <Instagram className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-cyan-400 font-bold text-sm tracking-tight group-hover:text-white transition-colors">
                    @aec_inteleza_25
                  </span>
                </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-teal-900 flex flex-col md:flex-row justify-between items-center gap-4 text-teal-100/40 text-xs font-medium">
          <p>© 2026 Industrial Visit Portal. All Rights Reserved.</p>
          <p>Designed for Excellence & Azure Horizons</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;