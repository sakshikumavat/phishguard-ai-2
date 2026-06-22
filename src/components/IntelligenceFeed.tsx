import React, { useState } from 'react';
import { 
  MapPin, 
  TrendingUp, 
  ShieldAlert, 
  Layers, 
  Filter, 
  ExternalLink, 
  Server, 
  Radio, 
  Skull,
  Search
} from 'lucide-react';
import { ThreatFeedItem } from '../types';
import { SAMPLE_GLOBAL_THREATS } from '../utils/phishingDb';

interface IntelligenceFeedProps {
  onAddScanningUrl: (url: string) => void;
}

export default function IntelligenceFeed({ onAddScanningUrl }: IntelligenceFeedProps) {
  const [filterIndustry, setFilterIndustry] = useState<string>('all');
  const [threats, setThreats] = useState<ThreatFeedItem[]>(SAMPLE_GLOBAL_THREATS);

  const filteredThreats = filterIndustry === 'all' 
    ? threats 
    : threats.filter(t => t.targetIndustry.toLowerCase() === filterIndustry.toLowerCase());

  // Industry breakdown stats
  const industrySummary = [
    { title: 'Financial & Banking', percentage: 42, count: 182, color: 'bg-red-400' },
    { title: 'SaaS / Cloud Enterprise', percentage: 24, count: 104, color: 'bg-cyan-400' },
    { title: 'Crypto Wallets & Exchanges', percentage: 16, count: 69, color: 'bg-amber-400' },
    { title: 'Social Media & Identity', percentage: 11, count: 48, color: 'bg-indigo-400' },
    { title: 'Gaming & Marketplace', percentage: 7, count: 30, color: 'bg-slate-400' }
  ];

  // Geopolitical simulated attack nodes
  const mapHotspots = [
    { city: 'Moscow, RU', threatsCount: 412, lat: '25%', lng: '68%', level: 'critical' },
    { city: 'Chisinau, MD', threatsCount: 184, lat: '29%', lng: '61%', level: 'high' },
    { city: 'Shenzhen, CN', threatsCount: 320, lat: '45%', lng: '82%', level: 'critical' },
    { city: 'Panama City, PA', threatsCount: 142, lat: '52%', lng: '34%', level: 'medium' },
    { city: 'Seychelles NOC', threatsCount: 94, lat: '65%', lng: '66%', level: 'low' }
  ];

  return (
    <div id="intelligence-view" className="flex flex-col gap-6 animate-fade-in">
      
      {/* Page Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-3">
          <Radio className="w-5 h-5 text-red-400 animate-pulse" />
          Global Threat Intelligence Feed
        </h1>
        <p className="text-sm text-slate-400">
          Real-time stream of intercepted phishing campaigns, visual spoofing aggregates, and registrar registry logs from cyber security nodes.
        </p>
      </div>

      {/* Grid: Geopolitical Map Simulation & Target Index charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Geopolitical map simulation - Col 7 */}
        <section id="threat-map-pane" className="lg:col-span-7 bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded-lg p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <Server className="w-4 h-4 text-blue-400" />
              Active Telemetry Interceptors Map (Simulated)
            </h3>
            <span className="text-[9px] uppercase font-mono font-bold bg-[#070B14] px-2 py-1 border border-[rgba(255,255,255,0.08)] rounded text-slate-400">
              NODES: 5 ACTIVE
            </span>
          </div>

          {/* Interactive World Map graphic using HTML/CSS canvas styling */}
          <div className="relative aspect-[2/1] w-full rounded bg-[#070B14] border border-[rgba(255,255,255,0.08)] overflow-hidden flex items-center justify-center">
            
            {/* World map background matrix grid lines */}
            <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

            {/* Simulated target outlines */}
            <div className="absolute font-mono text-[11px] text-slate-800/40 select-none">
              SECURE GLOBAL ESCROW MATRIX GRID
            </div>

            {/* Map hotspot nodes */}
            {mapHotspots.map((node, idx) => (
              <div 
                key={idx} 
                id={`map-node-${idx}`}
                className="absolute group"
                style={{ top: node.lat, left: node.lng }}
              >
                <span className="relative flex h-3 w-3">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    node.level === 'critical' ? 'bg-red-500' : 'bg-yellow-400'
                  }`}></span>
                  <span className={`relative inline-flex rounded-full h-3 w-3 ${
                    node.level === 'critical' ? 'bg-red-500' : 'bg-yellow-400'
                  }`}></span>
                </span>

                {/* Hover node tooltip popup */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#08111F] border border-[rgba(255,255,255,0.08)] px-2.5 py-1.5 rounded text-left opacity-0 group-hover:opacity-100 transition duration-150 pointer-events-none z-20 shadow-2xl flex flex-col gap-0.5">
                  <span className="text-[9px] uppercase font-mono text-slate-500 font-extrabold">{node.city}</span>
                  <span className="text-[11.5px] font-mono text-slate-200 font-bold">{node.threatsCount} Intercepted vectors</span>
                </div>
              </div>
            ))}

            {/* Geopolitical coordinate headers */}
            <div className="absolute bottom-2.5 left-3 text-[9px] font-mono text-slate-600">
              0.0.0.0 HOST CONTROL GATEWAY
            </div>
          </div>
        </section>

        {/* Brand Spoofing breakdown - Col 5 */}
        <section id="threat-metrics-chart" className="lg:col-span-5 bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded-lg p-5 flex flex-col gap-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            Vulnerability Core Breakdown
          </h3>

          <div className="flex flex-col gap-3.5 mt-1">
            {industrySummary.map((industry, index) => (
              <div key={index} id={`industry-item-${index}`} className="flex flex-col">
                <div className="flex justify-between items-center mb-1 text-xs">
                  <span className="text-slate-300 font-medium">{industry.title}</span>
                  <div className="font-mono text-slate-400">
                    <span className="text-slate-200 font-bold">{industry.percentage}%</span>
                    <span className="text-[9px] text-slate-500 ml-1.5">({industry.count} active)</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-[#070B14] rounded-full overflow-hidden border border-[rgba(255,255,255,0.08)]">
                  <div 
                    className={`h-full rounded-full ${industry.color}`} 
                    style={{ width: `${industry.percentage}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2.5 p-3 rounded bg-[#070B14]/65 border border-[rgba(255,255,255,0.08)] flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>Critical Severity Ratio</span>
            <span className="text-red-400 font-bold uppercase flex items-center gap-1">
              <Skull className="w-3.5 h-3.5" /> High Threat: 79.4%
            </span>
          </div>
        </section>

      </div>

      {/* Stream List / Feeds */}
      <section id="threat-feed-pane" className="bg-[#131D2E] border border-[rgba(255,255,255,0.08)] rounded-lg p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-[rgba(255,255,255,0.08)]">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Live Threat Intercept Monitor
            </h3>
          </div>

          {/* Filtering buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-mono text-slate-500 uppercase font-bold flex items-center gap-1.5 mr-1">
              <Filter className="w-3 h-3" /> Filter industry:
            </span>
            {['all', 'Financial', 'SaaS/Cloud', 'Crypto', 'Social'].map((ind) => (
              <button
                key={ind}
                onClick={() => setFilterIndustry(ind)}
                id={`filter-btn-${ind.toLowerCase()}`}
                className={`text-[10px] p-1.5 px-3 rounded font-mono font-bold border transition cursor-pointer select-none ${
                  filterIndustry === ind 
                    ? 'bg-blue-600/10 border-blue-500/35 text-blue-400' 
                    : 'bg-[#070B14] border-[rgba(255,255,255,0.08)] text-slate-400 hover:text-slate-300'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>

        {/* Table representation */}
        <div className="overflow-x-auto w-full">
          <table id="threat-feed-table" className="w-[800px] xl:w-full text-left font-mono">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.08)] text-[10px] text-slate-500 font-extrabold uppercase">
                <th className="py-2.5">Domain Signature / URL</th>
                <th className="py-2.5">Target Trademark</th>
                <th className="py-2.5">Risk Score</th>
                <th className="py-2.5">Geo Target</th>
                <th className="py-2.5">Classification Tag</th>
                <th className="py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-xs text-slate-300 divide-y divide-[rgba(255,255,255,0.05)] font-mono">
              {filteredThreats.map((item) => (
                <tr key={item.id} id={`threat-feed-row-${item.id}`} className="hover:bg-[#070B14]/40 group">
                  <td className="py-3 text-slate-200 truncate max-w-[280px] pr-2">
                    <span className="text-slate-400 font-bold select-none mr-1 bg-[#070B14] border border-[rgba(255,255,255,0.08)] p-0.5 rounded text-[10px]">
                      {item.category.includes('Homoglyph') ? '⚠️ HOM' : '🔴 IMP'}
                    </span>
                    {item.url}
                  </td>
                  <td className="py-3 font-semibold text-slate-300">
                    {item.targetBrand}
                  </td>
                  <td className="py-3">
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      item.riskScore >= 95 ? 'bg-red-955 text-red-300 border border-red-500/30' : 'bg-orange-950 text-orange-400 border border-orange-500/20'
                    }`}>
                      {item.riskScore}%
                    </span>
                  </td>
                  <td className="py-3 whitespace-nowrap text-slate-400">
                    <span className="font-sans mr-1">{item.countryCode}</span> Namespace
                  </td>
                  <td className="py-3">
                    <span className="text-[10px] uppercase font-bold bg-[#070B14] border border-[rgba(255,255,255,0.08)] p-1 rounded font-mono text-slate-400">
                      {item.category}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => onAddScanningUrl(item.url)}
                      id={`feed-row-action-${item.id}`}
                      className="px-2.5 py-1 bg-blue-600/10 text-blue-400 border border-blue-500/30 hover:bg-blue-600 hover:text-white text-[10px] font-bold rounded transition flex items-center gap-1 ml-auto cursor-pointer select-none"
                    >
                      <span>Inquire Vector</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}
