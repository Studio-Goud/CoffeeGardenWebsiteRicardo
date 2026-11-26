import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ArrowIcon, PinIcon, SparkIcon } from "@/components/Icons";
import { Squiggle } from "@/components/Illustrations";
import GiftKoopKnop from "@/components/cart/GiftKoopKnop";
import { GIFTS, euro, giftThumb } from "@/lib/products";

/** Productkaart met volledige foto, verhaaltje en prijs. */
interface Product {
  naam: string;
  verhaal: string;
  prijs: string;
  img?: string;
  alt?: string;
  badge?: string;
  /** Id in GIFTS: maakt het product bestelbaar. */
  giftId?: string;
}

const chai: Product[] = [
  {
    naam: "Tiger Spice Chai",
    verhaal:
      "Dé klassieker van David Rio uit San Francisco: zwarte thee met warme specerijen, rijk en romig. Twee schepjes, hete melk erbij, klaar. Een bus is goed voor zo'n 14 koppen.",
    prijs: euro(14.95),
    img: "/cadeaus/chai-tiger.jpg",
    giftId: "chai-tiger",
    alt: "Bus David Rio Tiger Spice Chai",
  },
  {
    naam: "Tortoise Green Tea Chai",
    verhaal:
      "Dezelfde romige chai, maar dan op basis van groene thee. Iets frisser en zachter dan de Tiger Spice, met dezelfde warme kruiden.",
    prijs: euro(14.95),
    img: "/cadeaus/chai-tortoise.jpg",
    giftId: "chai-tortoise",
    alt: "Bus David Rio Tortoise Green Tea Chai",
  },
  {
    naam: "Flamingo Vanilla Chai",
    verhaal:
      "Chai met vanille, zonder cafeïne en zonder toegevoegde suiker. Voor wie 's avonds nog een warme kop wil zonder wakker te liggen.",
    prijs: euro(14.95),
    img: "/cadeaus/chai-flamingo.jpg",
    giftId: "chai-flamingo",
    alt: "Bus David Rio Flamingo Vanilla Chai",
    badge: "Decaf",
  },
];

const delfts: Product[] = [
  {
    naam: "Vaas",
    verhaal:
      "Een klassieke Delfts blauwe vaas met molen en bloemmotief, netjes in geschenkverpakking. Hét cadeau om mee naar het buitenland te nemen, of gewoon voor je eigen vensterbank.",
    prijs: `klein ${euro(12.95)} · groot ${euro(17.95)}`,
    img: "/cadeaus/delfts-vaas.jpg",
    giftId: "delfts-vaas",
    alt: "Delfts blauwe vaas in geschenkverpakking",
  },
  {
    naam: "Mok met gouden oor",
    verhaal:
      "Delfts blauw bloemmotief met een gouden oor en randje. Je ochtendkoffie smaakt er meteen een beetje feestelijker uit.",
    prijs: `klein ${euro(6.95)} · groot ${euro(10.95)}`,
    img: "/cadeaus/delfts-mok.jpg",
    giftId: "delfts-mok",
    alt: "Delfts blauwe mok met gouden oor in geschenkdoos",
  },
  {
    naam: "Kom",
    verhaal:
      "Met geschulpte rand en rijk bloemdecor. Voor de yoghurt met granola, het snoepgoed of gewoon mooi op tafel.",
    prijs: euro(10.95),
    img: "/cadeaus/delfts-kom.jpg",
    giftId: "delfts-kom",
    alt: "Delfts blauwe kom met geschulpte rand",
  },
  {
    naam: "Peper- & zoutstel",
    verhaal:
      "Twee kleine strooiers vol Hollands blauw. Klein cadeau, groot effect op de eettafel.",
    prijs: euro(11.95),
    img: "/cadeaus/delfts-peper-zout.jpg",
    giftId: "delfts-peper-zout",
    alt: "Delfts blauw peper- en zoutstel in doosje",
  },
];

const tulpen: Product[] = [
  {
    naam: "Mok met gouden oor",
    verhaal:
      "Botanische tulpen naar oude Hollandse prenten, afgemaakt met een goudkleurig oor. In een al even mooie geschenkdoos.",
    prijs: `klein ${euro(6.95)} · groot ${euro(10.95)}`,
    img: "/cadeaus/tulpen-mok.jpg",
    giftId: "tulpen-mok",
    alt: "Tulpenmok met gouden oor in geschenkdoos",
  },
  {
    naam: "Shotglaasje",
    verhaal:
      "Een klein glaasje met gouden rand en tulpenprint. Voor het borreltje, of stiekem als espressokopje.",
    prijs: euro(3.95),
    img: "/cadeaus/tulpen-shotglas.jpg",
    giftId: "tulpen-shotglas",
    alt: "Shotglaasje met tulpenprint en gouden rand",
  },
  {
    naam: "Onderzetters, set van 6",
    verhaal:
      "Zes onderzetters met wisselende tulpenprints en gouddruk. Beschermt de tafel en fleurt 'm tegelijk op.",
    prijs: euro(4.95),
    img: "/cadeaus/tulpen-onderzetters.jpg",
    giftId: "tulpen-onderzetters",
    alt: "Set van zes onderzetters met tulpenprint",
  },
];

