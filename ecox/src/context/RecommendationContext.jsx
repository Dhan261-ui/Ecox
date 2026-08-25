import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';
import { sampleScans } from '../data/mockData';
import { useAuth } from './AuthContext';

const RecommendationContext = createContext(null);

export const RecommendationProvider = ({ children }) => {
  const { user, addSustainabilityPoints } = useAuth();
  const [history, setHistory] = useState(sampleScans);
  const [activeScan, setActiveScan] = useState(sampleScans[0]);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.getRecommendationHistory();
        if (res.success && res.data?.length > 0) {
          setHistory(res.data);
        }
      } catch (e) {
        // use fallback
      }
    };
    fetchHistory();
  }, []);

  const runAnalysis = async (scanPayload) => {
    setIsScanning(true);
    try {
      // Small visual delay for ultra-satisfying AI analysis ray effect
      await new Promise(resolve => setTimeout(resolve, 1200));
      const res = await api.analyzeItem({
        ...scanPayload,
        userId: user ? user._id : 'guest'
      });

      if (res.success && res.data) {
        setActiveScan(res.data);
        setHistory(prev => [res.data, ...prev.filter(h => h.id !== res.data.id && h._id !== res.data._id)]);
        
        // Award user 25 EcoPoints for using AI Item Analyzer
        if (user) {
          addSustainabilityPoints(25, res.data.co2SavedKg ? Number((res.data.co2SavedKg * 0.1).toFixed(1)) : 2.5);
        }
        return res.data;
      }
    } catch (err) {
      console.error('Scan failed', err);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <RecommendationContext.Provider value={{
      history,
      activeScan,
      setActiveScan,
      isScanning,
      runAnalysis
    }}>
      {children}
    </RecommendationContext.Provider>
  );
};

export const useRecommendations = () => useContext(RecommendationContext);
