import Link from "next/link";
import { site, whatsappUrl } from "@/config/site";

export const metadata = { title: "Software activation" };

export default function License() {
  return <main className="container-pb section-space" id="main-content">
    <h1 className="page-heading">Activate your software</h1>
    <p className="page-lead text-slate-600">After purchase, send your Device ID to Team PaperBloom so we can activate the license you selected.</p>
    <section className="installation mt-8 max-w-3xl">
      <h2>Activation steps</h2>
      <ol>
        <li>Open the software.</li>
        <li>Select <strong>License / Activate</strong> in the bottom-right corner.</li>
        <li>Copy the <strong>Device ID</strong> shown on screen.</li>
        <li>Send the Device ID to <strong>{site.phone}</strong> on WhatsApp.</li>
      </ol>
      <div className="actions"><a className="btn-whatsapp" href={whatsappUrl("Hello PaperBloom, I need help activating my software.")}>WhatsApp Activation Support</a><Link className="btn-secondary" href="/#pricing">View license options</Link></div>
    </section>
  </main>;
}
