'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
export default function PromoTopBar() {
  const [secondsLeft, setSecondsLeft] = useState(8 * 3600 + 16 * 60 + 10);
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 8 * 3600 + 16 * 60 + 10));
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  const days = String(Math.floor(secondsLeft / 86400)).padStart(2, '0');
  const hours = String(Math.floor((secondsLeft % 86400) / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  return (
    <div className="overflow-hidden bg-[#080E1A] text-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-2 text-xs">
        {/* Left repeating watermark */}
        <div className="hidden items-center gap-4 font-medium tracking-wide text-slate-500/70 select-none xl:flex">
          <span>Sale is live</span>
          <span>%</span>
          <span>Sale is live</span>
          <span>%</span>
          <span>Sale is live</span>
          <span>%</span>
        </div>
        {/* Center Sale + Countdown */}
        <div className="mx-auto flex flex-wrap items-center justify-center gap-2.5 text-center sm:gap-3">
          <span className="font-semibold text-white">Year-End Sale</span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-200">
            Up to <strong className="font-bold text-emerald-400">85% Off</strong>{' '}
            Hosting + Free Domain
          </span>
          <div className="flex items-center gap-1 font-mono text-[11px] font-bold">
            <span className="rounded bg-slate-800/90 px-2 py-0.5 text-white">
              {days}d
            </span>
            <span className="rounded bg-slate-800/90 px-2 py-0.5 text-white">
              {hours}h
            </span>
            <span className="rounded bg-slate-800/90 px-2 py-0.5 text-white">
              {mins}m
            </span>
            <span className="rounded bg-slate-800/90 px-2 py-0.5 text-white">
              {secs}s
            </span>
          </div>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1 font-semibold text-white underline-offset-4 hover:text-emerald-400 hover:underline"
          >
            View Deals
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        {/* Right repeating watermark */}
        <div className="hidden items-center gap-4 font-medium tracking-wide text-slate-500/70 select-none xl:flex">
          <span>Sale is live</span>
          <span>%</span>
          <span>Sale is live</span>
          <span>%</span>
          <span>Sale is live</span>
          <span>%</span>
        </div>
      </div>
    </div>
  );
}