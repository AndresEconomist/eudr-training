import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ActiveView, AppState } from './appStateTypes';
import {
  clearAppState,
  createInitialAppState,
  loadAppState,
  saveAppState
} from './storage';

interface AppStateContextValue {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  navigate: (view: ActiveView, preferredMode?: 'learn' | 'lab') => void;
  preferredModuleMode: 'learn' | 'lab' | null;
  clearPreferredModuleMode: () => void;
  setLanguage: (lang: 'fr' | 'en' | 'es') => void;
  toggleLanguage: () => void;
  toggleLowBandwidth: () => void;
  unlockModuleDrill: (moduleId: number, makeDueImmediately?: boolean) => void;
  resetAll: () => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preferredModuleMode, setPreferredModuleMode] = useState<'learn' | 'lab' | null>(null);
  const [state, setState] = useState<AppState>(() => {
    const loaded = loadAppState();
    // Parse deep-link ?drillId=...&lang=fr|en
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const lang = params.get('lang');
      const drillId = params.get('drillId');
      if (lang === 'fr' || lang === 'en' || lang === 'es') {
        loaded.preferences.language = lang;
      }
      if (drillId) {
        loaded.preferences.activeView = 'drills';
      }
    }
    return loaded;
  });

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const navigate = (view: ActiveView, preferredMode?: 'learn' | 'lab') => {
    setPreferredModuleMode(preferredMode ?? null);
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, activeView: view }
    }));
  };

  const clearPreferredModuleMode = () => setPreferredModuleMode(null);

  const setLanguage = (lang: 'fr' | 'en' | 'es') => {
    setState((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        language: lang
      }
    }));
  };

  const toggleLanguage = () => {
    setState((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        language:
          prev.preferences.language === 'fr'
            ? 'en'
            : prev.preferences.language === 'en'
              ? 'es'
              : 'fr'
      }
    }));
  };

  const toggleLowBandwidth = () => {
    setState((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        lowBandwidthMode: !prev.preferences.lowBandwidthMode
      }
    }));
  };

  const unlockModuleDrill = (moduleId: number, makeDueImmediately = false) => {
    setState((prev) => {
      const dueTime = makeDueImmediately
        ? new Date(Date.now() - 1000).toISOString()
        : new Date(Date.now() + 24 * 3600 * 1000).toISOString();
      return {
        ...prev,
        tool7: {
          ...prev.tool7,
          drillQueue: prev.tool7.drillQueue.map((item) => {
            if (item.moduleId === moduleId && item.status === 'LOCKED') {
              return {
                ...item,
                status: makeDueImmediately ? 'DUE' : 'SCHEDULED',
                intervalDays: 1,
                nextDueAt: dueTime
              };
            }
            return item;
          })
        }
      };
    });
  };

  const resetAll = () => {
    clearAppState();
    setState(createInitialAppState());
  };

  return (
    <AppStateContext.Provider
      value={{
        state,
        setState,
        navigate,
        preferredModuleMode,
        clearPreferredModuleMode,
        setLanguage,
        toggleLanguage,
        toggleLowBandwidth,
        unlockModuleDrill,
        resetAll
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
