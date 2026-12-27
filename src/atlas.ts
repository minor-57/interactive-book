import { languages, translations, type Language } from "./content";

export interface PageProps {
    lang: Language;
}

// Имена страниц одинаковы для всех языков. Пути используются в печатных QR-кодах.
export const routes = {
    home: "",
    diseases: "diseases",
    osteosarcoma: "diseases/osteosarcoma",
    methods: "methods",
    case001: "cases/001",
    mri: "methods/mri",
    xray: "methods/xray",
    about: "about",
} as const;
export type Page = keyof typeof routes;

export function url(lang: Language, page: Page) {
    const prefix = lang === "ru" ? "/" : "/" + lang + "/";
    const path = routes[page];
    return path ? prefix + path + "/" : prefix;
}

// Все страницы в pages/[...lang] вызывают эту функцию при сборке.
// undefined убирает языковой префикс у русской версии.
export function languagePaths() {
    return languages.map(lang => ({
        params: { lang: lang === "ru" ? undefined : lang },
        props: { lang },
    }));
}


export function atlas(lang: Language) {
    const t = translations[lang];
    const titles = {
        home: t.book.title,
        diseases: t.nav.diseases,
        osteosarcoma: t.diseases.osteosarcoma.title,
        methods: t.nav.methods,
        case001: t.case001.title,
        mri: t.methods.mri,
        xray: t.methods.xray,
        about: t.nav.about,
    } satisfies Record<Page, string>;

    const link = (page: Page) => url(lang, page);
    return { t, titles, link };
}
