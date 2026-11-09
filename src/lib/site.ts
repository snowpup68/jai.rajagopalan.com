export const site = {
  name: "Jai Rajagopalan",
  title: "Jai Rajagopalan",
  description:
    "Software developer, director, linguist. Thirty-five years of building software — from an internship in Finland in 1991 to agentic AI now.",
  url: "https://rajagopalan.com",
  email: "jai@rajagopalan.com",
  linkedin: "https://www.linkedin.com/in/jai-rajagopalan/",
  github: "https://github.com/snowpup68",
};

// Cloudflare Web Analytics site token, registered 25 Nov 2026 under
// Jai.rajagopalan@gmail.com's Cloudflare account for the hostname
// rajagopalan.com. The site is NOT proxied through Cloudflare and its DNS
// stays at Network Solutions — Web Analytics needs only this beacon.
//
// This is a public site identifier, not a secret: it ships in the page source
// to every visitor, which is why it is checked in rather than threaded through
// the build as an environment variable.
//
// To replace it: Cloudflare dashboard > Analytics > Web analytics >
// rajagopalan.com > Manage site, and copy the "token" value out of the
// data-cf-beacon snippet.
//
// Set this to "" to disable analytics: the beacon is then not rendered at all,
// and the site builds and deploys fine either way.
export const cloudflareAnalyticsToken = "510efdf9e2ad47ce90cbdc954c3c4ad0";
