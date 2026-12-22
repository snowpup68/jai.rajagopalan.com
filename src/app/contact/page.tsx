import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Jai Rajagopalan — best by email.",
};

export default function ContactPage() {
  return (
    <div className="wrap page">
      <Contact />
    </div>
  );
}
