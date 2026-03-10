
import React, { useState } from 'react';
import { HomeIcon, ChatIcon, FileIcon, BrainIcon, SettingsIcon, LogoutIcon, Logo } from './Icons';
import { PageView, ChatHistory } from '../types';

interface SidebarProps {
  onLogout: () => void;
  onNewChat: () => void;
  isAuthenticated: boolean;
  activePage: PageView;
  onPageChange: (page: PageView) => void;
  chatHistory: ChatHistory[];
  onSelectChat: (chat: ChatHistory) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  onLogout, 
  onNewChat, 
  isAuthenticated, 
  activePage, 
  onPageChange,
  chatHistory,
  onSelectChat
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'chat' as PageView, icon: <HomeIcon className="w-5 h-5" />, label: 'Home' },
    { id: 'insights' as PageView, icon: <BrainIcon className="w-5 h-5" />, label: 'Wellness Insights' },
    { id: 'status' as PageView, icon: <FileIcon className="w-5 h-5" />, label: 'Health Overview' },
    { id: 'settings' as PageView, icon: <SettingsIcon className="w-5 h-5" />, label: 'Settings' },
  ];

  return (
    <aside 
      className={`bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 transition-all duration-300 flex flex-col h-full z-10 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="p-6 flex items-center gap-3">
        <div className="bg-medical-primary text-white p-2 rounded-xl shadow-lg shadow-medical-primary/30 cursor-pointer" onClick={() => onPageChange('chat')}>
          <Logo className="w-6 h-6" />
        </div>
        {!isCollapsed && <span className="font-poppins font-bold text-lg text-slate-800 dark:text-slate-100">HealX <span className="text-medical-primary">AI</span></span>}
      </div>

      <div className="px-4 mb-6">
        <button 
          onClick={() => {
            onNewChat();
            onPageChange('chat');
          }}
          className={`w-full flex items-center justify-center gap-2 bg-medical-primary hover:bg-opacity-90 text-white py-3 rounded-xl shadow-lg shadow-medical-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98] ${
            isCollapsed ? 'p-3' : 'px-4'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          {!isCollapsed && <span className="font-medium">New Chat</span>}
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto scrollbar-hide">
        <div className="mb-4">
          <p className={`text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-3 ${isCollapsed ? 'text-center' : ''}`}>Menu</p>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                activePage === item.id 
                  ? 'bg-medical-primary/10 text-medical-primary dark:bg-medical-primary/20' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-medical-primary'
              }`}
            >
              {item.icon}
              {!isCollapsed && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </div>

        {!isCollapsed && (
          <div className="mt-8">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-3">Recent Chats</p>
            <div className="space-y-1">
              {chatHistory.length > 0 ? (
                chatHistory.map((chat) => (
                  <button
                    key={chat.id}
                    onClick={() => onSelectChat(chat)}
                    className="w-full text-left p-3 rounded-xl text-sm text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-medical-primary transition-all truncate"
                  >
                    <div className="flex items-center gap-2">
                      <ChatIcon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{chat.title}</span>
                    </div>
                  </button>
                ))
              ) : (
                <p className="px-3 py-2 text-xs text-slate-400 italic">No previous chats yet.</p>
              )}
            </div>
          </div>
        )}
      </nav>

      <div className="p-4 border-t border-slate-50 dark:border-slate-800">
        {isAuthenticated && (
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 p-3 rounded-xl text-slate-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-colors"
          >
            <LogoutIcon className="w-5 h-5" />
            {!isCollapsed && <span className="font-medium">Logout</span>}
          </button>
        )}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="mt-2 w-full flex items-center justify-center p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
        >
          <svg className={`w-5 h-5 transform transition-transform ${isCollapsed ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </svg>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
