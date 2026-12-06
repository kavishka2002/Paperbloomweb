import Link from "next/link";
import { Check, Gift, MessageCircle, Play } from "lucide-react";
import { products, productName, type Product } from "@/config/products";
import { plans, planPrice, savings, money, licenseDuration, type Plan } from "@/config/pricing";
import { promotion } from "@/config/offers";
import { site, whatsappUrl } from "@/config/site";
import { ProductShot } from "./gallery";
import { PromotionWindow } from "./promotion";
import { SectionTitle } from "./ui";

export function BuyButton({ plan, label = "Buy Now" }: { plan?: Plan; label?: string }) {
  return plan && planPrice(plan) !== null ? <Link className="btn-primary" href={"/buy/" + plan.id + "/"}>{label}</Link> : null;
}

export function TrialButton({ product }: { product: Product }) {
  if (!product.trial) return null;
  if (product.trial.kind === "installer") return <a className="btn-secondary" href={product.trial.url}>Download Free Trial</a>;
  if (product.trial.kind === "online") return <Link className="btn-secondary" href={"/#trial-" + product.id}>Try the online demo</Link>;
  return <a className="btn-secondary" href={whatsappUrl("Hello PaperBloom, I would like to try " + product.desktopName + ".")}>Request Free Trial</a>;
}

export function Pricing() {
  const enabled = plans.filter((plan) => planPrice(plan) !== null);
  if (!enabled.length) return null;

  return <section className="section-space pricing-section" id="pricing">
    <div className="container-pb">
      <SectionTitle eyebrow="Pricing" title="Find the right fit for your shop." body="Choose a Windows license and contact PaperBloom on WhatsApp for payment and activation." />
      <div className={"pricing-grid plans-" + enabled.length}>
        {enabled.map((plan) => {
          const price = planPrice(plan)!;
          const discount = savings(plan);
          const included = products.filter((product) => plan.products.includes(product.id));
          const name = plan.name || productName(plan.products[0]);
          return <article key={plan.id} className={"price-card " + (plan.id === "bundle" ? " featured-plan" : "")}>
            <div className="price-card-heading"><h3>{name}</h3>{plan.label && <span className="offer-label">{plan.label}</span>}</div>
            <p className="price-tag">{money(price)}</p>
            <p>{licenseDuration(plan.licenseMonths)}</p>
            {discount && <p className="price-discount"><del>{money(discount.original)}</del>{plan.compareStandalone ? " separately ? " : " "}<strong>Save {money(discount.amount)} · {discount.percent}% off</strong></p>}
            <ul>
              {[...plan.highlights, plan.support, plan.updates].filter(Boolean).map((feature) => <li key={feature}><Check size={17} aria-hidden />{feature}</li>)}
              {included.map((product) => product.trial && <li key={product.id}><Check size={17} aria-hidden />{product.trial.days ? product.trial.days + "-day trial" : product.trial.kind === "online" ? "Free online demo" : "Free trial on request"}{included.length > 1 ? " · " + product.desktopName : ""}</li>)}
            </ul>
            <div className="actions">
              <BuyButton plan={plan} />
              <a className="btn-whatsapp" href={whatsappUrl("Hello PaperBloom, I would like to purchase " + name + ". Please share the payment and activation details.")}><MessageCircle size={18} aria-hidden /> WhatsApp Purchase</a>
            </div>
            <div className="actions">{included.map((product) => <TrialButton key={product.id} product={product} />)}</div>
          </article>;
        })}
      </div>
    </div>
  </section>;
}

