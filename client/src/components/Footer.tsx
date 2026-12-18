import Link from 'next/link';
export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-extrabold text-[#0F172A]">
                MW<span className="text-[#185ADB]">Web</span>
              </span>
              <span className="ml-0.5 flex flex-col gap-[2px]">
                <span className="h-[3px] w-3 rounded-xs bg-[#FF9933]" />
                <span className="h-[3px] w-3 rounded-xs bg-slate-200" />
                <span className="h-[3px] w-3 rounded-xs bg-[#138808]" />
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              High-speed NVMe web hosting, free SSL, and instant domain
              management built for Indian businesses and developers.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-900 uppercase">
              Hosting
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/pricing" className="hover:text-[#185ADB]">
                  Web Hosting Plans
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-[#185ADB]">
                  NVMe Cloud Features
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[#185ADB]">
                  Client cPanel
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-900 uppercase">
              Company &amp; Account
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/login" className="hover:text-[#185ADB]">
                  Client Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-[#185ADB]">
                  Create Account
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#185ADB]">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-900 uppercase">
              Data Center
            </p>
            <p className="mt-3 text-xs text-slate-600">
              Mumbai Tier-4 NVMe Cluster
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              All Systems Operational (99.99%)
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 MWWeb Hosting Technologies. All rights reserved.</p>
          <p>Nameservers: ns1.mwweb.in • ns2.mwweb.in</p>
        </div>
      </div>
    </footer>
  );
}