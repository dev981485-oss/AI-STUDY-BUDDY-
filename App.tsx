import React, { useState, useEffect } from 'react';
import { Menu, Key } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ChatInterface from './components/ChatInterface';
import Planner from './components/Planner';
import TestCenter from './components/TestCenter';
import NotesGenerator from './components/NotesGenerator';
import { AppView } from './types';

function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // API Key State
  const [hasApiKey, setHasApiKey] = useState(false);
  const [checkingKey, setCheckingKey] = useState(true);

  useEffect(() => {
    const checkKey = async () => {
      try {
        const win = window as any;
        if (win.aistudio) {
          const selected = await win.aistudio.hasSelectedApiKey();
          setHasApiKey(selected);
        } else {
          // Fallback for environments without the wrapper, assume key is present in env
          setHasApiKey(true);
        }
      } catch (e) {
        console.error("Error checking API key:", e);
        setHasApiKey(true); // Default to true to allow app to try loading if check fails
      } finally {
        setCheckingKey(false);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    const win = window as any;
    if (win.aistudio) {
      await win.aistudio.openSelectKey();
      // Assume success and force update as per instructions
      setHasApiKey(true);
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard />;
      case AppView.TUTOR:
        return <ChatInterface />;
      case AppView.PLANNER:
        return <Planner />;
      case AppView.TESTS:
        return <TestCenter />;
      case AppView.NOTES:
        return <NotesGenerator />;
      default:
        return <Dashboard />;
    }
  };

  if (checkingKey) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!hasApiKey) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-50 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center space-y-6 animate-fade-in">
          <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
            <Key size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">API Key Required</h1>
          <p className="text-slate-600">To use the AI Study Partner, please select your Google Gemini API Key.</p>
          
          <button 
            onClick={handleSelectKey}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Select API Key
          </button>
          
          <div className="text-xs text-slate-500 pt-4 border-t border-slate-100">
             <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
               Billing Information
             </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden text-slate-900 font-sans">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <div className="flex-1 flex flex-col h-full w-full relative">
        {/* Mobile Header */}
        <div className="md:hidden p-4 bg-white border-b border-slate-200 flex items-center justify-between z-10">
           <div className="font-bold text-lg text-indigo-700">StudyBuddy</div>
           <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-600 bg-slate-100 rounded-lg">
             <Menu size={20} />
           </button>
        </div>

        <main className="flex-1 overflow-y-auto w-full">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;