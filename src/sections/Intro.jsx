import { motion } from "framer-motion";
import { Target, Eye, Users, ShieldCheck, MapPin } from "lucide-react";
import Img from "../components/Img";
import Heading from "../components/Heading";
import { images, waLink } from "../data/siteData";
const line = { hidden: { y: "110%" }, show: (i) => ({ y: 0, transition: { delay: 0.15 + i * 0.15, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] } }) };
export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <Img src={images.hero} alt="Athlete lifting weights in a gym (stock photo)" eager className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-brand/25 blur-[120px]" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-24">
        <h1 className="font-display text-[clamp(3rem,10vw,8rem)] uppercase leading-[0.95]">
          {["Build your strength.", "Transform yourself."].map((t, i) => (
            <span key={t} className="block overflow-hidden pb-2"><motion.span custom={i} variants={line} initial="hidden" animate="show" className={`block ${i ? "text-brand" : ""}`}>{t}</motion.span></span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-6 text-xl text-white/80 sm:text-2xl">Train Hard. Stay Strong. Be Armstrong.</motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="mt-9 flex flex-wrap gap-4">
          <a href={waLink("Hi Armstrong Fitness Gym, I want to join. Please share details.")} target="_blank" rel="noreferrer" className="bg-brand px-8 py-4 font-semibold tracking-wide shadow-lg shadow-brand/30 transition hover:bg-red-700">JOIN NOW</a>
          <a href="#facilities" className="border border-white/40 px-8 py-4 font-semibold tracking-wide transition hover:border-white hover:bg-white/10">EXPLORE GYM</a>
        </motion.div>
      </div>
    </section>
  );
}
const why = [[Users, "Welcoming for every level", "Beginners and regular lifters train side by side."], [ShieldCheck, "Focused training floor", "Space for weights, cardio and functional work."], [MapPin, "Easy to reach", "On Dadri Main Road, Tilapta Village, Greater Noida."]];
export function About() {
  return (
    <section id="about" className="bg-ink px-5 py-24"><div className="mx-auto max-w-7xl">
      <Heading title="More than just a gym." />
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-lg leading-relaxed text-white/70">Armstrong Fitness Gym is a neighbourhood fitness centre in Greater Noida for people who want to get stronger, leaner and more consistent. Walk in, find your equipment and train with focus.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[[Target, "Mission", "Help every member build strength and healthy habits."], [Eye, "Vision", "Be the local gym people trust for real progress."]].map(([I, t, d]) => (
              <div key={t} className="border-l-2 border-brand bg-char p-5"><I className="text-brand" size={22} /><h3 className="mt-2 font-semibold">{t}</h3><p className="mt-1 text-sm text-white/60">{d}</p></div>
            ))}
          </div>
          <h3 className="mt-10 font-display text-2xl uppercase tracking-wide">Why choose Armstrong?</h3>
          <ul className="mt-4 space-y-4">{why.map(([I, t, d]) => <li key={t} className="flex gap-3"><I className="mt-1 shrink-0 text-brand" size={20} /><span><b>{t}.</b> <span className="text-white/60">{d}</span></span></li>)}</ul>
        </div>
        <div className="relative pb-10 pr-6">
          <Img src={images.about} alt="Modern gym interior (stock photo)" className="aspect-[4/5] w-full" />
          <Img src={images.about2} alt="Man training with weights (stock photo)" className="absolute bottom-0 right-0 aspect-square w-1/2 border-4 border-ink" />
        </div>
      </div>
      <p className="mt-10 text-xs text-white/40">Photos are temporary stock images, not the actual gym.</p>
    </div></section>
  );
}
