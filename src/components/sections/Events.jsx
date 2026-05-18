import { upcomingEvents } from '../../data/mockData';

export default function Events() {
  return (
    <section id="events" className="py-24 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="inline-block bg-sky-50 text-sky-600 text-sm font-bold px-4 py-2 rounded-full mb-4 uppercase tracking-widest">Mark Your Calendar</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-5">Upcoming Events</h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Don't miss these key milestones in the Time Bank journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Gradient strip */}
              <div className={`h-2 bg-gradient-to-r ${event.color}`} />

              <div className="p-6 md:p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {event.tags.map(tag => (
                    <span key={tag} className={`text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r ${event.color} text-white`}>
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">{event.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">{event.description}</p>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <div className="w-7 h-7 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">📅</div>
                    <span className="font-medium">{event.date}</span>
                    <span className="text-slate-400">•</span>
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <div className="w-7 h-7 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">📍</div>
                    <span>{event.venue}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-7 h-7 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">🎯</div>
                    <span className={`font-semibold ${
                      event.mode === 'Online' ? 'text-emerald-600' :
                      event.mode === 'Offline' ? 'text-orange-500' : 'text-violet-600'
                    }`}>{event.mode}</span>
                  </div>
                </div>

                <button className="mt-6 w-full bg-slate-50 hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 font-semibold py-2.5 rounded-xl border border-slate-200 hover:border-indigo-200 transition-all text-sm">
                  Register Interest
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
