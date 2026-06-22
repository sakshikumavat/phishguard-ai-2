import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Scanner from './components/Scanner';
import IntelligenceFeed from './components/IntelligenceFeed';
import TakedownToolkit from './components/TakedownToolkit';
import Sandbox from './components/Sandbox';
import HistoryVault from './components/HistoryVault';
import Login from './components/Login';
import { ScanResult } from './types';
import { PRESET_ANALYSES } from './utils/phishingDb';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('phishguard_login_state') === 'true';
  });
  const [userEmail, setUserEmail] = useState<string>(() => {
    return localStorage.getItem('phishguard_logged_email') || 'analyst@enterprise.com';
  });
  const [activeTab, setActiveTab] = useState<string>('scan');
  const [savedScans, setSavedScans] = useState<ScanResult[]>([]);
  const [preloadedTakedown, setPreloadedTakedown] = useState<ScanResult | null>(null);

  // Initialize savedScans with persistent localStorage registry or seed standard historical entries
  useEffect(() => {
    const cached = localStorage.getItem('phishguard_scan_vault');
    if (cached) {
      try {
        setSavedScans(JSON.parse(cached));
      } catch (e) {
        // Fallback seed
        seedInitialVault();
      }
    } else {
      seedInitialVault();
    }
  }, []);

  const seedInitialVault = () => {
    // Generate some initial rich scan history for instant user exploration
    const seedUrls = [
      'https://secure-login-paypal-alert-billing.cc/signin',
      'https://www.google.com'
    ];

    const seeded: ScanResult[] = seedUrls.map((url, i) => {
      const dbMatch = PRESET_ANALYSES[url] || PRESET_ANALYSES['https://www.google.com'];
      return {
        ...dbMatch,
        id: `seed-id-${i}`,
        url,
        timestamp: `${10 + i * 4}:${30 + i * 5} UTC`
      } as ScanResult;
    });

    setSavedScans(seeded);
    localStorage.setItem('phishguard_scan_vault', JSON.stringify(seeded));
  };

  const handleScanCompleted = (result: ScanResult) => {
    setSavedScans(prev => {
      // Check if duplicate url, delete old one to keep fresh entries
      const filtered = prev.filter(item => item.url !== result.url);
      const updated = [result, ...filtered];
      localStorage.setItem('phishguard_scan_vault', JSON.stringify(updated));
      return updated;
    });
  };

  const handleSelectHistScan = (scan: ScanResult) => {
    // Inject scan into results screen and bring tab active
    setPreloadedTakedown(scan);
    setActiveTab('scan');
  };

  const handleDeleteScan = (id: string) => {
    setSavedScans(prev => {
      const updated = prev.filter(item => item.id !== id);
      localStorage.setItem('phishguard_scan_vault', JSON.stringify(updated));
      return updated;
    });
  };

  const handleClearAllScans = () => {
    setSavedScans([]);
    localStorage.removeItem('phishguard_scan_vault');
  };

  const handleTriggerTakedown = (result: ScanResult) => {
    setPreloadedTakedown(result);
    setActiveTab('takedown');
  };

  const handleAddScanningUrlFromFeed = (url: string) => {
    // Seed and trigger scan sofort!
    setActiveTab('scan');
    // We trigger the scanner in scan tab using state
    const inputElement = document.getElementById('url-scan-field') as HTMLInputElement;
    if (inputElement) {
      inputElement.value = url;
      // Focus on click
      inputElement.focus();
    }
  };

  // Compute dynamic stats badges for Sidebar
  const stats = {
    totalScans: savedScans.length,
    threatsBlocked: savedScans.filter(s => s.riskLevel === 'danger').length,
    liveFeeds: 182
  };

  const handleLoginSuccess = (email: string) => {
    setIsLoggedIn(true);
    setUserEmail(email);
    localStorage.setItem('phishguard_login_state', 'true');
    localStorage.setItem('phishguard_logged_email', email);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('phishguard_login_state');
  };

  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      stats={stats}
      userEmail={userEmail}
      onLogout={handleLogout}
    >
      {activeTab === 'scan' && (
        <Scanner
          onScanCompleted={handleScanCompleted}
          savedScans={savedScans}
          onTriggerTakedown={handleTriggerTakedown}
        />
      )}

      {activeTab === 'threats' && (
        <IntelligenceFeed 
          onAddScanningUrl={handleAddScanningUrlFromFeed}
        />
      )}

      {activeTab === 'takedown' && (
        <TakedownToolkit
          preloadedScan={preloadedTakedown}
          savedScans={savedScans}
          onClearPreload={() => setPreloadedTakedown(null)}
        />
      )}

      {activeTab === 'sandbox' && (
        <Sandbox />
      )}

      {activeTab === 'vault' && (
        <HistoryVault
          savedScans={savedScans}
          onSelectScan={handleSelectHistScan}
          onDeleteScan={handleDeleteScan}
          onClearAllScans={handleClearAllScans}
        />
      )}
    </Layout>
  );
}
