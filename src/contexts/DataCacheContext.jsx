/* eslint-disable react-refresh/only-export-components */
// contexts/DataCacheContext.jsx
import React, { createContext, useContext, useState, useCallback } from "react";

const DataCacheContext = createContext();

// Cache expiry times (in milliseconds)
const CACHE_DURATIONS = {
  appointments: 2 * 60 * 1000, // 2 minutes
  doctors: 5 * 60 * 1000, // 5 minutes
  biodata: 3 * 60 * 1000, // 3 minutes
};

export const DataCacheProvider = ({ children }) => {
  const [cache, setCache] = useState({
    appointments: { data: null, timestamp: null },
    doctors: { data: null, timestamp: null },
    biodata: { data: null, timestamp: null },
  });

  // Check if cached data is still valid
  const isCacheValid = useCallback(
    (key) => {
      const cached = cache[key];
      if (!cached.data || !cached.timestamp) return false;

      const age = Date.now() - cached.timestamp;
      const maxAge = CACHE_DURATIONS[key] || 60000; // default 1 minute

      const isValid = age < maxAge;
      console.log(`📦 Cache check for ${key}:`, {
        hasData: !!cached.data,
        age: `${Math.round(age / 1000)}s`,
        maxAge: `${Math.round(maxAge / 1000)}s`,
        isValid,
      });

      return isValid;
    },
    [cache],
  );

  // Get cached data if valid
  const getCachedData = useCallback(
    (key) => {
      if (isCacheValid(key)) {
        console.log(`✅ Using cached data for ${key}`);
        return cache[key].data;
      }
      console.log(`⚠️ Cache miss or expired for ${key}`);
      return null;
    },
    [cache, isCacheValid],
  );

  // Set data in cache
  const setCachedData = useCallback((key, data) => {
    console.log(`💾 Caching data for ${key}:`, data);
    setCache((prev) => ({
      ...prev,
      [key]: {
        data,
        timestamp: Date.now(),
      },
    }));
  }, []);

  // Invalidate specific cache
  const invalidateCache = useCallback((key) => {
    console.log(`🗑️ Invalidating cache for ${key}`);
    setCache((prev) => ({
      ...prev,
      [key]: { data: null, timestamp: null },
    }));
  }, []);

  // Clear all cache
  const clearAllCache = useCallback(() => {
    console.log("🗑️ Clearing all cache");
    setCache({
      appointments: { data: null, timestamp: null },
      doctors: { data: null, timestamp: null },
      biodata: { data: null, timestamp: null },
    });
  }, []);

  const value = {
    getCachedData,
    setCachedData,
    invalidateCache,
    clearAllCache,
    isCacheValid,
  };

  return (
    <DataCacheContext.Provider value={value}>
      {children}
    </DataCacheContext.Provider>
  );
};

export const useDataCache = () => {
  const context = useContext(DataCacheContext);
  if (!context) {
    throw new Error("useDataCache must be used within DataCacheProvider");
  }
  return context;
};
