import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import toast from 'react-hot-toast';

const programs = ['B.Tech', 'M.Tech', 'PhD', 'MBA', 'Dual Degree', 'M.Sc'];
const years = ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year', 'Alumni'];

export default function RequestorProfile() {
  const { login, setUserProfile } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    program: '',
    year: '',
    rollNo: '',
    department: '',
    goals: '',
    organization: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.program) e.program = 'Program is required';
    if (!form.year) e.year = 'Year is required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    login('requestor');
    setUserProfile(form);
    toast.success(`Welcome, ${form.name}! Explore verticals to request mentorship. 🌟`, { duration: 3000 });
    navigate('/requestor/verticals');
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
        className={`w-full px-4 py-3 rounded-xl border ${errors[key] ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:border-sky-400 focus:ring-2 focus:ring-sky-100 outline-none text-sm transition-all`}
      />
      {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 pt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-sky-600 text-sm font-medium mb-8 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-3xl p-8 text-white sticky top-24">
              <div className="text-5xl mb-4">📋</div>
              <h1 className="text-3xl font-extrabold mb-3">Requestor Profile</h1>
              <p className="text-sky-100 text-sm leading-relaxed mb-6">
                Tell us who you are and what you're looking for. You'll be matched with alumni mentors who can help you achieve your goals.
              </p>
              <div className="space-y-3">
                {['Create your requestor profile', 'Browse Engagement Verticals', 'Select a subprogram', 'Submit your request'].map((s, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</div>
                    <span className="text-sm text-sky-100">{s}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-white/20">
                <p className="text-xs text-sky-300">
                  🎯 Already registered? Check with your department or contact{' '}
                  <span className="text-amber-300 font-bold">timebank@iitb.ac.in</span>
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Create Your Profile</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              {field('name', 'Full Name', true, 'e.g. Priya Verma')}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Program <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={form.program}
                    onChange={e => { setForm({ ...form, program: e.target.value }); setErrors({ ...errors, program: '' }); }}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.program ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:border-sky-400 focus:ring-2 focus:ring-sky-100 outline-none text-sm bg-white`}
                  >
                    <option value="">Select program</option>
                    {programs.map(p => <option key={p}>{p}</option>)}
                  </select>
                  {errors.program && <p className="text-red-500 text-xs mt-1">{errors.program}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Year <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={form.year}
                    onChange={e => { setForm({ ...form, year: e.target.value }); setErrors({ ...errors, year: '' }); }}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.year ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:border-sky-400 focus:ring-2 focus:ring-sky-100 outline-none text-sm bg-white`}
                  >
                    <option value="">Select year</option>
                    {years.map(y => <option key={y}>{y}</option>)}
                  </select>
                  {errors.year && <p className="text-red-500 text-xs mt-1">{errors.year}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {field('department', 'Department', false, 'e.g. Computer Science & Engineering')}
                {field('rollNo', 'Roll Number', false, 'e.g. 20B090001')}
              </div>

              {field('organization', 'Organization (if not IITB)', false, 'e.g. Company Name, College Name')}

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Your Goals & Interests
                </label>
                <textarea
                  value={form.goals}
                  onChange={e => setForm({ ...form, goals: e.target.value })}
                  placeholder="Briefly describe what you're hoping to achieve through mentorship..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-100 outline-none text-sm transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold py-4 rounded-xl hover:from-sky-600 hover:to-blue-700 transition-all shadow-md hover:shadow-sky-200 text-base"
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
