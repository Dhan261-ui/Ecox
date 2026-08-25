import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';
import { seedImpact } from '../data/mockData';

const ImpactContext = createContext(null);

export const ImpactProvider = ({ children }) => {
  const [impactData, setImpactData] = useState(seedImpact);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchImpact = async () => {
      setLoading(true);
      try {
        const res = await api.getImpact();
        if (res.success && res.data) {
          setImpactData(res.data);
        }
      } catch (err) {
        console.error('Impact fetch failed', err);
      } finally {
        setLoading(false);
      }
    };

    fetchImpact();
  }, []);

  return (
    <ImpactContext.Provider value={{
      globalImpact: impactData.global,
      monthlyTrends: impactData.monthlyTrends,
      categoryBreakdown: impactData.categoryBreakdown,
      loading
    }}>
      {children}
    </ImpactContext.Provider>
  );
};

export const useImpact = () => useContext(ImpactContext);
