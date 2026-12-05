"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CircleDot } from "lucide-react";

const QUERY = `SELECT region, SUM(revenue) AS total
FROM sales
GROUP BY region
ORDER BY total DESC;`;

const bars = [
  { region: "North", value: 88, color: "#2563EB" },
  { region: "West", value: 64, color: "#7C3AED" },
  { region: "South", value: 47, color: "#06B6D4" },
  { region: "East", value: 33, color: "#5B87F5" },
];

export default function QuerySignature() {
  const [typed, setTyped] = useState("");
  const [showChart, setShowChart] = useState(false);

  useEffect(() => {
    let i = 0;
    let cancelled = false;

    const cycle = () => {
      i = 0;
      setTyped("");
      setShowChart(false);
      const typeNext = () => {
        if (cancelled) return;
        if (i <= QUERY.length) {
          setTyped(QUERY.slice(0, i));
          i++;
          setTimeout(typeNext, 22);
        } else {
          setTimeout(() => !cancelled && setShowChart(true), 350);
        }
      };
      typeNext();
    };

    cycle();
    const interval = setInterval(cycle, 7000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="absolute -inset-6 bg-aurora blur-3xl opacity-60 dark:opacity-40 -z-10" />

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="glass-strong rounded-2xl overflow-hidden"
      >
        <div className="flex items-center gap-1.5 px-4 py-3 border-b border-black/5 dark:border-white/10">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
          <span className="ml-3 text-xs font-mono opacity-50">query.sql</span>
        </div>

        <div className="p-5 font-mono text-[13px] leading-relaxed min-h-[112px] whitespace-pre-wrap">
          <span className="text-primary dark:text-primary-light">{typed}</span>
          {!showChart && (
            <span className="inline-block w-[2px] h-[1em] bg-accent ml-0.5 align-middle animate-blink" />
          )}
        </div>

        <div className="border-t border-black/5 dark:border-white/10 px-5 py-5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono opacity-50 flex items-center gap-1.5">
              <CircleDot size={11} className="text-accent" /> revenue_by_region
            </span>
            <span className="text-[10px] font-mono opacity-40">4 rows</span>
          </div>
          <div className="flex items-end gap-3 h-28">
            {bars.map((b, idx) => (
              <div key={b.region} className="flex-1 flex flex-col items-center gap-2">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: showChart ? `${b.value}%` : 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: "easeOut" }}
                  className="w-full rounded-t-md"
                  style={{ background: b.color }}
                />
                <span className="text-[10px] font-mono opacity-50">{b.region}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0], rotate: [0, 3, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:flex absolute -right-6 -top-6 glass rounded-xl px-3.5 py-2.5 items-center gap-2 shadow-glass-sm"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-soft" />
        <span className="text-xs font-mono">Power BI: refreshed</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="hidden sm:block absolute -left-8 bottom-8 glass rounded-xl px-3.5 py-2.5 shadow-glass-sm"
      >
        <span className="text-xs font-mono opacity-70">df.dropna()</span>
      </motion.div>
    </div>
  );
}
