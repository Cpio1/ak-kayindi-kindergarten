// Настройки версии для слабовидящих. Хранятся в cookie, чтобы сервер сразу
// отдавал страницу в нужном виде: без мигания и расхождений при гидратации.

export const fontScales = { md: 1, lg: 1.5, xl: 2 } as const;
export const schemes = ["bw", "wb", "blue", "yellow"] as const;
export const spacings = ["normal", "md", "lg"] as const;

export type FontSize = keyof typeof fontScales;
export type Scheme = (typeof schemes)[number];
export type Spacing = (typeof spacings)[number];

export type A11ySettings = {
  enabled: boolean;
  /** Панель развёрнута; режим продолжает работать и со свёрнутой */
  open: boolean;
  font: FontSize;
  scheme: Scheme;
  images: boolean;
  spacing: Spacing;
};

export const a11yCookie = "akkayin-a11y";

export const defaultA11y: A11ySettings = {
  enabled: false,
  open: false,
  font: "md",
  scheme: "bw",
  images: true,
  spacing: "normal",
};

export const fontSizes = Object.keys(fontScales) as FontSize[];

// Формат: open.font.scheme.images.spacing, например "1.lg.bw.1.normal"
export function serializeA11y(s: A11ySettings) {
  return [s.open ? 1 : 0, s.font, s.scheme, s.images ? 1 : 0, s.spacing].join(".");
}

export function parseA11y(value: string | undefined): A11ySettings {
  if (!value) return defaultA11y;
  const [open, font, scheme, images, spacing] = value.split(".");
  const pick = <T extends string>(list: readonly T[], v: string, fallback: T) => list.find((x) => x === v) ?? fallback;
  return {
    enabled: true,
    open: open === "1",
    font: pick(fontSizes, font, defaultA11y.font),
    scheme: pick(schemes, scheme, defaultA11y.scheme),
    images: images !== "0",
    spacing: pick(spacings, spacing, defaultA11y.spacing),
  };
}

/** Атрибуты <html>, на которые опирается app/accessibility.css */
export function a11yAttributes(s: A11ySettings): Record<string, string> {
  if (!s.enabled) return {};
  return {
    "data-a11y": "on",
    "data-a11y-font": s.font,
    "data-a11y-scheme": s.scheme,
    "data-a11y-images": s.images ? "on" : "off",
    "data-a11y-spacing": s.spacing,
  };
}

export const a11yAttributeNames = Object.keys(a11yAttributes({ ...defaultA11y, enabled: true }));
