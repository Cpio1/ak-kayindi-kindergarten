"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  a11yAttributeNames,
  a11yAttributes,
  a11yCookie,
  defaultA11y,
  fontScales,
  serializeA11y,
  type A11ySettings,
} from "./settings";

type ContextValue = {
  settings: A11ySettings;
  /** Масштаб содержимого: 1, 1.5 или 2 */
  scale: number;
  update: (patch: Partial<A11ySettings>) => void;
  /** Включает режим, а если он уже включён — сворачивает или разворачивает панель */
  togglePanel: () => void;
  reset: () => void;
};

const AccessibilityContext = createContext<ContextValue | null>(null);

export function AccessibilityProvider({ initial, children }: { initial: A11ySettings; children: React.ReactNode }) {
  const [settings, setSettings] = useState(initial);

  useEffect(() => {
    const root = document.documentElement;
    const attributes = a11yAttributes(settings);
    for (const name of a11yAttributeNames) {
      if (name in attributes) root.setAttribute(name, attributes[name]);
      else root.removeAttribute(name);
    }
    document.cookie = settings.enabled
      ? `${a11yCookie}=${serializeA11y(settings)}; path=/; max-age=31536000; samesite=lax`
      : `${a11yCookie}=; path=/; max-age=0; samesite=lax`;
  }, [settings]);

  const update = useCallback((patch: Partial<A11ySettings>) => setSettings((s) => ({ ...s, ...patch })), []);
  const togglePanel = useCallback(
    () => setSettings((s) => (s.enabled ? { ...s, open: !s.open } : { ...defaultA11y, enabled: true, open: true })),
    [],
  );
  const reset = useCallback(() => setSettings(defaultA11y), []);

  const value = useMemo(
    () => ({ settings, scale: settings.enabled ? fontScales[settings.font] : 1, update, togglePanel, reset }),
    [settings, update, togglePanel, reset],
  );

  return <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>;
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error("useAccessibility must be used inside AccessibilityProvider");
  return ctx;
}
