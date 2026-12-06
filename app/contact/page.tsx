import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { site, whatsappUrl } from "@/config/site";

export const metadata = { title: "Customer support" };

const topics = [
  ["Installation", "Hello PaperBloom, I need help installing my software.", "Download and run the Windows installer, then open the app after setup."],
  ["Activation", "Hello PaperBloom, I need help activating my software.", "Open License / Activate in the app and send the displayed Device ID to PaperBloom after purchase."],
  ["Purchasing", "Hello PaperBloom, I have a purchase enquiry.", "Choose an offer, enter your contact details and send the prefilled order message. PaperBloom will confirm payment and activation details."],
  ["Updates", "Hello PaperBloom, I need help updating my software.", "Find the currently published installer versions in the Download Centre. Message us for help with your setup."],
] as const;

export default function Contact() {
  return <main className="container-pb section-space" id="main-content">
    <h1 className="page-heading">Customer support</h1>
    <p className="page-lead text-slate-600">Get in touch with Team PaperBloom for purchase details, installation, updates or license activation.</p>
    <div className="actions">
      <a className="btn-whatsapp" href={whatsappUrl()}><MessageCircle size={19} aria-hidden /> WhatsApp {site.phone}</a>
      <a className="btn-secondary" href={"tel:" + site.phoneInternational}><Phone size={18} aria-hidden /> Call {site.phone}</a>
      {site.email && <a className="btn-secondary" href={"mailto:" + site.email}>{site.email}</a>}
      {site.socials.map((social) => <a key={social.url} className="btn-secondary" href={social.url}>{social.label}</a>)}
    </div>
    <section className="faq mt-8">
      <h2 className="mb-3">Frequently asked questions</h2>
      {topics.map(([topic, message, answer]) => <details key={topic}><summary>How do I get help with {topic.toLowerCase()}?</summary><p>{answer}</p><a className="btn-secondary mt-3" href={whatsappUrl(message)}>Ask about {topic.toLowerCase()}</a></details>)}
    </section>
    <div className="actions"><Link className="btn-primary" href="/tutorials/">Video tutorials</Link><Link className="btn-secondary" href="/downloads/#installation">Installation guide</Link><Link className="btn-secondary" href="/license/">Activation guide</Link></div>
  </main>;
}
