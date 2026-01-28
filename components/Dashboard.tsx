import React from 'react';
import { TRIP_STATS, getIcon } from '../constants';

const Dashboard: React.FC = () => {
  return (
    <section id="dashboard" className="py-24 bg-sky-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-teal-900 text-sm font-bold tracking-widest uppercase mb-3">Quick Overview</h2>
          <p className="text-4xl md:text-5xl font-extrabold text-teal-950">Trip Dashboard</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRIP_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="glass p-10 rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group border-white"
            >
              <div className="w-16 h-16 bg-sky-100 rounded-3xl flex items-center justify-center text-teal-600 mb-8 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
                {getIcon(stat.icon)}
              </div>
              <h3 className="text-teal-800/60 font-semibold text-sm uppercase tracking-wider mb-2">{stat.label}</h3>
              <p className="text-2xl font-bold text-teal-950">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 glass p-8 rounded-[2.5rem] bg-teal-900/5 text-center">
            <p className="text-teal-800 font-medium">
                Note: Departure from campus is scheduled for <span className="font-bold">07:30 PM on Feb 3rd</span>. Please be on time!
            </p>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;