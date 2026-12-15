import { createContext, useContext } from 'react';
import type { GridContextValue } from './types';

export const GridContext = createContext<GridContextValue | null>(null);

export function useGridContext() {
  const context = useContext(GridContext);

  if (!context) {
    throw new Error('Grid.Item must be used within Grid.');
  }

  return context;
}
