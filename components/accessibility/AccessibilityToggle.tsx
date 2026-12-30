"use client";

import { Eye } from "lucide-react";
import { useLanguage } from "@/components/shared/LanguageProvider";
import { useAccessibility } from "./AccessibilityProvider";

/** Кнопка версии для слабовидящих: иконка в шапке, с подписью — в подвале */
export function AccessibilityToggle({ className = "", withLabel = false }: { className?: string; withLabel?: boolean }) {
  const { t } = useLanguage();
  const { settings, togglePanel } = useAccessibility();

  return (
    <button
      type="button"
      onClick={togglePanel}
      aria-expanded={settings.enabled && settings.open}
      aria-controls="a11y-panel"
      aria-label={withLabel ? undefined : t.a11y.title}
      title={withLabel ? undefined : t.a11y.title}
      data-a11y-toggle={withLabel ? undefined : ""}
      className={className}
    >
      <Eye className="size-5 shrink-0" aria-hidden="true" />
      {withLabel && t.a11y.title}
    </button>
  );
}
