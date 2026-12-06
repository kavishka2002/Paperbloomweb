"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Gift } from "lucide-react";
import { announcement, inWindow, type Window } from "@/config/offers";

function usePromotionTime(window: Window, countdown = false) {
  const [now, setNow] = useState<number | null>(null);
  const { startsAt, endsAt } = window;

  useEffect(() => {
    if (!startsAt && !endsAt) return;
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      const time = Date.now();
      setNow(time);
      const edges = [startsAt, endsAt].flatMap((date) => date ? [Date.parse(date) - time] : []).filter((wait) => wait > 0);
      if (edges.length) timer = setTimeout(tick, Math.min(...edges, countdown ? 1000 : 60_000));
    }
    tick();
    return () => clearTimeout(timer);
  }, [startsAt, endsAt, countdown]);

  return now;
}

export function PromotionWindow({ window, children }: { window: Window; children: React.ReactNode }) {
  const now = usePromotionTime(window);
  const visible = !window.startsAt && !window.endsAt || now !== null && inWindow(window, now);
  return visible ? children : null;
}

export function AnnouncementBar() {
  const now = usePromotionTime(announcement, announcement.countdown);
  if (!announcement.enabled) return null;
  if ((announcement.startsAt || announcement.endsAt) && (now === null || !inWindow(announcement, now))) return null;

  const elapsed = now !== null && announcement.endsAt ? Math.max(0, Math.ceil((Date.parse(announcement.endsAt) - now) / 1000)) : 0;
  const days = Math.floor(elapsed / 86400);
  const hours = Math.floor(elapsed / 3600) % 24;
  const minutes = Math.floor(elapsed / 60) % 60;
  const seconds = elapsed % 60;

  return <aside className="announcement">
    <div className="container-pb announcement-inner">
      <Gift size={17} aria-hidden className="shrink-0" />
      <span>{announcement.message}</span>
      {announcement.countdown && elapsed > 0 && <time dateTime={announcement.endsAt}>{days}d {hours}h {minutes}m {seconds}s left</time>}
      <Link href={announcement.href}>View Offer</Link>
    </div>
  </aside>;
}
