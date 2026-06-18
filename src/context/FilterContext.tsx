"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  ReactNode,
} from "react";
import { AccessoryCategory } from "@/types/product";

export type FilterCategorySelection = AccessoryCategory | "All";

interface FilterState {
  selectedCategory: FilterCategorySelection;
  selectedModel: string;
  searchQuery: string;
}

interface FilterActions {
  setSelectedCategory: (category: FilterCategorySelection) => void;
  setSelectedModel: (model: string) => void;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;
}

type FilterContextType = FilterState & FilterActions;

const INITIAL_STATE: FilterState = {
  selectedCategory: "All",
  selectedModel: "",
  searchQuery: "",
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<FilterState>(INITIAL_STATE);

  const setSelectedCategory = useCallback(
    (category: FilterCategorySelection) => {
      setState((prev) => ({ ...prev, selectedCategory: category }));
    },
    [],
  );

  const setSelectedModel = useCallback((model: string) => {
    setState((prev) => ({ ...prev, selectedModel: model }));
  }, []);

  const setSearchQuery = useCallback((query: string) => {
    setState((prev) => ({ ...prev, searchQuery: query }));
  }, []);

  const resetFilters = useCallback(() => {
    setState(INITIAL_STATE);
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      setSelectedCategory,
      setSelectedModel,
      setSearchQuery,
      resetFilters,
    }),
    [
      state,
      setSelectedCategory,
      setSelectedModel,
      setSearchQuery,
      resetFilters,
    ],
  );

  return (
    <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
  );
}

export function useFilters() {
  const context = useContext(FilterContext);

  if (!context) {
    throw new Error("useFilters must be used within a FilterProvider");
  }

  return context;
}
