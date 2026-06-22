import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Search, 
  MapPin, 
  Database, 
  BookOpen, 
  AlertTriangle, 
  Layers, 
  FolderLock,
  ChevronRight,
  TrendingUp,
  Fingerprint
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  stats: {
    totalScans: number;
    threatsBlocked: number;
    liveFeeds: number;
  };
  userEmail?: string;
  onLogout?: () => void;
}

export default function Layout({ children, activeTab, setActiveTab, stats, userEmail = 'analyst@enterprise.com', onLogout }: LayoutProps) {
  const [systime, setSystime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setSystime(now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: 'scan', label: 'Domain Scan', icon: Search, desc: 'Vision & NLP Analyzer' },
    { id: 'threats', label: 'Threat Feed', icon: MapPin, desc: 'Global Active Vectors' },
    { id: 'takedown', label: 'Takedown Desk', icon: ShieldAlert, desc: 'Registrar Abuse Remediation' },
    { id: 'sandbox', label: 'Deception Lab', icon: BookOpen, desc: 'Interactive Phish Templates' },
    { id: 'vault', label: 'Vault Registry', icon: FolderLock, desc: 'Scanned Domain Ledger' }
  ];

  return (
    <div id="app-root" className="min-h-screen bg-[#070B14] text-slate-200 font-sans flex flex-col antialiased selection:bg-blue-600/30 selection:text-blue-200">
      
      {/* Top Banner Alert / Enterprise Status */}
      <header id="app-header" className="border-b border-[rgba(255,255,255,0.08)] bg-[#070B14]/80 backdrop-blur-md sticky top-0 z-50 px-4 md:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(91,140,255,0.4)] shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold tracking-tight text-lg text-white">PHISHGUARD<span className="text-blue-500 text-xs ml-1 font-mono">AI</span></span>
              <span className="text-[10px] uppercase font-mono tracking-wider font-bold bg-[#131D2E] text-blue-400 px-2 py-0.5 rounded border border-[rgba(255,255,255,0.08)]">
                FUSION Engine v2.4
              </span>
            </div>
            <p className="text-xs text-slate-400">Cybersecurity Multimodal Vision + NLP Detection Console</p>
          </div>
        </div>

        {/* Console Health Signals */}
        <div className="flex items-center flex-wrap gap-4 sm:gap-6 font-mono text-[11px] text-slate-400">
          <div id="system-time" className="hidden lg:flex items-center gap-2 bg-[#131D2E] px-3 py-1.5 rounded border border-[rgba(255,255,255,0.08)]">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping"></span>
            <span className="text-slate-300 font-medium">{systime || 'SYSTEM SYNCING...'}</span>
          </div>

          <div id="database-stats" className="flex items-center gap-4 bg-[#131D2E] px-3 py-1.5 rounded border border-[rgba(255,255,255,0.08)]">
            <div className="flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-slate-400" />
              <span>VECTORS:</span>
              <span className="text-blue-400 font-bold">14,291</span>
            </div>
            <div className="w-px h-3 bg-[rgba(255,255,255,0.08)]" />
            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>DETECTIONS:</span>
              <span className="text-emerald-400 font-bold">{stats.threatsBlocked + 1824}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Body Grid */}
      <div id="app-main-grid" className="flex-1 flex flex-col md:flex-row max-w-[1700px] w-full mx-auto">
        
        {/* Navigation Sidebar */}
        <aside id="app-sidebar" className="w-full md:w-64 border-b md:border-b-0 md:border-r border-[rgba(255,255,255,0.08)] bg-[#08111F] p-4 flex flex-col gap-6 select-none">
          
          {/* Section: Operational Desk */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 font-bold pl-2">
              Operational Desk
            </span>
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-tab-${item.id}`}
                    onClick={() => setActiveTab(item.id)}
                    className={`group w-full text-left flex items-center justify-between p-2.5 rounded-sm transition duration-150 relative ${
                      isActive 
                        ? 'bg-blue-600/10 text-blue-400 font-medium border-l-2 border-blue-500 pl-2' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border-l-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold tracking-wide">{item.label}</span>
                        <span className="text-[9px] font-mono text-slate-500 group-hover:text-slate-400 leading-tight">
                          {item.desc}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity ${isActive ? 'text-blue-400' : 'text-slate-500'}`} />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Active Analyst Bio-signature */}
          <div className="flex flex-col gap-2 bg-[#131D2E]/60 border border-[rgba(255,255,255,0.05)] rounded-lg p-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                <Fingerprint className="w-4 h-4 text-blue-400" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500 leading-none">Access Clearance</span>
                <span className="text-xs font-bold text-slate-200 truncate font-mono mt-0.5">{userEmail}</span>
              </div>
            </div>
            {onLogout && (
              <button 
                onClick={onLogout}
                className="w-full mt-1 px-3 py-1.5 bg-[#070B14] hover:bg-slate-950 border border-[rgba(255,255,255,0.08)] hover:border-red-500/30 text-slate-400 hover:text-red-300 rounded text-[10px] font-mono font-bold transition flex items-center justify-center gap-1 cursor-pointer select-none"
              >
                <span>TERMINATE SESSION</span>
              </button>
            )}
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-auto hidden md:flex flex-col gap-3 bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded-lg p-3.5">
            <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Workspace Active
            </span>
            <div className="grid grid-cols-2 gap-2 text-center text-xs">
              <div className="bg-[#070B14] p-2 rounded border border-[rgba(255,255,255,0.08)]">
                <p className="text-[9px] text-slate-400 uppercase font-mono font-bold">Your Scans</p>
                <p className="text-base font-bold text-slate-100 mt-0.5">{stats.totalScans}</p>
              </div>
              <div className="bg-[#070B14] p-2 rounded border border-[rgba(255,255,255,0.08)]">
                <p className="text-[9px] text-slate-400 uppercase font-mono font-bold">Threats File</p>
                <p className="text-base font-bold text-red-500 mt-0.5">{stats.threatsBlocked}</p>
              </div>
            </div>
            <div className="text-[10px] text-slate-500 font-mono text-center flex items-center justify-center gap-2">
              <span>SANDBOX ISOLATED</span>
              <Layers className="w-3 h-3 text-blue-400" />
            </div>
          </div>
        </aside>

        {/* Content Box */}
        <main id="app-content" className="flex-1 p-4 md:p-6 flex flex-col overflow-x-hidden min-w-0 bg-[#070B14]">
          {children}
        </main>
      </div>

      {/* Mini Technical Footer */}
      <footer id="app-footer" className="border-t border-[rgba(255,255,255,0.08)] bg-[#08111F] px-4 md:px-6 py-2.5 text-center text-[10px] text-slate-500 font-mono flex flex-col sm:flex-row items-center justify-between gap-2">
        <span className="flex items-center gap-1.5">
          <AlertTriangle className="w-3.5 h-3.5 text-yellow-500/80" />
          PROTOTYPE DESK: Secure Sandbox isolated instance. Visual vectors are simulated matches.
        </span>
        <span>
          © {new Date().getFullYear()} PhishGuard AI • Authorized Personnel Only
        </span>
      </footer>
    </div>
  );
}
