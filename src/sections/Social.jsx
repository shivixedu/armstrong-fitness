import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import Img from "../components/Img";
import Heading from "../components/Heading";
import { biz, gallery, images, reviewsLink, waLink } from "../data/siteData";
export function Gallery() {
  const [i, setI] = useState(null);
  const go = (d) => setI((x) => (x + d + gallery.length) % gallery.length);
  useEffect(() => {
    if (i === null) return;
    const k = (e) => e.key === "Escape" ? setI(null) : e.key === "ArrowRight" ? go(1) : e.key === "ArrowLeft" && go(-1);
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [i]);
  return (
    <section id="gallery" className="bg-ink px-5 py-24"><div className="mx-auto max-w-7xl">
      <Heading title="Experience the energy." sub="Temporary stock photographs." />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {gallery.map((g, n) => (
          <button key={n} onClick={() => setI(n)} aria-label={`Open photo: ${g.alt}`} className={`group overflow-hidden ${n % 4 === 0 ? "row-span-2 aspect-[3/4]" : "aspect-square"}`}>
            <Img src={g.src} alt={g.alt} className="h-full w-full transition duration-500 group-hover:scale-110 group-hover:brightness-75" />
          </button>
        ))}
      </div>
      <AnimatePresence>
        {i !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setI(null)} className="fixed inset-0 z-[60] grid place-items-center bg-black/95 p-4">
            <button aria-label="Close" className="absolute right-4 top-4 p-3"><X /></button>
            <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-2 p-3"><ChevronLeft size={36} /></button>
            <motion.img key={i} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} src={gallery[i].src} alt={gallery[i].alt} onClick={(e) => e.stopPropagation()} className="max-h-[85vh] max-w-full object-contain" />
            <button aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-2 p-3"><ChevronRight size={36} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div></section>
  );
}
export function Reviews() {
  return (
    <section id="reviews" className="bg-char px-5 py-24"><div className="mx-auto max-w-7xl">
      <Heading title="What members say." />
      <div className="flex flex-col items-start gap-6 border border-white/10 bg-ink p-8 sm:flex-row sm:items-center">
        <p className="font-display text-7xl text-brand">{biz.rating}</p>
        <div className="flex-1">
          <div className="flex gap-1 text-brand" aria-label="4.5 out of 5 stars">{[1, 2, 3, 4].map((s) => <Star key={s} fill="currentColor" />)}<Star fill="currentColor" className="opacity-50" /></div>
          <p className="mt-2 text-lg">{biz.reviews} Google reviews</p>
          <p className="text-sm text-white/50">Member review text will be added once verified. No testimonials are invented.</p>
        </div>
        <a href={reviewsLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-white/30 px-6 py-3.5 font-semibold hover:bg-white/10">View Google reviews <ExternalLink size={16} /></a>
      </div>
    </div></section>
  );
}
export function CTA() {
  return (
    <section className="relative overflow-hidden px-5 py-28 text-center">
      <Img src={images.cta} alt="Dark gym interior (stock photo)" className="absolute inset-0" />
      <div className="absolute inset-0 bg-ink/80" />
      <div className="relative mx-auto max-w-3xl">
        <h2 className="font-display text-4xl uppercase leading-tight sm:text-6xl">Your fitness journey starts here.</h2>
        <p className="mt-4 text-xl text-white/75">Take the first step towards a stronger you.</p>
        <a href={waLink("Hi Armstrong Fitness Gym, I want to start my fitness journey. Please guide me.")} target="_blank" rel="noreferrer" className="mt-8 inline-block bg-brand px-10 py-4 font-semibold shadow-lg shadow-brand/30 hover:bg-red-700">GET STARTED NOW</a>
      </div>
    </section>
  );
}
