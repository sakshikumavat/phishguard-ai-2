import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Search, 
  Database, 
  AlertTriangle, 
  TrendingUp, 
  Fingerprint, 
  CheckCircle, 
  HelpCircle,
  FileText,
  MousePointer,
  RotateCcw,
  Globe,
  Share2,
  Lock,
  Unlock,
  AlertCircle
} from 'lucide-react';
import { ScanResult, ScanningStage, RiskLevel } from '../types';
import { executeHeuristicScan, PRESET_ANALYSES } from '../utils/phishingDb';

interface ScannerProps {
  onScanCompleted: (result: ScanResult) => void;
  savedScans: ScanResult[];
  onTriggerTakedown: (result: ScanResult) => void;
}

export default function Scanner({ onScanCompleted, savedScans, onTriggerTakedown }: ScannerProps) {
  const [urlInput, setUrlInput] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [stages, setStages] = useState<ScanningStage[]>([
    { id: 'lexical', title: 'NLP Lexical Assessment', status: 'idle', feedback: 'Pending scanner initialization...', progress: 0 },
    { id: 'dns', title: 'Registry & DNS Metadata Lookup', status: 'idle', feedback: 'Telemetry servers standby...', progress: 0 },
    { id: 'vision', title: 'Multimodal Vision Mimicry Scan', status: 'idle', feedback: 'Awaiting screenshot generation canvas...', progress: 0 },
    { id: 'fusion', title: 'Neural Fusion Decision Engine', status: 'idle', feedback: 'Weight matrices waiting...', progress: 0 }
  ]);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [activeStageStepText, setActiveStageStepText] = useState('Standby');
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [activeResultTab, setActiveResultTab] = useState<'visual' | 'findings' | 'whois'>('visual');
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  const presets = [
    { url: 'https://secure-login-paypal-alert-billing.cc/signin', name: 'PayPal Fake Update', risk: 'danger' },
    { url: 'https://microsoft-security-verify-alerts.net/office365', name: 'Office 365 Phish', risk: 'danger' },
    { url: 'https://netflix-billing-update-943021.info/login', name: 'Netflix Spoof Portal', risk: 'danger' },
    { url: 'https://www.google.com', name: 'Google (Legit)', risk: 'safe' }
  ];

  const handleScanInit = (targetUrl: string) => {
    if (!targetUrl) return;
    setUrlInput(targetUrl);
    setIsScanning(true);
    setScanResult(null);
    setCurrentStageIndex(0);

    // Reset stages
    setStages([
      { id: 'lexical', title: 'NLP Lexical Assessment', status: 'scanning', feedback: 'Initializing regex matrices...', progress: 15 },
      { id: 'dns', title: 'Registry & DNS Metadata Lookup', status: 'idle', feedback: 'Pending preceding tasks...', progress: 0 },
      { id: 'vision', title: 'Multimodal Vision Mimicry Scan', status: 'idle', feedback: 'Pending preceding tasks...', progress: 0 },
      { id: 'fusion', title: 'Neural Fusion Decision Engine', status: 'idle', feedback: 'Pending preceding tasks...', progress: 0 }
    ]);
  };

  useEffect(() => {
    if (!isScanning) return;

    const pipelineSteps = [
      // Lexical stage steps
      {
        stageIndex: 0,
        stageId: 'lexical' as const,
        steps: [
          'Deconstructing URL structure...',
          'Analyzing entropy rating lists...',
          'Searching lookup databases for brand homoglyphs...',
          'Evaluating sensitive folder pathways...',
        ],
        duration: 900
      },
      // DNS & Registry Lookup
      {
        stageIndex: 1,
        stageId: 'dns' as const,
        steps: [
          'Inquiring WHOIS record servers...',
          'Checking authoritative nameservers & domain age...',
          'Tracing geolocation of host IPs...',
          'Verifying TLS SSL Certificate issuer validation...',
        ],
        duration: 950
      },
      // Vision Mimicry
      {
        stageIndex: 2,
        stageId: 'vision' as const,
        steps: [
          'Rendering virtual window layout...',
          'Extracting vector layout contours...',
          'Running custom computer vision matchers against Microsoft, PayPal, Netflix catalog brandmarks...',
          'Measuring spatial logo similarities and hex matchers...',
        ],
        duration: 1100
      },
      // Fusion
      {
        stageIndex: 3,
        stageId: 'fusion' as const,
        steps: [
          'Inputting NLP weights and Visual likeness indices...',
          'Re-balancing heuristic flags...',
          'Generating aggregate confidence risk ratings...',
          'Finalizing threat ledger record...',
        ],
        duration: 800
      }
    ];

    const currentPipeline = pipelineSteps[currentStageIndex];
    if (!currentPipeline) {
      // Completed all stages!
      setIsScanning(false);
      const output = executeHeuristicScan(urlInput);
      setScanResult(output);
      onScanCompleted(output);
      return;
    }

    let stepIdx = 0;
    setActiveStageStepText(currentPipeline.steps[0]);

    // Update progress inside this stage
    const interval = setInterval(() => {
      stepIdx++;
      if (stepIdx < currentPipeline.steps.length) {
        setActiveStageStepText(currentPipeline.steps[stepIdx]);
        setStages(prev => prev.map((s, idx) => {
          if (idx === currentStageIndex) {
            return { ...s, progress: Math.min((stepIdx / currentPipeline.steps.length) * 100, 95) };
          }
          return s;
        }));
      } else {
        clearInterval(interval);
        // Stage Complete! Move to next.
        setStages(prev => prev.map((s, idx) => {
          if (idx === currentStageIndex) {
            return { ...s, status: 'complete', progress: 100, feedback: 'Analysis finalized successfully.' };
          }
          if (idx === currentStageIndex + 1) {
            return { ...s, status: 'scanning', progress: 10, feedback: 'Initializing telemetry vectors...' };
          }
          return s;
        }));
        setCurrentStageIndex(prev => prev + 1);
      }
    }, currentPipeline.duration / currentPipeline.steps.length);

    return () => clearInterval(interval);
  }, [isScanning, currentStageIndex, urlInput]);

  return (
    <div id="scanner-view-container" className="flex flex-col gap-6 animate-fade-in">
      
      {/* Title Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-3">
          <Database className="w-6 h-6 text-blue-400" />
          Multimodal Domain Scanner
        </h1>
        <p className="text-sm text-slate-400">
          Enter a web link to activate concurrent NLP semantic scanning and computer-vision lookalike trademark classification.
        </p>
      </div>

      {/* Input Panel */}
      <section id="url-input-card" className="bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded-lg p-5">
        <form onSubmit={(e) => { e.preventDefault(); handleScanInit(urlInput); }} className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-4.5 w-4.5 text-slate-500" />
            </div>
            <input
              type="text"
              id="url-scan-field"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              disabled={isScanning}
              placeholder="Inject Target URL (e.g., https://paypal-security-recovery.cc)"
              className="block w-full pl-11 pr-4 py-3 bg-[#070B14] border border-[rgba(255,255,255,0.08)] rounded text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-60 disabled:cursor-not-allowed text-sm text-ellipsis font-mono"
            />
          </div>
          <button
            type="submit"
            id="start-scan-btn"
            disabled={isScanning || !urlInput.trim()}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-[#131D2E] disabled:text-slate-600 text-white font-bold rounded shadow-lg shadow-blue-600/20 transition cursor-pointer flex items-center justify-center gap-2 text-sm select-none"
          >
            {isScanning ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>SCANNING MATRIX...</span>
              </>
            ) : (
              <>
                <Fingerprint className="w-4 h-4 text-white" />
                <span>SCAN DOMAIN</span>
              </>
            )}
          </button>
        </form>

        {/* Preset Links */}
        <div className="mt-4 pt-3 border-t border-[rgba(255,255,255,0.08)] flex flex-col sm:flex-row sm:items-center gap-2.5">
          <span className="text-[10px] uppercase font-mono font-extrabold text-slate-500 tracking-wider">
            Diagnostic Presets:
          </span>
          <div className="flex flex-wrap gap-2">
            {presets.map((preset) => (
              <button
                key={preset.url}
                type="button"
                id={`preset-btn-${preset.name.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => handleScanInit(preset.url)}
                disabled={isScanning}
                className="text-[10px] font-mono font-semibold px-2.5 py-1.5 rounded bg-[#070B14] hover:bg-white/5 border border-[rgba(255,255,255,0.08)] transition text-slate-300 hover:text-blue-400 cursor-pointer disabled:opacity-40"
              >
                {preset.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* IS SCANNING INTERACTION PANEL */}
      {isScanning && (
        <section id="scanning-pipeline-panel" className="bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded-lg p-5 flex flex-col gap-5 animate-pulse">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-blue-400 font-mono text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              ACTIVE THREAT CORRELATION PIPELINE
            </div>
            <span className="text-slate-500 font-mono text-xs">{currentStageIndex + 1}/4 Phases</span>
          </div>

          {/* Progress Tracker Horizontal */}
          <div className="relative w-full h-2 bg-[#070B14] rounded-full overflow-hidden border border-[rgba(255,255,255,0.08)]">
            <div 
              id="pipeline-progress-bar"
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${((currentStageIndex + (stages[currentStageIndex]?.progress || 0) / 100) / 4) * 100}%` }}
            />
          </div>

          {/* Stages Breakdown Vertical */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {stages.map((stage, idx) => {
              const isCurrent = idx === currentStageIndex;
              const isDone = stage.status === 'complete';
              return (
                <div 
                  key={stage.id} 
                  id={`pipeline-stage-card-${stage.id}`}
                  className={`p-3 rounded border text-left transition ${
                    isCurrent 
                      ? 'bg-blue-600/10 border-blue-500/30 shadow-[0_0_10px_rgba(59,130,246,0.05)]' 
                      : isDone 
                        ? 'bg-[#131D2E]/30 border-[rgba(255,255,255,0.08)]' 
                        : 'bg-[#070B14]/20 border-[rgba(255,255,255,0.08)] opacity-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">Phase 0{idx+1}</span>
                    {isDone ? (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    ) : isCurrent ? (
                      <div className="w-3.5 h-3.5 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
                    ) : (
                      <div className="w-1.5 h-1.5 rounded-full bg-[#070B14]" />
                    )}
                  </div>
                  <h4 className={`text-xs font-bold leading-tight ${isCurrent ? 'text-blue-400' : isDone ? 'text-slate-300' : 'text-slate-500'}`}>
                    {stage.title}
                  </h4>
                  <div className="mt-2 h-1 bg-[#070B14] rounded-full overflow-hidden pr-2">
                    <div 
                      className={`h-full transition-all ${isCurrent ? 'bg-blue-400' : isDone ? 'bg-emerald-400' : 'bg-transparent'}`} 
                      style={{ width: `${stage.progress}%` }} 
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Log Feed */}
          <div className="bg-[#070B14]/80 p-3 rounded border border-[rgba(255,255,255,0.08)] font-mono text-[11px] flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-slate-400 text-ellipsis overflow-hidden whitespace-nowrap">
              <span className="text-blue-500">❯</span>
              <span className="text-slate-200">{activeStageStepText}...</span>
            </div>
            <span className="text-slate-600 text-[10px] hidden sm:inline ml-4 select-none">
              THREADS_OK: 128
            </span>
          </div>
        </section>
      )}

      {/* SCAN RESULT SCOREBOARDS AND CHARTS */}
      {scanResult && !isScanning && (
        <div id="scan-report-container" className="flex flex-col gap-6 animate-fade-in">
          
          {/* Main Alert Banner */}
          <div className={`p-4 rounded-lg border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
            scanResult.riskLevel === 'danger' 
              ? 'bg-red-950/20 border-red-900/55 shadow-[0_0_30px_rgba(239,68,68,0.06)] text-red-100' 
              : scanResult.riskLevel === 'suspicious' 
                ? 'bg-yellow-950/20 border-yellow-800/40 shadow-[0_0_30px_rgba(234,179,8,0.05)] text-yellow-100' 
                : 'bg-emerald-950/15 border-emerald-900/40 shadow-[0_0_30px_rgba(16,185,129,0.05)] text-emerald-100'
          }`}>
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded border flex items-center justify-center mt-1 md:mt-0 ${
                scanResult.riskLevel === 'danger' 
                  ? 'bg-red-900/30 border-red-500/30' 
                  : scanResult.riskLevel === 'suspicious' 
                    ? 'bg-yellow-800/25 border-yellow-500/30' 
                    : 'bg-emerald-900/25 border-emerald-500/30'
              }`}>
                <ShieldAlert className={`w-7 h-7 ${
                  scanResult.riskLevel === 'danger' ? 'text-red-400' : scanResult.riskLevel === 'suspicious' ? 'text-yellow-400' : 'text-emerald-400'
                }`} />
              </div>
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs uppercase font-mono tracking-widest text-slate-400 font-bold">MULTIMODAL THREAT RECKONING</span>
                  <span className="w-1 h-1 bg-slate-700 rounded-full" />
                  <span className="text-xs font-mono text-slate-400">{scanResult.timestamp}</span>
                </div>
                <h2 className="text-lg md:text-xl font-black tracking-tight text-white flex items-center gap-2.5">
                  CLASSIFICATION: 
                  <span className={`uppercase font-extrabold ${
                    scanResult.riskLevel === 'danger' ? 'text-red-400' : scanResult.riskLevel === 'suspicious' ? 'text-yellow-400' : 'text-emerald-400'
                  }`}>
                    {scanResult.riskLevel === 'danger' ? 'High Risk Phishing' : scanResult.riskLevel === 'suspicious' ? 'Suspicious Impersonator' : 'Legit / Verified safe'}
                  </span>
                </h2>
                <div className="text-xs text-slate-300 font-mono break-all font-medium mt-1">
                  Target Domain: <span className="text-slate-100 bg-[#070B14] px-2 py-0.5 rounded border border-[rgba(255,255,255,0.08)]">{scanResult.url}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-row md:flex-col items-center gap-2 bg-[#070B14]/60 p-3 rounded border border-[rgba(255,255,255,0.08)] w-full md:w-auto text-center justify-between">
              <div>
                <p className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold">FUSION RISK INDEX</p>
                <div className={`text-2xl font-black font-mono leading-none mt-1 ${
                  scanResult.riskLevel === 'danger' ? 'text-red-400' : scanResult.riskLevel === 'suspicious' ? 'text-yellow-400' : 'text-emerald-400'
                }`}>
                  {scanResult.overallScore}%
                </div>
              </div>
              {scanResult.riskLevel !== 'safe' && (
                <button
                  onClick={() => onTriggerTakedown(scanResult)}
                  id="header-takedown-trigger"
                  className="px-3 py-1.5 bg-red-500/10 border border-red-500/30 hover:bg-red-500 text-red-400 hover:text-white text-[10px] font-bold font-mono rounded transition tracking-wide select-none cursor-pointer"
                >
                  TAKEDOWN REMEDIATION ❯
                </button>
              )}
            </div>
          </div>

          {/* Grid: Interactive Screenshot & Diagnostics Metadata */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Box - Core Details Panel */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              
              {/* Dashboard Tabs control */}
              <div className="flex border border-[rgba(255,255,255,0.08)] bg-[#131D2E]/30 p-1 rounded-lg">
                <button
                  onClick={() => setActiveResultTab('visual')}
                  className={`flex-1 text-center py-2 text-xs font-bold rounded-sm transition-all cursor-pointer select-none ${
                    activeResultTab === 'visual' ? 'bg-blue-600/10 text-blue-400 border border-blue-500/30' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Vision Saliency Mapping
                </button>
                <button
                  onClick={() => setActiveResultTab('findings')}
                  className={`flex-1 text-center py-2 text-xs font-bold rounded-sm transition-all cursor-pointer select-none ${
                    activeResultTab === 'findings' ? 'bg-blue-600/10 text-blue-400 border border-blue-500/30' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Neural Classifier Log ({scanResult.heuristicFindings.length})
                </button>
                <button
                  onClick={() => setActiveResultTab('whois')}
                  className={`flex-1 text-center py-2 text-xs font-bold rounded-sm transition-all cursor-pointer select-none ${
                    activeResultTab === 'whois' ? 'bg-blue-600/10 text-blue-400 border border-blue-500/30' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  WHOIS Registry Intel
                </button>
              </div>

              {/* Tab Content Display */}
              <div className="bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded p-4 md:p-5 min-h-[350px] flex flex-col">
                
                {/* Active Tab: Interactive Screenshot with Highlights */}
                {activeResultTab === 'visual' && (
                  <div className="flex-1 flex flex-col gap-4">
                    <div className="flex justify-between items-center bg-[#070B14]/60 p-3 rounded border border-[rgba(255,255,255,0.08)] font-mono text-[10px] text-slate-400">
                      <div className="flex items-center gap-2">
                        <MousePointer className="w-3.5 h-3.5 text-blue-400" />
                        <span>Hover visual regions to isolate spoofing vectors.</span>
                      </div>
                      <span className="text-[10px] font-bold text-red-400 text-right uppercase">
                        {scanResult.visualSaliencyHighlight.regions.length} Vision Flags
                      </span>
                    </div>

                    {/* Screenshot Box */}
                    <div className="relative border border-[rgba(255,255,255,0.08)] rounded overflow-hidden bg-[#070B14]/20 aspect-video max-w-full group">
                      
                      {/* Interactive regions overlays */}
                      {scanResult.riskLevel !== 'safe' && scanResult.visualSaliencyHighlight.regions.map((region) => {
                        const isHovered = hoveredRegion === region.id;
                        return (
                          <div
                            key={region.id}
                            id={`visual-region-${region.id}`}
                            onMouseEnter={() => setHoveredRegion(region.id)}
                            onMouseLeave={() => setHoveredRegion(null)}
                            className={`absolute border-2 transition-all cursor-pointer flex flex-col justify-between p-1.5 ${
                              isHovered 
                                ? 'bg-red-500/20 border-red-400 shadow-[0_0_15px_rgba(239,68,68,0.4)] z-30 scale-[1.01]' 
                                : 'bg-red-500/5 border-red-500/60 z-10'
                            }`}
                            style={{
                              left: `${region.x}%`,
                              top: `${region.y}%`,
                              width: `${region.w}%`,
                              height: `${region.h}%`
                            }}
                          >
                            {/* Region Label Tag */}
                            <span className="text-[8px] sm:text-[9px] font-mono leading-none bg-red-950 border border-red-500/30 px-1 py-0.5 rounded text-red-300 font-bold max-w-max truncate">
                              {region.label} ({Math.round(region.confidence)}%)
                            </span>
                          </div>
                        );
                      })}

                      {/* Fallback image */}
                      <img 
                        src={scanResult.visualSaliencyHighlight.screenshotUrl} 
                        alt="Target Screenshot analyzed" 
                        className="object-cover w-full h-full opacity-65 group-hover:opacity-75 transition-opacity"
                        referrerPolicy="no-referrer"
                      />

                      {/* If safe */}
                      {scanResult.riskLevel === 'safe' && (
                        <div className="absolute inset-0 bg-[#070B14]/85 flex flex-col items-center justify-center text-center p-6">
                          <CheckCircle className="w-12 h-12 text-emerald-400 mb-2.5 animate-pulse" />
                          <h4 className="text-slate-100 font-bold mb-1 text-sm">Authentic Host Matches Legitimate Catalogs</h4>
                          <p className="text-xs text-slate-500 max-w-md">
                            Vision AI verified this site. No trademark mimicked structures, mismatched logo coordinates, or false sign-in grids.
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Regional details popup drawer */}
                    {scanResult.riskLevel !== 'safe' && (
                      <div className="bg-[#070B14]/70 p-3.5 border border-[rgba(255,255,255,0.08)] rounded flex items-center min-h-[66px] transition-all">
                        {hoveredRegion ? (
                          (() => {
                            const region = scanResult.visualSaliencyHighlight.regions.find(r => r.id === hoveredRegion);
                            return region ? (
                              <div className="flex items-start gap-3 animate-fade-in text-xs">
                                <span className="bg-red-900/30 border border-red-500/30 p-1.5 rounded text-red-400 text-[10px] font-mono font-bold select-none mt-0.5">
                                  {Math.round(region.confidence)}%
                                </span>
                                <div>
                                  <h4 className="font-extrabold text-red-300 uppercase font-mono text-[10px] leading-none mb-1.5">{region.label}</h4>
                                  <p className="text-slate-300 font-mono text-[10.5px] leading-relaxed">{region.description}</p>
                                </div>
                              </div>
                            ) : null;
                          })()
                        ) : (
                          <div className="text-slate-500 text-xs flex items-center gap-2 select-none justify-center w-full">
                            <HelpCircle className="w-4 h-4 text-slate-600" />
                            <span>Select or hover any glowing visual overlay highlight inside the screenshot console above.</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Active Tab: Findings */}
                {activeResultTab === 'findings' && (
                  <div className="flex-1 flex flex-col gap-4">
                    <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-slate-500">Heuristic threat logs</span>
                    <ul className="flex flex-col gap-3">
                      {scanResult.heuristicFindings.map((finding, idx) => (
                        <li 
                          key={idx} 
                          className={`p-3.5 rounded border flex items-start gap-3 text-left transition ${
                            finding.severity === 'high' 
                              ? 'bg-red-955/20 border-red-900/50 text-red-200' 
                              : finding.severity === 'medium'
                                ? 'bg-yellow-955/15 border-yellow-800/30 text-yellow-101'
                                : 'bg-[#070B14]/50 border-[rgba(255,255,255,0.08)] text-slate-300'
                          }`}
                        >
                          <span className={`text-[9px] uppercase font-mono font-black px-2 py-0.5 rounded border select-none mt-0.5 ${
                            finding.severity === 'high'
                              ? 'bg-red-900/30 border-red-500/30 text-red-300'
                              : finding.severity === 'medium'
                                ? 'bg-yellow-950 border-yellow-600/30 text-yellow-400'
                                : 'bg-[#070B14] border-[rgba(255,255,255,0.08)] text-slate-400'
                          }`}>
                            {finding.severity}
                          </span>
                          <div className="flex-1">
                            <h4 className="text-xs font-bold text-slate-200 leading-none mb-1.5">{finding.title}</h4>
                            <p className="text-[11px] leading-relaxed text-slate-400 font-mono">{finding.description}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Active Tab: WHOIS Registry */}
                {activeResultTab === 'whois' && (
                  <div className="flex-1 flex flex-col gap-4">
                    <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-slate-500">Registrar & Hosting details</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="bg-[#070B14]/60 p-3 rounded border border-[rgba(255,255,255,0.08)] flex flex-col gap-1">
                        <span className="text-[9px] uppercase font-mono font-bold text-slate-500">Registrar Organization</span>
                        <p className="text-xs font-bold text-slate-200">{scanResult.domainMetadata.registrar}</p>
                      </div>

                      <div className="bg-[#070B14]/60 p-3 rounded border border-[rgba(255,255,255,0.08)] flex flex-col gap-1">
                        <span className="text-[9px] uppercase font-mono font-bold text-slate-500">Domain Lifespan / Age</span>
                        <p className="text-xs font-bold text-slate-200">{scanResult.domainMetadata.domainAge}</p>
                      </div>

                      <div className="bg-[#070B14]/60 p-3 rounded border border-[rgba(255,255,255,0.08)] flex flex-col gap-1">
                        <span className="text-[9px] uppercase font-mono font-bold text-slate-500">Created timestamp</span>
                        <p className="text-xs font-bold text-slate-200 font-mono">{scanResult.domainMetadata.registrationDate}</p>
                      </div>

                      <div className="bg-[#070B14]/60 p-3 rounded border border-[rgba(255,255,255,0.08)] flex flex-col gap-1">
                        <span className="text-[9px] uppercase font-mono font-bold text-slate-500">IP Host Address</span>
                        <p className="text-xs font-bold text-slate-200 font-mono">{scanResult.domainMetadata.ipAddress}</p>
                      </div>

                      <div className="bg-[#070B14]/60 p-3 rounded border border-[rgba(255,255,255,0.08)] flex flex-col gap-1">
                        <span className="text-[9px] uppercase font-mono font-bold text-slate-500">Server Hosting Zone</span>
                        <p className="text-xs font-bold text-slate-200">{scanResult.domainMetadata.serverCountry}</p>
                      </div>

                      <div className="bg-[#070B14]/60 p-3 rounded border border-[rgba(255,255,255,0.08)] flex flex-col gap-1">
                        <span className="text-[9px] uppercase font-mono font-bold text-slate-500">Transport Security (TLS Layer)</span>
                        <p className="text-xs font-bold text-slate-200 font-mono">{scanResult.domainMetadata.sslStatus}</p>
                        <span className="text-[9px] text-slate-500 font-mono truncate">CA: {scanResult.domainMetadata.sslIssuer}</span>
                      </div>

                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Right Box - Multimodal Risk Score Weights & Actions */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              
              {/* Radar Weights breakdown */}
              <div className="bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded-lg p-5 flex flex-col gap-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Multimodal Fusion Balancing</h3>
                
                <div className="flex flex-col gap-3.5">
                  <div>
                    <div className="flex justify-between items-center mb-1 text-xs">
                      <span className="text-slate-400 font-medium">Vision Mimicry Coefficient</span>
                      <span className="text-blue-400 font-bold font-mono">{scanResult.visionScore}%</span>
                    </div>
                    <div className="relative w-full h-1.5 bg-[#070B14] rounded-full overflow-hidden border border-[rgba(255,255,255,0.08)]">
                      <div className="absolute left-0 top-0 h-full bg-blue-500 rounded-full" style={{ width: `${scanResult.visionScore}%` }} />
                    </div>
                    <p className="text-[9px] text-slate-500 mt-1 font-mono leading-tight">
                      Calculates geometrical and palette coincidence ratios compared with trademark matrices.
                    </p>
                  </div>

                  <div className="w-full h-px bg-[rgba(255,255,255,0.08)]" />

                  <div>
                    <div className="flex justify-between items-center mb-1 text-xs">
                      <span className="text-slate-400 font-medium">NLP Lexical Risk Index</span>
                      <span className="text-emerald-400 font-bold font-mono">{scanResult.nlpScore}%</span>
                    </div>
                    <div className="relative w-full h-1.5 bg-[#070B14] rounded-full overflow-hidden border border-[rgba(255,255,255,0.08)]">
                      <div className="absolute left-0 top-0 h-full bg-emerald-400 rounded-full" style={{ width: `${scanResult.nlpScore}%` }} />
                    </div>
                    <p className="text-[9px] text-slate-500 mt-1 font-mono leading-tight">
                      Scores semantic keywords, lookalike URLs, character entropy, and input forms.
                    </p>
                  </div>

                  <div className="w-full h-px bg-[rgba(255,255,255,0.08)]" />

                  <div className="bg-[#070B14]/55 p-3 rounded border border-[rgba(255,255,255,0.08)] flex justify-between items-center">
                    <div>
                      <p className="text-[10px] font-mono uppercase text-slate-500 font-bold">Dynamic Forms Status</p>
                      <p className="text-[11px] text-slate-300 font-mono mt-0.5">Requires credentials entry</p>
                    </div>
                    {scanResult.domainMetadata.hasSensitiveForms ? (
                      <span className="p-1 px-2.5 text-[9px] font-mono bg-red-955 border border-red-500/30 rounded text-red-300 font-bold">
                        ACTIVE INPUTS FOUND
                      </span>
                    ) : (
                      <span className="p-1 px-2.5 text-[9px] font-mono bg-emerald-950/50 border border-emerald-500/30 rounded text-emerald-400 font-bold">
                        SECURE / READ ONLY
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* PDF report & share mockup toolbox */}
              <div className="bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded-lg p-5 flex flex-col gap-3">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Incident Reporting Desk</h3>
                <p className="text-[10.5px] text-slate-400 leading-relaxed font-mono">
                  Download structured logs or push suspicious evidence records upstream into threat exchange registries.
                </p>

                <div className="grid grid-cols-2 gap-3 mt-1.5">
                  <button
                    onClick={() => {
                      const element = document.createElement("a");
                      const file = new Blob([JSON.stringify(scanResult, null, 2)], {type: 'text/plain'});
                      element.href = URL.createObjectURL(file);
                      element.download = `PG-ScanReport-${scanResult.domainMetadata.hostname}.json`;
                      document.body.appendChild(element);
                      element.click();
                      document.body.removeChild(element);
                    }}
                    id="export-report-json-btn"
                    className="flex items-center justify-center gap-2 p-2.5 bg-[#070B14] hover:bg-white/5 border border-[rgba(255,255,255,0.08)] rounded text-xs text-slate-300 hover:text-white transition cursor-pointer select-none font-medium"
                  >
                    <FileText className="w-4 h-4 text-blue-400" />
                    <span>Export JSON</span>
                  </button>

                  <button
                    onClick={() => alert('Diagnostic Report shared successfully to secure telemetry servers.')}
                    id="share-telemetry-btn"
                    className="flex items-center justify-center gap-2 p-2.5 bg-[#070B14] hover:bg-white/5 border border-[rgba(255,255,255,0.08)] rounded text-xs text-slate-300 hover:text-white transition cursor-pointer select-none font-medium"
                  >
                    <Share2 className="w-4 h-4 text-indigo-400" />
                    <span>Push telemetry</span>
                  </button>
                </div>
              </div>

              {/* Quick History Sidebar Widget */}
              <div className="bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded-lg p-5 flex flex-col gap-3.5">
                <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-slate-500">Workspace Sessions</span>
                {savedScans.length > 0 ? (
                  <div className="flex flex-col gap-2 max-h-[160px] overflow-y-auto pr-1">
                    {savedScans.map((historyItem) => (
                      <div 
                        key={historyItem.id} 
                        id={`session-item-${historyItem.id}`}
                        onClick={() => {
                          setScanResult(historyItem);
                          setUrlInput(historyItem.url);
                        }}
                        className={`p-2.5 rounded border flex items-center justify-between cursor-pointer transition text-left ${
                          scanResult.id === historyItem.id 
                            ? 'bg-[#131D2E] border-blue-500/30' 
                            : 'bg-[#070B14]/50 border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.15)]'
                        }`}
                      >
                        <div className="truncate pr-3">
                          <p className="text-[10.5px] font-mono text-slate-200 truncate leading-none mb-1 font-bold">{historyItem.url}</p>
                          <p className="text-[9px] font-mono text-slate-500">{historyItem.timestamp} • {historyItem.domainMetadata.registrar}</p>
                        </div>
                        <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                          historyItem.riskLevel === 'danger' ? 'bg-red-955 text-red-300' : 'bg-emerald-950 text-emerald-400'
                        }`}>
                          {historyItem.overallScore}%
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic text-center font-mono py-2">No preceding sessions registered in memory.</p>
                )}
              </div>

            </div>
          </div>

        </div>
      )}

    </div>
  );
}
