import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Terminal, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Key, 
  LogIn, 
  Building, 
  Fingerprint, 
  ScanFace, 
  KeyRound,
  Sparkles,
  ShieldAlert,
  CheckCircle,
  Loader2
} from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (email: string) => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  // Demo inputs
  const [email, setEmail] = useState('analyst@enterprise.com');
  const [password, setPassword] = useState('password123');
  const [mfaToken, setMfaToken] = useState('482 911');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [rememberMe, setRememberMe] = useState(true);
  
  // Custom dialog simulation for alternative methods
  const [activePrompt, setActivePrompt] = useState<'passkey' | 'fingerprint' | 'face' | 'sso' | null>(null);
  const [promptMessage, setPromptMessage] = useState('');
  const [promptSuccess, setPromptSuccess] = useState(false);

  const steps = [
    'Establishing secure sandbox connection...',
    'Resolving GCM encrypted keys...',
    'Performing multi-factor OTP token analysis...',
    'Decrypting hardware identity node...',
    'Access Verified. Synced with cluster P-SEC-01.'
  ];

  const triggerAuthSequence = (finalEmail: string) => {
    setIsLoading(true);
    let stepIndex = 0;
    setLoadingStep(steps[0]);

    const runInterval = () => {
      stepIndex++;
      if (stepIndex < steps.length) {
        setLoadingStep(steps[stepIndex]);
        setTimeout(runInterval, 450);
      } else {
        setTimeout(() => {
          setIsLoading(false);
          onLoginSuccess(finalEmail);
        }, 300);
      }
    };

    setTimeout(runInterval, 450);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    triggerAuthSequence(email);
  };

  const handleQuickCredential = (type: 'passkey' | 'fingerprint' | 'face' | 'sso') => {
    setActivePrompt(type);
    setPromptSuccess(false);
    
    if (type === 'passkey') {
      setPromptMessage('Contacting passkey hardware token over WebAuthn API...');
      setTimeout(() => {
        setPromptMessage('Passkey verified successfully!');
        setPromptSuccess(true);
        setTimeout(() => {
          setActivePrompt(null);
          triggerAuthSequence('analyst@enterprise.com');
        }, 1000);
      }, 1500);
    } else if (type === 'fingerprint') {
      setPromptMessage('Initializing Touch ID optical sensor scanning...');
      setTimeout(() => {
        setPromptMessage('Biometric fingerprint matches stored template (99.8%)');
        setPromptSuccess(true);
        setTimeout(() => {
          setActivePrompt(null);
          triggerAuthSequence('analyst@enterprise.com');
        }, 1000);
      }, 1500);
    } else if (type === 'face') {
      setPromptMessage('Configuring infrared structured light 3D face camera...');
      setTimeout(() => {
        setPromptMessage('Facial geometry confirmed (Authorized Threat Analyst)');
        setPromptSuccess(true);
        setTimeout(() => {
          setActivePrompt(null);
          triggerAuthSequence('analyst@enterprise.com');
        }, 1000);
      }, 1500);
    } else if (type === 'sso') {
      setPromptMessage('Redirecting identity handshakes to main Okta Enterprise directory...');
      setTimeout(() => {
        setPromptMessage('SSO session approved! Received authenticated SAML assertion.');
        setPromptSuccess(true);
        setTimeout(() => {
          setActivePrompt(null);
          triggerAuthSequence('analyst@enterprise.com');
        }, 1000);
      }, 1500);
    }
  };

  return (
    <main className="flex w-full h-screen overflow-hidden bg-[#051424] text-[#d4e4fa]">
      
      {/* Simulation state alert box */}
      {activePrompt && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
          <div className="bg-[#122131] border border-blue-500/30 rounded-xl p-6 max-w-md w-full shadow-2xl relative">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="p-4 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400">
                {activePrompt === 'fingerprint' && <Fingerprint className="w-12 h-12 animate-pulse" />}
                {activePrompt === 'face' && <ScanFace className="w-12 h-12 animate-pulse" />}
                {activePrompt === 'passkey' && <KeyRound className="w-12 h-12 animate-pulse" />}
                {activePrompt === 'sso' && <Building className="w-12 h-12 animate-pulse" />}
              </div>
              
              <h3 className="text-base font-bold text-white uppercase tracking-wider font-mono">
                {activePrompt === 'fingerprint' && 'Touch ID Verification'}
                {activePrompt === 'face' && 'Face ID Active Recognition'}
                {activePrompt === 'passkey' && 'Passkey Signature Required'}
                {activePrompt === 'sso' && 'Connecting Enterprise SSO'}
              </h3>
              
              <div className="bg-[#010f1f] p-4 rounded border border-white/5 w-full font-mono text-xs text-left min-h-[80px] flex flex-col justify-center text-slate-300">
                <p className="flex items-start gap-2.5">
                  <span className="text-blue-400 font-bold">▶</span>
                  <span>{promptMessage}</span>
                </p>
                {promptSuccess && (
                  <p className="text-emerald-400 font-bold mt-2 flex items-center gap-1.5 animate-bounce">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    MATCH DETECTED. AUTHORIZING...
                  </p>
                )}
              </div>
              
              <button
                onClick={() => setActivePrompt(null)}
                className="px-4 py-2 bg-[#0d1c2d] hover:bg-white/5 border border-white/10 rounded text-xs font-mono font-bold text-slate-400 hover:text-slate-200 transition"
              >
                Abort Protocol
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Left Column: Ambient branding */}
      <section className="hidden lg:flex lg:w-1/2 relative bg-[#010f1f] overflow-hidden flex-col justify-center items-center border-r border-white/5 z-0 perspective-container">
        
        {/* Background Artwork */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-screen pointer-events-none z-0" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBX89NNkq7X1_zVFRD93oLhmWxUupG5QBcgPfbn790bdVBpKUxH49gmQdhgvMp2ZNGMnTTLD1RWHf3IfM4yNp7vsES5Nwa8VhQ2kTVSURJGjZ9TR3y9Mo6F5VMDL4R-kRbgZj1W1vgYo_GWfI_lYhdK8p_QyJfXKBDYHjBmJcYNoY3mGngYNjxopSTXpub4I5REuMyhztus_nzRh9PJ5gnjS2C7bsmZy4i-DCnqZuvlarA6gn3x0mFs3-hdeuUUfBRSftlhT6JIl_k')" }}
        />
        
        {/* Moving High-tech mesh vector grid */}
        <div className="absolute inset-0 z-0 cyber-grid pointer-events-none origin-bottom opacity-50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#051424] via-transparent to-[#051424] z-0 pointer-events-none"></div>

        {/* Visual elements */}
        <div className="relative z-10 flex flex-col items-center text-center px-12 transform translate-z-10">
          <div className="relative mb-8 group">
            <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full transition-all duration-700 group-hover:bg-blue-500/40 group-hover:blur-3xl"></div>
            <div className="relative z-10 w-24 h-24 rounded bg-gradient-to-br from-blue-500 to-blue-700 font-extrabold flex items-center justify-center text-white text-5xl shadow-[0_0_30px_rgba(91,140,255,0.5)]">
              <ShieldCheck className="w-14 h-14" />
            </div>
          </div>
          
          <h1 className="text-4xl font-extrabold text-white tracking-tight drop-shadow-lg flex items-center gap-2">
            PhishGuard <span className="text-blue-500 bg-blue-950/40 border border-blue-500/35 text-xs font-mono px-2 py-0.5 rounded font-black">AI</span>
          </h1>
          <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-blue-500 to-transparent my-6 opacity-50"></div>
          
          <p className="text-xl text-[#d4e4fa] font-light max-w-sm drop-shadow-md">
            Enterprise SOC Command Center
          </p>
          <p className="text-sm text-slate-400 mt-4 max-w-sm leading-relaxed">
            Advanced threat detection and automated response protocols. Secure biometric or SSO authentication required.
          </p>
        </div>

        {/* Console Footnote */}
        <div className="absolute bottom-8 left-8 flex items-center gap-2 text-slate-500 font-mono text-[10px]">
          <Terminal className="w-3.5 h-3.5 text-blue-400" />
          <span>SYS_STATUS: OPTIMAL | ENCRYPTION: AES-256-GCM | NODE: P-SEC-01</span>
        </div>
      </section>

      {/* Right Column: Interactive Login Container */}
      <section className="flex w-full lg:w-1/2 bg-[#051424] flex-col justify-center items-center px-6 sm:px-12 relative z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
        
        <div className="w-full max-w-[420px] bg-[#122131]/90 backdrop-blur-[12px] border border-white/10 rounded-xl p-8 relative shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] z-10 flex flex-col">
          
          <div className="flex flex-col items-start mb-8 border-b border-white/5 pb-6">
            <div className="lg:hidden flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-black text-white">PhishGuard</span>
            </div>
            
            <h2 className="text-xl font-bold text-white mb-1 tracking-tight">Secure Access</h2>
            <p className="text-xs text-[#c3c6d6]">Authenticate to enter the threat prevention workspace.</p>
          </div>

          {isLoading ? (
            /* Immersive high fidelity authenticating loading logs */
            <div className="flex flex-col justify-center items-center py-10 gap-6 my-auto min-h-[300px]">
              <div className="relative">
                <Loader2 className="w-12 h-12 text-blue-400 animate-spin" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-blue-500/70" />
                </span>
              </div>
              
              <div className="w-full bg-[#010f1f] border border-white/5 rounded-lg p-4 font-mono text-[10.5px] text-left flex flex-col gap-2 min-h-[140px]">
                <p className="text-slate-500 flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-450 animate-ping" />
                  MFA VALIDATION IN PROGRESS
                </p>
                
                <div className="w-full h-px bg-white/5 my-1" />
                
                <p className="text-blue-400 font-bold">
                  $ phishguard-login-daemon authenticate
                </p>
                <p className="text-slate-300 animate-pulse">
                  {loadingStep}
                </p>
                
                <div className="mt-auto">
                  <div className="w-full bg-[#122131] h-1 rounded-full overflow-hidden">
                    <div className="bg-blue-500 h-full w-[80%] animate-[pulse_1.5s_infinite]" />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Main login inputs form */
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
              
              {/* Alert: Clickable tip info */}
              <div className="p-3 bg-blue-950/40 border border-blue-500/20 text-[#b2c5ff] text-[11px] rounded flex gap-2.5 items-start">
                <Sparkles className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Authorized Demo Credentials Attached</p>
                  <p className="opacity-80">Click <span className="font-bold text-white underline">Authenticate Session</span> instantly to sign in as lead analyst.</p>
                </div>
              </div>

              {/* Email Address field */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">
                  Email Address
                </label>
                <div className="relative group">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors w-[18px] h-[18px]" />
                  <input 
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#051424] border border-white/10 rounded-lg py-2.5 pl-11 pr-4 text-sm text-[#d4e4fa] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-inner placeholder:text-slate-600 hover:border-white/20" 
                    placeholder="analyst@enterprise.com" 
                    required 
                  />
                </div>
              </div>

              {/* Password field */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center pl-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Password
                  </label>
                  <button 
                    type="button" 
                    onClick={() => {
                      alert("Demo Recovery Key is: PG-RECOVERY-8291X. Write this down in case your hardware security token is locked.");
                    }}
                    className="text-[11px] text-blue-400 hover:text-blue-300 transition-colors hover:underline"
                  >
                    Recovery key
                  </button>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors w-[18px] h-[18px]" />
                  <input 
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#051424] border border-white/10 rounded-lg py-2.5 pl-11 pr-11 text-sm text-[#d4e4fa] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-inner placeholder:text-slate-600 hover:border-white/20" 
                    placeholder="••••••••••••" 
                    required 
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* MFA Optional Code input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">
                  MFA Token OTP Code
                </label>
                <div className="relative group">
                  <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors w-[18px] h-[18px]" />
                  <input 
                    name="mfa"
                    type="text"
                    value={mfaToken}
                    onChange={(e) => setMfaToken(e.target.value)}
                    className="w-full bg-[#051424] border border-white/10 rounded-lg py-2.5 pl-11 pr-4 font-mono text-[#d4e4fa] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-inner placeholder:text-slate-600 tracking-widest text-xs" 
                    placeholder="000 000" 
                  />
                </div>
              </div>

              {/* Password Remember Me Options */}
              <div className="flex items-center justify-between px-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-400 select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded bg-[#051424] border-white/10 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Persist workstation credentials</span>
                </label>
              </div>

              {/* Submit button */}
              <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-3.5 rounded-lg hover:shadow-[0_0_20px_rgba(91,140,255,0.4)] transition-all duration-300 mt-4 flex justify-center items-center gap-2 group relative overflow-hidden cursor-pointer select-none"
              >
                <span className="relative z-10 font-bold uppercase tracking-wider">Authenticate Session</span>
                <LogIn className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          )}

          {/* Alternative Single Sign On */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-white/5"></div>
            <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Or Continue With</span>
            <div className="flex-1 h-px bg-white/5"></div>
          </div>

          <button 
            onClick={() => handleQuickCredential('sso')}
            className="w-full bg-transparent border border-white/10 text-[#d4e4fa] text-xs py-3 rounded-lg hover:bg-white/5 hover:border-white/20 transition-all duration-200 flex justify-center items-center gap-2 group cursor-pointer select-none"
          >
            <Building className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
            <span className="font-bold">Enterprise SSO Login</span>
          </button>

          {/* Biometrics bar */}
          <div className="flex justify-center gap-8 mt-8">
            
            {/* Passkey button */}
            <button 
              onClick={() => handleQuickCredential('passkey')}
              className="flex flex-col items-center gap-2 text-slate-500 hover:text-blue-400 transition-colors group cursor-pointer" 
              title="Authenticate via FIDO2 Passkey"
            >
              <div className="p-3 rounded-full bg-[#010f1f] border border-white/5 group-hover:border-blue-500/30 group-hover:shadow-[0_0_10px_rgba(91,140,255,0.2)] transition-all">
                <KeyRound className="w-[20px] h-[20px]" />
              </div>
              <span className="text-[10px] uppercase font-bold tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">Passkey</span>
            </button>

            {/* Fingerprint button */}
            <button 
              onClick={() => handleQuickCredential('fingerprint')}
              className="flex flex-col items-center gap-2 text-slate-500 hover:text-blue-400 transition-colors group cursor-pointer" 
              title="Authenticate via biometric Touch ID"
            >
              <div className="p-3 rounded-full bg-[#010f1f] border border-white/5 group-hover:border-blue-500/30 group-hover:shadow-[0_0_10px_rgba(91,140,255,0.2)] transition-all">
                <Fingerprint className="w-[20px] h-[20px]" />
              </div>
              <span className="text-[10px] uppercase font-bold tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">Touch ID</span>
            </button>

            {/* Face ID button */}
            <button 
              onClick={() => handleQuickCredential('face')}
              className="flex flex-col items-center gap-2 text-slate-500 hover:text-blue-400 transition-colors group cursor-pointer" 
              title="Authenticate via 3D Face ID scan"
            >
              <div className="p-3 rounded-full bg-[#010f1f] border border-white/5 group-hover:border-blue-500/30 group-hover:shadow-[0_0_10px_rgba(91,140,255,0.2)] transition-all">
                <ScanFace className="w-[20px] h-[20px]" />
              </div>
              <span className="text-[10px] uppercase font-bold tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">Face ID</span>
            </button>

          </div>

        </div>

        {/* Legal links */}
        <div className="absolute bottom-6 text-[11px] text-slate-500 flex gap-4">
          <a href="#" className="hover:text-slate-350 transition-colors">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:text-slate-350 transition-colors">Terms of Service</a>
          <span>•</span>
          <a href="#" className="hover:text-slate-350 transition-colors" onClick={() => alert("Please contact corporate IT helpdesk at helpdesk@enterprise.com or call priority extension #3391 for console recovery assistance.")}>IT Support</a>
        </div>
      </section>

    </main>
  );
}
