export const site = {
    url: "https://masazesara.cz",
    name: "Studio Sára",
    /** Earlier names, kept for search engines; Notino still lists the studio under the second one. */
    formerNames: ["Masáže Sára", "Masáže a Maderoterapie Sára"],
    owner: "Sára Patočková",
    phone: { label: "775 442 669", full: "+420 775 442 669", href: "tel:+420775442669" },
    email: { label: "maderosara@seznam.cz", href: "mailto:maderosara@seznam.cz" },
    address: {
        street: "Březinova 869",
        zip: "675 51",
        city: "Jaroměřice nad Rokytnou",
    },
    geo: { lat: 49.099135815644864, lng: 15.886416741714585 },
    notino: "https://www.notino.cz/salony/masaze-a-maderoterapie-sara_1/",
} as const;

/** Services with a page of their own. They are ordered by phone or e-mail, not on Notino. */
export const servicePages = {
    haircuts: { path: "/kadernictvi", label: "Kadeřnictví", order: "Objednat stříhání" },
    nails: { path: "/nehty", label: "Nehty", order: "Objednat manikúru" },
} as const;

export const navLinks = [
    { href: "/#maderoterapie", label: "Maderoterapie" },
    { href: "/#cenik", label: "Ceník masáží" },
    { href: servicePages.haircuts.path, label: servicePages.haircuts.label },
    { href: servicePages.nails.path, label: servicePages.nails.label },
    { href: "/#kontakt", label: "Kontakt" },
] as const;

export type Treatment = {
    id: string;
    name: string;
    minutes: number;
    price: number;
    description: string;
};

export const treatments = {
    wholeBody: {
        id: "klasicka-cele-telo",
        name: "Klasická masáž celého těla",
        minutes: 60,
        price: 690,
        description: "Plošný tlak maséra, kterým se zpracovává celé tělo.",
    },
    neck: {
        id: "klasicka-sije",
        name: "Klasická masáž šíje",
        minutes: 30,
        price: 300,
        description:
            "Stres se nejčastěji hromadí kolem krku a ramen. Masáž může pomoct od ztuhlých svalů i od bolesti hlavy spojené s napětím.",
    },
    chineseHead: {
        id: "cinska-hlava-sije",
        name: "Čínská masáž hlavy a šíje",
        minutes: 30,
        price: 300,
        description:
            "Akupresurní technika zaměřená na uvolnění napětí v oblasti hlavy, šíje a ramen. Pomáhá od stresu a bolestí hlavy.",
    },
    maderotherapy: {
        id: "maderoterapie-cele-telo",
        name: "Kombinovaná maderoterapie celého těla",
        minutes: 60,
        price: 790,
        description:
            "Kombinace klasické a brazilské maderoterapie. Provádí se zvony a válečky a zaměřuje se na projevy celulitidy.",
    },
    lavaStones: {
        id: "lavove-kameny",
        name: "Masáž lávovými kameny",
        minutes: 90,
        price: 890,
        description: "Kombinace klasické masáže a přikládání horkých lávových kamenů.",
    },
} satisfies Record<string, Treatment>;

export const priceList: Treatment[] = [
    treatments.neck,
    treatments.chineseHead,
    treatments.wholeBody,
    treatments.maderotherapy,
    treatments.lavaStones,
];

export const needs: { id: string; label: string; treatments: Treatment[]; reason: string }[] = [
    {
        id: "sije",
        label: "Ztuhlá šíje",
        treatments: [treatments.neck, treatments.chineseHead],
        reason: "Obě uvolňují krk a ramena. Čínská masáž se navíc věnuje hlavě a pracuje s akupresurou.",
    },
    {
        id: "telo",
        label: "Celé tělo",
        treatments: [treatments.wholeBody],
        reason: "Hodina klasické masáže, při které se zpracuje celé tělo.",
    },
    {
        id: "celulitida",
        label: "Celulitida",
        treatments: [treatments.maderotherapy],
        reason: "Masáž dřevěnými zvony a válečky, která se zaměřuje na projevy celulitidy.",
    },
    {
        id: "odpocinek",
        label: "Odpočinek",
        treatments: [treatments.lavaStones],
        reason: "Naše nejdelší masáž. Klasickou techniku doplňují horké lávové kameny.",
    },
];

export const haircuts = [
    { name: "Dámský střih, dlouhé vlasy", price: 220 },
    { name: "Dámský střih, krátké vlasy", price: 190 },
    { name: "Pánský střih", price: 180 },
    { name: "Dětský střih", price: 150 },
] as const;

export const nailCare: { name: string; price: number; summary?: string; description?: string }[] = [
    {
        name: "Kombinovaná přístrojová manikúra",
        price: 350,
        summary: "Úprava nehtů a kůžičky přístrojem i ručními nástroji.",
        description:
            "Kůžička kolem nehtů se upraví jemnou frézkou a dočistí ručními nástroji. Nehty pak vypadají upraveně i bez laku.",
    },
    {
        name: "Manikúra a gel lak",
        price: 450,
        summary: "Manikúra a k ní gel lak vytvrzený pod lampou.",
        description: "Manikúra a k ní gel lak vytvrzený pod lampou.",
    },
    {
        name: "Odstranění materiálu",
        price: 0,
        description:
            "Starý gel lak nemusíte odstraňovat doma. Řekněte nám o něm při objednání, ať na to počítáme s časem.",
    },
    { name: "Oprava nehtu", price: 50 },
];

/** Non-breaking spaces keep "690 Kč" and "60 min" on one line. */
export const formatPrice = (price: number) => (price === 0 ? "zdarma" : `${price}\u00a0Kč`);
export const formatMinutes = (minutes: number) => `${minutes}\u00a0min`;

/** Czech typography: a one-letter preposition or conjunction never ends a line. */
export const bindShortWords = (text: string) => text.replace(/(?<=^|\s)([ksvzouia]) /gi, "$1\u00a0");
