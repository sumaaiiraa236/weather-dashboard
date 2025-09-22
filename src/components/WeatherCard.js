import React from 'react';
import { MapPin, Droplets, Wind, Gauge, Eye, Sunrise, Sunset } from 'lucide-react';
import { getWeatherIcon, formatTime, convertTemp } from '../utils/helpers';
import { getWeatherEmoji } from '../utils/helpers';
const WeatherCard = ({ weather, unit, darkMode }) => {
  if (!weather) return null;

  return (
    <div className="bg-white bg-opacity-95 backdrop-blur-md rounded-3xl shadow-2xl p-8 mb-8 border border-white border-opacity-30 relative overflow-hidden">
       <div className="bg-white bg-opacity-95 backdrop-blur-md rounded-3xl shadow-2xl p-8 mb-8 border border-white border-opacity-30 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-4 right-4 text-3xl opacity-20 animate-spin-slow">⭐</div>
            <div className="absolute bottom-4 left-4 text-2xl opacity-20 animate-bounce">🌟</div>
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <MapPin className="w-6 h-6 text-purple-600" />
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                    {weather.name} 
                    <span className="text-2xl">{getWeatherEmoji(weather.weather[0].main)}</span>
                  </h2>
                  <p className="text-gray-600 font-medium">{weather.sys?.country}</p>
                </div>
              </div>
              <div className="text-right text-gray-500">
                <div className="text-sm font-medium">{new Date().toLocaleDateString()}</div>
                <div className="text-xs">{new Date().toLocaleTimeString()}</div>
              </div>
            </div>

            
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"></div>
    </div>);
};

export default WeatherCard;