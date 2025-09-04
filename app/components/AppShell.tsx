'use client';

import { ReactNode } from 'react';
import { BarChart3, Settings, Filter, User, Bell, Search } from 'lucide-react';
import { Identity } from '@coinbase/onchainkit/identity';
import { useAccount } from 'wagmi';

interface AppShellProps {
  children: ReactNode;
  currentView: string;
  onViewChange: (view: 'dashboard' | 'feed' | 'settings') => void;
}

export function AppShell({ children, currentView, onViewChange }: AppShellProps) {
  const { address } = useAccount();

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'feed', label: 'Feed', icon: Filter },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="card border-b border-surface/50 sticky top-0 z-50 backdrop-blur-lg bg-surface/80">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-bg rounded-md flex items-center justify-center">
                <Filter className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-headline font-bold">ChronoFilter</h1>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-surface rounded-md transition-colors">
              <Search className="w-5 h-5 text-text-secondary" />
            </button>
            <button className="p-2 hover:bg-surface rounded-md transition-colors">
              <Bell className="w-5 h-5 text-text-secondary" />
            </button>
            <div className="flex items-center space-x-2">
              <Identity address={address}>
                <div className="flex items-center space-x-2">
                  <User className="w-5 h-5 text-text-secondary" />
                  <span className="text-sm text-text-secondary">
                    {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'Not connected'}
                  </span>
                </div>
              </Identity>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-surface h-screen sticky top-16 border-r border-surface/50">
          <nav className="p-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id as any)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'bg-primary text-white shadow-lg' 
                      : 'text-text-secondary hover:bg-surface hover:text-text-primary'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Stats Sidebar */}
          <div className="p-4 mt-8">
            <div className="card p-4 space-y-4">
              <h3 className="font-semibold text-text-primary">Today's Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-text-secondary">Filtered</span>
                  <span className="text-sm font-medium text-accent">342</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-text-secondary">Credible</span>
                  <span className="text-sm font-medium text-primary">89%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-text-secondary">Time Saved</span>
                  <span className="text-sm font-medium text-text-primary">2.3h</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="container mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
