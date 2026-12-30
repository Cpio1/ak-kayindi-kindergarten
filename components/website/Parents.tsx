"use client";

import { Info } from "lucide-react";
import { BirchLeaf, Cloud, Sun, Wave } from "@/components/shared/Decor";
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

export function Parents() {
  const { t } = useLanguage();
  const tabs = useParentsTabs();

  return (
    <section id={sectionIds.parents} aria-labelledby="parents-title" className="relative -scroll-mt-10">
      <Wave className="block h-10 w-full" fill={parentsTint} />
      <div className="relative overflow-hidden pb-6 pt-2" style={{ background: parentsTint }}>
        <Sun className="pointer-events-none absolute -right-7 top-2 size-28 opacity-80" />
        <Cloud className="pointer-events-none absolute -left-8 bottom-10 w-28 opacity-90" />

        <div className="container-site relative">
          <Reveal className="grid grid-cols-12 items-end gap-8">
            <div className="col-span-5">
              <p className="eyebrow">
                <BirchLeaf className="size-3.5" />
                {t.parents.eyebrow}
              </p>
              <h2 id="parents-title" className="mt-1.5 text-[34px] font-semibold leading-tight text-forest xl:text-[38px]">
                {t.parents.title}
              </h2>
            </div>
            <p className="col-span-6 col-start-7 text-[16.5px] leading-relaxed text-ink-soft">{t.parents.lead}</p>
          </Reveal>

          <Reveal className="mt-6">
            <LeafTabs state={tabs} size="desktop" />
          </Reveal>

          <ParentsPanel state={tabs} className="mt-7 min-h-[410px]">
            {tabs.active === "adaptation" && (
              <div className="grid grid-cols-12 gap-12">
                <div className="col-span-5">
                  <PacePicker />
                </div>
                <div className="col-span-7">
                  <TopicsAccordion />
                </div>
              </div>
            )}
            {tabs.active === "home" && <LeaveHome />}
            {tabs.active === "rules" && <RulesPath />}
          </ParentsPanel>
        </div>
      </div>
      <Wave className="block h-10 w-full" fill={parentsTint} flip />
    </section>
  );
}

function LeaveHome() {
  const { t } = useLanguage();
  const copy = t.parents.home;
  return (
    <div className="grid grid-cols-12 items-center gap-10">
      <div className="col-span-4">
        <HomeScene className="mx-auto w-full max-w-[320px]" />
        <h3 className="mt-3 text-[22px] font-semibold leading-tight text-forest">{copy.title}</h3>
        <p className="mt-2 flex gap-2 text-[15.5px] leading-snug text-ink-soft">
          <Info className="mt-0.5 size-4.5 shrink-0 text-forest" aria-hidden="true" />
          {copy.note}
        </p>
      </div>
      <ul className="col-span-8 grid grid-cols-2 gap-x-10 gap-y-8">
        {homeKeys.map((key, i) => {
          const Icon = homeIcons[key];
          return (
            <li key={key} className={`flex gap-4 ${i % 2 ? "translate-y-4" : ""}`}>
              <span
                className={`flex size-[60px] shrink-0 items-center justify-center ${blobs[i % 3]} ${
                  i % 3 === 1 ? "bg-forest text-sun" : i % 3 === 2 ? "bg-sage-100 text-forest" : "bg-sun text-ink"
                }`}
              >
                <Icon className="size-6.5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[18px] font-bold leading-snug text-ink">{copy.items[key].title}</span>
                <span className="mt-1 block text-[16px] leading-snug text-ink-soft">{copy.items[key].text}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function RulesPath() {
  const { t } = useLanguage();
  const copy = t.parents.rules;
  return (
    <div className="pt-2">
      <h3 className="text-center text-[22px] font-semibold text-forest">{copy.title}</h3>
      <div className="relative mt-7">
        {/* Тропинка проходит через центры всех шести остановок */}
        <svg data-decor viewBox="0 0 1200 136" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 top-0 h-[136px] w-full">
          <path
            d="M0 70C40 50 60 40 100 40S200 96 300 96 400 40 500 40 600 96 700 96 800 40 900 40 1000 96 1100 96c40 0 60-10 100-30"
            fill="none"
            stroke="var(--color-sage)"
            strokeWidth="4"
            strokeDasharray="2 13"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <ol className="relative grid grid-cols-6">
          {ruleKeys.map((key, i) => {
            const Icon = ruleIcons[key];
            return (
              <li key={key} className={`flex flex-col items-center px-2.5 text-center ${i % 2 ? "pt-14" : ""}`}>
                <span
                  className={`relative flex size-20 items-center justify-center ${blobs[i % 3]} ${
                    i % 2 ? "bg-sun text-ink" : "bg-forest text-milk"
                  }`}
                >
                  <Icon className="size-8" aria-hidden="true" />
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full bg-white font-display text-[15px] font-semibold text-forest shadow-soft"
                  >
                    {i + 1}
                  </span>
                </span>
                <span className="mt-3.5 block text-[17px] font-bold leading-snug text-ink">{copy.items[key].title}</span>
                <span className="mt-1.5 block text-[15.5px] leading-snug text-ink-soft">{copy.items[key].text}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
