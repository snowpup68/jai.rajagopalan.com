import { COUNTRY_PATHS, MAP_HEIGHT, MAP_WIDTH } from "@/lib/worldPaths";
import { project } from "@/lib/project";
import { SKI_PLACES, VISITED } from "@/lib/travel";

const visited = new Set<string>(VISITED);

export default function WorldMap() {
  const dots = SKI_PLACES.map((p) => {
    const [x, y] = project(p.lon, p.lat);
    return { ...p, x, y };
  });

  return (
    <figure className="worldmap">
      {/*
        No <title> or <desc> inside this SVG. React 19 treats <title> as
        hoistable document metadata and empties it out of the tree even here,
        which renders a blank <title> on the server and breaks hydration on
        this page. role + aria-label carry the same information, and the list
        in the figcaption is the accessible detail — better than a tooltip,
        which never existed for keyboard or touch anyway.
      */}
      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        role="img"
        aria-label={`World map. ${VISITED.length} countries visited are shaded; ${SKI_PLACES.length} places skied are marked and listed below the map.`}
        preserveAspectRatio="xMidYMid meet"
      >
        <g className="worldmap-land">
          {COUNTRY_PATHS.map(([name, d]) => (
            <path key={name} d={d} className={visited.has(name) ? "is-visited" : undefined} />
          ))}
        </g>

        {/*
          Zero-length lines with a round cap, not circles. A circle's radius is
          in viewBox units, so it would shrink with the map — under 2px across
          on a phone. A round-capped stroke with vector-effect:
          non-scaling-stroke stays the same size on screen at any map width.
        */}
        <g className="worldmap-halo" aria-hidden="true">
          {dots.map((p) => (
            <line key={p.name} x1={p.x} y1={p.y} x2={p.x} y2={p.y} />
          ))}
        </g>
        <g className="worldmap-dots" aria-hidden="true">
          {dots.map((p) => (
            <line key={p.name} x1={p.x} y1={p.y} x2={p.x} y2={p.y} />
          ))}
        </g>
      </svg>

      <figcaption>
        <ul className="worldmap-key" aria-hidden="true">
          <li className="key-visited">Countries visited</li>
          <li className="key-skied">Skied</li>
        </ul>
        <p className="worldmap-places">
          <span className="worldmap-places-label">Skied</span>{" "}
          {dots.map((p, i) => (
            <span key={p.name}>
              {i > 0 && " · "}
              {p.name} <span className="worldmap-year">{p.when}</span>
            </span>
          ))}
        </p>
      </figcaption>
    </figure>
  );
}
