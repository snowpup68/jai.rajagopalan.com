import WorldMap from "./WorldMap";

export default function Interests() {
  return (
    <section id="interests">
      <p className="eyebrow">Away from the desk</p>
      <h2 className="section-title">Snow, departure boards, grammar</h2>
      <p className="section-intro">
        Each of these started with a posting. The work put me somewhere new, and I made the most of
        where it left me.
      </p>

      <WorldMap />

      <div className="cards">
        <article className="card">
          <h3>Skiing</h3>
          <p>I grew up wanting to see snow. I finally did in Finland, and first tried skiing there in 1992.</p>
          <p>
            In Munich the cheapest way to reach the Austrian slopes was the ski school bus — so I took
            a lot of lessons. Later I skied with groups out of New York.
          </p>
          <p>
            Since then: the US, Canada, Austria, France and Japan. Chile and Argentina too, which
            means some years I ski in August.
          </p>
          <p>Twice over fifty miles an hour.</p>
        </article>

        <article className="card">
          <h3>Travel</h3>
          <p>
            At the end of my time in Munich I took two weeks and went south alone — Italy, the south
            of France, Spain.
          </p>
          <p>
            These days I travel a few times a year with my partner. Turkey, Thailand and Indonesia
            most recently.
          </p>
        </article>

        <article className="card">
          <h3>Languages</h3>
          <p>
            English natively. French from a Diplôme Supérieur in literature at the Alliance Française,
            Bangalore, 1988.
          </p>
          <p>German since Munich in 1992. I reached C1 with the Goethe-Institut in 2026.</p>
        </article>
      </div>
    </section>
  );
}
