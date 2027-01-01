import { en } from "./en";
import { ru } from "./ru";
import { uz } from "./uz";
import type { Dict, Lang } from "./types";

export const dictionaries: Record<Lang, Dict> = { en, ru, uz };

export function getDict(lang: Lang): Dict {
  return dictionaries[lang];
}

export function format(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in vars ? String(vars[key]) : `{${key}}`
  );
}

export * from "./types";
