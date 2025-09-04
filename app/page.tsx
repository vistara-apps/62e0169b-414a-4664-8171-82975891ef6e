'use client';

import { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { Dashboard } from './components/Dashboard';
import { TweetFeed } from './components/TweetFeed';
import { Settings } from './components/Settings';
import { OnboardingFlow } from './components/OnboardingFlow';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { useAccount } from 'wagmi';

type View = 'dashboard' | 'feed' | 'settings';

export default function Home() {
  const { isConnected } = useAccount();
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [userPreferences, setUserPreferences] = useState({
    sentimentFilter: 0.5,
    credibilityThreshold: 0.7,
    blockedSources: [] as string[],
    preferredSources: [] as string[],
  });

  useEffect(() => {
    // Check if user has completed onboarding
    const onboarded = localStorage.getItem('chronofilter_onboarded');
    if (onboarded && isConnected) {
      setIsOnboarded(true);
      // Load saved preferences
      const savedPrefs = localStorage.getItem('chronofilter_preferences');
      if (savedPrefs) {
        setUserPreferences(JSON.parse(savedPrefs));
      }
    }
  }, [isConnected]);

  const handleOnboardingComplete = (preferences: typeof userPreferences) => {
    setUserPreferences(preferences);
    setIsOnboarded(true);
    localStorage.setItem('chronofilter_onboarded', 'true');
    localStorage.setItem('chronofilter_preferences', JSON.stringify(preferences));
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-display gradient-bg bg-clip-text text-transparent">
              ChronoFilter
            </h1>
            <p className="text-headline text-text-secondary">
              Curate Your Twitter Feed, Reclaim Your Focus
            </p>
            <p className="text-body text-text-secondary max-w-md mx-auto">
              Connect your wallet to start filtering Twitter content with AI-powered credibility analysis
            </p>
          </div>
          <ConnectWallet />
        </div>
      </div>
    );
  }

  if (!isOnboarded) {
    return (
      <OnboardingFlow 
        onComplete={handleOnboardingComplete}
      />
    );
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard userPreferences={userPreferences} />;
      case 'feed':
        return <TweetFeed userPreferences={userPreferences} />;
      case 'settings':
        return (
          <Settings 
            preferences={userPreferences} 
            onUpdate={(newPrefs) => {
              setUserPreferences(newPrefs);
              localStorage.setItem('chronofilter_preferences', JSON.stringify(newPrefs));
            }} 
          />
        );
      default:
        return <Dashboard userPreferences={userPreferences} />;
    }
  };

  return (
    <AppShell currentView={currentView} onViewChange={setCurrentView}>
      {renderView()}
    </AppShell>
  );
}
