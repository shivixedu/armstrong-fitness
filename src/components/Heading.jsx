import { motion } from "framer-motion";
export default function Heading({ title, sub }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 max-w-3xl">
      <h2 className="font-display text-4xl uppercase leading-[1.05] tracking-wide sm:text-5xl md:text-6xl">{title}</h2>
      <div className="mt-4 h-1 w-20 bg-brand" />
      {sub && <p className="mt-4 text-lg text-white/65">{sub}</p>}
    </motion.div>
  );
}
