import { useState } from 'react';
import toast from 'react-hot-toast';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', role: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill all required fields.');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      toast.success('Message sent! We will get back to you soon.', { duration: 4000, icon: '✉️' });
      setForm({ name: '', email: '', role: '', message: '' });
      setSubmitting(false);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="inline-block bg-rose-50 text-rose-600 text-sm font-bold px-4 py-2 rounded-full mb-4 uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-5">Contact Us</h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Have questions about Time Bank? Want to partner with us? We'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-10 max-w-6xl mx-auto">

          {/* Left info */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl p-7 border border-slate-100 shadow-sm">
              <h3 className="text-xl font-bold text-slate-800 mb-6">Reach Out</h3>
              <div className="space-y-5">
                {[
                  { icon: '📧', label: 'Email', value: 'timebank@iitb.ac.in' },
                  { icon: '🏛️', label: 'Office', value: 'Alumni Relations Office, IIT Bombay, Powai, Mumbai — 400076' },
                  { icon: '🌐', label: 'Social', value: '@IITBTimeBank on LinkedIn & Twitter' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0 text-lg">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">{item.label}</p>
                      <p className="text-sm text-slate-700 font-medium">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-600 to-violet-600 rounded-3xl p-7 text-white">
              <h4 className="font-bold text-lg mb-2">Want to Volunteer?</h4>
              <p className="text-indigo-200 text-sm mb-4">We're always looking for passionate alumni to join the Time Bank team as coordinators and EV leads.</p>
              <a href="mailto:timebank@iitb.ac.in" className="inline-block bg-white text-indigo-700 font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-indigo-50 transition-colors">
                Email Us →
              </a>
            </div>
          </div>

          {/* Contact form */}
          <div className="md:col-span-3 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none text-sm transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">I am a...</label>
                <select
                  value={form.role}
                  onChange={e => setForm({ ...form, role: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none text-sm transition-all bg-white"
                >
                  <option value="">Select your role</option>
                  <option>Alumni / Mentor</option>
                  <option>Student / Requestor</option>
                  <option>Faculty / Staff</option>
                  <option>Partner Organization</option>
                  <option>Media / Press</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us what you have in mind..."
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none text-sm transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold py-3.5 rounded-xl hover:from-indigo-700 hover:to-violet-700 transition-all shadow-md hover:shadow-indigo-200 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? 'Sending...' : 'Send Message →'}
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-slate-200 text-center">
          <p className="text-slate-400 text-sm">
            © 2025 Time Bank — IIT Bombay Alumni Association. Built with ❤️ by the Time Bank team.
          </p>
        </div>
      </div>
    </section>
  );
}
