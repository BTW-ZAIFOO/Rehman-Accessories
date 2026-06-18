'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AccessoryCategory } from '@/types/product';

interface FilterContextType {
  selectedCategory: AccessoryCategory | 'All';
  setSelectedCategory: (category: AccessoryCategory | 'All') => void;
  selectedModel: string;
  setSelectedModel: (model: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [selectedCategory, setSelectedCategory] = useState<AccessoryCategory | 'All'>('All');
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedModel('');
    setSearchQuery('');
  };

  return (
    <FilterContext.Provider
      value={{
        selectedCategory,
        setSelectedCategory,
        selectedModel,
        setSelectedModel,
        searchQuery,
        setSearchQuery,
        resetFilters,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilters() {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  return context;
}