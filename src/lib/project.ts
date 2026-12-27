import { MAP_SCALE, MAP_TRANSLATE } from "./worldPaths";

/**
 * The Natural Earth projection, by hand.
 *
 * The country outlines in worldPaths.ts were projected offline with d3-geo.
 * Placing a point (a ski resort) on that same map needs the same projection —
 * but pulling d3-geo in as a runtime dependency to project a dozen points
 * would be absurd, so here is the polynomial, which is all the projection is.
 *
 * Source: Tom Patterson and Bojan Šavrič's Natural Earth projection, the same
 * coefficients d3-geo uses. Keep this and the generated constants in step: if
 * the generator's projection or extent changes, the dots move with the map
 * only because both read MAP_SCALE and MAP_TRANSLATE.
 */
export function project(lon: number, lat: number): [number, number] {
  const lambda = (lon * Math.PI) / 180;
  const phi = (lat * Math.PI) / 180;

  const phi2 = phi * phi;
  const phi4 = phi2 * phi2;

  const x =
    lambda *
    (0.8707 +
      phi2 * -0.131979 +
      phi4 * (-0.013791 + phi4 * (0.003971 * phi2 - 0.001529 * phi4)));
  const y =
    phi *
    (1.007226 +
      phi2 * (0.015085 + phi4 * (-0.044475 + 0.028874 * phi2 - 0.005916 * phi4)));

  return [MAP_TRANSLATE[0] + MAP_SCALE * x, MAP_TRANSLATE[1] - MAP_SCALE * y];
}
