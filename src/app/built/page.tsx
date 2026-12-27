import type { Metadata } from "next";
import Built from "@/components/Built";
import Canonical from "@/components/Canonical";

export const metadata: Metadata = {
  title: "Built",
  description:
    "A weights tracker, an offline trip app, and this site. Small things, all of them in use.",
};

export default function BuiltPage() {
  return (
    <div className="wrap page">
      <Canonical path="/built" />
      <Built />
    </div>
  );
}
