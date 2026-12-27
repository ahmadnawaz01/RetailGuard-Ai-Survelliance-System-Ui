import { createContext, useContext } from 'react';

/**
 * True inside Artboard Gallery (Figma export) frames.
 * Animations settle to their final state immediately so captures never freeze blank or at 0.
 */
export const StaticModeContext = createContext<boolean>(false);

export function useStaticMode(): boolean {
  return useContext(StaticModeContext);
}
