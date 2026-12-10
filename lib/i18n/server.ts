import "server-only";
import { cookies, headers } from "next/headers";
import { notFound } from "next/navigation";
import { isLocale, LOCALE_COOKIE, locales, pickLocale, type Locale } from "./config";
import en, { type Dictionary } from "./dictionaries/en";
import fr from "./dictionaries/fr";
import de from "./dictionaries/de";
import nl from "./dictionaries/nl";
import es from "./dictionaries/es";
import it from "./dictionaries/it";

const dictionaries = { en, fr, de, nl, es, it };

export { LOCALE_COOKIE };

// for API routes: pages get their language from the URL (see proxy.ts)
export async function getLocale(): Promise<Locale> {
  return pickLocale((await cookies()).get(LOCALE_COOKIE)?.value, (await headers()).get("accept-language"));
}

export async function getDictionary(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return { locale, t: dictionaries[locale] };
}

export function dictionaryFor(locale: Locale) {
  return dictionaries[locale];
}

export function topicLabel(t: Dictionary, topic: { code: string; label: string }) {
  return (t.topics as Record<string, string>)[topic.code] ?? topic.label;
}

export { locales };
