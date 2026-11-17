import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Grid2X2, Rows3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import fashionPreview from "@/assets/demo-ag.webp.asset.json";
import photographyPreview from "@/assets/demo-at.webp.asset.json";
import lifestylePreview from "@/assets/demo-atharv2.webp.asset.json";
import storePreview from "@/assets/demo-atharv.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A’s Demo work — Atharv Gupta" },
      {
        name: "description",
        content:
          "Explore Atharv Gupta’s demo websites for fashion creators, photographers, personal brands, and online stores.",
      },
      { property: "og:title", content: "A’s Demo work — Atharv Gupta" },
      {
        property: "og:description",
        content:
          "A collection of demo websites for creators and brands, with homepage previews and live website links.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const demos = [
  {
    name: "Avval Joshi",
    category: "Fashion & entertainment",
    url: "https://ag.athrv.workers.dev/",
    image: fashionPreview.url,
    description:
      "A fashion creator’s personal website with style edits, featured looks, and a dedicated space for brand collaborations.",
  },
  {
    name: "Aria Vale",
    category: "Photography & creator shop",
    url: "https://at.athrv.workers.dev/",
    image: photographyPreview.url,
    description:
      "A cinematic photography portfolio featuring selected work, brand partnerships, and a shop for presets, courses, and prints.",
  },
  {
    name: "William Gilbert",
    category: "Fashion & lifestyle",
    url: "https://atharv2.gt.tc/",
    image: lifestylePreview.url,
    description:
      "A personal brand website bringing together fashion inspiration, everyday stories, travel, and creative collaborations.",
  },
  {
    name: "The Greenstore",
    category: "Plant shop & e-commerce",
    url: "https://atharv.gt.tc/",
    image: storePreview.url,
    description:
      "An online plant store with a browsable product collection, shopping cart, customer stories, and gift cards.",
  },
];

function Index() {
  const [viewAll, setViewAll] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);

  function scrollGallery(direction: number) {
    const gallery = galleryRef.current;
    if (!gallery) return;
    const card = gallery.firstElementChild;
    const distance = (card?.getBoundingClientRect().width ?? gallery.clientWidth) + 24;
    gallery.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <main className="flex min-h-svh flex-col bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span className="text-lg font-semibold">
            Atharv <span className="text-primary">Gupta</span>
          </span>
          <span className="badge">Websites for creators & brands</span>
        </div>
      </header>

      <section
        aria-labelledby="demo-heading"
        className="mx-auto w-full max-w-6xl flex-1 px-6 py-16 md:py-24"
      >
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h1
            id="demo-heading"
            className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl"
          >
            A’s <span className="text-primary">Demo work</span>
          </h1>
          <div className="flex items-center gap-3">
            {!viewAll && (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => scrollGallery(-1)}
                  aria-label="Previous demo"
                  title="Previous demo"
                >
                  <ArrowLeft />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => scrollGallery(1)}
                  aria-label="Next demo"
                  title="Next demo"
                >
                  <ArrowRight />
                </Button>
              </div>
            )}
            <Button
              variant="outline"
              aria-expanded={viewAll}
              aria-controls="demo-gallery"
              onClick={() => setViewAll((current) => !current)}
            >
              {viewAll ? <Rows3 /> : <Grid2X2 />}
              {viewAll ? "Show less" : "View all"}
            </Button>
          </div>
        </div>

        <div
          id="demo-gallery"
          ref={galleryRef}
          className={
            viewAll
              ? "grid grid-cols-1 gap-6 sm:grid-cols-2"
              : "flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 [scrollbar-color:var(--primary)_var(--secondary)] [scrollbar-width:thin]"
          }
        >
          {demos.map((demo) => (
            <a
              key={demo.url}
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${demo.name} demo website (opens in a new tab)`}
              className={`group flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${viewAll ? "" : "w-[86%] shrink-0 snap-start sm:w-[64%] lg:w-[44%]"}`}
            >
              <img
                src={demo.image}
                alt={`${demo.name} website homepage`}
                width={1280}
                height={720}
                className="aspect-video w-full border-b border-border object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-primary">{demo.category}</p>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <h2 className="text-xl font-medium md:text-2xl">{demo.name}</h2>
                  <ArrowUpRight
                    className="size-5 shrink-0 text-primary transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {demo.description}
                </p>
                <span className="mt-6 break-all border-t border-border pt-4 text-xs text-muted-foreground group-hover:text-primary">
                  {demo.url.replace("https://", "").replace(/\/$/, "")}
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-sm text-muted-foreground">
          <span>Atharv Gupta — Websites for creators & brands</span>
          <span>Turn your fame into a thriving business.</span>
        </div>
      </footer>
    </main>
  );
}
