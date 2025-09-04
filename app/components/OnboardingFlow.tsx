'use client';

import { useState } from 'react';
import { ChevronRight, ChevronLeft, Filter, Shield, Zap, Check } from 'lucide-react';
import { SettingsSlider } from './SettingsSlider';

interface OnboardingFlowProps {
  onComplete: (preferences: {
    sentimentFilter: number;
    credibilityThreshold: number;
    blockedSources: string[];
    preferredSources: string[];
  }) => void;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [preferences, setPreferences] = useState({
    sentimentFilter: 0.5,
    credibilityThreshold: 0.7,
    blockedSources: [] as string[],
    preferredSources: [] as string[],
  });
  const [twitterHandle, setTwitterHandle] = useState('');

  const steps = [
    {
      id: 'welcome',
      title: 'Welcome to ChronoFilter',
      description: 'Transform your Twitter experience with AI-powered content curation',
      icon: Filter,
    },
    {
      id: 'twitter',
      title: 'Connect Your Twitter',
      description: 'Enter your Twitter handle to start filtering your feed',
      icon: Shield,
    },
    {
      id: 'preferences',
      title: 'Set Your Preferences',
      description: 'Configure how you want your content filtered',
      icon: Zap,
    },
    {
      id: 'complete',
      title: "You're All Set!",
      description: 'Your personalized Twitter feed is ready',
      icon: Check,
    },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(preferences);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentStepData = steps[currentStep];
  const Icon = currentStepData.icon;

  const renderStepContent = () => {
    switch (steps[currentStep].id) {
      case 'welcome':
        return (
          <div className="text-center space-y-6">
            <div className="w-24 h-24 gradient-bg rounded-full flex items-center justify-center mx-auto">
              <Filter className="w-12 h-12 text-white" />
            </div>
            <div className="space-y-4">
              <h2 className="text-display">Welcome to ChronoFilter</h2>
              <p className="text-body text-text-secondary max-w-md mx-auto">
                Cut through the noise and focus on relevant content using advanced AI filtering and credibility analysis.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              <div className="card p-4 text-center space-y-2">
                <Shield className="w-8 h-8 text-primary mx-auto" />
                <h4 className="font-semibold">Credibility Filtering</h4>
                <p className="text-sm text-text-secondary">AI analyzes source trustworthiness</p>
              </div>
              <div className="card p-4 text-center space-y-2">
                <Zap className="w-8 h-8 text-accent mx-auto" />
                <h4 className="font-semibold">Bot Detection</h4>
                <p className="text-sm text-text-secondary">Automatically filters spam and bots</p>
              </div>
              <div className="card p-4 text-center space-y-2">
                <Filter className="w-8 h-8 text-green-500 mx-auto" />
                <h4 className="font-semibold">Smart Curation</h4>
                <p className="text-sm text-text-secondary">Personalized content filtering</p>
              </div>
            </div>
          </div>
        );

      case 'twitter':
        return (
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-headline">Connect Your Twitter Account</h2>
              <p className="text-body text-text-secondary">
                Enter your Twitter handle to enable content analysis
              </p>
            </div>
            
            <div className="max-w-md mx-auto space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-text-primary">
                  Twitter Handle
                </label>
                <input
                  type="text"
                  value={twitterHandle}
                  onChange={(e) => setTwitterHandle(e.target.value)}
                  placeholder="@yourusername"
                  className="w-full px-4 py-3 bg-surface border border-surface rounded-lg focus:outline-none focus:border-primary text-text-primary placeholder-text-secondary"
                />
              </div>
              <p className="text-xs text-text-secondary">
                This helps us analyze and filter content relevant to your interests
              </p>
            </div>
          </div>
        );

      case 'preferences':
        return (
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
                <Zap className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-headline">Configure Your Filters</h2>
              <p className="text-body text-text-secondary">
                Set your content filtering preferences
              </p>
            </div>
            
            <div className="max-w-lg mx-auto space-y-8">
              <SettingsSlider
                label="Sentiment Filter"
                description="How positive or negative content should be"
                value={preferences.sentimentFilter}
                onChange={(value) => setPreferences({...preferences, sentimentFilter: value})}
                variant="sentiment"
              />
              
              <SettingsSlider
                label="Credibility Threshold"
                description="Minimum credibility score for content"
                value={preferences.credibilityThreshold}
                onChange={(value) => setPreferences({...preferences, credibilityThreshold: value})}
                variant="sourcePriority"
              />
            </div>
          </div>
        );

      case 'complete':
        return (
          <div className="text-center space-y-6">
            <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-12 h-12 text-green-500" />
            </div>
            <div className="space-y-4">
              <h2 className="text-display">You're All Set!</h2>
              <p className="text-body text-text-secondary max-w-md mx-auto">
                Your personalized Twitter feed is ready. Start experiencing cleaner, more relevant content.
              </p>
            </div>
            <div className="card p-6 max-w-md mx-auto">
              <h4 className="font-semibold mb-4">Your Settings</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Twitter Handle</span>
                  <span>{twitterHandle || '@example'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Sentiment Filter</span>
                  <span>{Math.round(preferences.sentimentFilter * 100)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Credibility Threshold</span>
                  <span>{Math.round(preferences.credibilityThreshold * 100)}%</span>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-all duration-300 ${
                    index <= currentStep
                      ? 'bg-primary text-white'
                      : 'bg-surface text-text-secondary'
                  }`}
                >
                  {index < currentStep ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className="flex-1 h-0.5 mx-4">
                    <div
                      className={`h-full transition-all duration-300 ${
                        index < currentStep ? 'bg-primary' : 'bg-surface'
                      }`}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <p className="text-sm text-text-secondary">
              Step {currentStep + 1} of {steps.length}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="card p-8 mb-8 min-h-[500px] flex items-center justify-center">
          <div className="w-full animate-fade-in">
            {renderStepContent()}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className="btn-primary bg-surface text-text-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            onClick={handleNext}
            disabled={currentStep === 1 && !twitterHandle.trim()}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>
              {currentStep === steps.length - 1 ? 'Get Started' : 'Continue'}
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
