'use client';
import { Award, CheckCircle2, Globe2, Server } from 'lucide-react';
export default function HeroPromoGraphic() {
  const locations = [
    { code: 'IN', name: 'India', badgeBg: 'bg-orange-100 text-orange-700' },
    { code: 'US', name: 'US', badgeBg: 'bg-blue-100 text-blue-700' },
    { code: 'UK', name: 'UK', badgeBg: 'bg-indigo-100 text-indigo-700' },
    { code: 'AU', name: 'AU', badgeBg: 'bg-sky-100 text-sky-700' },
    { code: 'SG', name: 'SG', badgeBg: 'bg-red-100 text-red-700' },
    { code: 'CA', name: 'CA', badgeBg: 'bg-rose-100 text-rose-700' },
  ];
  return (
    <div className="relative mx-auto w-full max-w-[540px] rounded-2xl bg-[#EEF4FF] p-6 sm:p-8">
      {/* Decorative Wireframe Bounding Box (MilesWeb style) */}
      <div className="relative rounded-xl border border-[#BFD5FF] bg-gradient-to-br from-[#F5F8FF] to-[#E6EEFF] p-5 sm:p-6">
        {/* Corner Selection Handles */}
        <span className="absolute -top-1.5 -left-1.5 h-3 w-3 border-2 border-[#185ADB] bg-white" />
        <span className="absolute -top-1.5 -right-1.5 h-3 w-3 border-2 border-[#185ADB] bg-white" />
        <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border-2 border-[#185ADB] bg-white" />
        <span className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-2 border-[#185ADB] bg-white" />
        {/* Top Row: WWW Wireframe Tag + SALE 85% OFF */}
        <div className="flex items-start justify-between gap-4">
          <div className="inline-flex items-center gap-1.5 rounded-md border border-[#BFD5FF] bg-white px-3 py-1.5 text-xs font-bold tracking-widest text-[#185ADB] shadow-xs">
            <Globe2 className="h-3.5 w-3.5" />
            WWW
          </div>
          <div className="text-right">
            <p className="font-mono text-2xl font-black tracking-[0.22em] text-white drop-shadow-[0_1px_1px_rgba(24,90,219,0.35)] sm:text-3xl">
              SALE
            </p>
            <div className="mt-1 flex items-center justify-end gap-1 text-[#185ADB]">
              <span className="text-5xl leading-none font-black tracking-tight sm:text-6xl">
                85
              </span>
              <div className="flex flex-col text-left leading-none font-extrabold">
                <span className="text-xl sm:text-2xl">%</span>
                <span className="text-sm sm:text-base">OFF</span>
              </div>
            </div>
          </div>
        </div>
        {/* Center Server Status Strip */}
        <div className="mt-6 flex items-center justify-between rounded-xl border border-[#CFE0FF] bg-white/95 px-4 py-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#185ADB]/10 text-[#185ADB]">
              <Server className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">
                Mumbai NVMe Cloud Cluster
              </p>
              <p className="text-[11px] text-slate-500">
                LiteSpeed Cache + Free Auto SSL
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            99.99% Uptime
          </span>
        </div>
        {/* Bottom Two Floating Trust & Datacenter Cards */}
        <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
          {/* Trust Card */}
          <div className="flex items-center gap-3 rounded-xl border border-[#CFE0FF] bg-white p-3.5 shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#185ADB]">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-slate-900">
                1 million +
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                Websites Trust Us
              </p>
            </div>
          </div>
          {/* Global Data Center Card */}
          <div className="rounded-xl border border-[#CFE0FF] bg-white p-3.5 shadow-sm">
            <p className="text-[11px] font-bold text-slate-700">
              Global data center
            </p>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {locations.map((loc) => (
                <div
                  key={loc.code}
                  className="flex items-center gap-1 rounded border border-slate-100 bg-slate-50 px-1.5 py-0.5"
                >
                  <span
                    className={`rounded px-1 text-[9px] font-extrabold ${loc.badgeBg}`}
                  >
                    {loc.code}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-700">
                    {loc.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}