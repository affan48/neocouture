import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Collections } from "@/components/site/Collections";
import { Drop } from "@/components/site/Drop";
import { Lookbook } from "@/components/site/Lookbook";
import { Stylist } from "@/components/site/Stylist";
import { Culture } from "@/components/site/Culture";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VOID — Archive 01 / Underground Luxury Streetwear" },
      { name: "description", content: "Technical silhouettes for the modern nomad. Designed in Tokyo. Produced in silence. We don't follow trends." },
      { property: "og:title", content: "VOID — Archive 01" },
      { property: "og:description", content: "An underground luxury streetwear movement. Limited releases. No restocks." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-onyx text-bone min-h-screen overflow-x-hidden">
      <Nav />
      <Hero />
      <Marquee />
      <Collections />
      <Drop />
      <Lookbook />
      <Stylist />
      <Culture />
      <Footer />
    </main>
  );
}
