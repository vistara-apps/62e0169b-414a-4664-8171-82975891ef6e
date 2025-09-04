'use client';

import { useState } from 'react';
import { SettingsSlider } from './SettingsSlider';
import { SourceInput } from './SourceInput';
import { Save, RefreshCw, Download, Upload, Trash2 } from 'lucide-react';

interface SettingsProps {
  preferences: {
    sentimentFilter: number;
    credibilityThreshold: number;
    blockedSources: string[];
    preferredSources: string[];
  };
  onUpdate: (preferences: any) => void;
}

export function Settings({ preferences, onUpdate }: SettingsProps) {
  const [localPrefs, setLocalPrefs] = useState(preferences);
  const [hasChanges, setHasChanges] = useState(false);

  const handleSliderChange = (key: string, value: number) => {
    const newPrefs = { ...localPrefs, [key]: value };
    setLocalPrefs(newPrefs);
    setHasChanges(true);
  };

  const handleSourceUpdate = (type: 'blocked' | 'preferred', sources: string[]) => {
    const key = type === 'blocked' ? 'blockedSources' : 'preferredSources';
    const newPrefs = { ...localPrefs, [key]: sources };
    setLocalPrefs(newPrefs);
    setHasChanges(true);
  };

  const handleSave = () => {
    onUpdate(localPrefs);
    setHasChanges(false);
  };

  const handleReset = () => {
    setLocalPrefs(preferences);
    setHasChanges(false);
  };

  const exportSettings = () => {
    const dataStr = JSON.stringify(localPrefs, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'chronofilter-settings.json';
    link.click();
  };

  const importSettings = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target?.result as string);
          setLocalPrefs(imported);
          setHasChanges(true);
        } catch (error) {
          alert('Invalid settings file');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-display">Settings</h1>
          <p className="text-body text-text-secondary">
            Customize your content filtering preferences
          </p>
        </div>
        
        {hasChanges && (
          <div className="flex space-x-2">
            <button
              onClick={handleReset}
              className="btn-primary bg-surface text-text-primary flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reset</span>
            </button>
            <button
              onClick={handleSave}
              className="btn-primary flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        )}
      </div>

      {/* Filtering Preferences */}
      <div className="card p-6 space-y-6">
        <h3 className="text-headline">Filtering Preferences</h3>
        
        <SettingsSlider
          label="Sentiment Filter"
          description="Filter content based on emotional tone"
          value={localPrefs.sentimentFilter}
          onChange={(value) => handleSliderChange('sentimentFilter', value)}
          variant="sentiment"
          min={0}
          max={1}
          step={0.1}
        />
        
        <SettingsSlider
          label="Credibility Threshold"
          description="Minimum credibility score for content to appear"
          value={localPrefs.credibilityThreshold}
          onChange={(value) => handleSliderChange('credibilityThreshold', value)}
          variant="sourcePriority"
          min={0}
          max={1}
          step={0.05}
        />
      </div>

      {/* Source Management */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6 space-y-4">
          <h3 className="text-headline">Preferred Sources</h3>
          <p className="text-sm text-text-secondary">
            Accounts you want to prioritize in your feed
          </p>
          <SourceInput
            sources={localPrefs.preferredSources}
            onUpdate={(sources) => handleSourceUpdate('preferred', sources)}
            variant="add"
            placeholder="@username"
          />
        </div>

        <div className="card p-6 space-y-4">
          <h3 className="text-headline">Blocked Sources</h3>
          <p className="text-sm text-text-secondary">
            Accounts you want to filter out completely
          </p>
          <SourceInput
            sources={localPrefs.blockedSources}
            onUpdate={(sources) => handleSourceUpdate('blocked', sources)}
            variant="remove"
            placeholder="@spamaccount"
          />
        </div>
      </div>

      {/* Advanced Settings */}
      <div className="card p-6 space-y-6">
        <h3 className="text-headline">Advanced Settings</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-text-primary">
              Auto-block threshold
            </label>
            <select className="w-full p-3 bg-surface border border-surface rounded-lg focus:outline-none focus:border-primary text-text-primary">
              <option value="0.8">High (80%)</option>
              <option value="0.6">Medium (60%)</option>
              <option value="0.4">Low (40%)</option>
              <option value="0">Disabled</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-text-primary">
              Analysis refresh rate
            </label>
            <select className="w-full p-3 bg-surface border border-surface rounded-lg focus:outline-none focus:border-primary text-text-primary">
              <option value="realtime">Real-time</option>
              <option value="5min">Every 5 minutes</option>
              <option value="15min">Every 15 minutes</option>
              <option value="1hour">Hourly</option>
            </select>
          </div>
        </div>

        <div className="flex items-center space-x-4 pt-4 border-t border-surface">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="checkbox" className="rounded" />
            <span className="text-sm text-text-primary">Enable notifications for high-risk content</span>
          </label>
        </div>

        <div className="flex items-center space-x-4">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="checkbox" className="rounded" />
            <span className="text-sm text-text-primary">Share anonymized data for AI improvement</span>
          </label>
        </div>
      </div>

      {/* Data Management */}
      <div className="card p-6 space-y-4">
        <h3 className="text-headline">Data Management</h3>
        <p className="text-sm text-text-secondary">
          Export, import, or reset your settings
        </p>
        
        <div className="flex flex-wrap gap-3">
          <button
            onClick={exportSettings}
            className="btn-primary bg-accent flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export Settings</span>
          </button>
          
          <label className="btn-primary bg-surface text-text-primary flex items-center space-x-2 cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>Import Settings</span>
            <input
              type="file"
              accept=".json"
              onChange={importSettings}
              className="hidden"
            />
          </label>
          
          <button
            onClick={() => {
              if (confirm('Are you sure you want to reset all settings?')) {
                const defaultPrefs = {
                  sentimentFilter: 0.5,
                  credibilityThreshold: 0.7,
                  blockedSources: [],
                  preferredSources: [],
                };
                setLocalPrefs(defaultPrefs);
                setHasChanges(true);
              }
            }}
            className="btn-primary bg-red-500 flex items-center space-x-2"
          >
            <Trash2 className="w-4 h-4" />
            <span>Reset All</span>
          </button>
        </div>
      </div>
    </div>
  );
}
