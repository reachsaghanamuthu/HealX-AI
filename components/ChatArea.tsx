import { sendToHealX } from "../services/healxService";
import React, { useState, useRef, useEffect } from 'react';
import { Message, Role, Attachment } from '../types';
import { SendIcon, MicIcon, UploadIcon, StopIcon, Logo } from './Icons';
import { gemini } from '../services/geminiService';

const ChatArea: React.FC<{ onStartVoice: () => void }> = ({ onStartVoice }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceHint, setVoiceHint] = useState<string | null>(null);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const recognitionRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  // Speech Recognition Setup
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceHint('Listening...');
      };
      recognition.onend = () => {
        setIsListening(false);
        // Clear hint after a small delay if it's "Listening..."
        setTimeout(() => {
          setVoiceHint(prev => prev === 'Listening...' ? null : prev);
        }, 1000);
      };
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(prev => (prev ? prev + ' ' + transcript : transcript));
        setVoiceHint(null);
      };
      recognition.onerror = (event: any) => {
        setIsListening(false);
        if (event.error === 'no-speech') {
          setVoiceHint('No voice detected — please try speaking again.');
          // Remove hint after 3 seconds
          setTimeout(() => setVoiceHint(null), 3000);
        } else {
          console.error('Speech recognition error', event.error);
          setVoiceHint(null);
        }
      };
      recognitionRef.current = recognition;
    }
  }, []);

  const handleStartListening = () => {
    if (recognitionRef.current) {
      if (isListening) {
        recognitionRef.current.stop();
      } else {
        setVoiceHint('Listening...');
        recognitionRef.current.start();
        onStartVoice(); // Trigger UI overlay (VoiceOverlay.tsx)
      }
    } else {
      alert("Speech recognition is not supported in this browser.");
    }
  };

  const terminateResponse = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  };

  const handleSend = async () => {
    const textToSubmit = input.trim();
    if ((!textToSubmit && attachments.length === 0) || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      content: textToSubmit,
      timestamp: new Date(),
      attachments: attachments.length > 0 ? [...attachments] : undefined,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setAttachments([]);
    setIsLoading(true);

    abortControllerRef.current = new AbortController();

    const history = messages.map(msg => ({
      role: msg.role === Role.USER ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    try {
      const responseText = await gemini.generateClinicalResponse(
        textToSubmit, 
        history, 
        abortControllerRef.current.signal
      );

      if (responseText !== null) {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: Role.AI,
          content: responseText,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, aiMessage]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newAttachments: Attachment[] = Array.from(files).map((file: File) => ({
      id: Math.random().toString(36).substr(2, 9),
      type: file.type.includes('image') ? 'image' : file.type.includes('pdf') ? 'pdf' : 'csv',
      name: file.name,
      url: URL.createObjectURL(file),
    }));

    setAttachments(prev => [...prev, ...newAttachments]);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-900/50 relative">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 scrollbar-hide">
        {messages.length === 0 && (
            <div className="max-w-3xl mx-auto mt-32 text-center animate-fadeIn">
                <div className="inline-block p-5 rounded-full bg-medical-primary/10 text-medical-primary mb-8 shadow-inner border border-medical-primary/10">
                  <Logo className="w-16 h-16" />
                </div>
                <h1 className="text-4xl md:text-5xl font-poppins font-bold text-slate-800 dark:text-white mb-6">
                    What can I help you with <span className="text-medical-primary">today?</span>
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-lg mb-12 max-w-xl mx-auto">
                    Clinical-grade AI reasoning for diagnosis, report synthesis, and regulatory compliance.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                    {[
                      { title: 'Diagnostic Reasoning', desc: 'Identify pathology from symptoms' },
                      { title: 'Report Analysis', desc: 'Extract data from clinical documents' }
                    ].map(item => (
                        <button 
                            key={item.title}
                            onClick={() => setInput(item.title)}
                            className="p-6 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-medical-primary/5 transition-all text-left group"
                        >
                            <h3 className="font-bold text-slate-800 dark:text-slate-100 group-hover:text-medical-primary mb-1">{item.title}</h3>
                            <p className="text-sm text-slate-400 dark:text-slate-500">{item.desc}</p>
                        </button>
                    ))}
                </div>
            </div>
        )}
        
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === Role.USER ? 'justify-end' : 'justify-start'} animate-fadeIn`}>
            <div className={`max-w-[85%] md:max-w-[75%] rounded-3xl p-5 shadow-sm ${
              msg.role === Role.USER 
                ? 'bg-medical-primary text-white rounded-tr-none shadow-medical-primary/20' 
                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-100 dark:border-slate-700'
            }`}>
              {msg.attachments && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {msg.attachments.map((att: Attachment) => (
                    <div key={att.id} className="relative group overflow-hidden rounded-2xl border border-white/20">
                      {att.type === 'image' ? (
                        <img src={att.url} alt={att.name} className="w-32 h-32 object-cover" />
                      ) : (
                        <div className="flex items-center gap-2 bg-white/10 dark:bg-slate-900/50 p-3 pr-5">
                          <div className="w-10 h-10 rounded-xl bg-medical-primary/20 flex items-center justify-center text-medical-primary">
                            <UploadIcon className="w-5 h-5" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[10px] uppercase font-bold tracking-wider opacity-60">{att.type}</span>
                            <span className="text-xs font-medium truncate max-w-[100px]">{att.name}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
              <div className="whitespace-pre-wrap leading-relaxed text-[15px]">{msg.content}</div>
              <div className={`text-[10px] mt-3 opacity-40 font-medium ${msg.role === Role.USER ? 'text-right' : 'text-left'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-3xl rounded-tl-none p-5 shadow-sm border border-slate-100 dark:border-slate-700 flex gap-3 items-center">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-medical-primary animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-medical-primary animate-bounce delay-100"></span>
                <span className="w-2 h-2 rounded-full bg-medical-primary animate-bounce delay-200"></span>
              </div>
              <span className="text-xs font-semibold text-medical-primary animate-pulse ml-2 uppercase tracking-widest">Reasoning</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Component */}
      <div className="p-4 md:p-8 shrink-0 relative">
        {/* Voice hint UI */}
        {voiceHint && (
          <div className="absolute left-1/2 -top-4 -translate-x-1/2 bg-slate-800/90 text-white px-4 py-2 rounded-full text-xs font-medium backdrop-blur-sm animate-fadeIn shadow-lg z-30">
            {voiceHint}
          </div>
        )}

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-2xl flex items-end p-2 transition-all focus-within:ring-4 focus-within:ring-medical-primary/10">
            <div className="flex gap-1 p-1">
                <input 
                  type="file" 
                  multiple 
                  ref={fileInputRef} 
                  className="hidden" 
                  onChange={handleFileUpload}
                  accept="image/*,application/pdf,text/csv"
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="p-3.5 text-slate-400 dark:text-slate-500 hover:text-medical-primary hover:bg-slate-50 dark:hover:bg-slate-700 rounded-2xl transition-all"
                  title="Upload Documentation"
                >
                    <UploadIcon className="w-6 h-6" />
                </button>
                <button 
                  onClick={handleStartListening}
                  className={`p-3.5 rounded-2xl transition-all ${isListening ? 'bg-medical-primary text-white animate-pulse' : 'text-slate-400 dark:text-slate-500 hover:text-medical-primary hover:bg-slate-50 dark:hover:bg-slate-700'}`}
                  title="Clinical Dictation"
                >
                    <MicIcon className="w-6 h-6" />
                </button>
            </div>
            
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Describe symptoms, upload lab results, or ask a medical question..."
              className="flex-1 bg-transparent border-none outline-none py-4 px-3 text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 resize-none max-h-40 text-[15px]"
            />
            
            <div className="p-1 flex gap-2">
                {isLoading && (
                  <button 
                    onClick={terminateResponse}
                    className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-700 text-slate-500 hover:bg-red-50 hover:text-red-500 transition-all shadow-sm"
                    title="Terminate Clinical Reasoning"
                  >
                    <StopIcon className="w-6 h-6" />
                  </button>
                )}
                <button 
                  onClick={handleSend}
                  disabled={isLoading || (!input.trim() && attachments.length === 0)}
                  className={`p-3.5 rounded-2xl transition-all shadow-lg ${
                    isLoading || (!input.trim() && attachments.length === 0)
                      ? 'bg-slate-100 dark:bg-slate-700 text-slate-300 dark:text-slate-600'
                      : 'bg-medical-primary text-white hover:scale-105 active:scale-95'
                  }`}
                  title="Execute Reasoning"
                >
                    <SendIcon className="w-6 h-6" />
                </button>
            </div>
          </div>
          
          <p className="text-[10px] text-center text-slate-400 dark:text-slate-500 mt-5 uppercase tracking-widest font-bold opacity-60">
            HealX AI – Professional AI clinical reasoning engine. Not a substitute for licensed medical judgment.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatArea;