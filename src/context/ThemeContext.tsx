'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';

export type ThemeVariant = 'light' | 'dark';

interface ThemeContextType {
  theme: ThemeVariant;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
}

/**
 * High-Fidelity display management engine tracking systemic color schema attributes.
 * Works symmetrically with structural Tailwind dark variant configurations.
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  // Initialize from a strict default node structure to guarantee client/server structural hydration parity
  const [theme, setTheme] = useState<ThemeVariant>('dark');

  // Sync execution tracking loop across local client caching states
  useEffect(() => {
    const cachedPreference = localStorage.getItem('rm-theme') as ThemeVariant | null;
    
    if (cachedPreference === 'light' || cachedPreference === 'dark') {
      setTheme(cachedPreference);
      document.documentElement.classList.toggle('dark', cachedPreference === 'dark');
    } else {
      // Systemic hardware tier fallback if cache registers empty metrics
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const fallbackTheme = systemPrefersDark ? 'dark' : 'light';
      
      setTheme(fallbackTheme);
      document.documentElement.classList.toggle('dark', fallbackTheme === 'dark');
    }
  }, []);

  // Atomic state transaction block with strict hardware execution safety paths
  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => {
      const targetTheme: ThemeVariant = prevTheme === 'light' ? 'dark' : 'light';
      
      localStorage.setItem('rm-theme', targetTheme);
      
      // Atomic DOM injection wrapper pipeline
      if (targetTheme === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.style.colorScheme = 'dark';
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.style.colorScheme = 'light';
      }
      
      return targetTheme;
    });
  }, []);

  // Structural cache rendering allocation layer to protect down-tree sub-nodes
  const evaluationContextValue = useMemo<ThemeContextType>(() => ({
    theme,
    toggleTheme,
  }), [theme, toggleTheme]);

  return (
    <ThemeContext.Provider value={evaluationContextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Access hook providing safe runtime resolution down to active display layout nodes.
 */
export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  
  if (process.env.NODE_ENV !== 'production' && !context) {
    throw new Error(
      '[Rehman Studio Framework Exception]: useTheme initialized without root binding context mapping. Verify target context layer descends directly below an active <ThemeProvider /> layout block.'
    );
  }
  
  return context!;
}