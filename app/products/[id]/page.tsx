import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProductShot, ScreenshotGallery, VideoCard } from "@/components/gallery";
import { BuyButton, TrialButton } from "@/components/sales";
import { DownloadButton, FeatureGrid, SectionTitle } from "@/components/ui";
import { getProduct, products } from "@/config/products";
import { plans } from "@/config/pricing";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).id);
  return product ? { title: product.name, description: product.description } : {};
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).id);
  if (!product) notFound();
  const plan = plans.find((option) => option.id === product.id);

  return <main id="main-content">
    <section className={product.accent === "green" ? "bloom-section" : "hero"}>
      <div className="container-pb section-space grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="eyebrow hero-kicker">{product.subtitle}</p>
          <h1 className="page-heading text-white">{product.name}</h1>
          <p className="page-lead text-slate-200">{product.description}</p>
          <div className="actions"><BuyButton plan={plan} /><TrialButton product={product} /><Link className="btn-outline-light" href="#features">Explore Features</Link></div>
        </div>
        <div className="device-frame"><ProductShot shot={product.screenshots[0]} eager sizes="(min-width: 1024px) 45vw, 92vw" /></div>
      </div>
    </section>
    <section className="container-pb section-space" id="features">
      <SectionTitle title={product.desktopName + " features"} />
      <FeatureGrid product={product} />
      {product.id === "bloomconnect" && <p className="mt-4 text-slate-600">BloomConnect is an independent product. WhatsApp and Meta are trademarks of their respective owners.</p>}
      <div className="product-gallery"><h3>Explore the workspace</h3><ScreenshotGallery shots={product.screenshots} /></div>
    </section>
    {product.tutorials.length > 0 && <section className="container-pb pb-16" id="videos">
      <SectionTitle title="Watch the software in action" />
      <div className="video-grid mt-6">{product.tutorials.map((tutorial) => <VideoCard key={tutorial.id} tutorial={tutorial} shot={product.screenshots[0]} />)}</div>
    </section>}
    <section className="container-pb support-strip">
      <div><h2>Get {product.desktopName} for Windows</h2><p>Find system requirements and installation steps in the Download Centre.</p></div>
      <div className="actions"><DownloadButton product={product} /><Link className="btn-secondary" href="/downloads/">Download Centre</Link></div>
    </section>
  </main>;
}
