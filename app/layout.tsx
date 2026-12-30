import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Lora, Nunito } from "next/font/google";
import { AccessibilityPanel } from "@/components/accessibility/AccessibilityPanel";
import { AccessibilityProvider } from "@/components/accessibility/AccessibilityProvider";
import { a11yAttributes, a11yCookie, parseA11y } from "@/components/accessibility/settings";
import { LanguageProvider } from "@/components/shared/LanguageProvider";
import { dictionaries, defaultLocale, isLocale, localeCookie } from "@/i18n";
import { kindergarten } from "@/data/kindergarten";
import "./globals.css";

// Оба шрифта поддерживают казахские буквы (подмножество cyrillic-ext)
const nunito = Nunito({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-nunito",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-lora",
  display: "swap",
  style: ["normal", "italic"],
});

async function getLocale() {
  const value = (await cookies()).get(localeCookie)?.value;
  return isLocale(value) ? value : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = dictionaries[await getLocale()];
  return {
    title: t.meta.title,
    description: t.meta.description,
    applicationName: "Ақ-Кайын",
    icons: { icon: "/icon.svg", apple: kindergarten.images.logo.src },
    openGraph: {
      type: "website",
      title: t.meta.title,
      description: t.meta.description,
      locale: "kk_KZ",
      alternateLocale: ["ru_RU"],
      images: [{ url: kindergarten.images.hero.src, width: 1082, height: 1082 }],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#FAF8F1",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const store = await cookies();
  const a11y = parseA11y(store.get(a11yCookie)?.value);
  return (
    <html lang={locale} {...a11yAttributes(a11y)} className={`${nunito.variable} ${lora.variable}`}>
      <body>
        <LanguageProvider initialLocale={locale} hasSavedChoice={isLocale(store.get(localeCookie)?.value)}>
          <AccessibilityProvider initial={a11y}>
            <AccessibilityPanel />
            <div className="site-content">{children}</div>
          </AccessibilityProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
