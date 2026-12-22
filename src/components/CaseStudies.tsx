export default function CaseStudies() {
  return (
    <section id="recent">
      <p className="eyebrow">Recent</p>
      <h2 className="section-title">Two agentic projects</h2>

      <article className="entry">
        <h3>A furniture restoration company</h3>
        <p>
          Orders arrive through HubSpot and a few other systems, and every one needs a priced
          estimate before anything happens. We built the core system first; the agent came in the
          second phase. It reads the order and drafts the estimate, and the office approves each one
          before the customer sees it. Two developers; I ran the project, did the testing, and had a
          hand in the architecture.
        </p>
        <p>
          It&rsquo;s been running since September. The drafting works — it produced a usable estimate
          nearly every time it was asked. What it hasn&rsquo;t done yet is change the office&rsquo;s
          routine: most of the drafts were never looked at. That&rsquo;s the interesting problem, and
          it isn&rsquo;t a model problem.
        </p>
      </article>

      <article className="entry">
        <h3>An AC repair company</h3>
        <p>
          The technician gets the job in Housecall Pro, visits the site, uploads notes and
          photographs, and then builds the estimate by hand — working out the components, looking up
          each price, compiling it. About two hours, and newer staff don&rsquo;t always price the
          same job the same way.
        </p>
        <p>
          The agent reads the notes and the photographs, assembles the line items, prices them
          against partner inventories and past jobs, and drafts the estimate. A reviewer checks it
          before it goes to the customer. Built and tested; go-live is waiting on the client.
        </p>
      </article>
    </section>
  );
}
