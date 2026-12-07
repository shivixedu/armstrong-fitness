import { useState } from "react";
import { Dumbbell } from "lucide-react";
export default function Img({ src, alt, className = "", eager = false }) {
  const [s, setS] = useState("load");
  return (
    <div className={`relative overflow-hidden bg-char ${className}`}>
      {s !== "err" && <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} onLoad={() => setS("ok")} onError={() => setS("err")}
        className={`h-full w-full object-cover transition-opacity duration-700 ${s === "ok" ? "opacity-100" : "opacity-0"}`} />}
      {s === "load" && <div className="absolute inset-0 animate-pulse bg-white/5" />}
      {s === "err" && <div role="img" aria-label={alt} className="absolute inset-0 grid place-items-center text-white/25"><Dumbbell size={40} /></div>}
    </div>
  );
}
