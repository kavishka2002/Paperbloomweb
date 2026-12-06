import Link from "next/link";
import { BadgeCheck, BookOpen, Calculator, Download, FileText, HeartHandshake, ImageIcon, Layers3, MessageCircle, Monitor, Play, Printer, RefreshCw, ScanLine, Shapes, Sparkles, Tags, WifiOff, Workflow, Zap } from "lucide-react";
import { ProductShot, ScreenshotGallery, VideoCard } from "@/components/gallery";
import { PromotionWindow } from "@/components/promotion";
import { promotion } from "@/config/offers";
import { FadeIn } from "@/components/motion";
import { BuyButton, FreeTrial, Pricing, Reviews, SpecialOffer, TrialButton } from "@/components/sales";
import { DownloadButton, SectionTitle } from "@/components/ui";
import { getProduct, installerUrl, products, youtubeUrl } from "@/config/products";
import { plans, planPrice, currency } from "@/config/pricing";

const paper = getProduct("paperbloom")!;
const bloom = getProduct("bloomconnect")!;
const featureChips = [
  [Shapes, "100+ Sticker Templates"], [ImageIcon, "1,000+ Colouring Pictures"], [FileText, "Smart PDF Tools"],
  [MessageCircle, "WhatsApp Printing"], [Calculator, "Automatic Price Calculation"], [Printer, "Easy Print Management"],
] as const;
const workflow = [
  [MessageCircle, "Customer message"], [FileText, "Document preview"], [ScanLine, "Print settings"],
  [Printer, "Print queue"], [BadgeCheck, "Order ready"],
] as const;
const benefits = [
  [Sparkles, "Easy to use", "Keep common design and print tasks within reach."],
  [Printer, "Built for print shops", "Handle customer files, print settings and orders in one workflow."],
  [Zap, "Save time on repeat work", "Reuse designs and calculate print prices automatically."],
  [BadgeCheck, "Professional output", "Prepare consistent labels, documents and customer prints."],
  [RefreshCw, "Software updates", "Find the latest published Windows installers in the Download Centre."],
  [HeartHandshake, "Direct customer support", "Reach the PaperBloom team on WhatsApp for setup and activation."],
  [WifiOff, "Offline tools", "Use PaperBloom’s supported desktop features offline."],
  [Tags, "Affordable packages", "Pick the software and license that fit your shop."],
] as const;

