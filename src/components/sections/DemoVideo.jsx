import heroImage from '../../assets/hero.png';

export default function DemoVideo() {
  return (
    <section id="demo-video" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-center">
          <div>
            <span className="inline-block bg-indigo-50 text-indigo-700 text-sm font-bold px-4 py-2 rounded-full mb-4 uppercase tracking-widest">
              Demo Video
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              See how Time Bank works
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              A quick walkthrough of how alumni donate time, how requestors raise needs, and how the platform creates structured mentorship matches.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-sm">
            <video
              className="aspect-video w-full rounded-xl bg-slate-900 object-cover"
              controls
              poster={heroImage}
              preload="metadata"
            >
              <source src="/demo-video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
