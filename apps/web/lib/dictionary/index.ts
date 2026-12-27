import type { Locale } from "@hlj/content";
import { en } from "./en";
import { pt, type Dictionary } from "./pt";

export type { Dictionary };
export const dictionaries: Record<Locale, Dictionary> = { pt, en };
export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
