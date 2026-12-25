import ru from "./locales/ru";
import en from "./locales/en";
import zh from "./locales/zh";

export const languages = ["ru", "en", "zh"] as const;
export type Language = (typeof languages)[number];

// Русский словарь задаёт структуру переводов. Если добавить в него поле,
// TypeScript укажет, в каких языковых версиях этого поля ещё нет.
export type Translation = typeof ru;
export const translations = { ru, en, zh } satisfies Record<Language, Translation>;
