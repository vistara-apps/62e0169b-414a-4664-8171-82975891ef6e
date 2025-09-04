'use client';

import { useState, useEffect } from 'react';
import { TweetCard } from './TweetCard';
import { RefreshCw, Filter, Search } from 'lucide-react';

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

interface TweetFeedProps {
  userPreferences: {
    sentimentFilter: number;
    credibilityThreshold: number;
    blockedSources: string[];
    preferredSources: string[];
  };
}

export function TweetFeed({ userPreferences }: TweetFeedProps) {
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterMode, setFilterMode] = useState<'all' | 'filtered' | 'blocked'>('filtered');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Simulate loading tweets with AI analysis
    setTimeout(() => {
      const mockTweets: Tweet[] = [
        {
          id: '1',
          author: {
            handle: '@elonmusk',
            name: 'Elon Musk',
            verified: true,
            avatar: '/api/placeholder/32/32'
          },
          content: 'Just had a great meeting about the future of sustainable energy. Exciting developments coming soon! 🚀',
          timestamp: '2h',
          engagement: { likes: 12400, retweets: 3200, replies: 890 },
          analysis: {
            credibilityScore: 0.92,
            sentimentScore: 0.8,
            botProbability: 0.05,
            filtered: false
          }
        },
        {
          id: '2',
          author: {
            handle: '@naval',
            name: 'Naval',
            verified: true,
            avatar: '/api/placeholder/32/32'
          },
          content: 'The best entrepreneurs are obsessed with solving problems, not making money. Money is just a byproduct.',
          timestamp: '4h',
          engagement: { likes: 8900, retweets: 2100, replies: 450 },
          analysis: {
            credibilityScore: 0.88,
            sentimentScore: 0.6,
            botProbability: 0.02,
            filtered: false
          }
        },
        {
          id: '3',
          author: {
            handle: '@spam_account',
            name: 'Get Rich Quick',
            verified: false,
            avatar: '/api/placeholder/32/32'
          },
          content: '🚨 URGENT: Make $5000 in 24 hours with this ONE SIMPLE TRICK! Click link in bio NOW! 💰💰💰',
          timestamp: '1h',
          engagement: { likes: 12, retweets: 3, replies: 1 },
          analysis: {
            credibilityScore: 0.15,
            sentimentScore: 0.9,
            botProbability: 0.85,
            filtered: true
          }
        },
        {
          id: '4',
          author: {
            handle: '@paulg',
            name: 'Paul Graham',
            verified: true,
            avatar: '/api/placeholder/32/32'
          },
          content: 'The most successful startups often start as side projects. The lack of pressure allows for more creativity.',
          timestamp: '6h',
          engagement: { likes: 5600, retweets: 1200, replies: 234 },
          analysis: {
            credibilityScore: 0.91,
            sentimentScore: 0.7,
            botProbability: 0.01,
            filtered: false
          }
        }
      ];
      
      setTweets(mockTweets);
      setLoading(false);
    }, 1500);
  }, [userPreferences]);

  const filteredTweets = tweets.filter(tweet => {
    // Apply user preferences filtering
    if (filterMode === 'filtered') {
      return !tweet.analysis.filtered && 
             tweet.analysis.credibilityScore >= userPreferences.credibilityThreshold;
    } else if (filterMode === 'blocked') {
      return tweet.analysis.filtered || 
             tweet.analysis.credibilityScore < userPreferences.credibilityThreshold;
    }
    return true;
  }).filter(tweet => {
    // Apply search filter
    if (searchQuery) {
      return tweet.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
             tweet.author.handle.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-display">Curated Feed</h1>
          <p className="text-body text-text-secondary">
            Your personalized Twitter feed with AI-powered filtering
          </p>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="btn-primary flex items-center space-x-2"
          disabled={loading}
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Controls */}
      <div className="card p-4 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search tweets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-surface border border-surface rounded-lg focus:outline-none focus:border-primary transition-colors text-text-primary placeholder-text-secondary"
            />
          </div>

          {/* Filter Mode */}
          <div className="flex space-x-2">
            {[
              { id: 'filtered', label: 'Filtered', color: 'bg-primary' },
              { id: 'all', label: 'All', color: 'bg-surface' },
              { id: 'blocked', label: 'Blocked', color: 'bg-red-500' },
            ].map((mode) => (
              <button
                key={mode.id}
                onClick={() => setFilterMode(mode.id as any)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  filterMode === mode.id 
                    ? `${mode.color} text-white` 
                    : 'bg-surface text-text-secondary hover:bg-surface hover:text-text-primary'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-text-secondary">
          <span>
            Showing {filteredTweets.length} of {tweets.length} tweets
          </span>
          <span>
            {tweets.filter(t => t.analysis.filtered).length} blocked by filters
          </span>
        </div>
      </div>

      {/* Feed */}
      <div className="space-y-4">
        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="card p-6 animate-pulse">
                <div className="flex space-x-3">
                  <div className="w-12 h-12 bg-surface rounded-full"></div>
                  <div className="flex-1 space-y-3">
                    <div className="h-4 bg-surface rounded w-1/4"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-surface rounded"></div>
                      <div className="h-4 bg-surface rounded w-3/4"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredTweets.length > 0 ? (
          filteredTweets.map((tweet) => (
            <TweetCard 
              key={tweet.id} 
              tweet={tweet} 
              variant={tweet.analysis.filtered ? 'filtered' : 'original'}
            />
          ))
        ) : (
          <div className="card p-12 text-center">
            <Filter className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-headline mb-2">No tweets found</h3>
            <p className="text-body text-text-secondary">
              Try adjusting your filters or search query
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
