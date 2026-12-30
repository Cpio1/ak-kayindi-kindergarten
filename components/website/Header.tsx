"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { AccessibilityToggle } from "@/components/accessibility/AccessibilityToggle";
import { BrandMark } from "@/components/shared/Decor";
import { LanguageSwitch } from "@/components/shared/LanguageSwitch";
import { useLanguage } from "@/components/shared/LanguageProvider";
import { navItems, sectionIds } from "@/components/shared/sections";

export function Header() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled ? "bg-milk/90 shadow-[0_1px_0_rgb(41_53_46/0.08)] backdrop-blur-md" : "bg-milk/60 backdrop-blur-sm"
      }`}
    >
      <div className="container-site site-header__row flex h-16 max-w-[1280px] items-center gap-3 xl:gap-4">
        <a href="#top" className="flex shrink-0 items-center gap-2.5 rounded-xl">
          <BrandMark className="size-10" />
          <span className="leading-none">
            <span className="block font-display text-[21px] font-semibold text-forest">{t.name}</span>
            <span className="mt-1 block text-[12px] font-semibold text-ink-soft">{t.kindergarten}</span>
          </span>
        </a>

        <nav aria-label={t.ui.menu} className="mx-auto">
          <ul className="flex items-center">
            {navItems(t).map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  className="block rounded-full px-2 py-2 text-[14px] font-semibold leading-tight text-ink/85 transition-colors hover:bg-sage-50 hover:text-forest xl:whitespace-nowrap xl:px-3 xl:text-[15px]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitch />
          <AccessibilityToggle className="flex size-11 items-center justify-center rounded-full bg-sage-50 text-forest ring-1 ring-sage-100 transition-colors hover:bg-sage-100" />
          <a href={`#${sectionIds.contacts}`} aria-label={t.ui.contact} className="btn btn-primary min-h-11 px-3.5 text-[15px] xl:px-4">
            <Phone className="size-4" aria-hidden="true" />
            <span className="hidden xl:inline">{t.ui.contact}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
