import { pastPrograms } from '../../data/mockData';

export default function Programs() {
  return (
    <section id="programs" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="inline-block bg-emerald-50 text-emerald-600 text-sm font-bold px-4 py-2 rounded-full mb-4 uppercase tracking-widest">Our Legacy</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-5">Past Programs</h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Every program is a story of mentors who showed up and students who transformed.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pastPrograms.map((program) => (
            <div key={program.id} className="group bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${program.color} opacity-60`} />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-white text-xs font-bold bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
                    {program.period}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
                  {program.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">{program.description}</p>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[
                    { value: program.participants, label: 'Students' },
                    { value: program.mentors, label: 'Mentors' },
                    { value: program.hoursContributed.toLocaleString(), label: 'Hours' },
                  ].map((stat, i) => (
                    <div key={i} className="text-center bg-slate-50 rounded-xl p-2.5">
                      <div className="text-lg font-black text-slate-800">{stat.value}</div>
                      <div className="text-xs text-slate-400">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Outcomes */}
                <div className="space-y-1.5">
                  {program.outcomes.map((outcome, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                      <span className="text-emerald-500 flex-shrink-0 mt-0.5">✓</span>
                      {outcome}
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
}
