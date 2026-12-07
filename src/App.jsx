import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Navbar from "./components/Navbar";
import { Hero, About } from "./sections/Intro";
import { Facilities, Trainers, Membership } from "./sections/Offer";
import { Gallery, Reviews, CTA } from "./sections/Social";
import { Contact, Footer } from "./sections/Contact";
export default function App() {
  const [top, setTop] = useState(false);
  useEffect(() => { const f = () => setTop(window.scrollY > 600); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <>
      <Navbar />
      <main><Hero /><About /><Facilities /><Trainers /><Membership /><Gallery /><Reviews /><CTA /><Contact /></main>
      <Footer />
      {top && <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-5 right-5 z-40 bg-brand p-3 shadow-lg hover:bg-red-700"><ArrowUp /></button>}
    </>
  );
}
