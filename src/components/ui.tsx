import Link from "next/link";
import { Check, Download, Monitor } from "lucide-react";
import { installerUrl, type Product } from "@/config/products";
import { ProductShot } from "./gallery";

export function SectionTitle({ eyebrow, title, body }: { eyebrow?: string; title: string; body?: string }) {
  return <div className="section-title">
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2>{title}</h2>
    {body && <p>{body}</p>}
  </div>;
}

export function FeatureGrid({ product }: { product: Product }) {
  return <ul className="feature-grid">
    {product.features.map((feature) => <li key={feature}><Check size={18} aria-hidden />{feature}</li>)}
  </ul>;
}

export function DownloadButton({ product }: { product: Product }) {
  const url = installerUrl(product);
  if (!url) return <span className="installer-button disabled" aria-disabled="true">Download unavailable</span>;
  return <a className={"installer-button installer-" + product.accent} href={url}>
    <Download size={21} aria-hidden />
    <span><strong>Download {product.desktopName}</strong><small>Windows · v{product.version}</small></span>
  </a>;
}

export function DownloadPanel({ product }: { product: Product }) {
  const url = installerUrl(product);
  const details = [
    { label: "Version", value: product.version },
    { label: "Installer file", value: url.split("/").pop() },
    { label: "Installer size", value: product.fileSize },
    { label: "Release date", value: product.releaseDate },
    { label: "SHA-256", value: product.checksum },
  ].filter((detail) => detail.value);

  return <article className={"download-card accent-" + product.accent}>
    <div className="download-preview"><ProductShot shot={product.screenshots[0]} sizes="(min-width: 1024px) 45vw, 100vw" /></div>
    <div className="download-content">
      <h2>{product.desktopName}</h2>
      <p>{product.description}</p>
      <dl className="download-meta">{details.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <ul className="compatibility">{product.systemRequirements.map((requirement) => <li key={requirement}><Monitor size={16} aria-hidden />{requirement}</li>)}</ul>
      {(product.releaseNotes.length > 0 || product.releaseNotesUrl) && <details className="bank-details"><summary>Release notes</summary>{product.releaseNotes.length > 0 && <ul className="mt-3 list-disc pl-5">{product.releaseNotes.map((note) => <li key={note}>{note}</li>)}</ul>}{product.releaseNotesUrl && <a className="mt-3 inline-block font-bold text-violet-800 underline" href={product.releaseNotesUrl}>View full changelog</a>}</details>}
      <div className="mt-6"><DownloadButton product={product} /></div>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link className="btn-secondary" href="/downloads/#installation">Installation guide</Link>
        <Link className="btn-secondary" href="/contact/">Get support</Link>
      </div>
    </div>
  </article>;
}

