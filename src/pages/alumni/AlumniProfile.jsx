import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { engagementVerticals } from '../../data/mockData';
import toast from 'react-hot-toast';

const batches = Array.from({ length: 40 }, (_, i) => `B.Tech ${1985 + i}`)
  .concat(Array.from({ length: 20 }, (_, i) => `M.Tech ${2005 + i}`))
  .concat(Array.from({ length: 15 }, (_, i) => `PhD ${2010 + i}`))
  .concat(Array.from({ length: 15 }, (_, i) => `MBA ${2010 + i}`));

export default function AlumniProfile() {
  const { login, setUserProfile } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    batch: '',
    expertise: '',
    linkedin: '',
    company: '',
    designation: '',
    bio: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.batch) e.batch = 'Batch is required';
    if (!form.expertise.trim()) e.expertise = 'Expertise is required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    login('alumni');
    setUserProfile(form);
    toast.success(`Welcome, ${form.name}! 🎓 Browse Engagement Verticals below.`, { duration: 3000 });
    navigate('/alumni/verticals');
  };

  const field = (key, label, required, placeholder, type = 'text') => (
    <div>
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        value={form[key]}
        onChange={e => { setForm({ ...form, [key]: e.target.value }); if (errors[key]) setErrors({ ...errors, [key]: '' }); }}
        placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-xl border ${errors[key] ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none text-sm transition-all`}
      />
      {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-violet-50 pt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">

        {/* Back */}
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 text-sm font-medium mb-8 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left panel */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-violet-600 to-indigo-600 rounded-3xl p-8 text-white sticky top-24">
              <div className="text-5xl mb-4">🎓</div>
              <h1 className="text-3xl font-extrabold mb-3">Alumni Profile</h1>
              <p className="text-indigo-200 text-sm leading-relaxed mb-6">
                Fill in your details to get started. You'll be taken to the Engagement Verticals where you can choose programs to mentor.
              </p>
              <div className="space-y-3">
                {['Complete your profile', 'Browse Engagement Verticals', 'Explore subprograms', 'Pledge your time'].map((s, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</div>
                    <span className="text-sm text-indigo-100">{s}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/20">
                <p className="text-xs text-indigo-300">
                  💡 <strong className="text-white">Suggestion:</strong> For program-specific queries, email{' '}
                  <span className="text-amber-300">timebank@iitb.ac.in</span>
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Create Your Mentor Profile</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                {field('name', 'Full Name', true, 'e.g. Rahul Sharma')}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Batch <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={form.batch}
                    onChange={e => { setForm({ ...form, batch: e.target.value }); setErrors({ ...errors, batch: '' }); }}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.batch ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none text-sm transition-all bg-white`}
                  >
                    <option value="">Select batch</option>
                    {batches.map(b => <option key={b}>{b}</option>)}
                  </select>
                  {errors.batch && <p className="text-red-500 text-xs mt-1">{errors.batch}</p>}
                </div>
              </div>

              {field('company', 'Current Company / Organization', false, 'e.g. Google, IISc, Self-employed')}
              {field('designation', 'Designation', false, 'e.g. Senior Software Engineer')}

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Areas of Expertise <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.expertise}
                  onChange={e => { setForm({ ...form, expertise: e.target.value }); setErrors({ ...errors, expertise: '' }); }}
                  placeholder="e.g. AI/ML, Entrepreneurship, Investment Banking"
                  className={`w-full px-4 py-3 rounded-xl border ${errors.expertise ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none text-sm transition-all`}
                />
                {errors.expertise && <p className="text-red-500 text-xs mt-1">{errors.expertise}</p>}
                <p className="text-xs text-slate-400 mt-1">Separate multiple areas with commas</p>
              </div>

              {field('linkedin', 'LinkedIn Profile URL', false, 'https://linkedin.com/in/yourprofile', 'url')}

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Short Bio</label>
                <textarea
                  value={form.bio}
                  onChange={e => setForm({ ...form, bio: e.target.value })}
                  placeholder="Tell students about your journey, interests, and what you hope to contribute..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none text-sm transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold py-4 rounded-xl hover:from-indigo-700 hover:to-violet-700 transition-all shadow-md hover:shadow-indigo-200 text-base"
              >
                Continue to Engagement Verticals →
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
