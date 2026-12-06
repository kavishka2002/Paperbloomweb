import Link from "next/link";
import { site } from "@/config/site";

export const metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return <main className="container-pb section-space legal-copy" id="main-content">
    <h1 className="page-heading">Privacy Policy</h1>
    <p>This page describes how the {site.name} website handles information you enter when you browse products and request a purchase.</p>
    <h2>Purchase enquiries</h2>
    <p>The purchase form uses your name, phone number and optional Device ID to prepare a WhatsApp message in your browser. The form does not save those values to a PaperBloom website database. You can review the message before sending it in WhatsApp.</p>
    <h2>Services you open</h2>
    <p>WhatsApp, YouTube, the online demo, payment links and installer hosts are separate services. Their privacy policies apply when you use those services. Embedded YouTube videos load when you choose to play them.</p>
    <h2>Contact</h2>
    <p>Contact <Link href="/contact/" className="underline">{site.name} support</Link> for questions about your information or a purchase enquiry.</p>
  </main>;
}