const onderweg: Product[] = [
  {
    naam: "Thermofles · Tulpen",
    verhaal:
      "Dubbelwandig en lekvrij, dus je koffie blijft warm onderweg. Met tulpen van oude botanische prenten.",
    prijs: euro(14.95),
    img: "/cadeaus/thermofles-tulpen.jpg",
    giftId: "thermofles-tulpen",
    alt: "Thermofles met tulpenprint",
  },
  {
    naam: "Thermofles · Sterrennacht",
    verhaal:
      "Van Goghs beroemde sterrenhemel om mee te nemen. Net zo mooi op je bureau als in je tas.",
    prijs: euro(14.95),
    img: "/cadeaus/thermofles-sterrennacht.jpg",
    giftId: "thermofles-sterrennacht",
    alt: "Thermofles met Sterrennacht-print",
  },
  {
    naam: "Thermofles · Rotterdam",
    verhaal:
      "Strak wit met grote letters, voor wie z'n stad graag laat zien. Echt Rotterdams: geen poespas.",
    prijs: euro(14.95),
    img: "/cadeaus/thermofles-rotterdam.jpg",
    giftId: "thermofles-rotterdam",
    alt: "Witte thermofles met Rotterdam-opdruk",
  },
  {
    naam: "Tote bag",
    verhaal:
      "Stevige katoenen tas met kunst erop: kies uit tulpen, de Sterrennacht, Amandelbloesem, Zonnebloemen of een Rotterdam-print.",
    prijs: euro(7.95),
    img: "/cadeaus/tote-bag-tulpen.jpg",
    giftId: "tote-bag",
    alt: "Katoenen tote bag met tulpenprint",
  },
  {
    naam: "Magneten & souvenirs",
    verhaal:
      "De Rotterdamse skyline met de Erasmusbrug, kubuswoningen en Euromast voor op de koelkast. Ook als sleutelhanger, vraag ernaar in de winkel.",
    prijs: `magneet ${euro(4.95)}`,
    img: "/cadeaus/magneet-skyline.jpg",
    giftId: "magneet-rotterdam",
    alt: "Magneet met de skyline van Rotterdam",
  },
];

const blikken: Product[] = [
  {
    naam: "Specialty cadeaubox · Papua New Guinea & Timor-Leste",
    verhaal:
      "Twee blikken van 125 gram met 100% Arabica-bonen in een rijk geïllustreerde box. De Papua New Guinea is een Typica van 1.800 meter uit de Eastern Highlands, met de hand geplukt en gewassen, en zacht als een dessert: noten, bruine suiker, vanille en een frisse toets van zwarte thee. Daarnaast een volle, ronde Arabica uit Timor-Leste. Proef ze naast elkaar.",
    prijs: euro(24.99),
    img: "/cadeaus/giftbox-png-timor.jpg",
    giftId: "giftbox-png-timor",
    badge: "Nieuw",
    alt: "Geopende cadeaubox met twee koffieblikken: Arabica uit Timor-Leste en Tiramisu uit Papua New Guinea",
  },
  {
    naam: "Stroopwafels in blik",
    verhaal:
      "Echte Goudse stroopwafels in een Rotterdams bewaarblik. Als de wafels op zijn, is het blik nog lang niet klaar.",
    prijs: euro(6.95),
    img: "/cadeaus/stroopwafels-blik.jpg",
    giftId: "stroopwafels-blik",
    alt: "Stroopwafels in Rotterdams blik",
  },
  {
    naam: "Speculaas in blik",
    verhaal:
      "Klassiek Nederlands speculaas in een Delfts blauw blik met molen. Er zijn ook varianten met tulpen, vraag welke er in het schap staan.",
    prijs: euro(11.95),
    img: "/cadeaus/speculaas-blik.jpg",
    giftId: "speculaas-blik",
    alt: "Speculaas in Delfts blauw blik",
  },
  {
    naam: "Losse thee in blik",
    verhaal:
      "Ruim 30 theevariëteiten, geschept uit onze eigen blikken. Proef in de winkel en neem je favoriet mee in een potje, los of in een mooi bewaarblik zoals deze met Van Goghs amandelbloesem.",
    prijs: `20 g ${euro(3.95)} · 3 × 20 g ${euro(10.0)} · 60 g ${euro(6.95)}`,
    img: "/cadeaus/theeblik.jpg",
    alt: "Theeblik met amandelbloesemprint",
  },
];

