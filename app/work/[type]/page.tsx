import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { gallery2d, gallery3d } from "@/lib/gallery-data";

const config = {
  "2d": {
    title: "2D Drafting",
    heading: "2D Drafting Gallery",
    description: "CAD drafting and technical drawing samples.",
    items: gallery2d,
  },
  "3d": {
    title: "3D Modeling",
    heading: "3D Modeling Gallery",
    description: "3D CAD modeling and visualization samples.",
    items: gallery3d,
  },
} as const;

export type WorkType = keyof typeof config;

export function generateStaticParams() {
  return [{ type: "2d" }, { type: "3d" }];
}

export function generateMetadata({
  params,
}: {
  params: { type: string };
}): Metadata {
  const c = config[params.type as WorkType];
  if (!c) return { title: "Gallery" };
  return {
    title: `${c.title} | Aaditya Engineering Associates`,
    description: c.description,
  };
}

export default function WorkGalleryPage({
  params,
}: {
  params: { type: string };
}) {
  const c = config[params.type as WorkType];
  if (!c) notFound();

  return (
    <div className="hero-bg min-h-screen">
      <header
        style={{
          padding: "1.25rem 2rem",
          borderBottom: "1px solid rgba(201,168,76,0.12)",
          position: "sticky",
          top: 0,
          zIndex: 10,
          background: "rgba(10,22,40,0.92)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <Link
            href="/#work-samples"
            className="font-heading text-gold-light contact-link"
            style={{
              fontSize: "0.9rem",
              letterSpacing: "0.08em",
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
            }}
          >
            ← Back to home
          </Link>
        </div>
      </header>

      <main style={{ padding: "3rem 2rem 5rem", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <p
            className="font-heading text-gold"
            style={{ fontSize: "0.85rem", letterSpacing: "0.2em", marginBottom: "0.75rem" }}
          >
            CAD SAMPLES
          </p>
          <h1
            className="font-display"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", fontWeight: 700 }}
          >
            {c.heading}
          </h1>
          <div className="divider-gold" style={{ width: "100px", margin: "1rem auto 0" }} />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {c.items.map((item) => (
            <article
              key={item.src}
              className="service-card"
              style={{
                borderRadius: "14px",
                padding: "0.75rem",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "4 / 3",
                  borderRadius: "10px",
                  overflow: "hidden",
                  border: "1px solid rgba(201,168,76,0.2)",
                }}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 700px) 100vw, 320px"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
