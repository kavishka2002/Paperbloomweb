"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronDown, Download, Flower2, Menu, MessageCircle, X } from "lucide-react";
import { products } from "@/config/products";
import { site, whatsappUrl } from "@/config/site";
import { plans, planPrice } from "@/config/pricing";
import { promotion } from "@/config/offers";
import { PromotionWindow } from "./promotion";

const navigation = [
  ["Features", "/#features"], ["Pricing", "/#pricing"], ["Downloads", "/downloads/"],
  ["Tutorials", "/tutorials/"], ["Support", "/contact/"],
];

export function Logo() {
  return <Link href="/" className="brand" aria-label={site.name + " home"}>
    <span className="brand-icon"><Flower2 size={23} aria-hidden /></span><span>{site.name}<small>SOFTWARE</small></span>
  </Link>;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const dropdown = useRef<HTMLDetailsElement>(null);
  const offers = promotion.enabled && plans.some((plan) => plan.id === promotion.planId && planPrice(plan) !== null);
  const buy = plans.some((plan) => planPrice(plan) !== null);

  function closeMenu() {
    setOpen(false);
    if (dropdown.current) dropdown.current.open = false;
  }

  const links = <>
    <Link href="/" onClick={closeMenu}>Home</Link>
    <details className="nav-dropdown" ref={dropdown}>
      <summary>Products <ChevronDown size={15} aria-hidden /></summary>
      <div>{products.map((product) => <Link key={product.id} href={"/products/" + product.id + "/"} onClick={closeMenu}>{product.desktopName}</Link>)}</div>
    </details>
    {navigation.slice(0, 2).filter(([label]) => label !== "Pricing" || buy).map(([label, href]) => <Link key={href} href={href} onClick={closeMenu}>{label}</Link>)}
    {offers && <PromotionWindow window={promotion}><Link href="/#offers" onClick={closeMenu}>Special Offers</Link></PromotionWindow>}
    {navigation.slice(2).map(([label, href]) => <Link key={href} href={href} onClick={closeMenu}>{label}</Link>)}
    {buy && <Link className="btn-primary nav-buy" href="/#pricing" onClick={closeMenu}>Buy Now</Link>}
  </>;

  return <header className="site-header" onKeyDown={(event) => { if (event.key === "Escape") closeMenu(); }}>
    <div className="container-pb site-navbar">
      <Logo />
      <button type="button" className="nav-toggle icon-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? <X aria-hidden /> : <Menu aria-hidden />}</button>
      <nav id="site-navigation" aria-label="Main navigation" className={open ? "site-navigation is-open" : "site-navigation"}>{links}</nav>
    </div>
  </header>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="container-pb footer-grid">
      <div><Logo /><p>Windows tools for bookshops, classrooms and print centres.</p></div>
      <div><h2>Software</h2>{products.map((product) => <Link key={product.id} href={"/products/" + product.id + "/"}>{product.desktopName}</Link>)}<Link href="/downloads/">Windows Downloads</Link></div>
      <div><h2>Help</h2><Link href="/tutorials/">Tutorials</Link><Link href="/license/">Activation</Link><Link href="/contact/">Support & FAQ</Link></div>
      <div><h2>PaperBloom</h2><Link href="/about/">About</Link><Link href="/privacy/">Privacy Policy</Link><Link href="/terms/">Terms and Conditions</Link><a href={whatsappUrl()}>{site.phone}</a>{site.socials.map((social) => <a key={social.url} href={social.url}>{social.label}</a>)}</div>
    </div>
    <div className="container-pb footer-bottom">© {new Date().getUTCFullYear()} {site.name}. All rights reserved.</div>
  </footer>;
}

export function WhatsAppFloat() {
  const buy = plans.some((plan) => planPrice(plan) !== null);
  return <>
    {site.stickyMobileActions && <div className="mobile-actions">
      {buy && <Link className="btn-primary" href="/#pricing">Buy Now</Link>}
      <Link className="btn-secondary" href="/downloads/"><Download size={18} aria-hidden /> Downloads</Link>
    </div>}
    <a className={"whatsapp-float " + (site.stickyMobileActions ? "above-mobile-actions" : "")} href={whatsappUrl()} aria-label="WhatsApp support"><MessageCircle size={26} aria-hidden /></a>
  </>;
}
