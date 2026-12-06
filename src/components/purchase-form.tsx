"use client";

import { MessageCircle } from "lucide-react";
import { type FormEvent } from "react";
import { whatsappUrl } from "@/config/site";

export function PurchaseForm({ name, price, duration, requestDeviceId }: {
  name: string; price: string; duration: string; requestDeviceId?: boolean;
}) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const details = new FormData(event.currentTarget);
    const contactName = String(details.get("name") ?? "").trim();
    const phone = String(details.get("phone") ?? "").trim();
    const device = String(details.get("device") ?? "").trim();
    if (!contactName || !phone) return;

    const message = [
      "Hello PaperBloom, I would like to purchase " + name + ". Please provide the payment and activation details.",
      "Offer: " + price + " · " + duration,
      "Name: " + contactName,
      "Contact number: " + phone,
      device ? "Device ID: " + device : "",
    ].filter(Boolean).join("\n");

    window.location.assign(whatsappUrl(message));
  }

  return (
    <form onSubmit={submit} className="purchase-form">
      <h2>Purchase details</h2>
      <label htmlFor="buyer-name">Full name</label>
      <input id="buyer-name" name="name" autoComplete="name" maxLength={100} required pattern=".*\S.*" placeholder="Your name" />
      <label htmlFor="buyer-phone">Contact number</label>
      <input id="buyer-phone" name="phone" type="tel" autoComplete="tel" maxLength={32} required pattern="\+?[0-9][0-9 \-]{5,31}" placeholder="Your phone number" />
      {requestDeviceId && <><label htmlFor="buyer-device">Device ID (optional)</label><input id="buyer-device" name="device" maxLength={128} /></>}
      <p>WhatsApp opens with your order details ready to review and send.</p>
      <button type="submit" className="btn-whatsapp"><MessageCircle size={20} aria-hidden /> Continue on WhatsApp</button>
    </form>
  );
}

