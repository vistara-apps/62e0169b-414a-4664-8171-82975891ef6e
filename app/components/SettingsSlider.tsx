'use client';

import { useState } from 'react';

interface SettingsSliderProps {
  label: string;
  description: string;
  value: number;
  onChange: (value: number) => void;
  variant: 'sentiment' | 'sourcePriority';
  min?: number;
  max?: number;
  step?: number;
}

export function SettingsSlider({ 
  label, 
  description, 
  value, 
  onChange, 
  variant,
  min = 0,
  max = 1,
  step = 0.1 
}: SettingsSliderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const getVariantColor = () => {
    switch (variant) {
      case 'sentiment':
        return 'bg-accent';
      case 'sourcePriority':
        return 'bg-primary';
      default:
        return 'bg-primary';
    }
  };

  const getValueLabel = () => {
    if (variant === 'sentiment') {
      if (value < 0.3) return 'Negative';
      if (value < 0.7) return 'Neutral';
      return 'Positive';
    } else {
      return `${Math.round(value * 100)}%`;
    }
  };

  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <label className="text-sm font-medium text-text-primary">
            {label}
          </label>
          <p className="text-xs text-text-secondary">
            {description}
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium text-text-primary">
            {getValueLabel()}
          </div>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="relative">
          <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
            <div 
              className={`h-full ${getVariantColor()} transition-all duration-200 ${isDragging ? 'scale-y-125' : ''}`}
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div 
            className={`absolute top-1/2 transform -translate-y-1/2 w-4 h-4 ${getVariantColor()} rounded-full border-2 border-white shadow-lg cursor-grab ${isDragging ? 'cursor-grabbing scale-125' : ''} transition-all duration-200`}
            style={{ left: `calc(${percentage}% - 8px)` }}
          />
        </div>
        
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>
      
      <div className="flex justify-between text-xs text-text-secondary">
        <span>Low</span>
        <span>High</span>
      </div>
    </div>
  );
}
