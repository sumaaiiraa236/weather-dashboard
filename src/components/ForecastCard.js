import React from 'react';
import { Calendar } from 'lucide-react';
import { formatDate, convertTemp, getWeatherIcon } from '../utils/helpers';

const ForecastCard = ({ forecast, getTempUnit, unit, darkMode }) => {
  if (!forecast) return null;

  return (
    <div className="bg-white bg-opacity-95 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-white border-opacity-30 relative overflow-hidden">
      {/* 5-day forecast JSX from artifact */}
    </div>
  );
};

export default ForecastCard;