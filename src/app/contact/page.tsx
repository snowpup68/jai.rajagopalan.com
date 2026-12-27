import type { Metadata } from "next";
import Contact from "@/components/Contact";
import Canonical from "@/components/Canonical";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Jai Rajagopalan — best by email.",
};

export default function ContactPage() {
  return (
    <div className="wrap page">
      <Canonical path="/contact" />
      <Contact />
    </div>
  );
}