function ProductStructuredData() {
  const data = products.map((product) => {
    const plan = plans.find((item) => item.id === product.id);
    const price = plan ? planPrice(plan) : null;
    return {
      "@context": "https://schema.org", "@type": ["Product", "SoftwareApplication"],
      name: product.name, description: product.description, operatingSystem: "Windows",
      applicationCategory: "BusinessApplication", softwareVersion: product.version,
      downloadUrl: installerUrl(product) || undefined,
      offers: price === null ? undefined : { "@type": "Offer", price, priceCurrency: currency },
    };
  });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

function Hero() {
  return <section className="hero">
    <div className="hero-gridlines" aria-hidden="true" />
    <div className="container-pb hero-inner">
      <FadeIn className="hero-copy">
        <p className="eyebrow hero-kicker"><Sparkles size={16} aria-hidden /> Windows software for bookshops & print centres</p>
        <h1>Create More.<br />Print Smarter.<br /><span>Grow Faster.</span></h1>
        <p className="hero-subtitle">Powerful Software. Beautiful Designs. Smarter Business.</p>
        <p className="hero-description">Discover the all-in-one software solutions designed to simplify your daily work, transform your print shop and unlock new business possibilities.</p>
        <div className="actions">
          <Link className="btn-primary" href="#products">Explore Our Software</Link>
          {products.some((product) => product.trial) && <Link className="btn-outline-light" href="#trial"><Play size={17} aria-hidden /> Try for Free</Link>}
        </div>
        {promotion.enabled && plans.some((plan) => plan.id === promotion.planId && planPrice(plan) !== null) && <PromotionWindow window={promotion}><Link className="hero-offer-link" href="#offers">View Special Offers</Link></PromotionWindow>}
      </FadeIn>
      <FadeIn className="hero-composition">
        <figure className="desktop hero-desktop">
          <div className="device-frame"><div className="device-toolbar"><span /><span /><span /><b>{paper.desktopName} · Sticker Studio</b></div><ProductShot shot={paper.screenshots[0]} sizes="(min-width: 1024px) 46vw, 90vw" eager /></div>
          <div className="desktop-stand" aria-hidden="true" />
        </figure>
        <figure className="laptop hero-laptop">
          <div className="device-frame"><div className="device-toolbar"><span /><span /><span /><b>{bloom.desktopName} · Print Studio</b></div><ProductShot shot={bloom.screenshots[0]} sizes="(min-width: 1024px) 30vw, 64vw" eager /></div>
          <div className="laptop-base" aria-hidden="true" />
        </figure>
      </FadeIn>
    </div>
    <div className="container-pb hero-features">{featureChips.map(([Icon, label], index) => <span className={index > 2 ? "green-chip" : ""} key={label}><Icon size={18} aria-hidden />{label}</span>)}</div>
  </section>;
}

function ProductShowcase() {
  const paperPlan = plans.find((plan) => plan.id === paper.id);
  const bloomPlan = plans.find((plan) => plan.id === bloom.id);

  return <>
    <section className="container-pb section-space" id="products">
      <div className="showcase-heading" id="features">
        <SectionTitle eyebrow={paper.desktopName + " · Design & print"} title="Everything You Need to Create, Design & Print." body={paper.description} />
        <div className="actions">
          <BuyButton plan={paperPlan} />
          <TrialButton product={paper} />
          <Link className="btn-secondary" href={"/products/" + paper.id + "/#features"}>Explore All Features</Link>
          {paper.tutorials[0] && <a className="btn-secondary" href={youtubeUrl(paper.tutorials[0].id)}><Play size={16} aria-hidden /> Watch Demo</a>}
        </div>
      </div>
      <div className="bento-grid">
        <article className="bento-card bento-main">
          <div><Shapes aria-hidden /><h3>School Name Sticker Studio</h3><p>Browse 100+ sticker templates, customize labels and prepare a sheet for printing.</p></div>
          <ProductShot shot={paper.screenshots[0]} sizes="(min-width: 1024px) 55vw, 92vw" />
        </article>
        <article className="bento-card bento-cover">
          <div><BookOpen aria-hidden /><h3>Book cover designs</h3><p>Personalize school book covers and subject labels.</p></div>
          <ProductShot shot={paper.screenshots.find((shot) => shot.category === "Book covers")} sizes="(min-width: 1024px) 35vw, 92vw" />
        </article>
        <article className="bento-card bento-print">
          <div><Printer aria-hidden /><h3>Custom Print Studio</h3><p>Arrange photos, labels and sticker sheets for print.</p></div>
          <ProductShot shot={paper.screenshots.find((shot) => shot.category === "Printing")} sizes="(min-width: 1024px) 35vw, 92vw" />
        </article>
        <article className="bento-card bento-examples">
          <div><Layers3 aria-hidden /><h3>Documents and learning materials</h3><p>Build CVs and affidavits, make worksheets, and browse Grade 6–9 papers and O/L past papers.</p></div>
          <img className="template-poster" src="/images/offers/paperbloom-templates.webp" alt="PaperBloom promotional examples of CV templates, worksheets, term test papers and print-ready designs" width={900} height={900} loading="lazy" />
        </article>
      </div>
      <div className="product-gallery"><h3>Explore the {paper.desktopName} workspace</h3><ScreenshotGallery shots={paper.screenshots} /></div>
    </section>
    <section className="bloom-section section-space" id="bloomconnect">
      <div className="container-pb">
        <div className="bloom-grid">
          <div>
            <SectionTitle eyebrow={bloom.desktopName + " · WhatsApp to Print"} title="From WhatsApp Message to Printed Document." body="Spend less time downloading files and more time serving customers." />
            <div className="actions">
              <BuyButton plan={bloomPlan} />
              <TrialButton product={bloom} />
              <Link className="btn-outline-light" href="#bloom-video"><Play size={16} aria-hidden /> Watch How It Works</Link>
              <Link className="btn-outline-light" href={"/products/" + bloom.id + "/#features"}>Explore Features</Link>
            </div>
          </div>
          <ScreenshotGallery shots={bloom.screenshots} />
        </div>
        <ol className="workflow" aria-label="BloomConnect printing workflow">
          {workflow.map(([Icon, label]) => <li key={label}><Icon size={24} aria-hidden /><span>{label}</span></li>)}
        </ol>
        <p className="bloom-footnote">BloomConnect is an independent product. WhatsApp and Meta are trademarks of their respective owners.</p>
        {bloom.tutorials.length > 0 && <div className="bloom-videos" id="bloom-video">
          <h3>See BloomConnect in action</h3>
          <div className="video-grid">{bloom.tutorials.map((tutorial) => <VideoCard key={tutorial.id} tutorial={tutorial} shot={bloom.screenshots[0]} />)}</div>
        </div>}
      </div>
    </section>
  </>;
}

export default function Home() {
  return <main id="main-content">
    <ProductStructuredData />
    <Hero />
    <section className="container-pb quick-downloads" aria-label="Direct Windows downloads">
      {products.map((product) => <DownloadButton key={product.id} product={product} />)}
      <Link className="btn-secondary" href="/downloads/"><Download size={18} aria-hidden /> Download Centre</Link>
    </section>
    <SpecialOffer />
    <ProductShowcase />
    <Pricing />
    <FreeTrial />
    <section className="why-section section-space">
      <div className="container-pb">
        <SectionTitle eyebrow="Why PaperBloom" title="Built around the work you do every day." />
        <div className="benefit-grid">{benefits.map(([Icon, title, description]) => <article key={title}><Icon size={24} aria-hidden /><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div>
    </section>
    <Reviews />
    <section className="container-pb support-strip support-with-art">
      <img src="/images/offers/print-manager-community.webp" alt="" width={480} height={480} loading="lazy" />
      <div><h2>Need help getting started?</h2><p>Find installation steps, activation instructions and video walkthroughs.</p></div>
      <div className="actions"><Link className="btn-primary" href="/contact/"><MessageCircle size={18} aria-hidden /> Contact Support</Link><Link className="btn-secondary" href="/tutorials/"><Monitor size={18} aria-hidden /> Watch Tutorials</Link></div>
    </section>
  </main>;
}

