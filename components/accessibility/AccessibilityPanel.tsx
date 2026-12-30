"use client";

import { useEffect, useRef } from "react";
import { Eye, Image as ImageIcon, ImageOff, RotateCcw, X } from "lucide-react";
import { useLanguage } from "@/components/shared/LanguageProvider";
import { useAccessibility } from "./AccessibilityProvider";
import { fontScales, fontSizes, schemes, spacings } from "./settings";

const focusToggle = () => document.querySelector<HTMLElement>("[data-a11y-toggle]")?.focus();

export function AccessibilityPanel() {
  const { t } = useLanguage();
  const { settings, update, reset } = useAccessibility();
  const ref = useRef<HTMLDivElement>(null);
  const visible = settings.enabled && settings.open;

  // Высоты панели и шапки нужны липкой шапке и переходам по якорям
  useEffect(() => {
    if (!settings.enabled) return;
    const root = document.documentElement;
    const sync = () => {
      const panel = ref.current;
      // Шапка меняется вместе с версией (мобильная/компьютерная), поэтому ищем её каждый раз
      const header = document.querySelector<HTMLElement>("header");
      const sticky = panel && getComputedStyle(panel).position === "sticky";
      root.style.setProperty("--a11y-panel-h", `${sticky ? panel.offsetHeight : 0}px`);
      root.style.setProperty("--a11y-header-h", `${header?.getBoundingClientRect().height ?? 0}px`);
    };
    const observer = new ResizeObserver(sync);
    observer.observe(document.body);
    if (ref.current) observer.observe(ref.current);
    window.addEventListener("resize", sync);
    sync();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
      root.style.removeProperty("--a11y-panel-h");
      root.style.removeProperty("--a11y-header-h");
    };
  }, [settings]);

  if (!visible) return null;

  const labels = ["A", "A+", "A++"];

  return (
    <div ref={ref} id="a11y-panel" role="region" aria-label={t.a11y.title} className="a11y-panel">
      <div className="a11y-panel__row">
        <p className="a11y-panel__title">
          <Eye className="size-5 shrink-0" aria-hidden="true" />
          {t.a11y.title}
        </p>

        <div role="group" aria-label={t.a11y.size} className="a11y-panel__group">
          {fontSizes.map((size, i) => (
            <button
              key={size}
              type="button"
              aria-pressed={settings.font === size}
              aria-label={`${labels[i]} ${fontScales[size] * 100}%`}
              onClick={() => update({ font: size })}
            >
              {labels[i]} <small>{fontScales[size] * 100}%</small>
            </button>
          ))}
        </div>

        <div role="group" aria-label={t.a11y.scheme} className="a11y-panel__group">
          {schemes.map((scheme) => (
            <button
              key={scheme}
              type="button"
              aria-pressed={settings.scheme === scheme}
              aria-label={t.a11y.schemes[scheme]}
              title={t.a11y.schemes[scheme]}
              data-swatch={scheme}
              onClick={() => update({ scheme })}
            >
              Аа
            </button>
          ))}
        </div>

        <div role="group" aria-label={t.a11y.spacing} className="a11y-panel__group">
          {spacings.map((spacing) => (
            <button key={spacing} type="button" aria-pressed={settings.spacing === spacing} onClick={() => update({ spacing })}>
              {t.a11y.spacings[spacing]}
            </button>
          ))}
        </div>

        <button type="button" onClick={() => update({ images: !settings.images })}>
          {settings.images ? <ImageIcon className="size-4.5" aria-hidden="true" /> : <ImageOff className="size-4.5" aria-hidden="true" />}
          {t.a11y.images}: {settings.images ? t.a11y.on : t.a11y.off}
        </button>

        <button
          type="button"
          className="a11y-panel__reset"
          onClick={() => {
            reset();
            focusToggle();
          }}
        >
          <RotateCcw className="size-4.5" aria-hidden="true" />
          {t.a11y.reset}
        </button>

        <button
          type="button"
          className="a11y-panel__close"
          aria-label={t.a11y.collapse}
          title={t.a11y.collapse}
          onClick={() => {
            update({ open: false });
            focusToggle();
          }}
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
