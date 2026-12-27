import type { Metadata } from "next";
import Interests from "@/components/Interests";
import Canonical from "@/components/Canonical";

export const metadata: Metadata = {
  title: "Away from the desk",
  description:
    "Skiing, travel and languages. Each one started with a work posting that left me somewhere new.",
};

export default function AwayPage() {
  return (
    <div className="wrap page">
      <Canonical path="/away" />
      <Interests />
    </div>
  );
}
