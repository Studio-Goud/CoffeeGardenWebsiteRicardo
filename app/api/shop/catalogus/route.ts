import { NextResponse } from "next/server";
import {
  BAG_PRICE,
  BAG_SIZE,
  BUNDLES,
  GIFTS,
  GRINDS,
  SHIPPING_COST,
  WEBSHOP_OPEN,
  categoryLabel,
  coffees,
  giftThumb,
  roastLabel,
} from "@/lib/products";

/**
 * Productcatalogus voor de Coffee Garden-app (app.coffeegarden.nl).
 * De app toont hiermee dezelfde producten en prijzen als de webshop;
 * afrekenen gaat via /api/checkout, dus de prijzen blijven op één plek.
 */

const SITE_URL = process.env.SITE_URL ?? "https://www.coffeegarden.nl";
const abs = (path: string | null) => (path ? `${SITE_URL}${path}` : null);

export function GET() {
  const giftCategorieen = [...new Set(GIFTS.map((g) => g.categorie))];
  return NextResponse.json(
    {
      open: WEBSHOP_OPEN,
      zak: { inhoud: BAG_SIZE, prijs: BAG_PRICE },
      bundels: BUNDLES.map((b) => ({ aantal: b.qty, label: b.label, prijs: b.price })),
      verzendkosten: SHIPPING_COST,
      maalwijzes: GRINDS,
      koffies: coffees.map((c) => ({
        slug: c.slug,
        naam: c.name,
        categorie: categoryLabel(c),
        herkomst: c.origin,
        smaak: c.notes,
        branding: roastLabel(c.roast),
        bonen: c.beans,
        omschrijving: c.description,
        zetadvies: c.brewing,
        foto: abs(c.thumb),
        fotoGroot: abs(c.image),
      })),
      cadeauCategorieen: giftCategorieen,
      cadeaus: GIFTS.map((g) => ({
        id: g.id,
        naam: g.naam,
        categorie: g.categorie,
        sub: g.sub ?? null,
        prijs: g.prijs ?? null,
        varianten: g.varianten ?? null,
        afhalenAlleen: Boolean(g.afhalenAlleen),
        foto: abs(giftThumb(g.id)),
      })),
    },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" } },
  );
}
