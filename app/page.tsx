import { cookies, headers } from "next/headers";
import { userAgent } from "next/server";
import { a11yCookie, parseA11y } from "@/components/accessibility/settings";
import { SiteRoot } from "@/components/shared/SiteRoot";

export default async function Page() {
  // Первичный выбор версии по User-Agent: телефоны и планшеты получают мобильную
  // композицию сразу с сервера, дальше SiteRoot уточняет её по ширине окна.
  // При увеличенном тексте она нужна и большинству компьютеров.
  const { device } = userAgent({ headers: await headers() });
  const enlarged = parseA11y((await cookies()).get(a11yCookie)?.value).font !== "md";
  const initialVariant = device.type === "mobile" || device.type === "tablet" || enlarged ? "mobile" : "desktop";

  return <SiteRoot initialVariant={initialVariant} />;
}
