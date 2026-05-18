import { Link } from 'react-router-dom';

export default function Engage() {
  return (
    <section id="engage" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="inline-block bg-amber-50 text-amber-600 text-sm font-bold px-4 py-2 rounded-full mb-4 uppercase tracking-widest">Get Involved</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-5">Ready to Engage?</h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Whether you have expertise to share or knowledge to gain — Time Bank is your platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

          {/* Alumni Card */}
          <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-700 p-8 md:p-10 text-white shadow-2xl shadow-indigo-200 hover:shadow-indigo-300 transition-all duration-300 hover:scale-[1.02]">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-violet-400/20 rounded-full blur-xl translate-y-1/2 -translate-x-1/4" />
            <div className="relative z-10">
              <div className="text-5xl mb-5">🎓</div>
              <h3 className="text-3xl font-extrabold mb-3">For Alumni</h3>
              <p className="text-indigo-200 leading-relaxed mb-6">
                You've built a career, gained wisdom, and navigated challenges. Now give back. Pledge hours, choose verticals, and make a lasting impact on student lives.
              </p>
              <ul className="space-y-2 mb-8">
                {[
                  'Choose your engagement vertical',
                  'Pledge hours at your convenience',
                  'Mentor 1:1 or run group sessions',
                  'Track your impact in real-time',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-indigo-100">
                    <span className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-xs">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/alumni/profile"
                className="inline-flex items-center gap-2 bg-white text-indigo-700 font-bold px-7 py-3.5 rounded-xl hover:bg-indigo-50 transition-all hover:gap-3 shadow-lg"
              >
                Login as Alumni
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Requestor Card */}
          <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500 via-blue-600 to-cyan-600 p-8 md:p-10 text-white shadow-2xl shadow-sky-200 hover:shadow-sky-300 transition-all duration-300 hover:scale-[1.02]">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-sky-300/20 rounded-full blur-xl translate-y-1/2 -translate-x-1/4" />
            <div className="relative z-10">
              <div className="text-5xl mb-5">📋</div>
              <h3 className="text-3xl font-extrabold mb-3">For Requestors</h3>
              <p className="text-sky-100 leading-relaxed mb-6">
                You have goals, questions, and ambitions. Connect with alumni who've been where you want to go. Request exactly the kind of help you need.
              </p>
              <ul className="space-y-2 mb-8">
                {[
                  'Browse engagement verticals',
                  'Request specific subprograms',
                  'Specify hours and preferred mode',
                  'Get matched with the right mentor',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-sky-100">
                    <span className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-xs">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/requestor/profile"
                className="inline-flex items-center gap-2 bg-white text-sky-700 font-bold px-7 py-3.5 rounded-xl hover:bg-sky-50 transition-all hover:gap-3 shadow-lg"
              >
                Login as Requestor
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
