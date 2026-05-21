import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Collections } from "@/components/site/Collections";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — VOID Archive 01" },
      { name: "description", content: "The Void Series. Technical silhouettes built from heavy textile and silence." },
      { property: "og:title", content: "Collections — VOID" },
      { property: "og:description", content: "Limited release garments. No restocks." },
    ],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  return (
    <main className="bg-onyx text-bone min-h-screen overflow-x-hidden">
      <Nav />
      <PageHeader
        index="01"
        eyebrow="Series FW24"
        title="The Void Series."
        description="Forty-two pieces engineered for the modern nomad. Each garment is constructed in small batches across Tokyo and Berlin — released once, never restocked."
      />
      <Collections />
      <Footer />
    </main>
  );
}
