import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { engagementVerticals } from '../../data/mockData';
import toast from 'react-hot-toast';

const hourOptions = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20];

export default function RequestorSubprogram() {
  const { evId, spId } = useParams();
  const { userRole, userProfile, addRequest, requestedPrograms } = useApp();
  const navigate = useNavigate();

  const ev = engagementVerticals.find(e => e.id === Number(evId));
  const sp = ev?.subprograms.find(s => s.id === Number(spId));
  const existingRequest = requestedPrograms.find(p => p.subprogramId === Number(spId));

  const [form, setForm] = useState({
    description: existingRequest?.description || '',
    hours: existingRequest?.hours || '',
    mode: existingRequest?.mode || '',
    outcome: existingRequest?.outcome || '',
    urgency: existingRequest?.urgency || '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (!userRole) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="text-5xl mb-4">🔒</div>
          <Link to="/requestor/profile" className="bg-sky-600 text-white px-6 py-3 rounded-xl font-semibold mt-4 inline-block">Go to Login</Link>
        </div>
      </div>
    );
  }

  if (!ev || !sp) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Not found</h2>
          <Link to="/requestor/verticals" className="bg-sky-600 text-white px-6 py-3 rounded-xl">Back</Link>
        </div>
      </div>
    );
  }

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Please describe what you need help with';
    if (!form.hours) e.hours = 'Please select required hours';
    if (!form.mode) e.mode = 'Please select a mode';
    if (!form.outcome.trim()) e.outcome = 'Please describe your expected outcome';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    setTimeout(() => {
      addRequest({
        subprogramId: sp.id,
        evId: ev.id,
        evTitle: ev.title,
        spTitle: sp.title,
        description: form.description,
        hours: form.hours,
        mode: form.mode,
        outcome: form.outcome,
        urgency: form.urgency,
        requestedAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        evColor: ev.color,
        evIcon: ev.icon,
        status: 'Pending Match',
      });
      toast.success(`Request submitted for "${sp.title}"! You'll be matched soon. 🌟`, { duration: 4000 });
      setSubmitting(false);
      navigate('/requestor/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 py-12">

        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link to="/requestor/verticals" className="hover:text-sky-600">Verticals</Link>
          <span>›</span>
          <Link to={`/requestor/ev/${ev.id}`} className="hover:text-sky-600">{ev.title}</Link>
          <span>›</span>
          <span className="text-slate-800 font-medium">{sp.title}</span>
        </nav>

        <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${ev.color} text-white text-xs font-bold px-3 py-1.5 rounded-full mb-5`}>
          <span>{ev.icon}</span>
          <span>{ev.title}</span>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Info panel */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-3xl p-7 border border-slate-100 shadow-sm sticky top-24">
              <h2 className="text-2xl font-bold text-slate-800 mb-3">{sp.title}</h2>
              <p className="text-slate-500 text-sm leading-relaxed mb-5">{sp.description}</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">⏱</span>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Typical Duration</p>
                    <p className="text-slate-700 font-semibold">{sp.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                    {sp.mode === 'Online' ? '💻' : sp.mode === 'Offline' ? '🏢' : '🔄'}
                  </span>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Default Mode</p>
                    <p className="text-slate-700 font-semibold">{sp.mode}</p>
                  </div>
                </div>
              </div>
              {existingRequest && (
                <div className="mt-5 bg-sky-50 border border-sky-200 rounded-2xl p-4">
                  <p className="text-sky-700 text-sm font-medium">✓ You have an existing request. Submitting again will update it.</p>
                </div>
              )}
            </div>
          </div>

          {/* Request form */}
          <div className="md:col-span-3 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-1">Submit Your Request</h3>
            <p className="text-slate-500 text-sm mb-6">Be specific — the more detail you provide, the better your mentor match will be.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  What do you need help with? <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={form.description}
                  onChange={e => { setForm({ ...form, description: e.target.value }); setErrors({ ...errors, description: '' }); }}
                  placeholder="Describe your current situation, challenges, and what specific help you're looking for from a mentor..."
                  rows={4}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.description ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:border-sky-400 focus:ring-2 focus:ring-sky-100 outline-none text-sm resize-none transition-all`}
                />
                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
              </div>

              {/* Required hours */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Hours of mentorship needed <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {hourOptions.map(h => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => { setForm({ ...form, hours: h }); setErrors({ ...errors, hours: '' }); }}
                      className={`py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${
                        form.hours === h
                          ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white border-transparent shadow-md'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-sky-300 hover:text-sky-600'
                      }`}
                    >
                      {h}h
                    </button>
                  ))}
                </div>
                {errors.hours && <p className="text-red-500 text-xs mt-1">{errors.hours}</p>}
              </div>

              {/* Mode */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Preferred Mode <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['Online', 'Offline', 'Both'].map(m => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => { setForm({ ...form, mode: m }); setErrors({ ...errors, mode: '' }); }}
                      className={`py-3 rounded-xl text-sm font-semibold border-2 transition-all flex items-center justify-center gap-2 ${
                        form.mode === m
                          ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white border-transparent shadow-md'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-sky-300 hover:text-sky-600'
                      }`}
                    >
                      {m === 'Online' ? '💻' : m === 'Offline' ? '🏢' : '🔄'} {m}
                    </button>
                  ))}
                </div>
                {errors.mode && <p className="text-red-500 text-xs mt-1">{errors.mode}</p>}
              </div>

              {/* Expected Outcome */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Expected Outcome <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={form.outcome}
                  onChange={e => { setForm({ ...form, outcome: e.target.value }); setErrors({ ...errors, outcome: '' }); }}
                  placeholder="What do you hope to achieve by the end of this mentorship? Be specific and measurable..."
                  rows={3}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.outcome ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:border-sky-400 focus:ring-2 focus:ring-sky-100 outline-none text-sm resize-none transition-all`}
                />
                {errors.outcome && <p className="text-red-500 text-xs mt-1">{errors.outcome}</p>}
              </div>

              {/* Urgency */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Urgency / Timeline
                </label>
                <select
                  value={form.urgency}
                  onChange={e => setForm({ ...form, urgency: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-100 outline-none text-sm bg-white"
                >
                  <option value="">Select urgency</option>
                  <option>Within 1 week</option>
                  <option>Within 2 weeks</option>
                  <option>Within a month</option>
                  <option>Flexible / No rush</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-sky-200 hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed text-base"
              >
                {submitting ? '⏳ Submitting Request...' : existingRequest ? '✓ Update Request' : '📤 Submit Mentorship Request'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
