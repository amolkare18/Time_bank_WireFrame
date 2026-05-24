import { conveners, governingBody, teamMembers } from '../../data/mockData';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-indigo-50 text-indigo-700 text-sm font-bold px-4 py-2 rounded-full mb-4 uppercase tracking-widest">
            About
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-5">What is Time Bank?</h2>
          <p className="text-lg text-slate-500 max-w-3xl mx-auto">
            A movement born from a simple belief: the most meaningful gift an alumnus can give is not money, but time, expertise, and lived experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div id="concept-origin" className="rounded-2xl p-8 border border-indigo-100 bg-white shadow-sm scroll-mt-24">
            <span className="text-sm font-bold text-indigo-700 uppercase tracking-wider">Concept & Origin</span>
            <h3 className="text-2xl font-bold mt-3 mb-3">Why Time Bank began</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              Time Bank emerged from conversations in the IIT Bombay Alumni Association in 2023. Alumni consistently expressed a desire to give back, but not just financially. They wanted to share knowledge, open doors, and light paths for the next generation.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Inspired by global time-banking movements and the strong alumni culture at IIT Bombay, the initiative was formalized as a structured platform to match alumni time-donors with student requestors across defined engagement verticals.
            </p>
          </div>

          <div className="rounded-2xl p-8 border border-indigo-100 bg-indigo-50/60 shadow-sm">
            <div id="vision" className="mb-8 scroll-mt-24">
              <h3 className="text-sm font-bold text-indigo-700 uppercase tracking-wider mb-3">Vision</h3>
              <h4 className="text-2xl font-bold mb-3">A stronger alumni-student exchange</h4>
              <p className="text-slate-600 leading-relaxed">
                To build the world's most impactful alumni-student time-exchange ecosystem, where every hour donated creates a ripple of lifelong opportunity.
              </p>
            </div>
            <div id="mission" className="scroll-mt-24">
              <h3 className="text-sm font-bold text-indigo-700 uppercase tracking-wider mb-3">Mission</h3>
              <h4 className="text-2xl font-bold mb-3">Make access practical and fair</h4>
              <p className="text-slate-600 leading-relaxed">
                Democratize access to mentorship, knowledge, and professional networks for every IIT Bombay student, irrespective of their background or connections.
              </p>
            </div>
          </div>
        </div>

        <div id="management" className="mb-20 scroll-mt-24">
          <h3 className="text-3xl font-bold text-center mb-4">Governing Body</h3>
          <p className="text-slate-500 text-center max-w-2xl mx-auto mb-10">
            The governing body guides strategy, stewardship, and institutional alignment for Time Bank.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {governingBody.map((member) => (
              <article key={member.name} className="flex items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-24 w-24 rounded-xl object-cover grayscale"
                  loading="lazy"
                />
                <div>
                  <h4 className="text-lg font-bold">{member.name}</h4>
                  <p className="text-indigo-700 font-semibold mt-1">{member.role}</p>
                  <p className="text-sm text-slate-500 mt-1">{member.dept}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-10">Conveners</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {conveners.map((member) => (
              <article key={member.name} className="flex items-center gap-5 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5 shadow-sm">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-24 w-24 rounded-xl object-cover grayscale"
                  loading="lazy"
                />
                <div>
                  <h4 className="text-lg font-bold">{member.name}</h4>
                  <p className="text-indigo-700 font-semibold mt-1">{member.role}</p>
                  <p className="text-sm text-slate-500 mt-1">{member.dept}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-center mb-10">Our Team</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {teamMembers.map((member) => (
              <div key={member.name} className="bg-white border border-slate-200 rounded-2xl p-5 text-center hover:shadow-md transition-all duration-300 group">
                <div className="w-16 h-16 rounded-2xl bg-indigo-700 flex items-center justify-center text-white font-bold text-xl mx-auto mb-3 group-hover:scale-105 transition-transform">
                  {member.avatar}
                </div>
                <h4 className="font-bold text-sm mb-1">{member.name}</h4>
                <p className="text-indigo-700 text-xs font-medium mb-1">{member.role}</p>
                <p className="text-slate-400 text-xs">{member.batch}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
