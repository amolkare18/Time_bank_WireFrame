import { governingBody, teamMembers } from '../../data/mockData';

const avatarColors = [
  'from-violet-500 to-purple-600',
  'from-sky-500 to-blue-600',
  'from-emerald-500 to-teal-600',
  'from-orange-500 to-amber-500',
  'from-rose-500 to-pink-600',
  'from-indigo-500 to-violet-600',
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-indigo-50 text-indigo-600 text-sm font-bold px-4 py-2 rounded-full mb-4 uppercase tracking-widest">About</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-5">What is Time Bank?</h2>
          <p className="text-lg text-slate-500 max-w-3xl mx-auto">
            A movement born from a simple belief: the most meaningful gift an alumnus can give is not money — it's time, expertise, and lived experience.
          </p>
        </div>

        {/* Origin + Vision */}
        <div className="grid md:grid-cols-2 gap-10 mb-20">
          <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-3xl p-8 border border-indigo-100">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center mb-5">
              <span className="text-2xl">📖</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">Concept & Origin</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              Time Bank emerged from conversations in the IIT Bombay Alumni Association in 2023. Alumni consistently expressed a desire to give back — but not just financially. They wanted to share knowledge, open doors, and light paths for the next generation.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Inspired by global time-banking movements and the strong alumni culture at IIT Bombay, the initiative was formalized as a structured platform to match alumni time-donors with student requestors across defined engagement verticals.
            </p>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 border border-emerald-100">
            <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center mb-5">
              <span className="text-2xl">🔭</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">Vision & Mission</h3>
            <div className="mb-5">
              <h4 className="text-sm font-bold text-emerald-600 uppercase tracking-wider mb-2">Vision</h4>
              <p className="text-slate-600 leading-relaxed">
                To build the world's most impactful alumni-student time-exchange ecosystem — where every hour donated creates a ripple of lifelong opportunity.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-emerald-600 uppercase tracking-wider mb-2">Mission</h4>
              <p className="text-slate-600 leading-relaxed">
                Democratize access to mentorship, knowledge, and professional networks for every IIT Bombay student — irrespective of their background or connections.
              </p>
            </div>
          </div>
        </div>

        {/* Governing Body */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-slate-800 text-center mb-10">Governing Body</h3>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left text-xs font-bold text-slate-400 uppercase tracking-widest px-6 py-4">Name</th>
                  <th className="text-left text-xs font-bold text-slate-400 uppercase tracking-widest px-6 py-4">Role</th>
                  <th className="text-left text-xs font-bold text-slate-400 uppercase tracking-widest px-6 py-4">Affiliation</th>
                </tr>
              </thead>
              <tbody>
                {governingBody.map((member, i) => (
                  <tr key={i} className="border-b border-slate-50 hover:bg-indigo-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                          {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <span className="font-semibold text-slate-800">{member.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{member.role}</td>
                    <td className="px-6 py-4">
                      <span className="inline-block bg-slate-100 text-slate-600 text-xs font-medium px-3 py-1 rounded-full">
                        {member.dept}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Team */}
        <div>
          <h3 className="text-3xl font-bold text-slate-800 text-center mb-10">Our Team</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {teamMembers.map((member, i) => (
              <div key={i} className="bg-white border border-slate-100 rounded-2xl p-5 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white font-bold text-xl mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                  {member.avatar}
                </div>
                <h4 className="font-bold text-slate-800 text-sm mb-1">{member.name}</h4>
                <p className="text-indigo-600 text-xs font-medium mb-1">{member.role}</p>
                <p className="text-slate-400 text-xs">{member.batch}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
