import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, waLink } from "../data/siteData";
export default function Navbar() {
  const [sc, setSc] = useState(false), [open, setOpen] = useState(false), [act, setAct] = useState("home");
  useEffect(() => {
    const f = () => setSc(window.scrollY > 40); f();
    window.addEventListener("scroll", f, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAct(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    nav.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => { window.removeEventListener("scroll", f); io.disconnect(); };
  }, []);
  const join = waLink("Hi Armstrong Fitness Gym, I want to join. Please share membership details.");
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${sc || open ? "bg-ink/95 shadow-lg shadow-black/50 backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5">
        <a href="#home" className="font-display text-xl uppercase tracking-wider">Armstrong <span className="text-brand">Fitness</span></a>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {nav.map(([id, l]) => (
            <a key={id} href={`#${id}`} className={`border-b-2 py-1 text-sm font-medium transition ${act === id ? "border-brand text-white" : "border-transparent text-white/70 hover:text-white"}`}>{l}</a>
          ))}
          <a href={join} target="_blank" rel="noreferrer" className="bg-brand px-5 py-2.5 text-sm font-semibold hover:bg-red-700">Join Now</a>
        </nav>
        <button className="p-2 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-5 pb-6 lg:hidden">
          {nav.map(([id, l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={`py-3 text-lg ${act === id ? "text-brand" : "text-white/80"}`}>{l}</a>)}
          <a href={join} target="_blank" rel="noreferrer" className="mt-2 bg-brand py-3.5 text-center font-semibold">Join Now</a>
        </nav>
      )}
    </header>
  );
}
