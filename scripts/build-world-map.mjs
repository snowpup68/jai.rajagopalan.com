// Generates src/lib/worldPaths.ts — the country outlines for the map on /away.
//
// This runs by hand, not as part of the build, so that the site keeps zero
// runtime and zero build dependencies on any mapping library. Its output is
// committed. You only need to run it to change the projection, the resolution
// or the simplification — NOT to change which countries are highlighted,
// which is an edit to src/lib/travel.ts.
//
//   cd /path/to/repo
//   npm i --no-save world-atlas topojson-client topojson-simplify d3-geo
//   node scripts/build-world-map.mjs
//   npm uninstall world-atlas topojson-client topojson-simplify d3-geo
//
// Data: Natural Earth 1:110m, public domain, via the world-atlas package.

import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { feature } from "topojson-client";
import { presimplify, simplify, quantile } from "topojson-simplify";
import { geoNaturalEarth1, geoPath } from "d3-geo";

const require = createRequire(import.meta.url);
const world = require("world-atlas/countries-110m.json");

const WIDTH = 1000;
const HEIGHT = 480;
const PADDING = 8;

// Simplification threshold, chosen by eye against the unsimplified map: the
// smallest value that still renders Indonesia as islands rather than blobs
// and keeps the Japanese archipelago separate. Roughly a third of the file
// size of no simplification, with no visible loss at the sizes this is shown
// at. Higher is MORE detail, counter-intuitively — it is a quantile of arc
// weights, not a reduction factor.
const SIMPLIFY_QUANTILE = 0.35;

const topo = simplify(
  presimplify(world),
  quantile(presimplify(world), SIMPLIFY_QUANTILE)
);

const all = feature(topo, topo.objects.countries).features;

/**
 * Natural Earth draws a country together with its overseas territories, and
 * on a travel map that reads as a visit: shading France put a patch of South
 * America on the map (French Guiana, which Jai took for Suriname). Where a
 * country is highlighted for somewhere you have actually been, only the part
 * you mean should be shaded.
 *
 * Each entry keeps only the polygons lying inside the given lon/lat box.
 * The United States is deliberately NOT here — Alaska and Hawaii are part of
 * what anyone means by having been to the US.
 */
const KEEP_WITHIN = {
  // Metropolitan France and Corsica. Drops French Guiana.
  France: [-20, 35, 20, 55],
};

function clip(f) {
  const box = KEEP_WITHIN[f.properties.name];
  if (!box || f.geometry.type !== "MultiPolygon") return f;
  const [w, s, e, n] = box;
  const kept = f.geometry.coordinates.filter((poly) =>
    poly[0].some(([x, y]) => x >= w && x <= e && y >= s && y <= n)
  );
  if (kept.length === f.geometry.coordinates.length) {
    throw new Error(`KEEP_WITHIN for ${f.properties.name} removed nothing — stale rule?`);
  }
  return { ...f, geometry: { ...f.geometry, coordinates: kept } };
}

// Antarctica is a projection artefact more than a destination: it occupies
// the bottom of the frame, is wildly distorted, and nobody's travel map
// needs it.
const features = all
  .filter((f) => f.properties.name !== "Antarctica")
  .map(clip)
  .sort((a, b) => a.properties.name.localeCompare(b.properties.name));

const projection = geoNaturalEarth1().fitExtent(
  [
    [PADDING, PADDING],
    [WIDTH - PADDING, HEIGHT - PADDING],
  ],
  { type: "FeatureCollection", features }
);

// 0.1 units in a 1000-unit viewBox is well under a device pixel at any size
// this is rendered. Halves the file against full precision.
const path = geoPath(projection).digits(1);

const rows = features
  .map((f) => ({ name: f.properties.name, d: path(f) }))
  .filter((r) => r.d);

const [tx, ty] = projection.translate();
const scale = projection.scale();

const names = rows.map((r) => `  | ${JSON.stringify(r.name)}`).join("\n");
const paths = rows
  .map((r) => `  [${JSON.stringify(r.name)}, ${JSON.stringify(r.d)}],`)
  .join("\n");

writeFileSync(
  new URL("../src/lib/worldPaths.ts", import.meta.url),
  `// GENERATED FILE — do not edit by hand. See scripts/build-world-map.mjs.
//
// Country outlines from Natural Earth 1:110m (public domain), projected with
// d3-geo's Natural Earth projection and flattened to SVG path data in a
// ${WIDTH}x${HEIGHT} viewBox. Antarctica excluded. ${rows.length} countries.
//
// To change which countries are highlighted, edit src/lib/travel.ts. You do
// not need to regenerate this file.

export const MAP_WIDTH = ${WIDTH};
export const MAP_HEIGHT = ${HEIGHT};

// The projection constants, so lon/lat can be placed on this map at runtime
// without pulling in d3-geo. See src/lib/project.ts.
export const MAP_SCALE = ${scale};
export const MAP_TRANSLATE: readonly [number, number] = [${tx}, ${ty}];

/**
 * Every country this map can draw. Typing the lists in travel.ts against this
 * union means a misspelled or renamed country fails \`npm run build\` instead
 * of silently failing to highlight.
 */
export type CountryName =
${names};

export const COUNTRY_PATHS: ReadonlyArray<readonly [CountryName, string]> = [
${paths}
];
`
);

console.log(`wrote src/lib/worldPaths.ts — ${rows.length} countries`);
console.log(`scale ${scale}  translate [${tx}, ${ty}]`);
