import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { engagementVerticals } from '../../data/mockData';
import toast from 'react-hot-toast';

const hourOptions = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20];

export default function AlumniSubprogram() {
  const { evId, spId } = useParams();
  const { userRole, userProfile, addPledge, pledgedPrograms } = useApp();
  const navigate = useNavigate();

  const ev = engagementVerticals.find(e => e.id === Number(evId));
  const sp = ev?.subprograms.find(s => s.id === Number(spId));
  const existingPledge = pledgedPrograms.find(p => p.subprogramId === Number(spId));

  const [form, setForm] = useState({
    hours: existingPledge?.hours || '',
    mode: existingPledge?.mode || '',
    availability: existingPledge?.availability || '',
    notes: existingPledge?.notes || '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (!userRole) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="text-5xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold mb-2">Please log in first</h2>
          <Link to="/alumni/profile" className="btn-primary mt-4 inline-block">Go to Login</Link>
        </div>
      </div>
    );
  }

  if (!ev || !sp) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="text-5xl mb-4">😕</div>
          <h2 className="text-2xl font-bold mb-2">Not found</h2>
          <Link to="/alumni/verticals" className="btn-primary mt-4 inline-block">Back to Verticals</Link>
        </div>
      </div>
    );
  }

  const validate = () => {
    const e = {};
    if (!form.hours) e.hours = 'Please select hours';
    if (!form.mode) e.mode = 'Please select a mode';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    setTimeout(() => {
      addPledge({
        subprogramId: sp.id,
        evId: ev.id,
        evTitle: ev.title,
        spTitle: sp.title,
        hours: form.hours,
        mode: form.mode,
        availability: form.availability,
        notes: form.notes,
        pledgedAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        evColor: ev.color,
        evIcon: ev.icon,
      });
      toast.success(`Time pledged for "${sp.title}"! Thank you, ${userProfile?.name}! 🎉`, { duration: 4000 });
      setSubmitting(false);
      navigate('/alumni/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 py-12">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link to="/alumni/verticals" className="hover:text-indigo-600 transition-colors">Verticals</Link>
          <span>›</span>
          <Link to={`/alumni/ev/${ev.id}`} className="hover:text-indigo-600 transition-colors">{ev.title}</Link>
          <span>›</span>
          <span className="text-slate-800 font-medium">{sp.title}</span>
        </nav>

        {/* EV Badge */}
        <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${ev.color} text-white text-xs font-bold px-3 py-1.5 rounded-full mb-5`}>
          <span>{ev.icon}</span>
          <span>{ev.title}</span>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Left: subprogram info */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-3xl p-7 border border-slate-100 shadow-sm sticky top-24">
              <h2 className="text-2xl font-bold text-slate-800 mb-3">{sp.title}</h2>
              <p className="text-slate-500 text-sm leading-relaxed mb-5">{sp.description}</p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-base">⏱</span>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Suggested Duration</p>
                    <p className="text-slate-700 font-semibold">{sp.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-base">
                    {sp.mode === 'Online' ? '💻' : sp.mode === 'Offline' ? '🏢' : '🔄'}
                  </span>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Default Mode</p>
                    <p className="text-slate-700 font-semibold">{sp.mode}</p>
                  </div>
                </div>
              </div>

              {existingPledge && (
                <div className="mt-5 bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
                  <p className="text-emerald-700 text-sm font-medium">✓ You have an existing pledge. Submitting again will update it.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right: form */}
          <div className="md:col-span-3 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-1">Pledge Your Time</h3>
            <p className="text-slate-500 text-sm mb-6">Your commitment will be reviewed and matched with requesting students.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Hours */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Hours you can contribute <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {hourOptions.map(h => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => { setForm({ ...form, hours: h }); setErrors({ ...errors, hours: '' }); }}
                      className={`py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${
                        form.hours === h
                          ? `bg-gradient-to-r ${ev.color} text-white border-transparent shadow-md`
                          : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600'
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
                          ? `bg-gradient-to-r ${ev.color} text-white border-transparent shadow-md`
                          : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600'
                      }`}
                    >
                      {m === 'Online' ? '💻' : m === 'Offline' ? '🏢' : '🔄'} {m}
                    </button>
                  ))}
                </div>
                {errors.mode && <p className="text-red-500 text-xs mt-1">{errors.mode}</p>}
              </div>

              {/* Availability */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Availability
                </label>
                <input
                  type="text"
                  value={form.availability}
                  onChange={e => setForm({ ...form, availability: e.target.value })}
                  placeholder="e.g. Weekends, Mon–Fri evenings, Flexible"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none text-sm transition-all"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Additional Notes
                </label>
                <textarea
                  value={form.notes}
                  onChange={e => setForm({ ...form, notes: e.target.value })}
                  placeholder="Any specific topics you want to cover, prerequisites for students, etc."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none text-sm transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className={`w-full bg-gradient-to-r ${ev.color} text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-lg hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed text-base`}
              >
                {submitting ? '⏳ Saving Pledge...' : existingPledge ? '✓ Update Pledge' : '🎯 Pledge My Time'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
