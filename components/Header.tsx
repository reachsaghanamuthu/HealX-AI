
import React from 'react';
import { Logo, SunIcon, MoonIcon } from './Icons';
import { Theme } from '../types';

interface HeaderProps {
  theme: Theme;
  toggleTheme: () => void;
  isAuthenticated: boolean;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, isAuthenticated, onOpenAuth, onOpenProfile }) => {
  return (
    <header className="h-16 shrink-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-6 z-20 sticky top-0">
      <div className="flex items-center gap-3 lg:hidden">
        <div className="bg-medical-primary text-white p-1.5 rounded-lg">
          <Logo className="w-5 h-5" />
        </div>
        <span className="font-poppins font-bold text-slate-800 dark:text-white">HealX AI</span>
      </div>

      <div className="flex-1 flex justify-end items-center gap-4">
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
          title="Toggle Theme"
        >
          {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
        </button>

        <div className="h-6 w-px bg-slate-200 dark:bg-slate-800"></div>

        {!isAuthenticated ? (
          <div className="flex items-center gap-2">
            <button 
              onClick={onOpenAuth}
              className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-medical-primary transition-colors px-4 py-2"
            >
              Log In
            </button>
            <button 
              onClick={onOpenAuth}
              className="text-sm font-bold bg-medical-primary text-white px-5 py-2.5 rounded-xl shadow-lg shadow-medical-primary/20 hover:scale-105 active:scale-95 transition-all"
            >
              Sign Up
            </button>
          </div>
        ) : (
          <button 
            onClick={onOpenProfile}
            className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-medical-primary/20 flex items-center justify-center overflow-hidden hover:border-medical-primary transition-all"
          >
            <img 
              src="https://ui-avatars.com/api/?name=User&background=0F6C8D&color=fff" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
