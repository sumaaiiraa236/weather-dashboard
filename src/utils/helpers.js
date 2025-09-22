import React from 'react';
import { Sun, Cloud, CloudRain, CloudSnow, Zap } from 'lucide-react';

// Weather icon mapping
export const getWeatherIcon = (weatherMain, size = 'w-12 h-12') => {
  const baseClasses = `${size} drop-shadow-lg transform hover:scale-110 transition-all duration-300`;
  
  switch (weatherMain) {
    case 'Clear':
      return (
        <div className={`${baseClasses} text-yellow-400 animate-pulse`}>
          <Sun className={size} />
        </div>
      );
    case 'Clouds':
      return (
        <div className={`${baseClasses} text-gray-400`}>
          <Cloud className={size} />
        </div>
      );
    case 'Rain':
      return (
        <div className={`${baseClasses} text-blue-400 animate-bounce`}>
          <CloudRain className={size} />
        </div>
      );
    case 'Snow':
      return (
        <div className={`${baseClasses} text-blue-200`}>
          <CloudSnow className={size} />
        </div>
      );
    case 'Thunderstorm':
      return (
        <div className={`${baseClasses} text-purple-400`}>
          <Zap className={size} />
        </div>
      );
    default:
      return (
        <div className={`${baseClasses} text-yellow-400`}>
          <Sun className={size} />
        </div>
      );
  }
};

// Temperature conversion
export const convertTemp = (temp, unit = 'metric') => {
  return unit === 'metric' ? Math.round(temp) : Math.round((temp * 9/5) + 32);
};

// Format date
export const formatDate = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  });
};

// Format time
export const formatTime = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
};

// Get weather emoji
export const getWeatherEmoji = (weatherMain) => {
  switch (weatherMain) {
    case 'Clear': return '☀️';
    case 'Clouds': return '⛅';
    case 'Rain': return '🌧️';
    case 'Snow': return '❄️';
    case 'Thunderstorm': return '⛈️';
    default: return '☀️';
  }
};

// Get temperature unit
export const getTempUnit = (unit) => unit === 'metric' ? '°C' : '°F';