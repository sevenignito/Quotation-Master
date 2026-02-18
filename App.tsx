
import React, { useState, useEffect } from 'react';
import { LayoutDashboard, FilePlus, Users, Package, Settings, Search, Bell, LogOut, Save, Wifi, WifiOff } from 'lucide-react';
import Dashboard from './components/Dashboard';
import QuoteBuilder from './components/QuoteBuilder';
import ClientRegistry from './components/ClientRegistry';
import MaterialIndex from './components/MaterialIndex';
import { MOCK_QUOTES } from './constants';
import { Quotation, QuoteStatus } from './types';

type View = 'dashboard' | 'builder' | 'quotes' | 'clients' | 'materials';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [quotes, setQuotes] = useState<Quotation[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleStatusChange = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', handleStatusChange);
    window.addEventListener('offline', handleStatusChange);
    
    const savedQuotes = localStorage.getItem('innovista_data');
    if (savedQuotes) {
      setQuotes(JSON.parse(savedQuotes));
    } else {
      setQuotes(MOCK_QUOTES);
    }
    setIsLoaded(true);

    return () => {
      window.removeEventListener('online', handleStatusChange);
      window.removeEventListener('offline', handleStatusChange);
    };
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('innovista_data', JSON.stringify(quotes));
    }
  }, [quotes, isLoaded]);

  const handleSaveQuote = (newQuote: Quotation) => {
    setQuotes([newQuote, ...quotes]);
    setCurrentView('dashboard');
  };

  const NavItem = ({ icon: Icon, label, id }: { icon: any, label: string, id: View }) => (
    <button 
      onClick={() => setCurrentView(id)}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        currentView === id 
          ? 'bg-red-600 text-white shadow-lg' 
          : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  if (!isLoaded) return <div className="flex items-center justify-center h-screen bg-slate-50 text-slate-400 font-bold uppercase tracking-widest animate-pulse">Initializing InnoVista Metal Engine...</div>;

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="no-print w-72 bg-white border-r border-slate-200 p-8 flex flex-col fixed h-full z-20">
        <div className="flex items-center space-x-3 mb-12 px-2">
          <div className="bg-red-600 p-2.5 rounded-2xl shadow-lg shadow-red-200">
            <Package className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black text-slate-800 leading-none tracking-tighter">INNOVISTA</span>
            <span className="text-[10px] font-black text-red-600 uppercase tracking-[0.2em] mt-1">FABRICONIX PRO</span>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <NavItem icon={LayoutDashboard} label="Dashboard" id="dashboard" />
          <NavItem icon={FilePlus} label="Dossier Studio" id="builder" />
          <NavItem icon={Users} label="Purchaser Registry" id="clients" />
          <NavItem icon={Package} label="Material Index" id="materials" />
        </nav>

        <div className="pt-8 border-t border-slate-100 space-y-4">
          <div className={`px-5 py-4 rounded-2xl text-white transition-colors duration-500 ${isOnline ? 'bg-slate-900' : 'bg-amber-600'}`}>
            <p className="text-[10px] uppercase font-black opacity-50 mb-2 tracking-widest">Network Status</p>
            <div className="flex items-center text-xs font-bold gap-3">
              {isOnline ? (
                <>
                  <Wifi className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">AI CORE ACTIVE</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-4 h-4 text-amber-200" />
                  <span className="text-amber-100">OFFLINE MODE</span>
                </>
              )}
            </div>
          </div>
          <button className="flex items-center space-x-3 px-4 py-3 text-slate-400 hover:text-red-500 transition-all w-full font-bold text-sm">
            <LogOut className="w-5 h-5" />
            <span>Close Application</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 ml-72 p-12">
        <header className="no-print flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
             <h1 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">
               {currentView === 'dashboard' && 'Enterprise Overview'}
               {currentView === 'builder' && 'Dossier Studio'}
               {currentView === 'clients' && 'Purchaser Directory'}
               {currentView === 'materials' && 'Material Inventory'}
             </h1>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
              <input placeholder="Global Search..." className="bg-white border-2 border-slate-100 pl-10 pr-4 py-2 rounded-xl text-xs font-bold outline-none focus:border-red-500 transition-all" />
            </div>
            <div className="flex items-center space-x-4 pl-6 border-l border-slate-200">
               <div className="text-right">
                <p className="text-xs font-black text-slate-800 tracking-tight">D. M. T. S. BANDARA</p>
                <p className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Administrator</p>
              </div>
              <div className="h-11 w-11 bg-red-600 text-white rounded-2xl flex items-center justify-center font-black shadow-lg shadow-red-200">DB</div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto">
          {currentView === 'dashboard' && <Dashboard quotes={quotes} />}
          {currentView === 'builder' && <QuoteBuilder onSave={handleSaveQuote} />}
          {currentView === 'clients' && <ClientRegistry />}
          {currentView === 'materials' && <MaterialIndex />}
        </div>
      </main>
    </div>
  );
};

export default App;
