"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, X } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import {
  paceIcons,
  paceKeys,
  parentsTabIcons,
  parentsTabKeys,
  topicKeys,
  type PaceKey,
  type ParentsTab,
} from "./icons";

// Интерактивные части раздела «Ата-аналарға / Родителям», общие для обеих версий.
// Композиция — в website/Parents.tsx и mobile-website/MobileParents.tsx.

const ease = [0.22, 1, 0.36, 1] as const;

/** Фон раздела: тёплый оттенок между sun-50 и milk */
export const parentsTint = "color-mix(in srgb, var(--color-sun-50) 55%, var(--color-milk))";

export function useParentsTabs() {
  const [active, setActive] = useState<ParentsTab>("adaptation");
  const baseId = useId();
  return {
    active,
    setActive,
    tabId: (key: ParentsTab) => `${baseId}-tab-${key}`,
    panelId: `${baseId}-panel`,
  };
}

type TabsState = ReturnType<typeof useParentsTabs>;

/** Три «листа» на берёзовой ветке; активный наливается цветом */
export function LeafTabs({ state, size }: { state: TabsState; size: "desktop" | "mobile" }) {
  const { t } = useLanguage();
  const refs = useRef<Partial<Record<ParentsTab, HTMLButtonElement | null>>>({});
  const { active, setActive, tabId, panelId } = state;
  const desktop = size === "desktop";

  const onKeyDown = (e: React.KeyboardEvent) => {
    const i = parentsTabKeys.indexOf(active);
    const last = parentsTabKeys.length - 1;
    const target = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    setActive(parentsTabKeys[target]);
    refs.current[parentsTabKeys[target]]?.focus();
  };

  return (
    <div className="relative">
      <div className="birch-line absolute inset-x-0 top-0" aria-hidden="true" />
      <div
        role="tablist"
        aria-label={t.parents.tabsLabel}
        onKeyDown={onKeyDown}
        className={`relative grid grid-cols-3 ${desktop ? "gap-6 px-8 pt-5" : "gap-2 pt-4"}`}
      >
        {parentsTabKeys.map((key) => {
          const Icon = parentsTabIcons[key];
          const selected = key === active;
          return (
            <button
              key={key}
              ref={(el) => {
                refs.current[key] = el;
              }}
              type="button"
              role="tab"
              id={tabId(key)}
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(key)}
              className={`group relative font-bold leading-tight transition-colors duration-200 ${
                selected ? "text-milk" : "text-forest"
              } ${
                desktop
                  ? "flex min-h-16 items-center justify-center gap-3 rounded-[12px_44px_12px_44px] px-6 py-3 text-[17px]"
                  : "flex min-h-24 flex-col items-center gap-1.5 rounded-[8px_30px_8px_30px] px-1.5 pb-3 pt-3 text-[14px]"
              }`}
            >
              {/* черешок листа */}
              <span
                data-decor
                aria-hidden="true"
                className={`absolute left-1/2 w-[3px] rounded-full bg-bark/70 ${desktop ? "-top-4 h-4" : "-top-3 h-3"}`}
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-[inherit] bg-white ring-1 ring-sage-100 transition-colors duration-200 group-hover:bg-sage-50"
              />
              {selected && (
                <motion.span
                  layoutId={`parents-leaf-${size}`}
                  transition={{ duration: 0.26, ease }}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-[inherit] bg-forest shadow-soft"
                />
              )}
              <Icon className={`relative shrink-0 ${desktop ? "size-6" : "size-5.5"}`} aria-hidden="true" />
              <span className="relative">{t.parents.tabs[key]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Содержимое активной вкладки с короткой сменой */
export function ParentsPanel({ state, className, children }: { state: TabsState; className?: string; children: React.ReactNode }) {
  return (
    <div role="tabpanel" id={state.panelId} aria-labelledby={state.tabId(state.active)} tabIndex={0} className={className}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={state.active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16, ease }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const paceShape: Record<PaceKey, string> = {
  quick: "rounded-[56%_44%_48%_52%/50%_58%_42%_50%]",
  gradual: "rounded-[46%_54%_58%_42%/56%_44%_56%_44%]",
  long: "rounded-[52%_48%_42%_58%/44%_52%_48%_56%]",
};

/** Выбор темпа адаптации: три «капли» и облако с описанием */
export function PacePicker() {
  const { t } = useLanguage();
  const [pace, setPace] = useState<PaceKey>("gradual");
  const copy = t.parents.pace;
  const item = copy.items[pace];

  return (
    <div>
      <h3 className="text-[22px] font-semibold leading-tight text-forest">{copy.title}</h3>
      <div role="group" aria-label={copy.label} className="mt-4 grid grid-cols-3 gap-2">
        {paceKeys.map((key) => {
          const Icon = paceIcons[key];
          const selected = key === pace;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={selected}
              onClick={() => setPace(key)}
              className="group flex flex-col items-center gap-1.5 rounded-[20px] pb-1 text-[15px] font-bold text-forest"
            >
              <span
                className={`flex size-[68px] items-center justify-center transition duration-200 ${paceShape[key]} ${
                  selected ? "bg-forest text-sun" : "bg-white text-forest ring-1 ring-sage-100 group-hover:bg-sage-100"
                }`}
              >
                <Icon className="size-7" aria-hidden="true" />
              </span>
              <span className={selected ? "underline decoration-sun decoration-4 underline-offset-4" : ""}>
                {copy.items[key].title}
              </span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="mt-4 rounded-[36px_28px_44px_14px] bg-white p-5 ring-1 ring-sage-100">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pace}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <p className="font-display text-[19px] font-semibold text-forest">{item.full}</p>
            <p className="mt-1 text-[16px] leading-snug text-ink-soft">{item.text}</p>
            <Tips items={item.tips} className="mt-3" />
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="mt-3 text-[14.5px] leading-snug text-ink-soft">{copy.note}</p>
    </div>
  );
}

function Tips({ items, avoid = false, className = "" }: { items: string[]; avoid?: boolean; className?: string }) {
  const Icon = avoid ? X : Check;
  return (
    <ul className={`space-y-1.5 ${className}`}>
      {items.map((tip) => (
        <li key={tip} className="flex gap-2.5 text-[16px] leading-snug text-ink">
          <Icon className={`mt-0.5 size-4.5 shrink-0 ${avoid ? "text-[#8a6d1d]" : "text-forest"}`} strokeWidth={2.6} aria-hidden="true" />
          <span className="min-w-0 flex-1">{tip}</span>
        </li>
      ))}
    </ul>
  );
}

/** Шесть раскрывающихся тем об адаптации; открыта одна */
export function TopicsAccordion() {
  const { t } = useLanguage();
  const baseId = useId();
  const [open, setOpen] = useState<(typeof topicKeys)[number] | null>("prepare");

  return (
    <div className="divide-y divide-sage-100">
      {topicKeys.map((key) => {
        const expanded = key === open;
        const topic = t.parents.topics[key];
        return (
          <div key={key}>
            <h3 className="font-sans tracking-normal">
              <button
                type="button"
                id={`${baseId}-${key}`}
                aria-expanded={expanded}
                aria-controls={`${baseId}-${key}-text`}
                onClick={() => setOpen(expanded ? null : key)}
                className="flex min-h-13 w-full items-center gap-3 py-2 text-left text-[17px] font-bold leading-snug text-ink transition-colors hover:text-forest"
              >
                <span className="flex-1">{topic.title}</span>
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-[50%_50%_50%_14%] transition duration-200 ${
                    expanded ? "rotate-180 bg-sun text-ink" : "bg-sage-100 text-forest"
                  }`}
                >
                  <ChevronDown className="size-4.5" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  id={`${baseId}-${key}-text`}
                  role="region"
                  aria-labelledby={`${baseId}-${key}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease }}
                  className="overflow-hidden"
                >
                  <Tips items={topic.tips} avoid={key === "avoid"} className="pb-4 pr-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/** Домик под берёзой — иллюстрация к памятке «Что лучше оставить дома» */
export function HomeScene({ className }: { className?: string }) {
  return (
    <svg data-decor viewBox="0 0 300 230" fill="none" aria-hidden="true" className={className}>
      <path d="M22 132C8 78 62 30 128 34c40-28 112-14 132 32 34 28 28 96-8 116-44 26-168 30-206 4-14-10-20-32-24-54Z" fill="#dfe8d9" />
      <circle cx="232" cy="62" r="17" fill="#f3d986" />
      <path d="M30 196c60-16 180-16 244 0" stroke="#a8be9e" strokeWidth="6" strokeLinecap="round" />
      <rect x="92" y="104" width="112" height="90" rx="12" fill="#faf8f1" />
      <path d="M78 112c22-16 46-40 66-58 3-3 7-3 10 0 20 18 44 42 66 58 5 4 2 10-4 10H82c-6 0-9-6-4-10Z" fill="#355846" />
      <path d="M134 194v-34c0-10 6-16 14-16s14 6 14 16v34Z" fill="#a8be9e" />
      <circle cx="157" cy="172" r="2.4" fill="#355846" />
      <rect x="104" y="132" width="20" height="20" rx="6" fill="#f3d986" />
      <rect x="172" y="132" width="20" height="20" rx="6" fill="#f3d986" />
      <path d="M114 132v20M104 142h20M182 132v20M172 142h20" stroke="#faf8f1" strokeWidth="2" />
      <rect x="50" y="102" width="9" height="92" rx="4.5" fill="#fff" stroke="#c9cec4" />
      <path d="M51 120h5M53 140h5M51 162h5M53 178h4" stroke="#3b3f3a" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M55 48c18 12 26 28 24 42-2 12-12 20-24 22-12-2-22-10-24-22-2-14 6-30 24-42Z" fill="#8fae86" />
      <path d="M55 62v44M55 78l-8-6M55 88l9-7" stroke="#faf8f1" strokeOpacity=".6" strokeWidth="2" strokeLinecap="round" />
      {/* рюкзачок у двери */}
      <path d="M224 194v-24c0-12 7-19 17-19s17 7 17 19v24c0 3-2 4-4 4h-26c-2 0-4-1-4-4Z" fill="#f3d986" />
      <path d="M234 152c0-9 14-9 14 0M230 180h22v12h-22z" stroke="#355846" strokeWidth="2.6" strokeLinejoin="round" />
    </svg>
  );
}
