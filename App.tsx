
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Auth from './components/Auth';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import VoiceOverlay from './components/VoiceOverlay';
import Header from './components/Header';
import WellnessInsights from './components/WellnessInsights';
import HealthOverview from './components/HealthOverview';
import { Theme, PageView, ChatHistory, Message } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);
  const [theme, setTheme] = useState<Theme>('light');
  const [activePage, setActivePage] = useState<PageView>('chat');
  const [chatHistory, setChatHistory] = useState<ChatHistory[]>([]);
  const [currentMessages, setCurrentMessages] = useState<Message[]>([]);

  // Load theme from system preference or storage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }

    const savedHistory = localStorage.getItem('chatHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setChatHistory(parsed.map((chat: any) => ({
          ...chat,
          timestamp: new Date(chat.timestamp),
          messages: chat.messages.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp)
          }))
        })));
      } catch (e) {
        console.error("Failed to parse chat history", e);
      }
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

  useEffect(() => {
    if (chatHistory.length > 0) {
      localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
    }
  }, [chatHistory]);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);
  
  const startNewChat = () => {
    // Save current chat to history if it has messages
    if (currentMessages.length > 0) {
      const newHistoryItem: ChatHistory = {
        id: Date.now().toString(),
        title: currentMessages[0].content.substring(0, 30) + (currentMessages[0].content.length > 30 ? '...' : ''),
        messages: [...currentMessages],
        timestamp: new Date()
      };
      setChatHistory(prev => [newHistoryItem, ...prev]);
    }
    
    setSessionKey(prev => prev + 1);
    setCurrentMessages([]);
    setActivePage('chat');
  };

  const handleSelectChat = (chat: ChatHistory) => {
    setCurrentMessages(chat.messages);
    setSessionKey(prev => prev + 1);
    setActivePage('chat');
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const renderPage = () => {
    switch (activePage) {
      case 'chat':
        return (
          <motion.div
            key="chat"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col min-w-0 overflow-hidden"
          >
            <ChatArea 
              key={sessionKey} 
              onStartVoice={() => setIsVoiceActive(true)} 
              initialMessages={currentMessages}
              onMessagesChange={setCurrentMessages}
            />
          </motion.div>
        );
      case 'insights':
        return (
          <motion.div
            key="insights"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 overflow-y-auto"
          >
            <WellnessInsights />
          </motion.div>
        );
      case 'status':
        return (
          <motion.div
            key="status"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 overflow-y-auto"
          >
            <HealthOverview />
          </motion.div>
        );
      default:
        return (
          <div className="flex-1 flex items-center justify-center text-slate-400">
            Page under construction
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-medical-darkBg overflow-hidden transition-colors duration-300">
      {/* Sidebar Navigation - Always present */}
      <Sidebar 
        onLogout={handleLogout} 
        onNewChat={startNewChat} 
        isAuthenticated={isAuthenticated}
        activePage={activePage}
        onPageChange={setActivePage}
        chatHistory={chatHistory}
        onSelectChat={handleSelectChat}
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
          <AnimatePresence mode="wait">
            {renderPage()}
          </AnimatePresence>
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
