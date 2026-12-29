export const site = {
    url: "https://masazesara.cz",
    name: "Masáže Sára",
    /** Tells search engines that the Notino listing is the same business. */
    nameOnNotino: "Masáže a Maderoterapie Sára",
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

export const maderotherapyPath = "/maderoterapie";

export const navLinks = [
    { href: maderotherapyPath, label: "Maderoterapie" },
    { href: "/#masaze", label: "Masáže" },
    { href: "/#cenik", label: "Ceník" },
    { href: "/#kontakt", label: "Kontakt" },
] as const;

export const footerLinks = [...navLinks, { href: "/soukromi", label: "Soukromí a cookies" }];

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
    treatments.maderotherapy,
    treatments.lavaStones,
    treatments.wholeBody,
    treatments.neck,
    treatments.chineseHead,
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

/** Non-breaking spaces keep "690 Kč" and "60 min" on one line. */
export const formatPrice = (price: number) => `${price}\u00a0Kč`;
export const formatMinutes = (minutes: number) => `${minutes}\u00a0min`;

/** Czech typography: a one-letter preposition or conjunction never ends a line. */
export const bindShortWords = (text: string) => text.replace(/(?<=^|\s)([ksvzouia]) /gi, "$1\u00a0");
