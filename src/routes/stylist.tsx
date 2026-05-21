import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Stylist } from "@/components/site/Stylist";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/stylist")({
  head: () => ({
    meta: [
      { title: "Neural Stylist — VOID Archive 01" },
      { name: "description", content: "Build your fit. A synthesis engine for climate, palette, and intention." },
      { property: "og:title", content: "Neural Stylist — VOID" },
      { property: "og:description", content: "Compose silhouettes layer by layer." },
    ],
  }),
  component: StylistPage,
});

function StylistPage() {
  return (
    <main className="bg-onyx text-bone min-h-screen overflow-x-hidden">
      <Nav />
      <PageHeader
        index="04"
        eyebrow="Neural Engine v2"
        title="Build your fit."
        description="An interactive synthesis engine. Cycle through base, mid, shell, lower, and accessory layers to compose a silhouette tuned to your environment."
      />
      <Stylist />
      <Footer />
    </main>
  );
}
