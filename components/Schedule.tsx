import React from 'react';
import { ITINERARY, getIcon, getTypeColor } from '../constants';

const Schedule: React.FC = () => {
  return (
    <section id="schedule" className="py-24 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-teal-900 text-sm font-bold tracking-widest uppercase mb-3">The Journey</h2>
          <p className="text-4xl md:text-5xl font-extrabold text-teal-950">Itinerary Highlights</p>
        </div>

        <div className="space-y-24">
          {ITINERARY.map((dayPlan) => (
            <div key={dayPlan.day} className="relative">
              {/* Day Header */}
              <div className="flex items-center gap-4 mb-10">
                <div className="w-16 h-16 bg-teal-900 rounded-3xl flex items-center justify-center text-white text-2xl font-black shadow-lg shrink-0">
                  {dayPlan.day}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-teal-950">Day {dayPlan.day}: {dayPlan.location}</h3>
                  <p className="text-teal-600 font-medium">{dayPlan.date}</p>
                </div>
              </div>

              {/* Vertical Connector Line */}
              <div className="ml-8 border-l-2 border-dashed border-teal-100 pl-10 pb-4">
                
                {/* Visual Image Card */}
                {dayPlan.image && (
                  <div className="mb-12 relative group">
                    <div className="absolute inset-0 bg-teal-600/10 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl border-4 border-white ring-1 ring-teal-100">
                      <img 
                        src={dayPlan.image} 
                        alt={`${dayPlan.location} view`} 
                        className="w-full h-[380px] object-cover block transform group-hover:scale-105 transition-transform duration-1000"
                        loading="lazy"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://placehold.co/800x400/0f766e/ffffff?text=${dayPlan.location}`;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                      <div className="absolute bottom-6 left-8 text-white">
                         <span className="text-xs font-bold uppercase tracking-widest opacity-80">Featured Destination</span>
                         <h4 className="text-2xl font-black">{dayPlan.location}</h4>
                      </div>
                    </div>
                  </div>
                )}

                {/* Event List */}
                <div className="space-y-8">
                  {dayPlan.events.map((event) => (
                    <div key={event.id} className="relative group/item">
                      {/* Timeline Dot Icon */}
                      <div className="absolute -left-[3.15rem] top-1 w-10 h-10 rounded-full glass border-2 border-teal-500 flex items-center justify-center text-teal-600 bg-white group-hover/item:scale-110 group-hover/item:bg-teal-500 group-hover/item:text-white transition-all shadow-md z-10">
                        {getIcon(event.type)}
                      </div>

                      <div className="glass p-6 rounded-3xl shadow-sm border border-teal-50 hover:shadow-xl hover:border-teal-200 transition-all duration-300">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                          <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${getTypeColor(event.type)}`}>
                            {event.type}
                          </span>
                          
                          {/* Show time only for Day 1 and Day 5 */}
                          {(dayPlan.day === 1 || dayPlan.day === 5) && event.time && (
                            <span className="text-teal-700 font-extrabold text-sm bg-teal-100/50 px-4 py-1.5 rounded-xl border border-teal-100">
                              {event.time}
                            </span>
                          )}
                        </div>
                        <h4 className="text-xl font-bold text-teal-950 mb-2">{event.title}</h4>
                        <p className="text-teal-800/80 leading-relaxed font-medium text-sm">
                          {event.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schedule;