"use client";

import { Info } from "lucide-react";
import { BirchLeaf, Sun, Wave } from "@/components/shared/Decor";
import { useLanguage } from "@/components/shared/LanguageProvider";
import {
  HomeScene,
  LeafTabs,
  PacePicker,
  ParentsPanel,
  parentsTint,
  TopicsAccordion,
  useParentsTabs,
} from "@/components/shared/ParentsParts";
import { Reveal } from "@/components/shared/Reveal";
import { homeIcons, homeKeys, ruleIcons, ruleKeys } from "@/components/shared/icons";
import { sectionIds } from "@/components/shared/sections";

const blobs = ["blob", "blob-soft", "blob-drop"] as const;

export function MobileParents() {
  const { t } = useLanguage();
  const tabs = useParentsTabs();
  const { home, rules } = t.parents;

  return (
    <section id={sectionIds.parents} tabIndex={-1} aria-labelledby="m-parents-title" className="-scroll-mt-6 outline-none">
      <Wave className="block h-7 w-full" fill={parentsTint} />
      <div className="relative overflow-hidden pb-4 pt-2" style={{ background: parentsTint }}>
        <Sun className="pointer-events-none absolute -right-5 -top-1 size-20 opacity-80" />
        <div className="container-mobile relative">
          <Reveal>
            <p className="eyebrow">
              <BirchLeaf className="size-3.5" />
              {t.parents.eyebrow}
            </p>
            <h2 id="m-parents-title" className="mt-1.5 text-[28px] font-semibold leading-tight text-forest">
              {t.parents.title}
            </h2>
            <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{t.parents.lead}</p>
          </Reveal>

          <div className="mt-5">
            <LeafTabs state={tabs} size="mobile" />
          </div>

          <ParentsPanel state={tabs} className="mt-6">
            {tabs.active === "adaptation" && (
              <>
                <PacePicker />
                <div className="mt-5 border-t border-sage-100">
                  <TopicsAccordion />
                </div>
              </>
            )}

            {tabs.active === "home" && (
              <>
                <div className="flex items-center gap-3">
                  <HomeScene className="w-28 shrink-0" />
                  <h3 className="text-[22px] font-semibold leading-tight text-forest">{home.title}</h3>
                </div>
                <ul className="mt-4 space-y-5">
                  {homeKeys.map((key, i) => {
                    const Icon = homeIcons[key];
                    return (
                      <li key={key} className="flex gap-3.5">
                        <span
                          className={`flex size-[52px] shrink-0 items-center justify-center ${blobs[i % 3]} ${
                            i % 3 === 1 ? "bg-forest text-sun" : i % 3 === 2 ? "bg-sage-100 text-forest" : "bg-sun text-ink"
                          }`}
                        >
                          <Icon className="size-6" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[17px] font-bold leading-snug text-ink">{home.items[key].title}</span>
                          <span className="mt-0.5 block text-[16px] leading-snug text-ink-soft">{home.items[key].text}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-5 flex gap-2 text-[15px] leading-snug text-ink-soft">
                  <Info className="mt-0.5 size-4.5 shrink-0 text-forest" aria-hidden="true" />
                  <span className="min-w-0 flex-1">{home.note}</span>
                </p>
              </>
            )}

            {tabs.active === "rules" && (
              <>
                <h3 className="text-[22px] font-semibold leading-tight text-forest">{rules.title}</h3>
                <ol className="relative mt-4 space-y-6">
                  {/* Тропинка вниз от правила к правилу */}
                  <span
                    data-decor
                    aria-hidden="true"
                    className="absolute bottom-10 left-[26px] top-6 border-l-[3px] border-dotted border-sage"
                  />
                  {ruleKeys.map((key, i) => {
                    const Icon = ruleIcons[key];
                    return (
                      <li key={key} className="relative flex gap-4">
                        <span
                          className={`relative flex size-14 shrink-0 items-center justify-center ${blobs[i % 3]} ${
                            i % 2 ? "bg-sun text-ink" : "bg-forest text-milk"
                          }`}
                        >
                          <Icon className="size-6" aria-hidden="true" />
                          <span
                            aria-hidden="true"
                            className="absolute -right-1.5 -top-1 flex size-6 items-center justify-center rounded-full bg-white font-display text-[14px] font-semibold text-forest shadow-soft"
                          >
                            {i + 1}
                          </span>
                        </span>
                        <span className="min-w-0 flex-1 pt-0.5">
                          <span className="block text-[17px] font-bold leading-snug text-ink">{rules.items[key].title}</span>
                          <span className="mt-0.5 block text-[16px] leading-snug text-ink-soft">{rules.items[key].text}</span>
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </>
            )}
          </ParentsPanel>
        </div>
      </div>
      <Wave className="block h-7 w-full" fill={parentsTint} flip />
    </section>
  );
}
