import { site } from "@/lib/site";

/**
 * Emits <link rel="canonical"> for a page. React 19 hoists a bare <link> out
 * of the component tree and into <head>, so this can be rendered anywhere in
 * the page body.
 *
 * Why not Next's metadata `alternates.canonical`? next.config.ts sets
 * trailingSlash: true so that `output: "export"` writes out/work/index.html
 * rather than out/work.html. Next then normalises every metadata URL to match
 * and emits ".../work/" — but Firebase Hosting serves the site with
 * cleanUrls: true and trailingSlash: false, so the URL that actually exists,
 * and the one in sitemap.xml, is ".../work". A canonical that disagrees with
 * the sitemap is worse than no canonical at all. Building the href by hand is
 * the only way to control the final character.
 *
 * `path` is the served path with no trailing slash; the home page passes "".
 */
export default function Canonical({ path }: { path: string }) {
  return <link rel="canonical" href={`${site.url}${path}`} />;
}
