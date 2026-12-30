"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { Website } from "@/components/website/Website";
import { MobileWebsite } from "@/components/mobile-website/MobileWebsite";
import { useAccessibility } from "@/components/accessibility/AccessibilityProvider";
import { useLanguage } from "./LanguageProvider";

type Variant = "desktop" | "mobile";

// Граница между мобильной и компьютерной композицией
const DESKTOP_MIN = 1024;

export function SiteRoot({ initialVariant }: { initialVariant: Variant }) {
  const [variant, setVariant] = useState<Variant>(initialVariant);
  const { t } = useLanguage();
  const { settings, scale } = useAccessibility();

  // С увеличенным текстом компьютерной композиции нужно больше места
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${DESKTOP_MIN * scale - 0.02}px)`);
    const sync = () => setVariant(mq.matches ? "mobile" : "desktop");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [scale]);

  return (
    <MotionConfig reducedMotion={settings.enabled ? "always" : "user"}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:font-bold focus:text-milk"
      >
        {t.ui.skipToContent}
      </a>
      {variant === "mobile" ? <MobileWebsite /> : <Website />}
    </MotionConfig>
  );
}
