
export default function Footer() {
  return (
<footer className="bg-primary text-surface-container-low w-full pt-24 pb-12">
<div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-6 md:px-12 max-w-screen-2xl mx-auto font-headline text-lg leading-relaxed">
<div className="col-span-1 md:col-span-2 text-center md:text-left">
<div className="text-3xl font-serif italic text-white mb-6">Yoga Sanjeevini</div>
<p className="font-body text-sm tracking-wide text-surface-container-low/70 max-w-sm mb-8 leading-relaxed mx-auto md:mx-0">
                    Success Means Nothing Without Health. Reclaim your vitality through the ancient science of Classical Hatha Yoga.
                </p>
<div className="flex justify-center md:justify-start gap-6">
<a className="material-symbols-outlined text-surface-container-low/40 hover:text-white transition-colors" href="#">public</a>
<a className="material-symbols-outlined text-surface-container-low/40 hover:text-white transition-colors" href="#">mail</a>
<a className="material-symbols-outlined text-surface-container-low/40 hover:text-white transition-colors" href="#">call</a>
</div>
</div>
<div className="text-center md:text-left">
<h4 className="font-bold text-white mb-6 uppercase tracking-[0.2em] text-xs font-body">Resources</h4>
<ul className="space-y-4">
<li><a className="text-surface-container-low/60 hover:text-white hover:italic transition-all" href="#">Privacy Rituals</a></li>
<li><a className="text-surface-container-low/60 hover:text-white hover:italic transition-all" href="#">Terms of Intent</a></li>
<li><a className="text-surface-container-low/60 hover:text-white hover:italic transition-all" href="#">Contact Us</a></li>
<li><a className="text-surface-container-low/60 hover:text-white hover:italic transition-all" href="#">Press Kit</a></li>
</ul>
</div>
<div className="text-center md:text-left">
<h4 className="font-bold text-white mb-6 uppercase tracking-[0.2em] text-xs font-body">Programs</h4>
<ul className="space-y-4">
<li><a className="text-surface-container-low/60 hover:text-white hover:italic transition-all" href="#">In-Person Bangalore</a></li>
<li><a className="text-surface-container-low/60 hover:text-white hover:italic transition-all" href="#">Online Live Sessions</a></li>
<li><a className="text-surface-container-low/60 hover:text-white hover:italic transition-all" href="#">Corporate Retreats</a></li>
<li><a className="text-surface-container-low/60 hover:text-white hover:italic transition-all" href="#classical-hatha">Classical Hatha</a></li>
</ul>
</div>
</div>
<div className="px-6 md:px-12 py-8 border-t border-white/10 text-center font-body text-xs tracking-[0.2em] text-surface-container-low/40 mt-12">
            © 2024 Yoga Sanjeevini. A Botanical Manuscript of Wellness.
        </div>
</footer>
  );
}