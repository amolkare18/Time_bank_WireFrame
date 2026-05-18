import { howItWorks } from '../../data/mockData';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="inline-block bg-violet-50 text-violet-600 text-sm font-bold px-4 py-2 rounded-full mb-4 uppercase tracking-widest">The Process</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-5">How Time Bank Works</h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            From registration to real impact — here's how every hour donated becomes a story of transformation.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-200 via-indigo-200 to-emerald-200 -translate-y-1/2 mx-32" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {howItWorks.map((step, i) => (
              <div
                key={step.step}
                className="group bg-white rounded-3xl p-7 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Step number */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform`}>
                    {step.icon}
                  </div>
                  <span className="text-6xl font-black text-slate-100 group-hover:text-indigo-100 transition-colors">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Feature highlights */}
        <div className="mt-20 grid md:grid-cols-3 gap-6">
          {[
            { icon: '🔒', title: 'Verified Alumni', desc: 'Only verified IIT Bombay alumni can donate time, ensuring quality mentorship.' },
            { icon: '⚡', title: 'Smart Matching', desc: 'Requestors are matched with mentors based on expertise, vertical, and availability.' },
            { icon: '📊', title: 'Impact Tracking', desc: 'Every session is logged. Hours, outcomes, and impact are tracked transparently.' },
          ].map((item, i) => (
            <div key={i} className="flex gap-5 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
              <div className="text-3xl flex-shrink-0">{item.icon}</div>
              <div>
                <h4 className="font-bold text-slate-800 mb-1">{item.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
