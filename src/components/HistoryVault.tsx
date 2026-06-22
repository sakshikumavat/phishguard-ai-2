import React, { useState } from 'react';
import { 
  FolderLock, 
  Trash2, 
  Search, 
  ExternalLink, 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle, 
  Globe, 
  Database,
  Calendar
} from 'lucide-react';
import { ScanResult, RiskLevel } from '../types';

interface HistoryVaultProps {
  savedScans: ScanResult[];
  onSelectScan: (scan: ScanResult) => void;
  onDeleteScan: (id: string) => void;
  onClearAllScans: () => void;
}

export default function HistoryVault({ savedScans, onSelectScan, onDeleteScan, onClearAllScans }: HistoryVaultProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRisk, setFilterRisk] = useState<'all' | RiskLevel>('all');

  const filteredScans = savedScans.filter(scan => {
    const matchesSearch = scan.url.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          scan.domainMetadata.registrar.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk = filterRisk === 'all' ? true : scan.riskLevel === filterRisk;
    return matchesSearch && matchesRisk;
  });

  const stats = {
    total: savedScans.length,
    dangerCount: savedScans.filter(s => s.riskLevel === 'danger').length,
    suspiciousCount: savedScans.filter(s => s.riskLevel === 'suspicious').length,
    safeCount: savedScans.filter(s => s.riskLevel === 'safe').length
  };

  return (
    <div id="history-vault-panel" className="flex flex-col gap-6 animate-fade-in">
      
      {/* Title Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-3">
          <FolderLock className="w-6 h-6 text-blue-400" />
          Scan Registry Ledger Vault
        </h1>
        <p className="text-sm text-slate-400">
          Historical ledger of analyzed domains. Data is persistent and stored locally under standard encodings.
        </p>
      </div>

      {/* Grid: Stats & Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Total scans stats card */}
        <div className="p-4 bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded flex items-center justify-between text-left">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">Scanned Records</span>
            <span className="text-2xl font-bold font-mono text-slate-100">{stats.total}</span>
          </div>
          <Database className="w-8 h-8 text-blue-500/25" />
        </div>

        <div className="p-4 bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded flex items-center justify-between text-left">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">Unauthenticated Threats</span>
            <span className="text-2xl font-bold font-mono text-red-100">{stats.dangerCount}</span>
          </div>
          <ShieldAlert className="w-8 h-8 text-red-500/20" />
        </div>

        <div className="p-4 bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded flex items-center justify-between text-left">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">Vague Suspicion Logs</span>
            <span className="text-2xl font-bold font-mono text-yellow-500">{stats.suspiciousCount}</span>
          </div>
          <AlertTriangle className="w-8 h-8 text-yellow-500/20" />
        </div>

        <div className="p-4 bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded flex items-center justify-between text-left">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">Legit / Cleared domains</span>
            <span className="text-2xl font-bold font-mono text-emerald-400">{stats.safeCount}</span>
          </div>
          <CheckCircle className="w-8 h-8 text-emerald-500/20" />
        </div>

      </div>

      {/* Main vault desk list */}
      <section id="vault-ledger-pane" className="bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded-lg p-5 flex flex-col gap-4">
        
        {/* Search and control filter lines */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[rgba(255,255,255,0.08)]">
          
          <div className="flex items-center gap-2 relative flex-1 max-w-sm">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-500" />
            </span>
            <input
              type="text"
              id="vault-search-field"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Query URL registrar or region..."
              className="block w-full pl-9 pr-3 py-2 bg-[#070B14] border border-[rgba(255,255,255,0.08)] rounded text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs font-mono"
            />
          </div>

          <div className="flex items-center gap-3.5 flex-wrap">
            <span className="text-[10px] font-mono text-slate-500 uppercase font-bold pl-1 font-mono">
              Risk:
            </span>
            <div className="flex border border-[rgba(255,255,255,0.08)] p-0.5 rounded bg-[#070B14] font-mono text-[10px]">
              {['all', 'safe', 'suspicious', 'danger'].map((r) => (
                <button
                  key={r}
                  onClick={() => setFilterRisk(r as any)}
                  id={`vault-filter-btn-${r}`}
                  className={`p-1 px-3.5 rounded font-bold transition cursor-pointer select-none ${
                    filterRisk === r ? 'bg-blue-600/10 text-blue-400 border border-blue-500/35' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {r.toUpperCase()}
                </button>
              ))}
            </div>

            {savedScans.length > 0 && (
              <button
                onClick={() => {
                  if (confirm('Verify: Purge entire history ledger list? This operation is irreversible.')) {
                    onClearAllScans();
                  }
                }}
                id="vault-wipe-all-btn"
                className="p-1 px-3 rounded border border-red-500/30 hover:bg-red-955 text-red-300 text-[10px] font-mono font-bold transition cursor-pointer flex items-center gap-1 leading-normal select-none"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>WIPE LEDGER</span>
              </button>
            )}
          </div>

        </div>

        {/* Ledger logs container */}
        {filteredScans.length > 0 ? (
          <div className="flex flex-col gap-3 font-mono">
            {filteredScans.map((scan) => (
              <div 
                key={scan.id} 
                id={`vault-row-${scan.id}`}
                className="p-3.5 rounded border border-[rgba(255,255,255,0.08)] bg-[#070B14]/40 hover:bg-[#070B14]/90 hover:border-[rgba(255,255,255,0.15)] transition flex flex-col sm:flex-row items-center justify-between gap-4 text-left"
              >
                
                {/* Left profile */}
                <div className="flex items-center gap-4 truncate max-w-[70%]">
                  <div className={`p-2.5 rounded border flex items-center justify-center shrink-0 ${
                    scan.riskLevel === 'danger' 
                      ? 'bg-red-955 text-red-300 border border-red-500/25' 
                      : scan.riskLevel === 'suspicious' 
                        ? 'bg-yellow-955 text-yellow-300 border border-yellow-500/25' 
                        : 'bg-emerald-950/30 border border-emerald-500/20 text-emerald-400'
                  }`}>
                    <FolderLock className="w-4 h-4" />
                  </div>

                  <div className="truncate flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-slate-100 truncate">{scan.url}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-slate-500">
                      <span className="flex items-center gap-1 font-mono">
                        <Calendar className="w-3.5 h-3.5" />
                        {scan.timestamp}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Globe className="w-3.5 h-3.5" />
                        {scan.domainMetadata.registrar}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right score and triggers */}
                <div className="flex items-center gap-4 justify-between sm:justify-start w-full sm:w-auto shrink-0 border-t sm:border-t-0 border-[rgba(255,255,255,0.08)] pt-3.5 sm:pt-0">
                  <div className="flex flex-col text-right pr-2">
                    <span className="text-[9px] uppercase font-mono tracking-wider text-slate-500 leading-none">Mitigation Risk</span>
                    <span className={`text-sm font-black font-mono mt-1 ${
                      scan.riskLevel === 'danger' ? 'text-red-300' : scan.riskLevel === 'suspicious' ? 'text-yellow-400' : 'text-emerald-400'
                    }`}>
                      {scan.overallScore}% Score
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onSelectScan(scan)}
                      id={`vault-action-inspect-${scan.id}`}
                      className="px-3 py-1.5 bg-blue-600/10 text-blue-400 border border-blue-500/30 hover:bg-blue-600 hover:text-white text-[10px] font-bold rounded transition flex items-center gap-1 select-none cursor-pointer"
                    >
                      <span>Inquire</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteScan(scan.id)}
                      id={`vault-action-delete-${scan.id}`}
                      className="p-1 px-2.5 text-slate-500 hover:text-red-400 rounded border border-transparent hover:border-[rgba(255,255,255,0.08)] transition select-none cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="py-12 border border-dashed border-[rgba(255,255,255,0.08)] rounded text-center text-slate-500 font-mono text-xs max-w-md mx-auto flex flex-col items-center justify-center gap-2 select-none">
            <Trash2 className="w-8 h-8 text-slate-700" />
            <p className="font-bold">No Records Filtered.</p>
            <p className="text-[10px] text-slate-600">The scan ledger is currently vacant or filters are mismatching existing cache signatures.</p>
          </div>
        )}

      </section>

    </div>
  );
}
