'use client';
import { useState } from 'react';
import { Headphones, Mail, MapPin } from 'lucide-react';
export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <span className="rounded-full bg-blue-500/15 px-3.5 py-1 text-xs font-bold text-blue-400">
          24/7 SUPPORT
        </span>
        <h1 className="mt-4 text-4xl font-extrabold text-white">
          Contact MWWeb Support
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Migration help, custom enterprise servers ya billing sawal? Hume message bhejein.
        </p>
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <Mail className="h-5 w-5 text-blue-400" />
            <h3 className="mt-3 text-sm font-bold text-white">Email Support</h3>
            <p className="mt-1 text-xs text-slate-400">support@mwweb.in</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <Headphones className="h-5 w-5 text-emerald-400" />
            <h3 className="mt-3 text-sm font-bold text-white">Response SLA</h3>
            <p className="mt-1 text-xs text-slate-400">Under 15 minutes for Turbo &amp; Business</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <MapPin className="h-5 w-5 text-amber-400" />
            <h3 className="mt-3 text-sm font-bold text-white">Infrastructure</h3>
            <p className="mt-1 text-xs text-slate-400">Mumbai &amp; Noida, India</p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 lg:col-span-2">
          {submitted ? (
            <div className="py-12 text-center">
              <p className="text-lg font-bold text-emerald-400">
                Support Ticket Received!
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Hamari engineering team jaldi hi aapke email par reply karegi.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-xl border border-slate-700 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs text-slate-400">Full Name</label>
                  <input
                    required
                    type="text"
                    placeholder="Ankit Raj"
                    className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400">Email Address</label>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400">Subject</label>
                <input
                  required
                  type="text"
                  placeholder="Domain DNS ya Hosting Migration"
                  className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Apna sawal detail me likhein..."
                  className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Submit Support Ticket
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}