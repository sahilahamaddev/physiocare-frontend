import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { User, Phone, FileText, Calendar, Activity, ChevronRight, Award, Users, ShieldCheck, Heart, Stethoscope, CheckCircle2, MapPin, Mail } from 'lucide-react';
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
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-sky-600 p-2 rounded-xl text-white shadow-lg shadow-sky-200">
              <Activity size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight">PhysioCare<span className="text-sky-600">.</span></span>
          </div>
          <div className="hidden lg:flex items-center gap-8 font-semibold text-slate-600">
            <a href="#" className="hover:text-sky-600 transition-colors">Home</a>
            <a href="#about" className="hover:text-sky-600 transition-colors">About</a>
            <a href="#booking" className="px-6 py-3 bg-slate-900 text-white rounded-2xl hover:bg-sky-600 transition-all shadow-xl">Book Appointment</a>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center pt-20 bg-[#f8fafc]">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-sky-50 -skew-x-12 translate-x-32 z-0 opacity-50" />
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-slate-200 text-sky-600 text-[10px] font-bold uppercase tracking-widest mb-8 shadow-sm">Clinical Excellence</span>
            <h1 className="text-6xl lg:text-7xl font-bold text-slate-900 leading-tight mb-8">
              Restore Your <br /><span className="text-sky-600">Mobility.</span>
            </h1>
            <p className="text-xl text-slate-500 mb-10 leading-relaxed max-w-lg">Advanced physiotherapy care tailored to your clinical needs. We help you recover and live pain-free.</p>
            <div className="flex gap-4">
              <button onClick={() => document.getElementById('booking').scrollIntoView({behavior:'smooth'})} className="px-10 py-5 bg-sky-600 text-white rounded-[2rem] font-bold shadow-2xl shadow-sky-200 hover:bg-sky-700 transition-all active:scale-95 flex items-center gap-2">
                Start Recovery <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="relative">
            <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070" className="rounded-[4rem] shadow-2xl border-[12px] border-white" alt="Physiotherapy" />
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2.5rem] shadow-2xl hidden md:block border border-slate-50">
              <div className="flex items-center gap-2 mb-2 text-sky-600 font-bold"><Stethoscope size={20} /> Expert Assessment</div>
              <p className="text-slate-500 text-sm">Certified clinical specialists.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-bold mb-6">World-Class Recovery</h2>
            <p className="text-slate-500 text-lg leading-relaxed">Our clinic provides evidence-based treatments designed to get you back to your best self with modern equipment and expert care.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Modern Tech", desc: "Using advanced EMS and Laser therapy for recovery." },
              { icon: Award, title: "Expert Doctors", desc: "Consult with PhD level physiotherapy experts." },
              { icon: Users, title: "Patient First", desc: "Personalized recovery plans for every unique body." }
            ].map((s, i) => (
              <div key={i} className="p-10 rounded-[3rem] bg-slate-50 border border-slate-100 hover:shadow-xl transition-all">
                <s.icon className="text-sky-600 mb-6" size={32} />
                <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
                <p className="text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- BOOKING SECTION --- */}
      <section id="booking" className="py-32 bg-slate-900 text-white overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row gap-20">
          <div className="flex-1">
            <h2 className="text-5xl font-bold mb-8 leading-tight">Book Your <br /> <span className="text-sky-400 italic">Clinical Session</span></h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">Instant confirmation via SMS. We secure your slots in real-time.</p>
            <div className="space-y-4">
              {["Doctor Consultation", "Digital Assessment", "SMS Support"].map((t, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-200">
                    <CheckCircle2 className="text-sky-400" size={20} /> <span className="font-semibold">{t}</span>
                </div>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} className="flex-1 w-full max-w-xl">
            <div className="bg-white p-2 rounded-[3.5rem] shadow-2xl">
              <div className="bg-slate-50 p-10 lg:p-14 rounded-[3rem] text-slate-900">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input type="text" placeholder="Full Name" required value={formData.patientName} onChange={(e)=>setFormData({...formData, patientName:e.target.value})} className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl outline-none focus:border-sky-500 shadow-sm" />
                  <input type="tel" placeholder="Mobile Number" required value={formData.phoneNumber} onChange={(e)=>setFormData({...formData, phoneNumber:e.target.value})} className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl outline-none focus:border-sky-500 shadow-sm" />
                  <input type="text" placeholder="Pain Area (e.g. Back, Neck)" required value={formData.issueDescription} onChange={(e)=>setFormData({...formData, issueDescription:e.target.value})} className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl outline-none focus:border-sky-500 shadow-sm" />
                  <input type="date" required value={formData.appointmentDate} onChange={(e)=>setFormData({...formData, appointmentDate:e.target.value})} className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl outline-none shadow-sm font-bold" />
                  
                  <div className="grid grid-cols-3 gap-2 py-4">
                    {timeSlots.map(t => (
                      <button key={t} type="button" onClick={()=>setFormData({...formData, appointmentTime:t})} className={`py-3 rounded-xl text-[10px] font-bold border transition-all ${formData.appointmentTime === t ? 'bg-sky-600 border-sky-600 text-white' : 'bg-white text-slate-500 hover:border-sky-600'}`}>
                        {t}
                      </button>
                    ))}
                  </div>

                  <button disabled={loading} className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-bold text-lg hover:bg-sky-600 transition-all shadow-xl shadow-slate-900/20 disabled:opacity-50 active:scale-95">
                    {loading ? "Processing..." : "Confirm Booking Now"}
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-24 bg-[#f8fafc] border-t border-slate-100">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6 font-bold text-xl"><Activity size={20} className="text-sky-600" /> PhysioCare.</div>
            <p className="text-slate-500 text-sm leading-relaxed">Leading physiotherapy clinic providing premium medical recovery services.</p>
          </div>
          <div className="space-y-4 text-sm text-slate-500">
            <h4 className="font-bold text-slate-900">Clinic Info</h4>
            <div className="flex items-center gap-3"><MapPin size={18} className="text-sky-600" /> Sector 17, Chandigarh, India</div>
            <div className="flex items-center gap-3"><Mail size={18} className="text-sky-600" /> support@physiocare.com</div>
          </div>
          <div className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] flex items-end">
            &copy; 2026 PhysioCare Plus Healthcare.
          </div>
        </div>
      </footer>
    </div>
  );
}