'use client';

import { useState } from 'react';
import { Heart, MessageCircle, Repeat2, Share, Shield, AlertTriangle, Bot, ExternalLink } from 'lucide-react';

interface Tweet {
  id: string;
  author: {
    handle: string;
    name: string;
    verified: boolean;
    avatar: string;
  };
  content: string;
  timestamp: string;
  engagement: {
    likes: number;
    retweets: number;
    replies: number;
  };
  analysis: {
    credibilityScore: number;
    sentimentScore: number;
    botProbability: number;
    filtered: boolean;
  };
}

interface TweetCardProps {
  tweet: Tweet;
  variant: 'filtered' | 'original';
}

export function TweetCard({ tweet, variant }: TweetCardProps) {
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [isBlocked, setIsBlocked] = useState(tweet.analysis.filtered);

  const getCredibilityColor = (score: number) => {
    if (score >= 0.8) return 'text-green-500';
    if (score >= 0.6) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getSentimentColor = (score: number) => {
    if (score >= 0.6) return 'text-green-500';
    if (score >= 0.4) return 'text-yellow-500';
    return 'text-red-500';
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const handleBlock = () => {
    setIsBlocked(!isBlocked);
    // Here you would typically update the user's blocked sources
  };

  return (
    <div className={`card p-6 transition-all duration-200 ${
      variant === 'filtered' ? 'opacity-50 border-red-500/30' : ''
    } ${isBlocked ? 'opacity-30' : ''}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center">
            <span className="text-sm font-semibold">
              {tweet.author.handle.slice(1, 3).toUpperCase()}
            </span>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="font-semibold text-text-primary">{tweet.author.name}</h4>
              {tweet.author.verified && (
                <Shield className="w-4 h-4 text-primary" />
              )}
            </div>
            <p className="text-sm text-text-secondary">
              {tweet.author.handle} · {tweet.timestamp}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {tweet.analysis.botProbability > 0.7 && (
            <div title="High bot probability">
              <Bot className="w-5 h-5 text-red-500" />
            </div>
          )}
          {tweet.analysis.credibilityScore < 0.5 && (
            <div title="Low credibility">
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
            </div>
          )}
          <button
            onClick={() => setShowAnalysis(!showAnalysis)}
            className="p-1 hover:bg-surface rounded transition-colors"
            title="Show analysis"
          >
            <Shield className="w-4 h-4 text-text-secondary" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="mb-4">
        <p className="text-body text-text-primary leading-relaxed">
          {tweet.content}
        </p>
      </div>

      {/* Analysis Panel */}
      {showAnalysis && (
        <div className="mb-4 p-4 bg-surface rounded-lg space-y-3 animate-slide-up">
          <h5 className="font-semibold text-text-primary">AI Analysis</h5>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="space-y-1">
              <span className="text-text-secondary">Credibility</span>
              <div className={`font-semibold ${getCredibilityColor(tweet.analysis.credibilityScore)}`}>
                {Math.round(tweet.analysis.credibilityScore * 100)}%
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-text-secondary">Sentiment</span>
              <div className={`font-semibold ${getSentimentColor(tweet.analysis.sentimentScore)}`}>
                {tweet.analysis.sentimentScore >= 0.6 ? 'Positive' : 
                 tweet.analysis.sentimentScore >= 0.4 ? 'Neutral' : 'Negative'}
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-text-secondary">Bot Risk</span>
              <div className={`font-semibold ${
                tweet.analysis.botProbability > 0.7 ? 'text-red-500' : 
                tweet.analysis.botProbability > 0.3 ? 'text-yellow-500' : 'text-green-500'
              }`}>
                {Math.round(tweet.analysis.botProbability * 100)}%
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Engagement */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <button className="flex items-center space-x-2 text-text-secondary hover:text-red-500 transition-colors">
            <Heart className="w-5 h-5" />
            <span className="text-sm">{formatNumber(tweet.engagement.likes)}</span>
          </button>
          <button className="flex items-center space-x-2 text-text-secondary hover:text-green-500 transition-colors">
            <Repeat2 className="w-5 h-5" />
            <span className="text-sm">{formatNumber(tweet.engagement.retweets)}</span>
          </button>
          <button className="flex items-center space-x-2 text-text-secondary hover:text-primary transition-colors">
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm">{formatNumber(tweet.engagement.replies)}</span>
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleBlock}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              isBlocked 
                ? 'bg-green-500/20 text-green-500 hover:bg-green-500/30' 
                : 'bg-red-500/20 text-red-500 hover:bg-red-500/30'
            }`}
          >
            {isBlocked ? 'Unblock' : 'Block'}
          </button>
          <button className="p-2 hover:bg-surface rounded transition-colors">
            <ExternalLink className="w-4 h-4 text-text-secondary" />
          </button>
        </div>
      </div>
    </div>
  );
}
