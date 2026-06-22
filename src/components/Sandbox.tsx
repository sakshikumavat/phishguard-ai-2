import React, { useState } from 'react';
import { 
  BookOpen, 
  HelpCircle, 
  Layers, 
  AlertTriangle, 
  Sparkles, 
  Compass, 
  Lightbulb, 
  ArrowRight,
  Eye,
  EyeOff
} from 'lucide-react';
import { SANDBOX_PRESETS } from '../utils/phishingDb';

export default function Sandbox() {
  const [activePresetId, setActivePresetId] = useState<string>('sb1');
  const [revealSolutions, setRevealSolutions] = useState<boolean>(false);

  const presets = SANDBOX_PRESETS;
  const activePreset = presets.find(p => p.id === activePresetId) || presets[0];

  return (
    <div id="sandbox-view" className="flex flex-col gap-6 animate-fade-in">
      
      {/* Title Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-3">
          <BookOpen className="w-6 h-6 text-blue-400" />
          Interactive Deception Sandbox
        </h1>
        <p className="text-sm text-slate-400">
          Deconstruct standard psychological cues and tech exploits utilized by adversaries to evade classic filters.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Select Preset exploits - Col 4 */}
        <section id="sandbox-list-card" className="lg:col-span-4 bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded-lg p-5 flex flex-col gap-4">
          <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 font-extrabold pr-2 pl-1">
            Exploit Catalog
          </span>
          
          <div className="flex flex-col gap-2.5">
            {presets.map((preset) => {
              const isActive = preset.id === activePresetId;
              return (
                <button
                  key={preset.id}
                  id={`sandbox-preset-btn-${preset.id}`}
                  onClick={() => {
                    setActivePresetId(preset.id);
                    setRevealSolutions(false);
                  }}
                  className={`p-3 text-left rounded border transition cursor-pointer select-none ${
                    isActive 
                      ? 'bg-blue-600/10 border-blue-500/30' 
                      : 'bg-[#070B14] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.15)]'
                  }`}
                >
                  <h4 className={`text-xs font-bold leading-snug mb-1.5 ${isActive ? 'text-blue-400' : 'text-slate-300'}`}>
                    {preset.title}
                  </h4>
                  <p className="text-[10px] text-slate-500 font-mono leading-tight">
                    Impersonating: <span className="text-slate-400 font-bold">{preset.brandMimicked}</span>
                  </p>
                </button>
              );
            })}
          </div>

          <div className="bg-[#070B14] p-3 rounded border border-[rgba(255,255,255,0.08)] text-center text-xs text-slate-500 flex flex-col gap-2">
            <p className="font-mono text-[10px]">THREAT COMPLIANCE TRAINING</p>
            <span className="text-[9.5px] leading-relaxed font-mono">
              Use these presets to teach staff visual clues often missed by generic firewalls.
            </span>
          </div>
        </section>

        {/* Right Side: Showcase Analysis details - Col 8 */}
        <section id="sandbox-showcase-card" className="lg:col-span-8 bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded-lg p-5 flex flex-col gap-5 text-slate-200">
          
          {/* Preset details header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[rgba(255,255,255,0.08)]">
            <div>
              <span className="text-[9px] uppercase font-mono tracking-wider bg-[#070B14] border border-[rgba(255,255,255,0.08)] rounded px-2 py-0.5 text-blue-400 font-extrabold">
                Interactive Scenario
              </span>
              <h2 className="text-base font-black text-white tracking-tight mt-1">
                {activePreset.title}
              </h2>
            </div>

            <button
              onClick={() => setRevealSolutions(!revealSolutions)}
              id="sandbox-reveal-solutions-btn"
              className="px-4 py-2 bg-[#070B14] hover:bg-white/5 border border-[rgba(255,255,255,0.08)] rounded text-xs font-mono font-bold text-blue-400 hover:text-blue-300 transition flex items-center gap-1.5 cursor-pointer select-none"
            >
              {revealSolutions ? (
                <>
                  <EyeOff className="w-4 h-4" />
                  <span>HIDE DETECTED VECTOR CLUES</span>
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 animate-pulse" />
                  <span>REVEAL MULTIMODAL DETECTION VECTOR CLUES</span>
                </>
              )}
            </button>
          </div>

          {/* Interactive URL Address Bar rendering */}
          <div className="bg-[#070B14] border border-[rgba(255,255,255,0.08)] rounded p-3 flex items-center justify-between font-mono text-xs text-slate-300 relative overflow-hidden">
            
            {/* Left locks */}
            <div className="flex items-center gap-2.5 max-w-[85%] truncate">
              {activePreset.id === 'sb1' ? (
                // Safe lookalike certificate for sandbox homoglyphs
                <span className="text-yellow-500 animate-pulse flex items-center gap-1 select-none">
                  🔐 <span className="text-[9px]">TLS Mismatch</span>
                </span>
              ) : (
                <span className="text-emerald-500 flex items-center gap-1 select-none">
                  🛡️ <span className="text-[9px]">DV SSL</span>
                </span>
              )}
              
              {/* URL with colored tags depending on revealSolutions */}
              <div className="truncate flex items-center flex-wrap leading-tight text-[11px] font-bold">
                {revealSolutions ? (
                  activePreset.id === 'sb1' ? (
                    <>
                      <span>https://www.</span>
                      <span className="text-red-400 underline font-black bg-red-955/50 px-1 border border-red-500/20">pαypαl</span>
                      <span>.com/signin</span>
                    </>
                  ) : (
                    <>
                      <span>https://</span>
                      <span className="text-slate-400">chase.com.</span>
                      <span className="text-red-400 underline font-black bg-red-955/50 px-1 border border-red-500/20">login-verify-routing-support.top</span>
                      <span>/secure</span>
                    </>
                  )
                ) : (
                  <span className="text-slate-200">{activePreset.mimicUrl}</span>
                )}
              </div>
            </div>

            <span className="text-[8px] uppercase bg-[#070B14] text-slate-500 font-extrabold px-1.5 py-0.5 rounded border border-[rgba(255,255,255,0.08)]">
              ADVERSARY SITE
            </span>
          </div>

          {/* Core content grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 py-1">
            
            {/* Left box - techniques lists */}
            <div className="bg-[#070B14]/65 border border-[rgba(255,255,255,0.08)] p-4 rounded flex flex-col gap-3 font-mono text-xs">
              <span className="text-[9.5px] uppercase text-slate-500 tracking-wider font-extrabold select-none">Adversary Tactics</span>
              <ul className="flex flex-col gap-2 font-mono">
                {activePreset.techniques.map((tech, i) => (
                  <li key={i} className="flex items-start gap-2 bg-[#070B14]/80 p-2.5 rounded border border-[rgba(255,255,255,0.08)] text-slate-300">
                    <span className="text-red-400 font-extrabold mt-0.5">▪</span>
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right box - solutions lists */}
            <div className={`border p-4 rounded flex flex-col gap-3 font-mono text-xs ${
              revealSolutions 
                ? 'bg-blue-600/10 border-blue-500/30 text-slate-200' 
                : 'bg-[#070B14]/20 border border-[rgba(255,255,255,0.08)] opacity-40 hover:opacity-50 transition'
            }`}>
              <div className="flex justify-between items-center">
                <span className="text-[9.5px] uppercase tracking-wider font-extrabold select-none text-slate-500">
                  PhishGuard Remediation AI
                </span>
                {revealSolutions && (
                  <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-spin" />
                )}
              </div>

              {!revealSolutions ? (
                <div 
                  onClick={() => setRevealSolutions(true)}
                  className="flex-1 flex flex-col items-center justify-center text-center p-3 cursor-pointer select-none"
                >
                  <Lightbulb className="w-9 h-9 text-slate-600 mb-2.5 max-w-max" />
                  <p className="text-[11px] text-slate-500 font-bold uppercase leading-tight mb-1">Vector analysis hidden</p>
                  <p className="text-[10px] text-slate-500">Click the reveal button above to expose deep NLP + trademark matching flags.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3 text-left overflow-y-auto font-mono">
                  <div>
                    <h5 className="text-[10px] font-extrabold text-blue-400 uppercase leading-none mb-1.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> NLP Lexical Decipher
                    </h5>
                    <ul className="flex flex-col gap-1 text-[11px] text-slate-300 pl-3">
                      {activePreset.lexicalClues.map((clue, j) => (
                        <li key={j} className="list-disc leading-relaxed pl-1">{clue}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="w-full h-px bg-[rgba(255,255,255,0.08)]" />

                  <div>
                    <h5 className="text-[10px] font-extrabold text-blue-400 uppercase leading-none mb-1.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Vision AI Coincident Mapping
                    </h5>
                    <ul className="flex flex-col gap-1 text-[11px] text-slate-300 pl-3">
                      {activePreset.visualClues.map((clue, k) => (
                        <li key={k} className="list-disc leading-relaxed pl-1">{clue}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Scenario image simulation */}
          <div className="rounded border border-[rgba(255,255,255,0.08)] bg-[#070B14] relative aspect-[5/2] overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/40 to-transparent z-10" />
            <img 
              src={activePreset.screenshotUrl} 
              alt="sandbox screenshot mockup" 
              className="object-cover w-full h-full opacity-35"
              referrerPolicy="no-referrer"
            />
            
            {/* Overlay instruction box */}
            <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between text-xs font-mono">
              <div>
                <p className="text-slate-100 font-bold leading-none mb-1">Fugitive Visual Outline</p>
                <p className="text-[10px] text-slate-400 font-medium">Trademarked elements matching {activePreset.brandMimicked} templates.</p>
              </div>
              <Compass className="w-5 h-5 text-blue-400 animate-spin" />
            </div>
          </div>

        </section>

      </div>

    </div>
  );
}
