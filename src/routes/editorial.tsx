import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Lookbook } from "@/components/site/Lookbook";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/editorial")({
  head: () => ({
    meta: [
      { title: "Editorial — VOID Archive 01" },
      { name: "description", content: "Anonymous in the concrete jungle. Plates 01—12 captured in Berlin, MMXXIV." },
      { property: "og:title", content: "Editorial — VOID" },
      { property: "og:description", content: "A cinematic lookbook documenting the underground." },
    ],
  }),
  component: EditorialPage,
});

function EditorialPage() {
  return (
    <main className="bg-onyx text-bone min-h-screen overflow-x-hidden">
      <Nav />
      <PageHeader
        index="03"
        eyebrow="Editorial Plates"
        title="A document of the underground."
        description="Plates 01—12. Photographed across the brutalist corridors of Berlin and Osaka during the FW24 cycle. No retouching. No staging."
      />
      <Lookbook />
      <Footer />
    </main>
  );
}
