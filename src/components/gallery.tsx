"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, ImageOff, Play, X, ZoomIn, ZoomOut } from "lucide-react";
import { type Screenshot, type Tutorial, youtubeUrl } from "@/config/products";

export function ProductShot({ shot, eager = false, sizes = "100vw" }: { shot?: Screenshot; eager?: boolean; sizes?: string }) {
  if (!shot) return <div className="shot-placeholder"><ImageOff size={34} aria-hidden /><span>Software screenshot coming soon</span></div>;
  const optimized = shot.src.startsWith("/images/") && /^\/images\/(paperbloom|bloomconnect)\/(stickers-0[1-4]|templates-0[1-5]|print-studio)\.webp$/.test(shot.src);
  return <img className="product-shot" src={shot.src} alt={shot.caption} width={1440} height={810} loading={eager ? "eager" : "lazy"} decoding="async" sizes={optimized ? sizes : undefined} srcSet={optimized ? shot.src.replace(".webp", "-640.webp") + " 640w, " + shot.src + " 1440w" : undefined} />;
}

export function ScreenshotGallery({ shots }: { shots: Screenshot[] }) {
  const [category, setCategory] = useState("All");
  const [position, setPosition] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [before, setBefore] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const swipe = useRef<number | null>(null);
  const reduce = useReducedMotion();
  const categories = [...new Set(shots.map((shot) => shot.category))];
  const visible = category === "All" ? shots : shots.filter((shot) => shot.category === category);
  const current = visible[position];

  function select(index: number) {
    setPosition((index + visible.length) % visible.length);
    setBefore(false);
    setZoom(false);
  }

  if (!current) return <ProductShot />;
  const shot = before && current.beforeSrc ? { ...current, src: current.beforeSrc, caption: "Before · " + current.caption } : current;

  return <div className="gallery" aria-label="Product screenshot gallery">
    {categories.length > 1 && <div className="gallery-filters" aria-label="Screenshot categories">
      {["All", ...categories].map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => { setCategory(item); select(0); }}>{item}</button>)}
    </div>}
    <div className="laptop gallery-laptop" onTouchStart={(event) => { swipe.current = event.touches[0].clientX; }} onTouchEnd={(event) => {
      if (swipe.current === null) return;
      const change = event.changedTouches[0].clientX - swipe.current;
      swipe.current = null;
      if (Math.abs(change) > 45) select(position + (change < 0 ? 1 : -1));
    }}>
      <div className="device-frame">
        <AnimatePresence initial={false} mode="wait">
          <motion.div key={shot.src} initial={{ opacity: reduce ? 1 : 0.5 }} animate={{ opacity: 1 }} exit={{ opacity: reduce ? 1 : 0.5 }} transition={{ duration: reduce ? 0 : 0.18 }}>
            <ProductShot shot={shot} sizes="(min-width: 1024px) 60vw, 95vw" />
          </motion.div>
        </AnimatePresence>
        <button className="gallery-expand icon-button" type="button" aria-label="View screenshot fullscreen" onClick={() => modal.current?.showModal()}><Expand size={19} aria-hidden /></button>
      </div>
      <div className="laptop-base" aria-hidden="true" />
    </div>
    <div className="gallery-controls">
      {visible.length > 1 && <button type="button" className="icon-button" aria-label="Previous screenshot" onClick={() => select(position - 1)}><ChevronLeft aria-hidden /></button>}
      <p aria-live="polite">{shot.caption}</p>
      {visible.length > 1 && <button type="button" className="icon-button" aria-label="Next screenshot" onClick={() => select(position + 1)}><ChevronRight aria-hidden /></button>}
    </div>
    {current.beforeSrc && <button type="button" className="btn-secondary" onClick={() => setBefore(!before)}>{before ? "Show after" : "Show before"}</button>}
    {visible.length > 1 && <div className="gallery-thumbnails">
      {visible.map((item, index) => <button key={item.src} type="button" aria-label={item.caption} aria-pressed={index === position} onClick={() => select(index)}><ProductShot shot={item} sizes="120px" /></button>)}
    </div>}
    <dialog ref={modal} className="image-dialog" aria-label="Full-screen screenshot viewer" onClose={() => setZoom(false)} onKeyDown={(event) => {
      if (event.key === "ArrowLeft") select(position - 1);
      if (event.key === "ArrowRight") select(position + 1);
    }}>
      <div className="dialog-controls">
        <span>{shot.caption}</span>
        {visible.length > 1 && <>
          <button type="button" className="icon-button" aria-label="Previous screenshot" onClick={() => select(position - 1)}><ChevronLeft aria-hidden /></button>
          <button type="button" className="icon-button" aria-label="Next screenshot" onClick={() => select(position + 1)}><ChevronRight aria-hidden /></button>
        </>}
        <button type="button" className="icon-button" aria-label={zoom ? "Zoom out" : "Zoom in"} onClick={() => setZoom(!zoom)}>{zoom ? <ZoomOut aria-hidden /> : <ZoomIn aria-hidden />}</button>
        <button type="button" className="icon-button" aria-label="Close screenshot viewer" onClick={() => modal.current?.close()}><X aria-hidden /></button>
      </div>
      <div className={"dialog-image" + (zoom ? " is-zoomed" : "")}><ProductShot shot={shot} sizes="100vw" /></div>
    </dialog>
  </div>;
}

export function VideoCard({ tutorial, shot }: { tutorial: Tutorial; shot?: Screenshot }) {
  const [playing, setPlaying] = useState(false);
  return <article className="video-card">
    {playing ? <iframe className="video-media" title={tutorial.title} src={"https://www.youtube-nocookie.com/embed/" + tutorial.id + "?autoplay=1"} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /> :
      <button className="video-media video-cover" type="button" aria-label={"Play " + tutorial.title} onClick={() => setPlaying(true)}>
        <ProductShot shot={shot} sizes="(min-width: 768px) 45vw, 100vw" /><span><Play size={23} fill="currentColor" aria-hidden /></span>
      </button>}
    <div className="video-caption"><h3>{tutorial.title}</h3><a href={youtubeUrl(tutorial.id)}>Watch on YouTube</a></div>
  </article>;
}
