import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Activity, ArrowLeft, HeartPulse, Stethoscope, Award, Dna, ShieldCheck, Zap } from 'lucide-react';

export default function AboutUs() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div className="bg-[#fcfcfd] font-sans text-slate-900 overflow-x-hidden selection:bg-sky-500 selection:text-white">
      {/* Scroll Progress Bar */}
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
          <a href="/" className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 text-slate-600 rounded-full hover:bg-slate-200 transition-all font-bold text-sm">
            <ArrowLeft size={16} /> Back to Home
          </a>
        </div>
      </nav>

      {/* --- HERO SECTION (ABOUT) --- */}
      <section className="relative pt-40 pb-20 overflow-hidden bg-slate-900 text-white min-h-[80vh] flex items-center">
        {/* Floating Background Icons */}
        <motion.div animate={{ y: [-20, 20, -20], rotate: [0, 10, -10, 0] }} transition={{ duration: 8, repeat: Infinity }} className="absolute top-20 right-20 text-sky-500/20 z-0">
          <Dna size={300} />
        </motion.div>
        
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-block px-5 py-2 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-400 text-xs font-bold uppercase tracking-[0.3em] mb-8 backdrop-blur-sm">
              Our Legacy
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tight">
              Redefining <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600 italic">Recovery.</span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
              We combine elite medical expertise with cutting-edge technology to accelerate your healing journey. No shortcuts, just science.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- FLOATING IMAGES GRID (THE CLINIC) --- */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="grid md:grid-cols-2 gap-10 items-center">
            
            {/* Left Content */}
            <div className="space-y-8 pr-10">
              <h2 className="text-5xl font-bold leading-tight">Advanced Care in a <br/> <span className="text-sky-600">Healing Environment</span></h2>
              <p className="text-slate-500 text-lg leading-relaxed">
                Our facility is designed to make you feel comfortable while housing the most advanced physiotherapy equipment in the world. From robotics-assisted rehab to high-intensity laser therapy spaces.
              </p>
              <div className="flex gap-6">
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex-1">
                  <h3 className="text-4xl font-black text-sky-600 mb-2">15k+</h3>
                  <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">Recoveries</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex-1">
                  <h3 className="text-4xl font-black text-sky-600 mb-2">12+</h3>
                  <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">Specialists</p>
                </div>
              </div>
            </div>

            {/* Right Floating Images */}
            <div className="relative h-[600px] w-full">
              {/* Image 1 */}
              <motion.div 
                animate={{ y: [-15, 15, -15] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 right-0 w-2/3 h-80 rounded-[3rem] overflow-hidden shadow-2xl border-[8px] border-white z-20"
              >
                <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="Clinic Interior" />
              </motion.div>
              
              {/* Image 2 */}
              <motion.div 
                animate={{ y: [15, -15, 15] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 left-0 w-2/3 h-72 rounded-[3rem] overflow-hidden shadow-2xl border-[8px] border-white z-30"
              >
                <img src="https://images.unsplash.com/photo-1588286840104-a44155b4122d?q=80&w=2070" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="Physiotherapy Machine" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- DOCTORS / SPECIALISTS SECTION --- */}
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-5xl font-black mb-6">Meet The <span className="text-sky-600">Masters</span></h2>
            <p className="text-slate-500 text-lg">World-renowned experts dedicated to restoring your body's natural mechanics.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Doctor 1 */}
            <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="group relative">
              <div className="relative h-[450px] rounded-[3rem] overflow-hidden shadow-xl">
                <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Dr. Sarah" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-3xl font-bold text-white mb-1">Dr. Sarah Jenkins</h3>
                  <p className="text-sky-400 font-semibold mb-4">Lead Sports Physiotherapist</p>
                  <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white text-xs font-bold">10+ Yrs Exp</span>
                    <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white text-xs font-bold">Orthopedics</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Doctor 2 */}
            <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="group relative mt-0 md:mt-20">
              <div className="relative h-[450px] rounded-[3rem] overflow-hidden shadow-xl">
                <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Dr. Michael" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-3xl font-bold text-white mb-1">Dr. Michael Chen</h3>
                  <p className="text-sky-400 font-semibold mb-4">Neurological Rehab Expert</p>
                  <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white text-xs font-bold">PhD</span>
                    <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white text-xs font-bold">Neuro</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- ADVANCED MACHINERY SECTION --- */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] z-0" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-20 text-center">
            <h2 className="text-5xl font-black mb-6">Future of <span className="text-sky-400 italic">Therapy Tech</span></h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "High-Intensity Laser", desc: "Deep tissue cell regeneration using targeted photon energy." },
              { icon: Activity, title: "Shockwave Therapy", desc: "Acoustic waves to treat chronic tendon issues and calcification." },
              { icon: ShieldCheck, title: "Spinal Decompression", desc: "Computerized traction for herniated discs and sciatica." }
            ].map((item, i) => (
              <motion.div 
                key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[3rem] bg-white/5 backdrop-blur-lg border border-white/10 hover:bg-white/10 transition-colors group"
              >
                <div className="w-16 h-16 bg-sky-500/20 rounded-2xl flex items-center justify-center text-sky-400 mb-8 group-hover:scale-110 transition-transform">
                  <item.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-12 bg-[#f8fafc] border-t border-slate-100 text-center text-slate-500 text-sm font-semibold">
        <div className="flex justify-center items-center gap-2 mb-2"><Activity size={20} className="text-sky-600" /> PhysioCare.</div>
        &copy; {new Date().getFullYear()} PhysioCare Plus. Advanced Medical Recovery.
      </footer>
    </div>
  );
}