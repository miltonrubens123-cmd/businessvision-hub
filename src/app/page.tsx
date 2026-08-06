import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import { Hero } from "@/components/sections/Hero";
import { Challenges } from "@/components/sections/Challenges";
import { EcosystemFlow } from "@/components/sections/EcosystemFlow";
import { Results } from "@/components/sections/Results";
import { Demos } from "@/components/sections/Demos";
import { Segments } from "@/components/sections/Segments";

export default function Home() {
  return (
    <main className="bg-[#061226] text-white">
      <Navbar />
      <Hero />
      <Challenges />
      <EcosystemFlow />
      <Results />
      <Demos />
      <Segments />
      <Footer />
    </main>
  );
}
