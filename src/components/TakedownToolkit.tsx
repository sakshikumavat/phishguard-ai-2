import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Clipboard, 
  Check, 
  RefreshCw, 
  Building2, 
  Inbox, 
  Globe, 
  Layers, 
  FileCheck2,
  Trash2,
  Download
} from 'lucide-react';
import { ScanResult } from '../types';
import { jsPDF } from 'jspdf';

interface TakedownToolkitProps {
  preloadedScan: ScanResult | null;
  savedScans: ScanResult[];
  onClearPreload: () => void;
}

export default function TakedownToolkit({ preloadedScan, savedScans, onClearPreload }: TakedownToolkitProps) {
  const [targetUrl, setTargetUrl] = useState('');
  const [registrar, setRegistrar] = useState('');
  const [ipAddress, setIpAddress] = useState('');
  const [abuseEmail, setAbuseEmail] = useState('');
  const [targetBrand, setTargetBrand] = useState('Trademark Holder');
  
  const [selectedTemplate, setSelectedTemplate] = useState<'trademark' | 'homoglyph' | 'credential'>('trademark');
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [copiedText, setCopiedText] = useState(false);

  // When a preloaded scan changes, seed our state fields immediately!
  useEffect(() => {
    if (preloadedScan) {
      setTargetUrl(preloadedScan.url);
      setRegistrar(preloadedScan.domainMetadata.registrar);
      setIpAddress(preloadedScan.domainMetadata.ipAddress);
      setAbuseEmail(preloadedScan.remediationPlan.abuseEmail);
      setTargetBrand(preloadedScan.visualSaliencyHighlight.targetBrand || 'Trademark Holder');
    }
  }, [preloadedScan]);

  // Handle template generation updates
  useEffect(() => {
    const ticketId = Math.floor(Math.random() * 90000) + 10000;
    
    let letter = '';
    if (selectedTemplate === 'trademark') {
      letter = `ATTN: Abuse & Security Services - ${registrar || 'Hosting Company'}
RE: EXTREME BRAND IMPERSONATION & PHISHING INCIDENT - PG-REF-${ticketId}

PhishGuard AI Incident Response has flagged a live, active malicious spoofing layout masquerading as official operations of ${targetBrand || 'the brand holder'}.

Rogue Site: ${targetUrl || 'https://domain-under-attack.com'}
Resolved Host IP: ${ipAddress || '192.168.1.1'}
Primary Infringing Trademark: ${targetBrand || 'Trademark Asset'}

Our neural core analyzed this deployment and confirms extensive copycat alignment:
1. Palette replica matches trademark brand colors.
2. Unregistered logo matrices extracted via Computer Vision.
3. Interactive login forms collecting financial identifiers from web users without cryptographic verification.

Please execute defensive isolation on the server associated with this domain and notify the domain registry to place administrative locks.

Incidents Management Lead, PhishGuard AI Threat Security`;
    } else if (selectedTemplate === 'homoglyph') {
      letter = `ATTN: Registrar Abuse Coordinator - ${registrar || 'Domain Registrar'}
RE: DOMAIN HOMOGLYPH IMPERSONATION DECORATOR LOCK - PG-REF-${ticketId}

PhishGuard AI Threat Intel has verified a malicious character-impersonation (homoglyph) registration aimed at defrauding consumers and enterprise assets.

Lookalike URL: ${targetUrl || 'https://lookalike-domain-address.com'}
Targeted Brand Name: ${targetBrand || 'Victim Corporate'}

This domain utilizes specialized unicode characters designed to trick humans and automated lexical parsing models into believing they are corresponding with official domains.

Evidence: Registry WHOIS indicates active registration is less than 30 days old with domain masking DNS proxies. This constitutes illegal trademark counterfeiting and severe client risk (credential harvesting).

We urge an immediate domain suspension under Section 4 of the ICANN Uniform rapid suspension guideline rules.

With concern,
Incident mitigation crew, PhishGuard AI`;
    } else {
      letter = `ATTN: Abuse Desk and Systems Compliance - ${registrar || 'ISP Registry'}
RE: IMMEDIATE HOST INFILTRATION COMPLAINT: ACTIVE CREDENT-HARVESTING FORM - TICKET PG-${ticketId}

Active credential harvesting endpoint detected on your hosting network CIDR.

Malice Host: ${targetUrl || 'https://roguefile-server-upload.info'}
Originating IP: ${ipAddress || '127.0.0.1'}
Harvest target: User Sign-in Portals

Details: Security probes found form action files sending captured variables payload back into local unsecure server PHP databases. No safe tokens or transport safety frameworks are established.

Under host rules, this account is in violation of Terms of Service (TOS) regarding malicious phishing. Please terminate the backend containers instantly.

Incident Desk Supervisor, PhishGuard AI Operations`;
    }

    setGeneratedLetter(letter);
  }, [targetUrl, registrar, ipAddress, abuseEmail, targetBrand, selectedTemplate]);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedLetter);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handleDownloadPdf = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    // 1. Header Banner
    doc.setFillColor(7, 11, 20); // Hex #070B14
    doc.rect(0, 0, 210, 30, 'F');

    // Title inside Banner
    doc.setTextColor(255, 255, 255);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('PHISHGUARD AI - TAKEDOWN DESK REPORT', 15, 19);

    // 2. Report Details Header
    doc.setTextColor(40, 40, 40);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('REPORT DETAILS', 15, 42);
    
    // Thin divider line
    doc.setLineWidth(0.3);
    doc.setDrawColor(200, 200, 200);
    doc.line(15, 45, 195, 45);

    // Metadata Fields
    doc.setFontSize(9.5);
    let y = 52;
    
    const addMetadataField = (label: string, value: string) => {
      doc.setFont('Helvetica', 'bold');
      doc.text(label, 15, y);
      doc.setFont('Helvetica', 'normal');
      doc.text(value || 'N/A', 65, y);
      y += 6.5;
    };

    addMetadataField('Malicious Target URL:', targetUrl);
    addMetadataField('Domain Registrar / Host:', registrar);
    addMetadataField('Resolved Host IP:', ipAddress);
    addMetadataField('Official Target Brand:', targetBrand);
    addMetadataField('Abuse Contact Email:', abuseEmail);
    
    const timeString = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
    addMetadataField('Generated On:', timeString);

    // 3. Takedown Letter Section
    y += 4;
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('TAKEDOWN CORRESPONDENCE PREVIEW', 15, y);
    doc.line(15, y + 3, 195, y + 3);
    y += 10;

    // Body Text
    doc.setFont('Courier', 'normal');
    doc.setFontSize(9.5);
    const splitLetter = doc.splitTextToSize(generatedLetter, 180);
    const pageHeight = doc.internal.pageSize.height;

    for (let i = 0; i < splitLetter.length; i++) {
      if (y > pageHeight - 20) {
        doc.addPage();
        
        // Header on new page
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text('PHISHGUARD AI - TAKEDOWN DESK REPORT (CONTINUED)', 15, 12);
        doc.setDrawColor(230, 230, 230);
        doc.line(15, 14, 195, 14);

        doc.setFont('Courier', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(40, 40, 40);
        y = 22;
      }
      doc.text(splitLetter[i], 15, y);
      y += 5.5;
    }

    // 4. Page numbering & footer
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(`Page ${i} of ${pageCount}`, 195, pageHeight - 10, { align: 'right' });
      doc.text('CONFIDENTIAL - Generated by PhishGuard AI Threat Security', 15, pageHeight - 10);
    }

    doc.save('takedown-report.pdf');
  };

  const threatDirectories = [
    { name: 'Namecheap Support', email: 'abuse@namecheap.com' },
    { name: 'Porkbun Inc.', email: 'abuse@porkbun.com' },
    { name: 'Cloudflare Abuse', email: 'abuse@cloudflare.com' },
    { name: 'AWS Security Unit', email: 'ec2-abuse@amazon.com' },
    { name: 'Hostinger Compliancy', email: 'abuse@hostinger.com' }
  ];

  return (
    <div id="takedown-desk-view" className="flex flex-col gap-6 animate-fade-in">
      
      {/* Title Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 text-red-400 animate-pulse" />
          Registrar Abuse Takedown Desk
        </h1>
        <p className="text-sm text-slate-400">
          Formulate highly authoritative compliance communications and trademark cease-and-desist warnings using registrar guidelines.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Form: Edit parameters - Col 5 */}
        <section id="takedown-inputs-card" className="lg:col-span-5 bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded-lg p-5 flex flex-col gap-4">
          <div className="flex justify-between items-center pb-2 border-b border-[rgba(255,255,255,0.08)]">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-400" />
              Threat Data Fields
            </h3>
            {preloadedScan && (
              <button
                onClick={onClearPreload}
                className="text-[10px] font-mono text-slate-500 hover:text-slate-300 transition"
              >
                Clear Preset
              </button>
            )}
          </div>

          <div className="flex flex-col gap-3 font-mono text-xs">
            
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-slate-500 uppercase font-bold">Malicious Target URL</label>
              <input
                type="text"
                id="takedown-field-url"
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                placeholder="e.g. https://fake-netflix.cc"
                className="bg-[#070B14] border border-[rgba(255,255,255,0.08)] rounded p-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-slate-500 uppercase font-bold">Domain Registrar / Host</label>
              <input
                type="text"
                id="takedown-field-registrar"
                value={registrar}
                onChange={(e) => setRegistrar(e.target.value)}
                placeholder="e.g. Namecheap Inc."
                className="bg-[#070B14] border border-[rgba(255,255,255,0.08)] rounded p-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-slate-500 uppercase font-bold">Resolved Host IP</label>
              <input
                type="text"
                id="takedown-field-ip"
                value={ipAddress}
                onChange={(e) => setIpAddress(e.target.value)}
                placeholder="e.g. 192.112.5.44"
                className="bg-[#070B14] border border-[rgba(255,255,255,0.08)] rounded p-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-slate-500 uppercase font-bold">Official Target Brand</label>
              <input
                type="text"
                id="takedown-field-brand"
                value={targetBrand}
                onChange={(e) => setTargetBrand(e.target.value)}
                placeholder="e.g. Microsoft Corporation"
                className="bg-[#070B14] border border-[rgba(255,255,255,0.08)] rounded p-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-slate-500 uppercase font-bold">Abuse Contact Email</label>
              <input
                type="text"
                id="takedown-field-abuse"
                value={abuseEmail}
                onChange={(e) => setAbuseEmail(e.target.value)}
                placeholder="e.g. abuse@namecheap.com"
                className="bg-[#070B14] border border-[rgba(255,255,255,0.08)] rounded p-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
              />
            </div>

          </div>

          {/* Directory helper */}
          <div className="mt-2.5 bg-[#070B14]/60 p-3 rounded border border-[rgba(255,255,255,0.08)] flex flex-col gap-2">
            <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500 font-extrabold flex items-center gap-1.5">
              <Inbox className="w-3.5 h-3.5" /> Registrar Registry Directory
            </span>
            <div className="flex flex-col gap-1.5 max-h-[140px] overflow-y-auto pr-1">
              {threatDirectories.map((prov, index) => (
                <div 
                  key={index} 
                  id={`directory-item-${index}`}
                  onClick={() => {
                    setRegistrar(prov.name);
                    setAbuseEmail(prov.email);
                  }}
                  className="p-1.5 rounded bg-[#070B14] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.15)] transition flex items-center justify-between text-[11px] font-mono cursor-pointer text-slate-400 hover:text-slate-200"
                >
                  <span>{prov.name}</span>
                  <span className="text-blue-400 text-[10px] underline">{prov.email}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right Preview Letter Box - Col 7 */}
        <section id="takedown-preview-card" className="lg:col-span-7 bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded-lg p-5 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[rgba(255,255,255,0.08)]">
            
            {/* Left selector */}
            <div className="flex border border-[rgba(255,255,255,0.08)] p-0.5 rounded bg-[#070B14] font-mono text-[10px]">
              <button
                onClick={() => setSelectedTemplate('trademark')}
                className={`p-1 px-3.5 rounded font-bold transition cursor-pointer select-none ${
                  selectedTemplate === 'trademark' ? 'bg-red-955 text-red-300 border border-red-500/30' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Trademark Spoof
              </button>
              <button
                onClick={() => setSelectedTemplate('homoglyph')}
                className={`p-1 px-3.5 rounded font-bold transition cursor-pointer select-none ${
                  selectedTemplate === 'homoglyph' ? 'bg-red-955 text-red-300 border border-red-500/30' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Homoglyph URS
              </button>
              <button
                onClick={() => setSelectedTemplate('credential')}
                className={`p-1 px-3.5 rounded font-bold transition cursor-pointer select-none ${
                  selectedTemplate === 'credential' ? 'bg-red-955 text-red-300 border border-red-500/30' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Harvesting Forms
              </button>
            </div>

            {/* Action buttons (Copy & Download) */}
            <div className="flex flex-col gap-2 w-full sm:w-auto items-stretch sm:items-end">
              <button
                onClick={handleCopy}
                id="copy-takedown-btn"
                className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded transition tracking-wide flex items-center justify-center gap-1.5 cursor-pointer select-none"
              >
                {copiedText ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>COPIED!</span>
                  </>
                ) : (
                  <>
                    <Clipboard className="w-3.5 h-3.5" />
                    <span>COPY ENTIRE REPORT</span>
                  </>
                )}
              </button>

              <button
                onClick={handleDownloadPdf}
                id="download-takedown-pdf-btn"
                className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded transition tracking-wide flex items-center justify-center gap-1.5 cursor-pointer select-none"
              >
                <Download className="w-3.5 h-3.5" />
                <span>DOWNLOAD ENTIRE REPORT (PDF)</span>
              </button>
            </div>
          </div>

          {/* Letter generated block */}
          <div className="relative bg-[#070B14]/80 p-4 rounded border border-[rgba(255,255,255,0.08)] group aspect-[4/3] max-h-[460px] overflow-y-auto">
            <pre className="text-[11px] leading-relaxed font-mono whitespace-pre-wrap text-slate-300 font-sans select-text">
              {generatedLetter}
            </pre>
          </div>

          {/* Remediation Guide instructions */}
          <div className="p-3 bg-[#070B14]/60 border border-[rgba(255,255,255,0.08)] rounded flex items-start gap-3">
            <span className="p-1 px-1.5 text-[9px] bg-blue-950 border border-blue-500/35 text-blue-400 rounded font-bold select-none font-mono">
              INSTRUCTION
            </span>
            <p className="text-[10.5px] leading-relaxed text-slate-400 font-mono">
              Registrars typically process automated abuse tickets within 6 to 12 hours. We recommend CC&apos;ing the abuse email contacts of both the DNS server provider (e.g. Cloudflare) and registry system for rapid containment.
            </p>
          </div>
        </section>

      </div>

    </div>
  );
}
