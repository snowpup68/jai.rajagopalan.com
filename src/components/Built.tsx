export default function Built() {
  return (
    <section id="built">
      <p className="eyebrow">Built</p>
      <h2 className="section-title">Things I&rsquo;ve made</h2>

      <article className="entry">
        <h3>Lift Log</h3>
        <p>
          A weights tracker on my phone. It guesses what I&rsquo;m likely to be doing today and
          prefills last week&rsquo;s numbers, so between sets there&rsquo;s a button to press rather
          than a form to fill in. The model tidies up whatever I type into the exercise box; the
          progression maths is arithmetic; nothing the model decides can stop a set being saved. It
          plays my music too, because the app I was using wouldn&rsquo;t handle imported files.
        </p>
      </article>

      <article className="entry">
        <h3>A trip app</h3>
        <p>
          Built for two weeks in Thailand, for the particular problem of needing to know what&rsquo;s
          next while standing somewhere with no signal. Everything is computed from the current time
          in Bangkok, so there&rsquo;s nothing to update as the trip goes along. It works on a plane.
        </p>
      </article>

      <article className="entry">
        <h3>This site</h3>
        <p>
          Next.js, exported as static files, served from Firebase. The rebuild was the easy part;
          getting a valid certificate onto the apex domain took rather longer.
        </p>
      </article>
    </section>
  );
}
