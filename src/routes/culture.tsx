import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Culture } from "@/components/site/Culture";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/culture")({
  head: () => ({
    meta: [
      { title: "Culture — VOID Archive 01" },
      { name: "description", content: "A movement, not a market. Worn by the underground." },
      { property: "og:title", content: "Culture — VOID" },
      { property: "og:description", content: "Inside the atelier, the flagship, and the streets." },
    ],
  }),
  component: CulturePage,
});

function CulturePage() {
  return (
    <main className="bg-onyx text-bone min-h-screen overflow-x-hidden">
      <Nav />
      <PageHeader
        index="05"
        eyebrow="Movement"
        title="Worn by the underground."
        description="Documentation from the atelier, the flagship, and the citizens who carry the archive into the night."
      />
      <Culture />
      <Footer />
    </main>
  );
}
