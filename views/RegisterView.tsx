import React, { useState } from 'react';
import { Header } from '../components/Header';
import { User, Phone, MapPin, Heart, CheckCircle, Truck, Home } from 'lucide-react';
import { mockFirebase } from '../services/firebaseMock';

interface Props {
  onBack: () => void;
}

export const RegisterView: React.FC<Props> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    type: 'volunteer' as 'volunteer' | 'shelter' | 'medical'
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await mockFirebase.registerVolunteer(formData);
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col h-full">
        <Header onBack={onBack} />
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-500">
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="text-emerald-400 w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Thank You!</h2>
          <p className="text-slate-400 mb-8">You have been registered as a {formData.type}. We will contact you when help is needed in your area.</p>
          <button 
            onClick={onBack}
            className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-950">
      <Header title="Volunteer Registration" onBack={onBack} />
      
      <div className="flex-1 overflow-y-auto p-6">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-1">Join the Rescue Team</h2>
          <p className="text-slate-400 text-sm">Your help can save lives during the flood.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Role Selection */}
          <div className="space-y-3">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">I want to provide</label>
            <div className="grid grid-cols-3 gap-3">
              <div 
                onClick={() => setFormData({...formData, type: 'volunteer'})}
                className={`cursor-pointer p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${formData.type === 'volunteer' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700'}`}
              >
                <Truck size={24} />
                <span className="text-xs font-medium">Rescue</span>
              </div>
              <div 
                onClick={() => setFormData({...formData, type: 'shelter'})}
                className={`cursor-pointer p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${formData.type === 'shelter' ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400' : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700'}`}
              >
                <Home size={24} />
                <span className="text-xs font-medium">Shelter</span>
              </div>
              <div 
                onClick={() => setFormData({...formData, type: 'medical'})}
                className={`cursor-pointer p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${formData.type === 'medical' ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700'}`}
              >
                <Heart size={24} />
                <span className="text-xs font-medium">Medical</span>
              </div>
            </div>
          </div>

          {/* Inputs */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs text-slate-400">Full Name</label>
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl focus-within:border-cyan-500/50 transition-colors">
                <User size={18} className="text-slate-500" />
                <input 
                  required
                  type="text" 
                  placeholder="Ali Khan" 
                  className="bg-transparent border-none outline-none text-white w-full placeholder-slate-600 text-sm"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-slate-400">Phone Number</label>
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl focus-within:border-cyan-500/50 transition-colors">
                <Phone size={18} className="text-slate-500" />
                <input 
                  required
                  type="tel" 
                  placeholder="0300 1234567" 
                  className="bg-transparent border-none outline-none text-white w-full placeholder-slate-600 text-sm"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-slate-400">Area / Location</label>
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl focus-within:border-cyan-500/50 transition-colors opacity-70">
                <MapPin size={18} className="text-slate-500" />
                <input 
                  disabled
                  type="text" 
                  placeholder="Fetching current location..." 
                  className="bg-transparent border-none outline-none text-white w-full placeholder-slate-600 text-sm cursor-not-allowed"
                />
              </div>
              <p className="text-[10px] text-slate-500 pl-1">*Location is automatically detected</p>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 mt-8 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white rounded-xl font-bold shadow-lg shadow-emerald-900/20 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              "Register as Volunteer"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};