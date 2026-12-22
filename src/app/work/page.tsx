import type { Metadata } from "next";
import CaseStudies from "@/components/CaseStudies";
import Work from "@/components/Work";
import Education from "@/components/Education";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Thirty-five years of software work, in order, since an internship in Finland on 1 August 1991 — and two recent agentic AI projects for service businesses.",
};

export default function WorkPage() {
  return (
    <div className="wrap page">
      <CaseStudies />
      <Work />
      <Education />
    </div>
  );
}
