import Link from "next/link";

export const metadata = { title: "Terms and Conditions" };

export default function Terms() {
  return <main className="container-pb section-space legal-copy" id="main-content">
    <h1 className="page-heading">Terms and Conditions</h1>
    <h2>Offers and license duration</h2>
    <p>The pricing section displays available software offers in Sri Lankan rupees and the license duration for each plan. Ask PaperBloom to confirm the offer, licensed use and any renewal terms before paying.</p>
    <h2>Orders and activation</h2>
    <p>Sending a WhatsApp purchase request starts an enquiry. PaperBloom confirms the payment instructions and handles software activation after confirming the order. Follow the <Link className="underline" href="/license/">activation instructions</Link> to share the Device ID after purchase.</p>
    <h2>Installers and trials</h2>
    <p>Check the <Link className="underline" href="/downloads/">Download Centre</Link> for current versions, Windows requirements and installers. Trial access varies by product. See each product’s trial details before installing or requesting access.</p>
    <h2>Questions about an order</h2>
    <p>For payment, cancellations, refunds or activation questions, contact <Link className="underline" href="/contact/">PaperBloom support</Link>.</p>
  </main>;
}
