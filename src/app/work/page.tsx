import type { Metadata } from "next";
import CaseStudies from "@/components/CaseStudies";
import Work from "@/components/Work";
import Education from "@/components/Education";
import Canonical from "@/components/Canonical";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Thirty-five years of software work, in order, since an internship in Finland on 1 August 1991 — and two recent agentic AI projects for service businesses.",
};

export default function WorkPage() {
  return (
    <div className="wrap page">
      <Canonical path="/work" />
      <CaseStudies />
      <Work />
      <Education />
    </div>
  );
}
