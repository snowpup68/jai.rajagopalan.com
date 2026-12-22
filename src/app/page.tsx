import Hero from "@/components/Hero";
import HomeIntro from "@/components/HomeIntro";
import Doors from "@/components/Doors";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="wrap">
        <HomeIntro />
        <Doors />
      </div>
    </>
  );
}
