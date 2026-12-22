import Link from "next/link";

const doors = [
  {
    href: "/work",
    title: "Work",
    blurb:
      "Everything, in order, since 1 August 1991 — Finland, Bombay, Munich, Chicago, New York, Jakarta. Hands-on and running teams, alternately, throughout.",
  },
  {
    href: "/built",
    title: "Built",
    blurb:
      "A weights tracker that runs on my phone, an offline trip app, and this site. Small things, all of them in use.",
  },
  {
    href: "/away",
    title: "Away from the desk",
    blurb:
      "Skiing, travel, and three languages. Each one started with a work posting that left me somewhere new.",
  },
];

export default function Doors() {
  return (
    <section id="more">
      <p className="eyebrow">Elsewhere</p>
      <div className="doors">
        {doors.map((d) => (
          <Link className="door" href={d.href} key={d.href}>
            <h3>{d.title}</h3>
            <p>{d.blurb}</p>
          </Link>
        ))}
      </div>
      <p className="closing">
        Available for new work from January 2027. <Link href="/contact">Say hello</Link>.
      </p>
    </section>
  );
}
