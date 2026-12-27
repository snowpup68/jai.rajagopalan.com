import type { CountryName } from "./worldPaths";

/**
 * The data behind the map on /away. This is the file to edit — adding a
 * country or a resort needs nothing else, no regeneration, no new dependency.
 *
 * Country names must be spelled as Natural Earth spells them, which is why
 * they are typed against CountryName: a typo or an outdated name (it is
 * "Turkey", not "Türkiye", in this dataset) fails `npm run build` rather than
 * silently drawing nothing.
 */
export const VISITED: readonly CountryName[] = [
  "Argentina",
  "Austria",
  "Canada",
  "Chile",
  "Finland",
  "France",
  "Germany",
  "India",
  "Indonesia",
  "Italy",
  "Japan",
  "Nepal",
  "Portugal",
  "Russia",
  "South Korea",
  "Spain",
  "Sweden",
  // Visited several times, never skied — the dots and this list are
  // independent, and the Skiing copy no longer claims otherwise.
  "Switzerland",
  "Thailand",
  "Turkey",
  // Dubai.
  "United Arab Emirates",
  "United Kingdom",
  "United States of America",
];

export type SkiPlace = {
  /** Shown on hover and in the list under the map. */
  name: string;
  /** Country, for the list. */
  where: string;
  /** Year or range, as a string — no arithmetic, nothing that goes stale. */
  when: string;
  lon: number;
  lat: number;
};

/**
 * Where the skiing happened. Ordered oldest first.
 *
 * The dots from 2012 on come from dated check-ins and are exact. The two
 * earlier ones are placed from Jai's own description rather than a record —
 * see their comments. Nothing else in the codebase depends on these
 * coordinates, so move them freely.
 */
export const SKI_PLACES: readonly SkiPlace[] = [
  // The first time on skis. Not Lapland — a day trip from Helsinki, so the
  // dot sits between Helsinki and Lahti rather than on a named resort.
  { name: "Southern Finland", where: "Finland", when: "1992", lon: 25.1, lat: 60.75 },
  // The Skiwelt, reached from Munich on the ski school bus: Scheffau, Brixen,
  // Kitzbühel. One dot for the region, centred on Scheffau.
  { name: "Skiwelt", where: "Austria", when: "1990s", lon: 12.26, lat: 47.49 },
  { name: "Valle Nevado", where: "Chile", when: "2000s", lon: -70.25, lat: -33.36 },
  { name: "Steamboat", where: "Colorado", when: "2012", lon: -106.8, lat: 40.46 },
  { name: "Sugarbush", where: "Vermont", when: "2013", lon: -72.9, lat: 44.14 },
  { name: "Niseko", where: "Japan", when: "2013", lon: 140.69, lat: 42.86 },
  { name: "Banff", where: "Canada", when: "2014", lon: -115.57, lat: 51.18 },
  { name: "Lake Tahoe", where: "California", when: "2014", lon: -119.98, lat: 38.93 },
  { name: "Jackson Hole", where: "Wyoming", when: "2015", lon: -110.83, lat: 43.59 },
  { name: "Bariloche", where: "Argentina", when: "2017", lon: -71.44, lat: -41.17 },
  { name: "Whistler", where: "Canada", when: "2018", lon: -122.95, lat: 50.12 },
  { name: "Val d'Isère", where: "France", when: "2019", lon: 6.98, lat: 45.45 },
];