export function SpecialOffer() {
  const plan = plans.find((option) => option.id === promotion.planId);
  const price = plan && planPrice(plan);
  if (!promotion.enabled || !plan || price == null) return null;
  const discount = savings(plan);
  const name = plan.name || productName(plan.products[0]);
  const included = products.filter((product) => plan.products.includes(product.id));
  const expiry = promotion.endsAt && Number.isFinite(Date.parse(promotion.endsAt)) ? new Intl.DateTimeFormat("en-LK", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Colombo" }).format(new Date(promotion.endsAt)) : "";

  return <PromotionWindow window={promotion}>
    <section className="offer-section" id="offers">
      <div className="container-pb offer-grid">
        <div>
          <p className="offer-label"><Gift size={17} aria-hidden /> {promotion.label}</p>
          <h2>{promotion.headline}</h2>
          <p>{promotion.description}</p>
          <div className="offer-price"><strong>{money(price)}</strong>{discount && <><del>{money(discount.original)}</del>{plan.compareStandalone && <small>when bought separately</small>}<span>Save {money(discount.amount)}</span></>}</div>
          {expiry && <p>Offer ends <time dateTime={promotion.endsAt}>{expiry} Sri Lanka time</time></p>}
          {promotion.bonuses?.length ? <ul className="mt-4 list-disc pl-6">{promotion.bonuses.map((bonus) => <li key={bonus}>{bonus}</li>)}</ul> : null}
          <div className="actions">
            <Link className="btn-light" href={"/buy/" + plan.id + "/"}>{plan.id === "bundle" ? "Buy Bundle" : "Buy " + name}</Link>
            <a className="btn-outline-light" href={whatsappUrl("Hello PaperBloom, I would like to know more about the offer for " + name + ".")}><MessageCircle size={18} aria-hidden /> WhatsApp Enquiry</a>
          </div>
        </div>
        <div className={"offer-art" + (promotion.images?.length ? " offer-art-poster" : included.length > 1 ? " offer-art-pair" : "")}>
          {promotion.images?.length ? promotion.images.map((art) => <img key={art.src} src={art.src} alt={art.alt} loading="lazy" />) :
            included.map((product) => <div className="device-frame" key={product.id}><ProductShot shot={product.screenshots[0]} sizes="(min-width: 1024px) 46vw, 92vw" /></div>)}
        </div>
      </div>
    </section>
  </PromotionWindow>;
}

export function FreeTrial() {
  const available = products.filter((product) => product.trial);
  if (!available.length) return null;
  return <section className="container-pb section-space" id="trial">
    <SectionTitle eyebrow="Free trial" title="Experience the Power Before You Buy." body="Explore the tools that fit your work, then choose a license when you’re ready." />
    <div className="trial-grid">
      {available.map((product) => {
        const trial = product.trial!;
        return <article key={product.id} id={"trial-" + product.id} className={"trial-card accent-" + product.accent}>
          <h3>{product.desktopName}</h3>
          {trial.days && <p>{trial.days}-day free trial</p>}
          {trial.kind === "online" && <>
            <p>Open the demo in your browser and explore the software using the demo login.</p>
            {(trial.username || trial.password) && <dl className="trial-login">
              {trial.username && <div><dt>Demo username</dt><dd>{trial.username}</dd></div>}
              {trial.password && <div><dt>Demo password</dt><dd>{trial.password}</dd></div>}
            </dl>}
            <a className="btn-primary" href={trial.url}><Play size={18} aria-hidden /> Open Online Demo</a>
          </>}
          {trial.kind === "installer" && <><p>Download and install the trial, explore its features, then purchase a license when ready.</p><TrialButton product={product} /></>}
          {trial.kind === "enquiry" && <><p>Message PaperBloom to request trial access and receive setup instructions.</p><TrialButton product={product} /></>}
        </article>;
      })}
    </div>
  </section>;
}

export function Reviews() {
  return site.reviews.length > 0 ? <section className="container-pb section-space">
    <SectionTitle title="From our customers" />
    <div className="review-grid">{site.reviews.map((review) => <figure className="review" key={review.name + review.shop}>
      {review.image && <img src={review.image} alt={review.shop} loading="lazy" />}
      <blockquote>{review.quote}</blockquote><figcaption>{review.name} · {review.shop}</figcaption>
    </figure>)}</div>
  </section> : null;
}
