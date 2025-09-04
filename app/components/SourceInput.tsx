'use client';

import { useState } from 'react';
import { Plus, X, AlertCircle, Check } from 'lucide-react';

interface SourceInputProps {
  sources: string[];
  onUpdate: (sources: string[]) => void;
  variant: 'add' | 'remove';
  placeholder?: string;
}

export function SourceInput({ sources, onUpdate, variant, placeholder = '@username' }: SourceInputProps) {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  const validateHandle = (handle: string) => {
    if (!handle.startsWith('@')) return 'Handle must start with @';
    if (handle.length < 2) return 'Handle too short';
    if (handle.includes(' ')) return 'Handle cannot contain spaces';
    if (sources.includes(handle)) return 'Handle already in list';
    return '';
  };

  const handleAdd = () => {
    const trimmedValue = inputValue.trim();
    const validationError = validateHandle(trimmedValue);
    
    if (validationError) {
      setError(validationError);
      return;
    }

    onUpdate([...sources, trimmedValue]);
    setInputValue('');
    setError('');
  };

  const handleRemove = (handle: string) => {
    onUpdate(sources.filter(s => s !== handle));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  const getVariantStyles = () => {
    return variant === 'add' 
      ? 'border-primary text-primary hover:bg-primary/10'
      : 'border-red-500 text-red-500 hover:bg-red-500/10';
  };

  return (
    <div className="space-y-4">
      {/* Input */}
      <div className="space-y-2">
        <div className="flex space-x-2">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                if (error) setError('');
              }}
              onKeyPress={handleKeyPress}
              placeholder={placeholder}
              className={`w-full px-4 py-3 bg-background border rounded-lg focus:outline-none transition-colors text-text-primary placeholder-text-secondary ${
                error ? 'border-red-500 focus:border-red-500' : 'border-surface focus:border-primary'
              }`}
            />
            {error && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <AlertCircle className="w-5 h-5 text-red-500" />
              </div>
            )}
          </div>
          <button
            onClick={handleAdd}
            disabled={!inputValue.trim() || !!error}
            className={`px-4 py-3 border rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${getVariantStyles()}`}
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
        
        {error && (
          <p className="text-sm text-red-500 flex items-center space-x-1">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </p>
        )}
      </div>

      {/* Source List */}
      {sources.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-text-primary">
              {variant === 'add' ? 'Preferred Sources' : 'Blocked Sources'} ({sources.length})
            </h4>
            {sources.length > 0 && (
              <button
                onClick={() => onUpdate([])}
                className="text-xs text-text-secondary hover:text-text-primary transition-colors"
              >
                Clear all
              </button>
            )}
          </div>
          
          <div className="max-h-48 overflow-y-auto space-y-2">
            {sources.map((source, index) => (
              <div
                key={source}
                className="flex items-center justify-between p-3 bg-background rounded-lg border border-surface group hover:border-surface/80 transition-colors animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    variant === 'add' ? 'bg-primary' : 'bg-red-500'
                  }`} />
                  <span className="text-sm font-medium text-text-primary">
                    {source}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  {variant === 'add' && (
                    <div className="text-xs text-text-secondary bg-surface px-2 py-1 rounded">
                      <Check className="w-3 h-3" />
                    </div>
                  )}
                  <button
                    onClick={() => handleRemove(source)}
                    className="p-1 text-text-secondary hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {sources.length === 0 && (
        <div className="text-center py-8 text-text-secondary">
          <p className="text-sm">
            {variant === 'add' 
              ? 'No preferred sources added yet' 
              : 'No blocked sources yet'
            }
          </p>
        </div>
      )}
    </div>
  );
}
