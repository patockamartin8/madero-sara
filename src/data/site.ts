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
    instagram: { label: "@sarinkamadero", href: "https://www.instagram.com/sarinkamadero/" },
    /** Google Tag Manager container, it holds the Google Analytics tag. */
    tagManager: "GTM-T2X2R7L8",
    /** Copied by hand from Notino, update it there first. */
    rating: { value: "5,0", count: 8 },
} as const;

/** Services with a page of their own. Those with `order` are ordered by phone or e-mail, massages on Notino. */
export const servicePages = {
    maderotherapy: { path: "/maderoterapie", label: "Maderoterapie", order: null },
    haircuts: { path: "/kadernictvi", label: "Kadeřnictví", order: "Objednat stříhání" },
    nails: { path: "/nehty", label: "Nehty", order: "Objednat manikúru" },
} as const;

export const navLinks = [
    { href: servicePages.maderotherapy.path, label: servicePages.maderotherapy.label },
    { href: "/#cenik", label: "Ceník masáží" },
    { href: servicePages.haircuts.path, label: servicePages.haircuts.label },
    { href: "/#kontakt", label: "Kontakt" },
] as const;

/** Nails are only in the footer and on the home page, the main menu stays with the main services. */
export const footerLinks = [
    ...navLinks.slice(0, -1),
    { href: servicePages.nails.path, label: servicePages.nails.label },
    ...navLinks.slice(-1),
    { href: "/soukromi", label: "Soukromí a cookies" },
];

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
        description: "Hodina, při které povolí záda, nohy i ramena.",
    },
    neck: {
        id: "klasicka-sije",
        name: "Klasická masáž šíje",
        minutes: 30,
        price: 300,
        description:
            "Pro ztuhlý krk a ramena, kde se napětí hromadí nejčastěji.",
    },
    chineseHead: {
        id: "cinska-hlava-sije",
        name: "Čínská masáž hlavy a šíje",
        minutes: 30,
        price: 300,
        description:
            "Akupresurní technika pro hlavu, šíji a ramena. Hodí se po náročném dni, když potřebujete vypnout.",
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
        reason: "Obě se věnují krku a ramenům. Čínská masáž přidává hlavu a pracuje s akupresurou.",
    },
    {
        id: "telo",
        label: "Celé tělo",
        treatments: [treatments.wholeBody],
        reason: "Když vás netrápí jen jedno místo. Za hodinu se dostane na záda, nohy i ramena.",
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
        reason: "Nejdelší masáž v nabídce. Klasickou techniku doplňují horké lávové kameny.",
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
            "Starý gel lak nemusíte odstraňovat doma. Řekněte mi o něm při objednání, ať si na něj nechám čas.",
    },
    { name: "Oprava nehtu", price: 50 },
];

/** Non-breaking spaces keep "690 Kč" and "60 min" on one line. */
export const formatPrice = (price: number) => (price === 0 ? "zdarma" : `${price}\u00a0Kč`);
export const formatMinutes = (minutes: number) => `${minutes}\u00a0min`;

/** Czech typography: a one-letter preposition or conjunction never ends a line and "e-mail" never splits. */
export const bindShortWords = (text: string) =>
    text.replace(/(?<=^|\s)([ksvzouia]) /gi, "$1\u00a0").replace(/e-mail/g, "e-\u2060mail");
