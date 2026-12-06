import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CreditCard } from "lucide-react";
import { PurchaseForm } from "@/components/purchase-form";
import { plans, planPrice, money, licenseDuration } from "@/config/pricing";
import { productName } from "@/config/products";
import { site } from "@/config/site";

export function generateStaticParams() {
  return plans.filter((plan) => planPrice(plan) !== null).map((plan) => ({ id: plan.id }));
}

export const dynamicParams = false;
export const metadata: Metadata = { title: "Purchase software", robots: { index: false, follow: true } };

export default async function Purchase({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const plan = plans.find((option) => option.id === id);
  const price = plan && planPrice(plan);
  if (!plan || price == null) notFound();
  const name = plan.name || productName(plan.products[0]);
  const duration = licenseDuration(plan.licenseMonths);
  const bank = site.bankTransfer;

  return (
    <main className="container-pb section-space" id="main-content">
      <Link href="/#pricing" className="btn-secondary">Back to pricing</Link>
      <h1 className="page-heading mt-7">Buy {name}</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="purchase-summary">
          <CreditCard size={30} aria-hidden />
          <h2>{name}</h2>
          <p className="price-tag">{money(price)}</p>
          <p>{duration}</p>
          <ul>{plan.highlights.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          {plan.paymentUrl && <a className="btn-light mt-5" href={plan.paymentUrl}>Open payment link</a>}
          {bank && <details className="bank-details">
            <summary>Bank transfer details</summary>
            <dl>
              <div><dt>Bank</dt><dd>{bank.bank}</dd></div>
              <div><dt>Branch</dt><dd>{bank.branch}</dd></div>
              <div><dt>Account number</dt><dd>{bank.account}</dd></div>
              <div><dt>Account holder</dt><dd>{bank.holder}</dd></div>
            </dl>
          </details>}
          <Link href="/license" className="mt-5 inline-block underline underline-offset-4">How activation works</Link>
        </section>
        <div>
          <PurchaseForm name={name} price={money(price)} duration={duration} requestDeviceId={plan.requestDeviceId} />
          {plan.id === "bundle" && <img className="bundle-purchase-poster" src="/images/offers/bundle-overview.webp" width={880} height={936} loading="lazy" alt="PaperBloom and BloomConnect features included in the bundle" />}
        </div>
      </div>
    </main>
  );
}

