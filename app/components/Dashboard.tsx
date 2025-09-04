'use client';

import { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Shield, Zap, Users, AlertTriangle } from 'lucide-react';

interface DashboardProps {
  userPreferences: {
    sentimentFilter: number;
    credibilityThreshold: number;
    blockedSources: string[];
    preferredSources: string[];
  };
}

export function Dashboard({ userPreferences }: DashboardProps) {
  const [stats, setStats] = useState({
    totalFiltered: 19608,
    credibilityScore: 87.2,
    timesSaved: 3556,
    engagement: 67.9,
    activeSources: 142,
    blockedContent: 1847,
  });

  const [chartData] = useState([
    { day: 'Mon', filtered: 2800, credible: 2400 },
    { day: 'Tue', filtered: 3200, credible: 2850 },
    { day: 'Wed', filtered: 2900, credible: 2600 },
    { day: 'Thu', filtered: 3400, credible: 3100 },
    { day: 'Fri', filtered: 3100, credible: 2900 },
    { day: 'Sat', filtered: 2600, credible: 2300 },
    { day: 'Sun', filtered: 2200, credible: 2000 },
  ]);

  const recentSources = [
    { handle: '@elonmusk', credibility: 92, status: 'trusted' },
    { handle: '@naval', credibility: 88, status: 'trusted' },
    { handle: '@paulg', credibility: 85, status: 'trusted' },
    { handle: '@spam_account', credibility: 23, status: 'blocked' },
    { handle: '@bot_tweets', credibility: 15, status: 'blocked' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-display">Dashboard</h1>
        <p className="text-body text-text-secondary">
          Your content filtering overview and insights
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-primary/20 rounded-lg">
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
            <span className="text-sm text-text-secondary">+12.3%</span>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-bold">{stats.totalFiltered.toLocaleString()}</h3>
            <p className="text-sm text-text-secondary">Content Filtered</p>
          </div>
        </div>

        <div className="card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-accent/20 rounded-lg">
              <Shield className="w-6 h-6 text-accent" />
            </div>
            <span className="text-sm text-text-secondary">+3.2%</span>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-bold">{stats.credibilityScore}%</h3>
            <p className="text-sm text-text-secondary">Avg Credibility</p>
          </div>
        </div>

        <div className="card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <Zap className="w-6 h-6 text-green-500" />
            </div>
            <span className="text-sm text-text-secondary">+5.1%</span>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-bold">${stats.timesSaved.toLocaleString()}</h3>
            <p className="text-sm text-text-secondary">Value Generated</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Content Filtering Chart */}
        <div className="card p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-headline">Content Filtering</h3>
            <div className="flex space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span className="text-text-secondary">Filtered</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <span className="text-text-secondary">Credible</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            {chartData.map((day, index) => (
              <div key={day.day} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">{day.day}</span>
                  <span className="text-text-primary">{day.filtered}</span>
                </div>
                <div className="flex space-x-1 h-2">
                  <div 
                    className="bg-primary rounded-full"
                    style={{ width: `${(day.credible / day.filtered) * 100}%` }}
                  ></div>
                  <div 
                    className="bg-surface rounded-full"
                    style={{ width: `${((day.filtered - day.credible) / day.filtered) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Source Analysis */}
        <div className="card p-6 space-y-6">
          <h3 className="text-headline">Source Analysis</h3>
          <div className="space-y-4">
            {recentSources.map((source, index) => (
              <div key={source.handle} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-surface rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-text-secondary" />
                  </div>
                  <span className="text-sm font-medium">{source.handle}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-text-secondary">
                    {source.credibility}%
                  </span>
                  <div className={`px-2 py-1 rounded-full text-xs ${
                    source.status === 'trusted' 
                      ? 'bg-green-500/20 text-green-500' 
                      : 'bg-red-500/20 text-red-500'
                  }`}>
                    {source.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6 space-y-4">
        <h3 className="text-headline">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="btn-primary flex items-center justify-center space-x-2">
            <TrendingUp className="w-4 h-4" />
            <span>Analyze Trends</span>
          </button>
          <button className="btn-primary bg-accent flex items-center justify-center space-x-2">
            <Shield className="w-4 h-4" />
            <span>Update Filters</span>
          </button>
          <button className="btn-primary bg-surface text-text-primary flex items-center justify-center space-x-2">
            <AlertTriangle className="w-4 h-4" />
            <span>Review Blocks</span>
          </button>
        </div>
      </div>
    </div>
  );
}