/** Honing & bijenwas: groepen uit de bestelcatalogus in lib/products. */
const honingGroepen = [
  { titel: "Honing", sub: "alle potten 250 gram", categorie: "Honing" },
  { titel: "Koek & snoep", sub: undefined as string | undefined, categorie: "Koek & snoep" },
  { titel: "Kaarsen", sub: "van pure bijenwas", categorie: "Kaarsen" },
].map((g) => ({ ...g, items: GIFTS.filter((x) => x.categorie === g.categorie) }));

/** Alle cadeaus en accessoires als secties voor de webshoppagina. */
export default function CadeausSecties() {
  return (
    <>
      {/* Sectie-divider met anker voor /assortiment#cadeaus */}
      <section id="cadeaus" className="scroll-mt-24 pt-24 pb-4 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sage-700 mb-5">
            Uit het schap
          </p>
          <h2 className="font-display text-4xl md:text-6xl tracking-tight text-espresso-900 leading-[0.98] mb-4">
            Cadeaus &amp; <em className="display-italic text-sage-600">accessoires</em>
          </h2>
          <Squiggle className="w-28 text-clay-400 mb-6" />
          <p className="text-espresso-500 leading-relaxed max-w-lg">
            Alles wat we naast de koffie in de winkel hebben staan, met
            dezelfde prijzen als op het bord. Bestel online of kom langs aan
            de Bergselaan; cadeautjes pakken we mooi voor je in.
          </p>
        </div>
      </section>

      <ProductSectie
        eyebrow="David Rio, San Francisco"
        titel="Chai voor thuis"
        intro="De chai die je bij ons in de winkel drinkt, komt uit deze bussen. Melk of water verwarmen, twee schepjes erdoor, en je huis ruikt meteen naar specerijen."
        producten={chai}
      />

      <ProductSectie
        eyebrow="Hollands blauw"
        titel="Delfts blauw"
        intro="Het klassieke blauw-wit dat nooit verveelt. Alles komt in nette geschenkverpakking, dus het is net zo makkelijk gegeven als gehouden."
        producten={delfts}
        tinted
      />

      <ProductSectie
        eyebrow="Botanische prenten"
        titel="Tulpen-servies"
        intro="Een serie servies met tulpen naar oude Hollandse botanische tekeningen, hier en daar met een gouden randje. Vrolijk, maar net even chiquer dan een souvenirwinkel."
        producten={tulpen}
      />

      <ProductSectie
        eyebrow="Voor onderweg"
        titel="Flessen, tassen & souvenirs"
        intro="Koffie mee, kunst mee, stad mee. De thermoflessen houden je koffie urenlang warm en de tote bags dragen je boodschappen met Van Gogh onder je arm."
        producten={onderweg}
        tinted
      />

      <ProductSectie
        eyebrow="Lekkers & thee"
        titel="Blikken om te bewaren"
        intro="Blikken waar eerst iets lekkers in zit, en daarna jarenlang van alles. Typisch Hollands cadeau om te versturen of mee te nemen."
        producten={blikken}
      />

      {/* ─── Honing & bijenwas, van de imker ──────────────────── */}
      <section id="honing" className="scroll-mt-24 grain px-5 sm:px-8 py-20 bg-sage-100/60">
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-12 max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sage-700 mb-3">
              Vers van de imker
            </p>
            <h2 className="font-display text-3xl md:text-4xl tracking-tight text-espresso-900 mb-4">
              Honing &amp; bijenwas
            </h2>
            <p className="text-sm text-espresso-500 leading-relaxed">
              Ambachtelijke honing en pure bijenwaskaarsen, rechtstreeks van de
              imker. Om zelf van te genieten of cadeau te doen, en alleen af te
              halen in de winkel.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {honingGroepen.map((g, gi) => (
              <Reveal key={g.titel} delay={gi * 100}>
                <div
                  className={`h-full rounded-3xl bg-paper-50 border border-espresso-900/8 p-7 ${
                    gi % 2 === 0 ? "md:-rotate-[0.4deg]" : "md:rotate-[0.4deg]"
                  }`}
                >
                  <h3 className="font-display text-2xl text-espresso-900 mb-1">
                    {g.titel}
                  </h3>
                  {g.sub && (
                    <p className="text-xs text-espresso-400 mb-4">{g.sub}</p>
                  )}
                  <ul className={g.sub ? "" : "mt-4"}>
                    {g.items.map((item, i) => (
                      <li
                        key={item.id}
                        className={`py-2.5 flex items-center gap-3 ${i > 0 ? "border-t border-espresso-900/6" : ""}`}
                      >
                        {giftThumb(item.id) && (
                          <Image
                            src={giftThumb(item.id)!}
                            alt={item.naam}
                            width={112}
                            height={112}
                            sizes="56px"
                            className="w-14 h-14 rounded-xl object-cover bg-paper-200 border border-espresso-900/8 shrink-0"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline justify-between gap-4 text-sm">
                            <span className="text-espresso-700 font-medium">{item.naam}</span>
                            <span className="font-semibold text-espresso-900 tabular-nums whitespace-nowrap">
                              {euro(item.prijs ?? 0)}
                            </span>
                          </div>
                          {item.sub && (
                            <p className="text-xs text-espresso-400 mt-0.5">{item.sub}</p>
                          )}
                        </div>
                        <GiftKoopKnop id={item.id} compact />
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 sm:px-8 pb-28">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="rounded-[2rem] bg-sage-100/70 border border-sage-200 p-10 md:p-12 md:flex items-center justify-between gap-8">
              <div className="max-w-xl">
                <h2 className="font-display text-3xl text-espresso-900 mb-3">
                  Kom <em className="display-italic text-sage-600">uitzoeken</em> in de winkel
                </h2>
                <p className="text-sm text-espresso-500 leading-relaxed">
                  Alles op deze pagina staat in het schap aan de Bergselaan.
                  Cadeautje? We pakken het mooi voor je in. Zeker weten dat
                  iets op voorraad is? Mail ons even.
                </p>
              </div>
              <Link
                href="/winkel"
                className="group mt-6 md:mt-0 inline-flex items-center gap-3 px-8 py-4 bg-sage-700 text-paper-100 font-medium rounded-full hover:bg-sage-800 transition-colors duration-300 shrink-0"
              >
                <PinIcon className="w-4.5 h-4.5" />
                Bezoek de winkel
                <ArrowIcon className="w-4.5 h-4.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ProductSectie({
  eyebrow,
  titel,
  intro,
  producten,
  tinted,
}: {
  eyebrow: string;
  titel: string;
  intro: string;
  producten: Product[];
  tinted?: boolean;
}) {
  return (
    <section className={`px-5 sm:px-8 py-20 ${tinted ? "grain bg-sage-100/60" : ""}`}>
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-12 max-w-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sage-700 mb-3">
            {eyebrow}
          </p>
          <h2 className="font-display text-3xl md:text-4xl tracking-tight text-espresso-900 mb-4">
            {titel}
          </h2>
          <p className="text-sm text-espresso-500 leading-relaxed">{intro}</p>
        </Reveal>

        <div
          tabIndex={0}
          role="region"
          aria-label={titel}
          className="flex gap-4 overflow-x-auto snap-x snap-proximity scroll-pl-5 overscroll-x-contain no-scrollbar -mx-5 px-5 pb-2 sm:grid sm:gap-5 sm:overflow-visible sm:mx-0 sm:px-0 sm:pb-0 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 focus-visible:outline-2 focus-visible:outline-sage-500"
        >
          {producten.map((p, i) => (
            <div key={p.naam} className="snap-center snap-always shrink-0 w-[72%] sm:w-auto sm:shrink">
              <div
                className={`group h-full flex flex-col rounded-3xl bg-paper-50 border border-espresso-900/8 overflow-hidden hover:shadow-xl hover:shadow-espresso-900/5 hover:-translate-y-1 transition-all duration-500 ${
                  i % 2 === 0 ? "md:-rotate-[0.5deg]" : "md:rotate-[0.5deg]"
                } hover:rotate-0`}
              >
                {p.img && (
                  <div className="relative aspect-[4/5] bg-paper-200 overflow-hidden">
                    <Image
                      src={p.img}
                      alt={p.alt ?? p.naam}
                      width={960}
                      height={1200}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 72vw"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    {p.badge && (
                      <span className="absolute top-4 left-4 px-3 py-1.5 bg-espresso-400/90 backdrop-blur text-paper-100 text-[10px] font-semibold uppercase tracking-[0.15em] rounded-full">
                        {p.badge}
                      </span>
                    )}
                  </div>
                )}
                <div className="flex-1 flex flex-col p-6">
                  <h3 className="font-display text-xl text-espresso-900 mb-2">
                    {p.naam}
                  </h3>
                  <p className="text-sm text-espresso-500 leading-relaxed mb-5">
                    {p.verhaal}
                  </p>
                  <p className="mt-auto inline-flex items-center gap-2 text-sm">
                    <SparkIcon className="w-3.5 h-3.5 text-clay-400" />
                    <span className="font-semibold text-espresso-900 tabular-nums">
                      {p.prijs}
                    </span>
                  </p>
                  {p.giftId && <GiftKoopKnop id={p.giftId} />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
