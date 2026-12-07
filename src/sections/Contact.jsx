import { useState } from "react";
import { Phone, MapPin, Clock, MessageCircle, Navigation, Instagram, Facebook, Youtube } from "lucide-react";
import Heading from "../components/Heading";
import { biz, directions, mapEmbed, nav, plans, waLink } from "../data/siteData";
const field = "w-full border border-white/15 bg-ink px-4 py-3.5 outline-none focus:border-brand";
export function Contact() {
  const [f, setF] = useState({ name: "", phone: "", plan: "", msg: "" }), [err, setErr] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = "Enter your full name.";
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/[\s-]/g, "").replace(/^(\+91|91)/, ""))) er.phone = "Enter a valid 10-digit mobile number.";
    setErr(er);
    if (Object.keys(er).length) return;
    window.open(waLink(`Hi Armstrong Fitness Gym,\nName: ${f.name}\nMobile: ${f.phone}\nInterested in: ${f.plan || "Not selected"}\nMessage: ${f.msg || "-"}`), "_blank", "noopener");
  };
  const rows = [[Phone, "Phone", biz.phone, biz.tel], [MapPin, "Address", biz.address], [Clock, "Hours", biz.hours]];
  return (
    <section id="contact" className="bg-ink px-5 py-24"><div className="mx-auto max-w-7xl">
      <Heading title="Visit us. Talk to us." />
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-5">
          {rows.map(([I, t, v, h]) => (
            <div key={t} className="flex gap-4"><I className="mt-1 shrink-0 text-brand" /><div><p className="text-sm text-white/50">{t}</p>{h ? <a href={h} className="text-lg hover:text-brand">{v}</a> : <p className="text-lg">{v}</p>}</div></div>
          ))}
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={biz.tel} className="inline-flex items-center gap-2 bg-brand px-5 py-3 font-semibold hover:bg-red-700"><Phone size={18} />Call now</a>
            <a href={waLink("Hi Armstrong Fitness Gym, I have an enquiry.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 font-semibold hover:bg-white/10"><MessageCircle size={18} />WhatsApp</a>
            <a href={directions} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 font-semibold hover:bg-white/10"><Navigation size={18} />Get directions</a>
          </div>
          <iframe title="Armstrong Fitness Gym location map" src={mapEmbed} loading="lazy" className="h-72 w-full border-0 grayscale invert-[.92]" />
        </div>
        <form onSubmit={submit} noValidate className="space-y-4 bg-char p-6 sm:p-8">
          <div><label htmlFor="n" className="mb-1 block text-sm">Full name</label><input id="n" className={field} value={f.name} onChange={set("name")} autoComplete="name" />{err.name && <p className="mt-1 text-sm text-brand">{err.name}</p>}</div>
          <div><label htmlFor="p" className="mb-1 block text-sm">Mobile number</label><input id="p" type="tel" inputMode="tel" className={field} value={f.phone} onChange={set("phone")} autoComplete="tel" />{err.phone && <p className="mt-1 text-sm text-brand">{err.phone}</p>}</div>
          <div><label htmlFor="m" className="mb-1 block text-sm">Interested membership</label><select id="m" className={field} value={f.plan} onChange={set("plan")}><option value="">Select a plan</option>{plans.map((p) => <option key={p.name}>{p.name}</option>)}<option>Personal Training</option></select></div>
          <div><label htmlFor="g" className="mb-1 block text-sm">Message</label><textarea id="g" rows={4} className={field} value={f.msg} onChange={set("msg")} /></div>
          <button className="w-full bg-brand py-4 font-semibold hover:bg-red-700">Send on WhatsApp</button>
          <p className="text-xs text-white/50">This opens WhatsApp with your details filled in. Nothing is stored on this website.</p>
        </form>
      </div>
    </div></section>
  );
}
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-char px-5 py-14"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
      <div className="md:col-span-2"><p className="font-display text-2xl uppercase">Armstrong <span className="text-brand">Fitness</span></p><p className="text-sm text-white/50">{biz.hindi}</p><p className="mt-3 max-w-sm text-white/60">Train Hard. Stay Strong. Be Armstrong. A fitness centre in Tilapta, Greater Noida.</p>
        <div className="mt-4 flex gap-4 text-white/60">{[Instagram, Facebook, Youtube].map((I, i) => <span key={i} aria-hidden="true" title="Link to be added"><I size={20} /></span>)}</div></div>
      <nav aria-label="Footer"><p className="mb-3 font-semibold">Quick links</p><ul className="space-y-2 text-white/60">{nav.map(([id, l]) => <li key={id}><a href={`#${id}`} className="hover:text-white">{l}</a></li>)}</ul></nav>
      <div><p className="mb-3 font-semibold">Contact</p><a href={biz.tel} className="text-white/60 hover:text-white">{biz.phone}</a><p className="mt-2 text-sm text-white/60">{biz.address}</p></div>
      <p className="border-t border-white/10 pt-6 text-xs text-white/40 md:col-span-4">© {new Date().getFullYear()} Armstrong Fitness Gym. Demo website. Images, prices and trainer profiles are sample content.</p>
    </div></footer>
  );
}
