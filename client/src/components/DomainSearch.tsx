'use client';
import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Globe, Search, XCircle } from 'lucide-react';
import { apiFetch } from '@/lib/api';
interface DomainResult {
  domain: string;
  available: boolean;
  price: number;
}
export default function DomainSearch() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DomainResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const runLookup = async (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await apiFetch<DomainResult>(
        `/websites/check-domain?domain=${encodeURIComponent(clean)}`,
      );
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Domain availability check failed',
      );
    } finally {
      setLoading(false);
    }
  };
  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    runLookup(query);
  };
  return (
    <div id="domain-search" className="mx-auto max-w-3xl">
      <form
        onSubmit={handleCheck}
        className="flex flex-col gap-2.5 rounded-xl border border-slate-300 bg-white p-2 shadow-sm sm:flex-row"
      >
        <div className="flex flex-1 items-center gap-2.5 px-3">
          <Globe className="h-5 w-5 shrink-0 text-[#185ADB]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find your perfect domain name (e.g. mybrand.in)"
            className="w-full bg-transparent py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#185ADB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1449B8] disabled:opacity-60"
        >
          <Search className="h-4 w-4" />
          {loading ? 'Searching...' : 'Search Domain'}
        </button>
      </form>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600">
        {[
          { ext: '.in', price: '₹499/yr' },
          { ext: '.com', price: '₹899/yr' },
          { ext: '.co.in', price: '₹399/yr' },
          { ext: '.online', price: '₹149/yr' },
        ].map((item) => (
          <button
            key={item.ext}
            type="button"
            onClick={() => {
              const base = (query.trim() || 'mybusiness').split('.')[0];
              const next = `${base}${item.ext}`;
              setQuery(next);
              runLookup(next);
            }}
            className="rounded-md border border-slate-200 bg-white px-3 py-1 font-medium text-slate-700 transition hover:border-[#185ADB] hover:text-[#185ADB]"
          >
            <strong className="font-bold text-slate-900">{item.ext}</strong>{' '}
            <span className="text-slate-500">{item.price}</span>
          </button>
        ))}
      </div>
      {error && (
        <p className="mt-3 text-center text-sm font-medium text-red-600">
          {error}
        </p>
      )}
      {result && (
        <div
          className={`mt-4 flex flex-col items-center justify-between gap-4 rounded-xl border p-4 sm:flex-row ${
            result.available
              ? 'border-emerald-300 bg-emerald-50/70'
              : 'border-red-300 bg-red-50/70'
          }`}
        >
          <div className="flex items-center gap-3">
            {result.available ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
            ) : (
              <XCircle className="h-5 w-5 shrink-0 text-red-600" />
            )}
            <div className="text-left">
              <p className="text-sm font-bold text-slate-900">{result.domain}</p>
              <p className="text-xs text-slate-600">
                {result.available
                  ? `Congratulations! Available for ₹${result.price}/yr (FREE with Business Plan)`
                  : 'Sorry, ye domain pehle se registered ya hosted hai.'}
              </p>
            </div>
          </div>
          {result.available && (
            <Link
              href="/pricing"
              className="rounded-lg bg-[#185ADB] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1449B8]"
            >
              Claim &amp; Host Now
            </Link>
          )}
        </div>
      )}
    </div>
  );
}