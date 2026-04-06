export default function RegistrationModal() {
  return (
<div className="hidden fixed inset-0 z-[100] items-center justify-center bg-primary/40 backdrop-blur-md px-4">
<div className="bg-background w-full max-w-2xl rounded-xl p-12 relative shadow-2xl">
<button className="absolute top-8 right-8 text-primary/50 hover:text-primary transition-colors">
<span className="material-symbols-outlined text-3xl">close</span>
</button>
<div className="mb-10">
<h2 className="font-headline text-4xl text-primary mb-2 italic">Begin Your Journey</h2>
<p className="text-on-surface-variant font-body">Please fill out the form below to register.</p>
</div>
<form className="space-y-6 font-body">
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="space-y-2">
<label className="text-xs font-bold text-primary tracking-widest uppercase">Full Name</label>
<input className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 rounded-none py-3 px-0" placeholder="John Doe" type="text"/>
</div>
<div className="space-y-2">
<label className="text-xs font-bold text-primary tracking-widest uppercase">Email Address</label>
<input className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 rounded-none py-3 px-0" placeholder="john@example.com" type="email"/>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="space-y-2">
<label className="text-xs font-bold text-primary tracking-widest uppercase">Phone Number</label>
<input className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 rounded-none py-3 px-0" placeholder="+91 000 000 0000" type="tel"/>
</div>
<div className="space-y-2">
<label className="text-xs font-bold text-primary tracking-widest uppercase">Primary Interest</label>
<select className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 rounded-none py-3 px-0">
<option>Physical Vitality</option>
<option>Mental Clarity</option>
<option>Spiritual Growth</option>
<option>Other</option>
</select>
</div>
</div>
<div className="space-y-2">
<label className="text-xs font-bold text-primary tracking-widest uppercase">Mode of Joining</label>
<div className="flex gap-6 mt-2">
<label className="flex items-center gap-2 cursor-pointer">
<input className="text-primary focus:ring-primary" name="mode" type="radio"/>
<span className="text-sm font-medium">Offline — Bangalore Studio</span>
</label>
<label className="flex items-center gap-2 cursor-pointer">
<input className="text-primary focus:ring-primary" name="mode" type="radio"/>
<span className="text-sm font-medium">Online Interactive</span>
</label>
</div>
</div>
<button className="w-full bg-primary-fixed text-on-primary-fixed py-5 rounded-full font-bold text-lg mt-8 hover:shadow-lg transition-all">
                    Complete Registration
                </button>
</form>
</div>
</div>
  );
}