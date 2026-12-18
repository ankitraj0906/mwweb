import Link from 'next/link';
import { Clock, Cpu, HardDrive, Lock, Server, ShieldCheck } from 'lucide-react';
export default function FeaturesPage() {
  const features = [
    {
      icon: HardDrive,
      title: 'Enterprise NVMe Gen4 Arrays',
      desc: 'RAID-10 NVMe storage ensure karta hai fast database queries aur zero I/O bottlenecks.',
    },
    {
      icon: Lock,
      title: 'Automated SSL Management',
      desc: 'Har hosted domain par one-click SSL activate aur toggle karne ka direct control.',
    },
    {
      icon: Server,
      title: 'Multi-PHP Support (8.1 / 8.2 / 8.3)',
      desc: 'Har website ke liye alag PHP version select karein WordPress, Laravel ya custom apps ke liye.',
    },
    {
      icon: ShieldCheck,
      title: 'Always-On DDoS Mitigation',
      desc: 'Edge filtering traffic spikes aur malicious bots ko server tak pahunchne se pehle block karti hai.',
    },
    {
      icon: Cpu,
      title: 'Isolated Cloud Resources',
      desc: 'Guaranteed CPU aur RAM allocation taaki dusre tenants ka load aapki site slow na kare.',
    },
    {
      icon: Clock,
      title: 'Automated Scheduled Backups',
      desc: 'Weekly aur daily snapshots ke saath data hamesha recoverable rehta hai.',
    },
  ];
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <span className="rounded-full bg-blue-500/15 px-3.5 py-1 text-xs font-bold text-blue-400">
          INFRASTRUCTURE
        </span>
        <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">
          Engineered for Speed &amp; Reliability
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
          Har MWWeb hosting account Mumbai Tier-4 infrastructure, automated SSL, aur clean cPanel tooling ke saath aata hai.
        </p>
      </div>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-7"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {f.desc}
              </p>
            </div>
          );
        })}
      </div>
      <div className="mt-16 rounded-3xl border border-blue-500/30 bg-blue-600/10 p-8 text-center sm:p-12">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          Ready to launch on MWWeb?
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          2 minutes me account banayein aur apni pehli website live karein.
        </p>
        <Link
          href="/pricing"
          className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          View Hosting Plans
        </Link>
      </div>
    </div>
  );
}