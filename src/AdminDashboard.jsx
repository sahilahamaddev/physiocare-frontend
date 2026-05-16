import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Clock, Activity, CheckCircle, Search, LogOut, Lock, ShieldAlert } from 'lucide-react';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';

export default function AdminDashboard() {
  // Security State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  
  // Data State
  const [bookings, setBookings] = useState([]);

  // Login Handler
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'doctor123') { // Doctor ka secret password
      setIsAuthenticated(true);
      toast.success("Welcome Doctor!");
    } else {
      toast.error("Access Denied! Wrong Password.");
      setPassword('');
    }
  };

  // Backend se data lana
  useEffect(() => {
    if (isAuthenticated) {
      const fetchBookings = async () => {
        try {
          const res = await axios.get('https://physiocare-api.onrender.com/api/bookings/all');
          setBookings(res.data.data);
        } catch (err) { console.error("Error fetching data"); }
      };
      fetchBookings();
    }
  }, [isAuthenticated]);

  // ==========================================
  // SCREEN 1: LOGIN SCREEN (For Unauthorized Users)
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 font-sans">
        <Toaster position="top-right" />
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white p-10 rounded-[3rem] shadow-2xl max-w-md w-full text-center">
          <div className="w-20 h-20 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock size={40} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">Restricted Area</h2>
          <p className="text-slate-500 mb-8 text-sm">Please enter the master password to access the clinic's secure dashboard.</p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <input 
              type="password" 
              placeholder="Enter Password" 
              required 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-sky-500 text-center tracking-widest text-lg font-bold"
            />
            <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-sky-600 transition-all flex items-center justify-center gap-2">
              <ShieldAlert size={20} /> Unlock Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  // ==========================================
  // SCREEN 2: MAIN DASHBOARD (Only for Doctor)
  // ==========================================
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Toaster position="top-right" />
      {/* Sidebar / Header */}
      <nav className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-sky-600 p-2 rounded-lg text-white"><Activity size={20} /></div>
          <h1 className="text-xl font-bold text-slate-900">PhysioCare <span className="text-sky-600">Admin</span></h1>
        </div>
        <button onClick={() => setIsAuthenticated(false)} className="flex items-center gap-2 text-slate-500 hover:text-red-500 font-bold text-sm transition-colors">
          <LogOut size={18} /> Secure Logout
        </button>
      </nav>

      <main className="p-8 max-w-7xl mx-auto">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5">
            <div className="bg-sky-50 p-4 rounded-2xl text-sky-600"><Users size={30} /></div>
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Total Patients</p>
              <h3 className="text-3xl font-black">{bookings.length}</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5">
            <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-600"><CheckCircle size={30} /></div>
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Completed</p>
              <h3 className="text-3xl font-black">0</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5">
            <div className="bg-amber-50 p-4 rounded-2xl text-amber-600"><Clock size={30} /></div>
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Pending</p>
              <h3 className="text-3xl font-black">{bookings.length}</h3>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
            <h2 className="font-bold text-xl text-slate-800">Recent Appointments</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="text" placeholder="Search patient..." className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl outline-none focus:border-sky-500 text-sm w-64" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 text-[10px] uppercase tracking-[0.2em] font-bold">
                  <th className="px-8 py-6">Patient Details</th>
                  <th className="px-8 py-6">Issue</th>
                  <th className="px-8 py-6">Appointment</th>
                  <th className="px-8 py-6">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {bookings.map((booking, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-bold text-slate-900">{booking.patientName}</div>
                      <div className="text-xs text-slate-400 font-medium">{booking.phoneNumber}</div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="px-3 py-1 bg-sky-50 text-sky-600 text-[10px] font-bold rounded-lg uppercase">{booking.issueDescription}</span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="text-sm font-semibold text-slate-700">{booking.appointmentDate}</div>
                      <div className="text-xs text-slate-400 font-bold">{booking.appointmentTime}</div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2 text-amber-500 font-bold text-[10px] uppercase">
                        <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" /> Pending
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}