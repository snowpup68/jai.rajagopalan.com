import Hero from "@/components/Hero";
import HomeIntro from "@/components/HomeIntro";
import Doors from "@/components/Doors";
import Canonical from "@/components/Canonical";

export default function Home() {
  return (
    <>
      <Canonical path="" />
      <Hero />
      <div className="wrap">
        <HomeIntro />
        <Doors />
      </div>
    </>
  );
}
