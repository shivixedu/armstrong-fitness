import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Img from "../components/Img";
import Heading from "../components/Heading";
import { facilities, trainers, plans, waLink } from "../data/siteData";
const rise = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };
export function Facilities() {
  return (
    <section id="facilities" className="bg-char px-5 py-24"><div className="mx-auto max-w-7xl">
      <Heading title="Everything you need to get stronger." sub="Sample categories. Actual facilities to be verified with the owner." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {facilities.map((f) => (
          <motion.article key={f.t} {...rise} className="group relative aspect-[4/3] overflow-hidden">
            <Img src={f.img} alt={`${f.t} (stock photo)`} className="absolute inset-0 transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <div className="absolute bottom-0 p-5"><h3 className="font-display text-2xl uppercase tracking-wide">{f.t}</h3><p className="mt-1 text-sm text-white/70">{f.d}</p></div>
          </motion.article>
        ))}
      </div>
    </div></section>
  );
}
export function Trainers() {
  return (
    <section id="trainers" className="bg-ink px-5 py-24"><div className="mx-auto max-w-7xl">
      <Heading title="Train with the best." sub="Placeholder profiles. Real trainers will be added after owner approval." />
      <div className="grid gap-6 md:grid-cols-3">
        {trainers.map((t, i) => (
          <motion.article key={i} {...rise} className="bg-char">
            <Img src={t.img} alt="Fitness trainer (stock photo)" className="aspect-[4/5]" />
            <div className="border-t-2 border-brand p-5"><h3 className="font-display text-2xl uppercase">{t.name}</h3><p className="mt-2 text-white/70">{t.exp}</p><p className="text-white/70">{t.spec}</p><p className="mt-3 text-xs text-brand">SAMPLE PROFILE</p></div>
          </motion.article>
        ))}
      </div>
    </div></section>
  );
}
export function Membership() {
  return (
    <section id="membership" className="bg-char px-5 py-24"><div className="mx-auto max-w-7xl">
      <Heading title="Choose your membership." sub="All prices below are DEMO PRICES, not the gym's actual rates." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <motion.article key={p.name} {...rise} className={`relative flex flex-col p-7 ${p.best ? "border-2 border-brand bg-ink shadow-xl shadow-brand/20 lg:-translate-y-3" : "border border-white/10 bg-ink"}`}>
            {p.best && <span className="absolute -top-3 left-6 bg-brand px-3 py-1 text-xs font-semibold">RECOMMENDED</span>}
            <h3 className="font-display text-2xl uppercase">{p.name}</h3><p className="text-white/60">{p.duration}</p>
            <p className="mt-5 font-display text-5xl">₹{p.price.toLocaleString("en-IN")}</p><p className="text-xs text-brand">DEMO PRICE</p>
            <ul className="my-6 flex-1 space-y-3 text-sm text-white/80">{p.perks.map((k) => <li key={k} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-brand" />{k}</li>)}</ul>
            <a href={waLink(`Hi Armstrong Fitness Gym, I'm interested in the ${p.name} (${p.duration}). Please share details.`)} target="_blank" rel="noreferrer" className={`py-3.5 text-center font-semibold transition ${p.best ? "bg-brand hover:bg-red-700" : "border border-white/30 hover:bg-white/10"}`}>Enquire Now</a>
          </motion.article>
        ))}
      </div>
    </div></section>
  );
}
