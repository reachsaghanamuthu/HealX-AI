
import React, { useState, useEffect } from 'react';
import Auth from './components/Auth';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import VoiceOverlay from './components/VoiceOverlay';
import Header from './components/Header';
import { Theme } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);
  const [theme, setTheme] = useState<Theme>('light');

  // Load theme from system preference or storage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);
  
  const startNewChat = () => {
    setSessionKey(prev => prev + 1);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-medical-darkBg overflow-hidden transition-colors duration-300">
      {/* Sidebar Navigation - Always present */}
      <Sidebar 
        onLogout={handleLogout} 
        onNewChat={startNewChat} 
        isAuthenticated={isAuthenticated}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        <Header 
          theme={theme}
          toggleTheme={toggleTheme}
          isAuthenticated={isAuthenticated}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onOpenProfile={() => {}}
        />
        
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <ChatArea key={sessionKey} onStartVoice={() => setIsVoiceActive(true)} />
        </main>
      </div>

      {/* Conditional Modals & Overlays */}
      {isAuthModalOpen && (
        <Auth 
          onLogin={handleLogin} 
          onClose={() => setIsAuthModalOpen(false)} 
        />
      )}
      
      {isVoiceActive && (
        <VoiceOverlay onClose={() => setIsVoiceActive(false)} />
      )}
    </div>
  );
};

export default App;
