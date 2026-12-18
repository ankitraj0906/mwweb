'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { ChevronDown, Menu, Shield, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import PromoTopBar from './PromoTopBar';
export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navLinks = [
    { href: '/pricing', label: 'Hosting', hasArrow: true },
    { href: '/features', label: 'WordPress', hasArrow: true },
    { href: '/features', label: 'VPS & Dedicated', hasArrow: true },
    { href: '/#domain-search', label: 'Domain & Email', hasArrow: true },
    { href: '/contact', label: 'Support', hasArrow: true },
    { href: '/pricing', label: 'Pricing', hasArrow: false },
  ];
  const handleLogout = () => {
    logout();
    setOpen(false);
    router.push('/login');
  };
  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
      <PromoTopBar />
      <div className="border-b border-slate-200/90 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          {/* Left: Brand Logo + Nav Links */}
          <div className="flex items-center gap-9">
            <Link href="/" className="group flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
                  MW<span className="text-[#185ADB]">Web</span>
                </span>
                {/* Indian Tricolor Mark */}
                <span className="ml-0.5 flex flex-col gap-[2px]">
                  <span className="h-[3px] w-3.5 rounded-xs bg-[#FF9933]" />
                  <span className="h-[3px] w-3.5 rounded-xs bg-slate-200" />
                  <span className="h-[3px] w-3.5 rounded-xs bg-[#138808]" />
                </span>
              </div>
              <span className="text-[9.5px] font-medium tracking-tight text-slate-500">
                Your Hosting, Our Responsibility.
              </span>
            </Link>
            <nav className="hidden items-center gap-6 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`inline-flex items-center gap-1 text-[14px] font-medium transition ${
                    pathname === link.href && !link.hasArrow
                      ? 'text-[#185ADB]'
                      : 'text-slate-800 hover:text-[#185ADB]'
                  }`}
                >
                  {link.label}
                  {link.hasArrow && (
                    <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
                  )}
                </Link>
              ))}
            </nav>
          </div>
          {/* Right: Auth / cPanel Buttons */}
          <div className="hidden items-center gap-2.5 md:flex">
            {user ? (
              <>
                {user.role === 'ADMIN' && (
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800 transition hover:bg-amber-100"
                  >
                    <Shield className="h-3.5 w-3.5" />
                    Admin
                  </Link>
                )}
                <Link
                  href="/dashboard"
                  className="rounded-lg bg-[#185ADB] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1449B8]"
                >
                  cPanel
                </Link>
                <button
                  onClick={handleLogout}
                  className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="rounded-lg border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-800 transition hover:border-[#185ADB] hover:text-[#185ADB]"
              >
                Sign In
              </Link>
            )}
          </div>
          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {/* Mobile Drawer */}
      {open && (
        <div className="border-b border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-slate-800 hover:text-[#185ADB]"
              >
                {link.label}
              </Link>
            ))}
            <hr className="border-slate-200" />
            {user ? (
              <>
                {user.role === 'ADMIN' && (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-center text-sm font-semibold text-amber-800"
                  >
                    Admin Panel
                  </Link>
                )}
                <Link
                  href="/dashboard"
                  onClick={() => setOpen(false)}
                  className="rounded-lg bg-[#185ADB] px-4 py-2 text-center text-sm font-semibold text-white"
                >
                  Open cPanel
                </Link>
                <button
                  onClick={handleLogout}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex gap-2">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-lg border border-slate-300 py-2 text-center text-sm font-semibold text-slate-800"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-lg bg-[#185ADB] py-2 text-center text-sm font-semibold text-white"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}