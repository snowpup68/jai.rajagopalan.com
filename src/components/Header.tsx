import Link from "next/link";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";
import { site } from "@/lib/site";

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="wordmark" href="/">{site.name}</Link>
        <nav className="site-nav" aria-label="Main">
          <NavLinks />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
