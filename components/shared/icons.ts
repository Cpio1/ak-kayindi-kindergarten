import {
  AlarmClock,
  Bird,
  BookOpenText,
  Bus,
  Calculator,
  Cherry,
  Clock,
  Cookie,
  Flower2,
  Footprints,
  Gem,
  GraduationCap,
  Hand,
  HeartHandshake,
  HeartPulse,
  House,
  ListChecks,
  MessageCircle,
  MessagesSquare,
  Moon,
  Palette,
  Pill,
  Puzzle,
  Scissors,
  Shapes,
  ShieldCheck,
  Shirt,
  Smartphone,
  Sprout,
  TreeDeciduous,
  Utensils,
} from "lucide-react";

// Иконки для позиций из словаря — централизованно, чтобы обе версии совпадали
export const directionIcons = {
  literacy: BookOpenText,
  math: Calculator,
  speech: MessageCircle,
  creativity: Palette,
  motor: Hand,
  play: Shapes,
} as const;

export const valueIcons = {
  safety: ShieldCheck,
  care: HeartHandshake,
  growth: Sprout,
  school: GraduationCap,
} as const;

export const groupIcons = {
  bird: Bird,
  cherry: Cherry,
  flower: Flower2,
} as const;

export const infoIcons = {
  nutrition: Utensils,
  schedule: Clock,
  transport: Bus,
} as const;

export type DirectionKey = keyof typeof directionIcons;
export type ValueKey = keyof typeof valueIcons;
export const directionKeys = Object.keys(directionIcons) as DirectionKey[];
export const valueKeys = Object.keys(valueIcons) as ValueKey[];

// Раздел «Ата-аналарға / Родителям»
export const parentsTabIcons = {
  adaptation: HeartHandshake,
  home: House,
  rules: ListChecks,
} as const;

export const paceIcons = {
  quick: Flower2,
  gradual: Sprout,
  long: TreeDeciduous,
} as const;

export const topicKeys = ["prepare", "firstDays", "goodbye", "support", "avoid", "routine"] as const;

export const homeIcons = {
  valuables: Gem,
  small: Puzzle,
  sharp: Scissors,
  medicine: Pill,
  gadgets: Smartphone,
  food: Cookie,
} as const;

export const ruleIcons = {
  arrive: AlarmClock,
  sleep: Moon,
  clothes: Shirt,
  health: HeartPulse,
  contact: MessagesSquare,
  pickup: Footprints,
} as const;

export type ParentsTab = keyof typeof parentsTabIcons;
export type PaceKey = keyof typeof paceIcons;
export const parentsTabKeys = Object.keys(parentsTabIcons) as ParentsTab[];
export const paceKeys = Object.keys(paceIcons) as PaceKey[];
export const homeKeys = Object.keys(homeIcons) as (keyof typeof homeIcons)[];
export const ruleKeys = Object.keys(ruleIcons) as (keyof typeof ruleIcons)[];
