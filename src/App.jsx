import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { Activity, ChevronRight, Award, Users, ShieldCheck, HeartPulse, Stethoscope, CheckCircle2, MapPin, Mail, UserPlus, Dna, Zap, ChevronDown } from 'lucide-react';
import axios from 'axios';

export default function App() {
  const [formData, setFormData] = useState({
    patientName: '', phoneNumber: '', issueDescription: '', appointmentDate: '', appointmentTime: ''
  });
  const [loading, setLoading] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const timeSlots = ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "06:00 PM", "07:30 PM"];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!formData.appointmentTime) return toast.error("Please select a time slot");
    setLoading(true);
    try {
      const res = await axios.post('https://physiocare-api.onrender.com/api/bookings/book', formData);
      if (res.data.success) {
        toast.success('Confirmed! SMS Sent Successfully.');
        setFormData({ patientName: '', phoneNumber: '', issueDescription: '', appointmentDate: '', appointmentTime: '' });
      }
    } catch (err) { toast.error('Server error. Try again.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="bg-[#fcfcfd] font-sans text-slate-900 overflow-x-hidden selection:bg-sky-500 selection:text-white">
      <Toaster position="top-right" />
      <motion.div className="fixed top-0 left-0 right-0 h-1.5 bg-sky-500 origin-left z-[100]" style={{ scaleX }} />

      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full z-[90] bg-white/80 backdrop-blur-md border-b border-slate-100 h-20 flex items-center">
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-sky-600 p-2 rounded-xl text-white shadow-lg shadow-sky-200">
              <Activity size={24} />
            </div>
            <span className="text-xl md:text-2xl font-bold tracking-tight">PhysioCare<span className="text-sky-600">.</span></span>
          </div>
          <div className="hidden lg:flex items-center gap-8 font-semibold text-slate-600">
            <a href="#" className="hover:text-sky-600 transition-colors">Home</a>
            <a href="#about" className="hover:text-sky-600 transition-colors">About Us</a>
            <button onClick={() => document.getElementById('booking').scrollIntoView({behavior:'smooth'})} className="px-6 py-3 bg-slate-900 text-white rounded-2xl hover:bg-sky-600 transition-all shadow-xl">Book Appointment</button>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center pt-24 pb-12 md:py-20 bg-[#f8fafc] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none z-0">
          <motion.div animate={{ y: [-40, 40, -40], rotate: [0, -15, 15, 0], scale: [1, 1.05, 1] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} className="absolute top-24 left-10 text-sky-200/40 hidden md:block">
            <Stethoscope size={280} />
          </motion.div>
          <motion.div animate={{ y: [30, -30, 30], x: [-10, 20, -10], rotate: [0, 10, -5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute top-40 right-20 text-blue-200/30">
            <UserPlus size={180} />
          </motion.div>
          <motion.div animate={{ y: [-20, 50, -20], scale: [0.9, 1.2, 0.9] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-10 left-1/3 text-sky-300/20">
            <HeartPulse size={150} />
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-sky-50 -skew-x-12 translate-x-32 z-0 opacity-50" />
        
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 md:gap-16 items-center relative z-10">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="pt-10 md:pt-0">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-slate-200 text-sky-600 text-[10px] font-bold uppercase tracking-widest mb-6 md:mb-8 shadow-sm">Clinical Excellence</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight mb-6 md:mb-8">
              Restore Your <br /><span className="text-sky-600">Mobility.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 mb-8 md:mb-10 leading-relaxed max-w-lg">Advanced physiotherapy care tailored to your clinical needs. We help you recover and live pain-free.</p>
            <div className="flex gap-4">
              <button onClick={() => document.getElementById('booking').scrollIntoView({behavior:'smooth'})} className="px-8 py-4 md:px-10 md:py-5 bg-sky-600 text-white rounded-[2rem] font-bold shadow-2xl shadow-sky-200 hover:bg-sky-700 transition-all active:scale-95 flex items-center gap-2">
                Start Recovery <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="relative z-20 mt-10 md:mt-0">
            <motion.div animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="p-[6px] md:p-[8px] rounded-[3.5rem] md:rounded-[4.5rem] bg-gradient-to-r from-sky-300 via-blue-600 to-sky-300 bg-[length:200%_200%] shadow-2xl shadow-sky-500/30">
              <div className="rounded-[3rem] md:rounded-[4rem] overflow-hidden border-4 border-white bg-white">
                <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070" className="w-full object-cover" alt="Physiotherapy" />
              </div>
            </motion.div>
            <motion.div animate={{ y: [-10, 10, -10] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-6 -left-4 md:-bottom-8 md:-left-8 bg-white p-4 md:p-6 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl flex md:block items-center gap-3 border border-slate-50 z-30">
              <div className="flex items-center gap-2 md:mb-2 text-sky-600 font-bold text-sm md:text-base">
                <div className="p-2 bg-sky-50 rounded-full"><Stethoscope size={20} /></div> Expert Assessment
              </div>
              <p className="text-slate-500 text-xs md:text-sm md:pl-2 hidden md:block">Certified clinical specialists.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* --- INTEGRATED ABOUT US SECTIONS (LONG SPA PAGE) --- */}
      {/* ==================================================== */}
      <div id="about">
        
        {/* About 1: Legacy Section */}
        <section className="relative py-20 md:py-32 overflow-hidden bg-slate-900 text-white flex items-center">
          <motion.div animate={{ y: [-20, 20, -20], rotate: [0, 10, -10, 0] }} transition={{ duration: 8, repeat: Infinity }} className="absolute top-10 right-10 md:right-20 text-sky-500/20 z-0">
            <Dna size={200} className="md:w-[300px] md:h-[300px]" />
          </motion.div>
          <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="inline-block px-5 py-2 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-400 text-xs font-bold uppercase tracking-[0.3em] mb-6 md:mb-8 backdrop-blur-sm">Our Legacy</span>
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-black mb-6 md:mb-8 leading-tight tracking-tight">
                Redefining <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600 italic">Recovery.</span>
              </h2>
              <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
                We combine elite medical expertise with cutting-edge technology to accelerate your healing journey. No shortcuts, just science.
              </p>
            </motion.div>
          </div>
        </section>

        {/* About 2: Floating Clinic Images */}
        <section className="py-20 md:py-32 bg-white relative">
          <div className="container mx-auto px-6">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8 lg:pr-10">
                <h2 className="text-4xl md:text-5xl font-bold leading-tight">Advanced Care in a <br className="hidden md:block"/> <span className="text-sky-600">Healing Environment</span></h2>
                <p className="text-slate-500 text-base md:text-lg leading-relaxed">
                  Our facility is designed to make you feel comfortable while housing the most advanced physiotherapy equipment in the world. From robotics-assisted rehab to high-intensity laser therapy spaces.
                </p>
                <div className="flex gap-4 md:gap-6">
                  <div className="p-4 md:p-6 bg-slate-50 rounded-[2rem] border border-slate-100 flex-1">
                    <h3 className="text-3xl md:text-4xl font-black text-sky-600 mb-1 md:mb-2">15k+</h3>
                    <p className="text-slate-500 text-xs md:text-sm font-bold uppercase tracking-wider">Recoveries</p>
                  </div>
                  <div className="p-4 md:p-6 bg-slate-50 rounded-[2rem] border border-slate-100 flex-1">
                    <h3 className="text-3xl md:text-4xl font-black text-sky-600 mb-1 md:mb-2">12+</h3>
                    <p className="text-slate-500 text-xs md:text-sm font-bold uppercase tracking-wider">Specialists</p>
                  </div>
                </div>
              </div>
              <div className="relative h-[350px] md:h-[600px] w-full mt-10 lg:mt-0">
                {/* Image 1 - Working */}
                <motion.div animate={{ y: [-15, 15, -15] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute top-0 right-0 w-[70%] h-[200px] md:h-80 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border-[6px] md:border-[8px] border-white z-20">
                  <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="Clinic Interior" />
                </motion.div>
                {/* Image 2 - NEW REPLACED WORKING IMAGE FOR MACHINE */}
                <motion.div animate={{ y: [15, -15, 15] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-0 left-0 w-[70%] h-[200px] md:h-72 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border-[6px] md:border-[8px] border-white z-30">
                  <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2000" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="Physiotherapy Tech" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About 3: Doctors Section */}
        <section className="py-20 md:py-32 bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
              <h2 className="text-4xl md:text-5xl font-black mb-4 md:mb-6">Meet The <span className="text-sky-600">Masters</span></h2>
              <p className="text-slate-500 text-base md:text-lg">World-renowned experts dedicated to restoring your body's natural mechanics.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-10 md:gap-12 max-w-5xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="group relative">
                <div className="relative h-[400px] md:h-[450px] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-xl">
                  <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Dr. Sarah" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 translate-y-2 md:translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">Dr. Sarah Jenkins</h3>
                    <p className="text-sky-400 text-sm md:text-base font-semibold mb-4">Lead Sports Physiotherapist</p>
                    <div className="flex gap-3 md:gap-4 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <span className="bg-white/20 backdrop-blur-md px-3 py-1.5 md:px-4 md:py-2 rounded-full text-white text-[10px] md:text-xs font-bold">10+ Yrs Exp</span>
                      <span className="bg-white/20 backdrop-blur-md px-3 py-1.5 md:px-4 md:py-2 rounded-full text-white text-[10px] md:text-xs font-bold">Orthopedics</span>
                    </div>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="group relative md:mt-20">
                <div className="relative h-[400px] md:h-[450px] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-xl">
                  <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Dr. Michael" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 translate-y-2 md:translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">Dr. Michael Chen</h3>
                    <p className="text-sky-400 text-sm md:text-base font-semibold mb-4">Neurological Rehab Expert</p>
                    <div className="flex gap-3 md:gap-4 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <span className="bg-white/20 backdrop-blur-md px-3 py-1.5 md:px-4 md:py-2 rounded-full text-white text-[10px] md:text-xs font-bold">PhD</span>
                      <span className="bg-white/20 backdrop-blur-md px-3 py-1.5 md:px-4 md:py-2 rounded-full text-white text-[10px] md:text-xs font-bold">Neuro</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* About 4: Tech Section */}
        <section className="py-20 md:py-32 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] z-0" />
          <div className="container mx-auto px-6 relative z-10">
            <div className="mb-16 md:mb-20 text-center">
              <h2 className="text-4xl md:text-5xl font-black mb-6">Future of <span className="text-sky-400 italic">Therapy Tech</span></h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {[
                { icon: Zap, title: "High-Intensity Laser", desc: "Deep tissue cell regeneration using targeted photon energy." },
                { icon: Activity, title: "Shockwave Therapy", desc: "Acoustic waves to treat chronic tendon issues and calcification." },
                { icon: ShieldCheck, title: "Spinal Decompression", desc: "Computerized traction for herniated discs and sciatica." }
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }} whileHover={{ y: -10 }} className="p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] bg-white/5 backdrop-blur-lg border border-white/10 hover:bg-white/10 transition-colors group">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-sky-500/20 rounded-2xl flex items-center justify-center text-sky-400 mb-6 md:mb-8 group-hover:scale-110 transition-transform">
                    <item.icon size={28} className="md:w-8 md:h-8" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">{item.title}</h3>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* --- BOOKING SECTION --- */}
      <section id="booking" className="py-20 md:py-32 bg-slate-900 text-white overflow-hidden relative">
        <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col lg:flex-row gap-12 lg:gap-20">
          <div className="flex-1 mt-10 md:mt-0">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 md:mb-8 leading-tight">Book Your <br /> <span className="text-sky-400 italic">Clinical Session</span></h2>
            <p className="text-slate-400 text-base md:text-lg mb-8 md:mb-10 leading-relaxed">Instant confirmation via SMS. We secure your slots in real-time.</p>
            <div className="space-y-4">
              {["Doctor Consultation", "Digital Assessment", "SMS Support"].map((t, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-200">
                    <CheckCircle2 className="text-sky-400" size={20} /> <span className="font-semibold text-sm md:text-base">{t}</span>
                </div>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} className="flex-1 w-full max-w-xl mx-auto">
            <div className="bg-white p-2 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl">
              <div className="bg-slate-50 p-6 sm:p-8 md:p-14 rounded-[2rem] md:rounded-[3rem] text-slate-900">
                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
                  <input type="text" placeholder="Full Name" required value={formData.patientName} onChange={(e)=>setFormData({...formData, patientName:e.target.value})} className="w-full px-5 md:px-6 py-4 bg-white border border-slate-200 rounded-xl md:rounded-2xl outline-none focus:border-sky-500 shadow-sm text-sm md:text-base" />
                  <input type="tel" placeholder="Mobile Number" required value={formData.phoneNumber} onChange={(e)=>setFormData({...formData, phoneNumber:e.target.value})} className="w-full px-5 md:px-6 py-4 bg-white border border-slate-200 rounded-xl md:rounded-2xl outline-none focus:border-sky-500 shadow-sm text-sm md:text-base" />
                  
                  {/* NEW DROPDOWN FOR PAIN AREA */}
                  <div className="relative">
                    <select 
                      required 
                      value={formData.issueDescription} 
                      onChange={(e)=>setFormData({...formData, issueDescription:e.target.value})} 
                      className="w-full px-5 md:px-6 py-4 bg-white border border-slate-200 rounded-xl md:rounded-2xl outline-none focus:border-sky-500 shadow-sm appearance-none text-slate-700 text-sm md:text-base cursor-pointer"
                    >
                      <option value="" disabled>Select Pain Area</option>
                      <option value="Lower Back Pain">Lower Back Pain</option>
                      <option value="Neck & Shoulder">Neck & Shoulder</option>
                      <option value="Knee / Joint Pain">Knee / Joint Pain</option>
                      <option value="Sports Injury">Sports Injury</option>
                      <option value="Post-Surgery Rehab">Post-Surgery Rehab</option>
                      <option value="Other">Other</option>
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <ChevronDown size={20} />
                    </div>
                  </div>

                  {/* FIXED DATE INPUT FOR MOBILE */}
                  <input 
                    type="date" 
                    required 
                    value={formData.appointmentDate} 
                    onChange={(e)=>setFormData({...formData, appointmentDate:e.target.value})} 
                    className="w-full px-5 md:px-6 py-4 bg-white border border-slate-200 rounded-xl md:rounded-2xl outline-none shadow-sm font-bold text-slate-700 min-h-[56px] text-sm md:text-base block" 
                  />
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 py-2 md:py-4">
                    {timeSlots.map(t => (
                      <button key={t} type="button" onClick={()=>setFormData({...formData, appointmentTime:t})} className={`py-3 md:py-3 rounded-lg md:rounded-xl text-[11px] md:text-[10px] font-bold border transition-all ${formData.appointmentTime === t ? 'bg-sky-600 border-sky-600 text-white' : 'bg-white text-slate-500 hover:border-sky-600'}`}>
                        {t}
                      </button>
                    ))}
                  </div>

                  <button disabled={loading} className="w-full py-4 md:py-6 bg-slate-900 text-white rounded-xl md:rounded-[2rem] font-bold text-base md:text-lg hover:bg-sky-600 transition-all shadow-xl shadow-slate-900/20 disabled:opacity-50 active:scale-95">
                    {loading ? "Processing..." : "Confirm Booking Now"}
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-16 md:py-24 bg-[#f8fafc] border-t border-slate-100">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-10 md:gap-12 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 mb-4 md:mb-6 font-bold text-xl"><Activity size={20} className="text-sky-600" /> PhysioCare.</div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">Leading physiotherapy clinic providing premium medical recovery services.</p>
          </div>
          <div className="space-y-4 text-sm text-slate-500 flex flex-col items-center md:items-start">
            <h4 className="font-bold text-slate-900">Clinic Info</h4>
            <div className="flex items-center gap-3"><MapPin size={18} className="text-sky-600" /> Sector 17, Chandigarh, India</div>
            <div className="flex items-center gap-3"><Mail size={18} className="text-sky-600" /> support@physiocare.com</div>
          </div>
          <div className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] flex items-end justify-center md:justify-end mt-6 md:mt-0">
            &copy; {new Date().getFullYear()} PhysioCare Plus.
          </div>
        </div>
      </footer>
    </div>
  );
}