import Link from 'next/link';
import {
  Check,
  Headphones,
  Lock,
  Server,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import DomainSearch from '@/components/DomainSearch';
import PricingSection from '@/components/PricingSection';
import HeroPromoGraphic from '@/components/HeroPromoGraphic';
export default function HomePage() {
  const trustFeatures = [
    {
      icon: Zap,
      title: 'Up to 20x Faster NVMe Speed',
      desc: 'Pure NVMe SSD storage aur LiteSpeed Web Server ke saath aapki website milliseconds me load hoti hai.',
    },
    {
      icon: ShieldCheck,
      title: 'Free SSL & DDoS Protection',
      desc: 'Har domain par free Let’s Encrypt SSL certificate aur enterprise malware protection included hai.',
    },
    {
      icon: Server,
      title: '99.99% Uptime Guarantee',
      desc: 'Mumbai Tier-4 datacenter par redundant power aur network infrastructure ke saath continuous uptime.',
    },
    {
      icon: Headphones,
      title: '24/7 Expert Support',
      desc: 'Domain DNS setup se lekar website migration tak hamari Indian technical team hamesha available hai.',
    },
  ];
  return (
    <div className="bg-white text-slate-900">
      {/* MILESWEB-INSPIRED HERO SECTION */}
      <section className="bg-white px-4 pt-12 pb-16 sm:px-6 lg:pt-16 lg:pb-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6">
            <p className="text-base font-bold text-[#0F172A] sm:text-lg">
              Up to <span className="text-[#185ADB]">85% Off</span> Hosting with{' '}
              <span className="underline decoration-slate-400 decoration-1 underline-offset-4">
                Free Domain
              </span>
            </p>
            <h1 className="mt-3 text-4xl leading-[1.12] font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[52px]">
              Launch your website in minutes
            </h1>
            <p className="mt-4 text-base text-slate-600">
              Fast, secure &amp; reliable hosting built for Indian websites.
            </p>
            <ul className="mt-6 space-y-3 text-[15px] font-medium text-slate-800">
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 stroke-[2.5] text-emerald-600" />
                <span>
                  Up to{' '}
                  <span className="underline decoration-slate-300 underline-offset-4">
                    20x faster
                  </span>{' '}
                  website performance
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 stroke-[2.5] text-emerald-600" />
                <span>
                  Free SSL,{' '}
                  <span className="underline decoration-slate-300 underline-offset-4">
                    email &amp; daily backups
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 stroke-[2.5] text-emerald-600" />
                <span>
                  Build your site with{' '}
                  <span className="underline decoration-slate-300 underline-offset-4">
                    one-click WordPress &amp; cPanel
                  </span>
                </span>
              </li>
            </ul>
            {/* Price Starting Block */}
            <div className="mt-7">
              <p className="text-sm font-medium text-slate-600">Starting at</p>
              <div className="mt-0.5 flex items-baseline text-[#0F172A]">
                <span className="mr-0.5 self-start text-lg font-bold">₹</span>
                <span className="text-5xl font-extrabold tracking-tight">
                  149
                </span>
                <span className="ml-1 text-base font-semibold text-slate-700">
                  /mo
                </span>
              </div>
            </div>
            {/* Primary CTA Button */}
            <div className="mt-6">
              <Link
                href="#pricing-plans"
                className="inline-flex items-center justify-center rounded-lg bg-[#185ADB] px-8 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1449B8]"
              >
                See Plans and Pricing
              </Link>
              <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                30-day money-back guarantee
              </p>
            </div>
          </div>
          {/* Right Wireframe Sale Graphic */}
          <div className="lg:col-span-6">
            <HeroPromoGraphic />
          </div>
        </div>
      </section>
      {/* DOMAIN SEARCH BAR STRIP */}
      <section className="border-y border-slate-200/80 bg-[#F8FAFC] px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            Search &amp; Register Your Domain Name
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Instant availability check — get a free domain with our Business
            hosting plan.
          </p>
          <div className="mt-6">
            <DomainSearch />
          </div>
        </div>
      </section>
      {/* PRICING PLANS SECTION (Matches Screenshot 1) */}
      <section
        id="pricing-plans"
        className="bg-white px-4 py-16 sm:px-6 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="rounded-full bg-[#EEF4FF] px-3.5 py-1 text-xs font-bold tracking-wide text-[#185ADB] uppercase">
              Best Web Hosting Plans
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              Pick the Perfect Hosting Plan for Your Website
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-slate-600">
              All plans include pure NVMe SSD storage, free SSL certificate,
              Mumbai cluster speed, and instant cPanel activation.
            </p>
          </div>
          <PricingSection />
        </div>
      </section>
      {/* WHY MWWEB TRUST GRID */}
      <section className="border-t border-slate-200/80 bg-[#F8FAFC] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Why Thousands of Websites Choose MWWeb
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#185ADB]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* BOTTOM CTA BANNER */}
      <section className="bg-[#0F172A] px-4 py-14 text-white sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Ready to get your website online today?
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Instant Razorpay activation • Free SSL • 30-day money-back
              guarantee
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/register"
              className="rounded-lg bg-[#185ADB] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1449B8]"
            >
              Get Started Now
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <Lock className="h-4 w-4" />
              Client cPanel
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}