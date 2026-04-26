import React, { createContext, useContext, useState, useEffect } from 'react';

interface TemperatureContextType {
  temperature: number;
  setTemperature: (temp: number) => void;
  getHealthStatus: (temp: number) => {
    label: string;
    color: string;
    bg: string;
    level: 'healthy' | 'caution' | 'abnormal';
  };
}

const TemperatureContext = createContext<TemperatureContextType | undefined>(undefined);

export const TemperatureProvider = ({ children }: any) => {
  const [temperature, setTemperatureValue] = useState(38.8);

  const setTemperature = (temp: number) => {
    setTemperatureValue(parseFloat(temp.toFixed(1)));
  };

  const getHealthStatus = (temp: number) => {
    if (temp >= 38.0 && temp <= 39.5) {
      return { label: 'Healthy', color: '#4CAF50', bg: '#E8F5E9', level: 'healthy' as const };
    } else if (temp >= 39.6 && temp <= 39.9) {
      return { label: 'Caution', color: '#FFC107', bg: '#FFF3E0', level: 'caution' as const };
    } else {
      return { label: 'Abnormal', color: '#ff5252', bg: '#FFEBEE', level: 'abnormal' as const };
    }
  };

  return (
    <TemperatureContext.Provider value={{ temperature, setTemperature, getHealthStatus }}>
      {children}
    </TemperatureContext.Provider>
  );
};

export const useTemperature = () => {
  const context = useContext(TemperatureContext);
  if (context === undefined) {
    throw new Error('useTemperature must be used within a TemperatureProvider');
  }
  return context;
};
