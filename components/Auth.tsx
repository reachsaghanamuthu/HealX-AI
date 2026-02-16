import React, { useState } from 'react';
import { AuthView } from '../types';
import { Logo } from './Icons';

interface AuthProps {
  onLogin: () => void;
  onClose: () => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin, onClose }) => {
  const [view, setView] = useState<AuthView>('login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    confirmPassword: '',
    agreeTerms: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col relative animate-scaleUp">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div className="p-10 pb-6 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-medical-primary text-white p-4 rounded-3xl shadow-lg shadow-medical-primary/30 transform rotate-3 hover:rotate-0 transition-transform">
              <Logo className="w-10 h-10" />
            </div>
          </div>
          <h1 className="text-3xl font-poppins font-bold text-slate-800 dark:text-white mb-2">
            HealX <span className="text-medical-primary">AI</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">
            AI-powered clinical reasoning and medical intelligence.
          </p>
        </div>

        <div className="flex px-10 mb-8">
            <button 
                onClick={() => setView('login')}
                className={`flex-1 py-3 text-sm font-bold border-b-2 transition-all ${view === 'login' ? 'border-medical-primary text-medical-primary' : 'border-slate-100 dark:border-slate-800 text-slate-400'}`}
            >
                Log In
            </button>
            <button 
                onClick={() => setView('signup')}
                className={`flex-1 py-3 text-sm font-bold border-b-2 transition-all ${view === 'signup' ? 'border-medical-primary text-medical-primary' : 'border-slate-100 dark:border-slate-800 text-slate-400'}`}
            >
                Sign Up
            </button>
        </div>

        <form onSubmit={handleSubmit} className="px-10 pb-10 space-y-5">
          {view === 'signup' && (
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2 ml-1 tracking-widest">Full Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl py-4 px-6 text-slate-700 dark:text-slate-200 focus:bg-white dark:focus:bg-slate-850 focus:border-medical-primary transition-all outline-none"
                placeholder="Dr. Sarah Wilson"
                value={formData.fullName}
                onChange={e => setFormData({...formData, fullName: e.target.value})}
              />
            </div>
          )}
          
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2 ml-1 tracking-widest">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl py-4 px-6 text-slate-700 dark:text-slate-200 focus:bg-white focus:border-medical-primary transition-all outline-none"
              placeholder="sarah@healx.ai"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2 ml-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Password</label>
                {view === 'login' && <button type="button" className="text-[10px] font-bold text-medical-primary hover:underline uppercase tracking-widest">Forgot?</button>}
            </div>
            <input 
              type="password" 
              required
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl py-4 px-6 text-slate-700 dark:text-slate-200 focus:bg-white focus:border-medical-primary transition-all outline-none"
              placeholder="••••••••"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>

          {view === 'signup' && (
            <div className="flex items-center gap-3 px-1">
              <input 
                  type="checkbox" 
                  id="terms" 
                  required
                  className="w-5 h-5 accent-medical-primary rounded border-slate-300 dark:border-slate-700" 
                  checked={formData.agreeTerms}
                  onChange={e => setFormData({...formData, agreeTerms: e.target.checked})}
              />
              <label htmlFor="terms" className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                  I agree to the <span className="text-medical-primary font-bold cursor-pointer">Terms</span> and <span className="text-medical-primary font-bold cursor-pointer">Privacy Policy</span>.
              </label>
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-medical-primary text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-medical-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all mt-4"
          >
            {view === 'login' ? 'Access HealX' : 'Start Clinical Journey'}
          </button>

          <div className="flex gap-4 pt-2">
            <button type="button" className="flex-1 flex items-center justify-center gap-2 border border-slate-100 dark:border-slate-800 py-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all font-bold text-slate-500 text-xs uppercase tracking-widest">
              Google
            </button>
            <button type="button" className="flex-1 flex items-center justify-center gap-2 border border-slate-100 dark:border-slate-800 py-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all font-bold text-slate-500 text-xs uppercase tracking-widest">
              Office
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Auth;