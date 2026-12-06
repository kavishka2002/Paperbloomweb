import Link from "next/link";
import { DownloadPanel } from "@/components/ui";
import { products } from "@/config/products";

export const metadata = { title: "Windows Download Centre", description: "Download PaperBloom and BloomConnect Windows installers, check system requirements and find installation support." };

export default function Downloads() {
  return <main id="main-content">
    <section className="hero text-white">
      <div className="container-pb section-space">
        <p className="eyebrow hero-kicker">PaperBloom software</p>
        <h1 className="page-heading">Windows Download Centre</h1>
        <p className="page-lead text-slate-200">Get the direct EXE installer for the software you use in your shop.</p>
        <div className="actions"><a className="btn-outline-light" href="#installation">Installation guide</a><Link className="btn-outline-light" href="/contact/">Get support</Link></div>
      </div>
    </section>
    <div className="container-pb section-space">
      <div className="downloads-grid !mt-0">{products.map((product) => <DownloadPanel key={product.id} product={product} />)}</div>
      <section className="installation mt-8" id="installation">
        <h2>Install and activate</h2>
        <ol>
          <li>Check the compatibility details for your product and download its Windows EXE.</li>
          <li>Open the installer and follow the setup prompts.</li>
          <li>Launch the desktop app. If you have purchased a license, open <strong>License / Activate</strong> and follow the activation guide.</li>
        </ol>
        <div className="actions"><Link className="btn-primary" href="/license/">Activation guide</Link><Link className="btn-secondary" href="/tutorials/">Video tutorials</Link></div>
      </section>
    </div>
  </main>;
}
