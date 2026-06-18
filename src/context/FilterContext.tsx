'use client';

import React, { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react';
import { AccessoryCategory } from '@/types/product';

// Define explicit string literal macro for the global clear state
export type FilterCategorySelection = AccessoryCategory | 'All';

interface FilterContextState {
  selectedCategory: FilterCategorySelection;
  selectedModel: string;
  searchQuery: string;
}

interface FilterContextActions {
  setSelectedCategory: (category: FilterCategorySelection) => void;
  setSelectedModel: (model: string) => void;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;
}

type FilterContextType = FilterContextState & FilterContextActions;

// Semantic baseline allocation for structural reset loops
const INITIAL_STATE: FilterContextState = {
  selectedCategory: 'All',
  selectedModel: '',
  searchQuery: '',
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

interface FilterProviderProps {
  children: ReactNode;
}

/**
 * Global State Engine sync block handling deep inventory filtering loops across the catalog workspace.
 */
export function FilterProvider({ children }: FilterProviderProps) {
  const [state, setState] = useState<FilterContextState>(INITIAL_STATE);

  // Memoized functional state updating mutations to preserve component tree reference structures
  const setSelectedCategory = useCallback((category: FilterCategorySelection) => {
    setState((prev) => ({ ...prev, selectedCategory: category }));
  }, []);

  const setSelectedModel = useCallback((model: string) => {
    setState((prev) => ({ ...prev, selectedModel: model }));
  }, []);

  const setSearchQuery = useCallback((query: string) => {
    setState((prev) => ({ ...prev, searchQuery: query }));
  }, []);

  const resetFilters = useCallback(() => {
    setState(INITIAL_STATE);
  }, []);

  // Structural runtime tracking matrix grouping to shield consumers against unnecessary component recalculations
  const contextValue = useMemo<FilterContextType>(() => ({
    ...state,
    setSelectedCategory,
    setSelectedModel,
    setSearchQuery,
    resetFilters,
  }), [state, setSelectedCategory, setSelectedModel, setSearchQuery, resetFilters]);

  return (
    <FilterContext.Provider value={contextValue}>
      {children}
    </FilterContext.Provider>
  );
}

/**
 * Access hook providing strongly-typed state access loops down to layout children trees.
 */
export function useFilters(): FilterContextType {
  const context = useContext(FilterContext);
  
  if (process.env.NODE_ENV !== 'production' && !context) {
    throw new Error(
      '[Rehman Studio Framework Exception]: useFilters execution node context is unallocated. Ensure context consumers reside nested deep inside an active <FilterProvider /> layout framework structure block.'
    );
  }
  
  return context!;
}