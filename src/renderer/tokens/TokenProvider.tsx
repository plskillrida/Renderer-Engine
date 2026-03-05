// TokenProvider — React context for design tokens
// Provides token set to the entire renderer tree, with support for theming/overrides

import { createContext, useContext, useMemo } from "react";
import type { DesignTokens } from "../types";
import { defaultTokens } from "./defaultTokens";

/**
 * Context that carries the active DesignTokens through the component tree.
 */
const TokenContext = createContext<DesignTokens>(defaultTokens);

interface TokenProviderProps {
  /** Custom tokens to use. If not provided, defaults are used. */
  tokens?: DesignTokens;
  /** Partial overrides merged on top of the base tokens (e.g., dark mode). */
  overrides?: Partial<DesignTokens>;
  children: React.ReactNode;
}

/**
 * Deep-merge two DesignTokens objects. Overrides win over base values.
 */
function mergeTokens(
  base: DesignTokens,
  overrides: Partial<DesignTokens>
): DesignTokens {
  return {
    colors: { ...base.colors, ...overrides.colors },
    typography: {
      fontFamily:
        overrides.typography?.fontFamily ?? base.typography.fontFamily,
      fontSize: {
        ...base.typography.fontSize,
        ...overrides.typography?.fontSize,
      },
      fontWeight: {
        ...base.typography.fontWeight,
        ...overrides.typography?.fontWeight,
      },
      lineHeight: {
        ...base.typography.lineHeight,
        ...overrides.typography?.lineHeight,
      },
    },
    spacing: { ...base.spacing, ...overrides.spacing },
    borderRadius: { ...base.borderRadius, ...overrides.borderRadius },
    shadows: { ...base.shadows, ...overrides.shadows },
  };
}

/**
 * TokenProvider — wraps the renderer tree to provide design tokens.
 *
 * Usage:
 *   <TokenProvider tokens={customTokens}>
 *     <SchemaRenderer schema={...} />
 *   </TokenProvider>
 *
 *   <TokenProvider overrides={{ colors: { primary: "#FF0000" } }}>
 *     <SchemaRenderer schema={...} />
 *   </TokenProvider>
 */
export function TokenProvider({
  tokens,
  overrides,
  children,
}: TokenProviderProps) {
  const resolvedTokens = useMemo(() => {
    const base = tokens ?? defaultTokens;
    if (!overrides) return base;
    return mergeTokens(base, overrides);
  }, [tokens, overrides]);

  return (
    <TokenContext.Provider value={resolvedTokens}>
      {children}
    </TokenContext.Provider>
  );
}

/**
 * Hook to access the current design tokens from context.
 */
export function useTokens(): DesignTokens {
  return useContext(TokenContext);
}
