'use client';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Activity,
  Globe,
  Lock,
  Plus,
  Server,
  Shield,
  ShieldOff,
  Trash2,
  Unlock,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';
import PricingSection from '@/components/PricingSection';
interface Subscription {
  plan: 'FREE' | 'STARTER' | 'BUSINESS' | 'TURBO';
  status: string;
  startDate?: string;
  endDate?: string;
  razorpayPaymentId?: string;
}
interface ServerMetrics {
  message: string;
  serverStats: {
    uptime: string;
    location: string;
    ipAddress: string;
    nameservers: string[];
  };
}
interface WebsiteItem {
  _id: string;
  domain: string;
  phpVersion: string;
  sslActive: boolean;
  status: string;
  createdAt: string;
}
export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [metrics, setMetrics] = useState<ServerMetrics | null>(null);
  const [websites, setWebsites] = useState<WebsiteItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [domain, setDomain] = useState('');
  const [phpVersion, setPhpVersion] = useState('8.3');
  const [addingSite, setAddingSite] = useState(false);
  const [actionMsg, setActionMsg] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const loadDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const [subRes, sitesRes] = await Promise.all([
        apiFetch<{ subscription: Subscription }>('/plans/me'),
        apiFetch<WebsiteItem[]>('/websites'),
      ]);
      setSubscription(subRes.subscription);
      setWebsites(sitesRes);
      if (
        subRes.subscription &&
        subRes.subscription.plan !== 'FREE' &&
        subRes.subscription.status === 'ACTIVE'
      ) {
        try {
          const metricsRes = await apiFetch<ServerMetrics>(
            '/plans/server-metrics',
          );
          setMetrics(metricsRes);
        } catch {
          setMetrics(null);
        }
      } else {
        setMetrics(null);
      }
    } catch (err) {
      setActionMsg({
        type: 'error',
        text: err instanceof Error ? err.message : 'Dashboard load failed',
      });
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
      return;
    }
    if (user) {
      loadDashboard();
    }
  }, [authLoading, user, router, loadDashboard]);
  const handleAddWebsite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain.trim()) return;
    setAddingSite(true);
    setActionMsg(null);
    try {
      await apiFetch<WebsiteItem>('/websites', {
        method: 'POST',
        body: JSON.stringify({ domain: domain.trim(), phpVersion }),
      });
      setDomain('');
      setActionMsg({
        type: 'success',
        text: 'Website deploy ho gayi! SSL automatically active hai.',
      });
      await loadDashboard();
    } catch (err) {
      setActionMsg({
        type: 'error',
        text: err instanceof Error ? err.message : 'Website add nahi ho payi',
      });
    } finally {
      setAddingSite(false);
    }
  };
  const handleToggleSsl = async (id: string) => {
    setActionMsg(null);
    try {
      const updated = await apiFetch<WebsiteItem>(`/websites/${id}/ssl`, {
        method: 'PATCH',
      });
      setWebsites((prev) => prev.map((s) => (s._id === id ? updated : s)));
      setActionMsg({
        type: 'success',
        text: `${updated.domain} ke liye SSL ${updated.sslActive ? 'Enabled' : 'Disabled'} kar diya gaya.`,
      });
    } catch (err) {
      setActionMsg({
        type: 'error',
        text: err instanceof Error ? err.message : 'SSL update failed',
      });
    }
  };
  const handleDeleteSite = async (id: string, siteDomain: string) => {
    setActionMsg(null);
    try {
      await apiFetch(`/websites/${id}`, { method: 'DELETE' });
      setWebsites((prev) => prev.filter((s) => s._id !== id));
      setActionMsg({
        type: 'success',
        text: `${siteDomain} server se remove ho gaya.`,
      });
    } catch (err) {
      setActionMsg({
        type: 'error',
        text: err instanceof Error ? err.message : 'Delete failed',
      });
    }
  };
  if (authLoading || loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center text-sm text-slate-400">
        Loading MWWeb cPanel...
      </div>
    );
  }
  if (!user) return null;
  const isPaid =
    subscription &&
    subscription.plan !== 'FREE' &&
    subscription.status === 'ACTIVE';
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="rounded bg-blue-500/15 px-2.5 py-1 text-xs font-bold uppercase text-blue-400">
            MWWeb Client cPanel
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-white">
            Welcome, {user.name}
          </h1>
          <p className="text-sm text-slate-400">{user.email}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {user.role === 'ADMIN' && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-300 transition hover:bg-amber-500/20"
            >
              <Shield className="h-4 w-4" />
              Open Admin Panel
            </Link>
          )}
          <button
            onClick={() => setShowUpgrade((v) => !v)}
            className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            {showUpgrade
              ? 'Hide Plans'
              : isPaid
              ? 'Upgrade / Renew Plan'
              : 'Activate Hosting Plan'}
          </button>
        </div>
      </div>
      {/* Status Alert */}
      {actionMsg && (
        <div
          className={`mt-6 rounded-xl border px-4 py-3 text-sm font-medium ${
            actionMsg.type === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
              : 'border-red-500/40 bg-red-500/10 text-red-300'
          }`}
        >
          {actionMsg.text}
        </div>
      )}
      {/* Top Overview Cards */}
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase text-slate-400">
              Current Plan
            </p>
            <Server className="h-4 w-4 text-blue-400" />
          </div>
          <p className="mt-3 text-2xl font-extrabold text-white">
            {subscription?.plan || 'FREE'}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {subscription?.endDate
              ? `Valid till ${new Date(subscription.endDate).toLocaleDateString('en-IN')}`
              : 'Koi paid plan active nahi hai'}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase text-slate-400">
              Hosted Websites
            </p>
            <Globe className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-3 text-2xl font-extrabold text-white">
            {websites.length}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {isPaid ? 'Ready to deploy custom domains' : 'Plan activate karke host karein'}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase text-slate-400">
              Cluster Status
            </p>
            <Activity className="h-4 w-4 text-cyan-400" />
          </div>
          {metrics ? (
            <>
              <p className="mt-3 text-lg font-bold text-emerald-400">
                {metrics.serverStats.uptime} • {metrics.serverStats.ipAddress}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                NS: {metrics.serverStats.nameservers.join(' | ')}
              </p>
            </>
          ) : (
            <>
              <p className="mt-3 text-lg font-bold text-amber-300">Locked</p>
              <p className="mt-1 text-xs text-slate-400">
                Paid hosting plan par Mumbai NVMe IP &amp; NS unlock honge
              </p>
            </>
          )}
        </div>
      </div>
      {/* Inline Upgrade Section */}
      {(showUpgrade || !isPaid) && (
        <div className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white">
              {isPaid ? 'Upgrade or Renew Hosting' : 'Activate Your First Hosting Plan'}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Razorpay checkout complete hote hi aapka cPanel turant unlock ho jayega.
            </p>
          </div>
          <PricingSection
            currentPlan={subscription?.plan}
            onPlanActivated={() => {
              setShowUpgrade(false);
              loadDashboard();
            }}
          />
        </div>
      )}
      {/* Add Website Form */}
      <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="text-lg font-bold text-white">Deploy a New Website</h2>
        <p className="mt-1 text-xs text-slate-400">
          Apna domain add karein aur PHP version choose karein (DNS nameservers: ns1.mwweb.in, ns2.mwweb.in)
        </p>
        <form
          onSubmit={handleAddWebsite}
          className="mt-5 flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            required
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="example.in"
            className="flex-1 rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
          />
          <select
            value={phpVersion}
            onChange={(e) => setPhpVersion(e.target.value)}
            className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
          >
            <option value="8.3">PHP 8.3 (Recommended)</option>
            <option value="8.2">PHP 8.2</option>
            <option value="8.1">PHP 8.1</option>
          </select>
          <button
            type="submit"
            disabled={addingSite}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-60"
          >
            <Plus className="h-4 w-4" />
            {addingSite ? 'Deploying...' : 'Add Website'}
          </button>
        </form>
      </div>
      {/* Websites Table */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
        <div className="border-b border-slate-800 px-6 py-4">
          <h2 className="text-base font-bold text-white">
            Your Hosted Domains ({websites.length})
          </h2>
        </div>
        {websites.length === 0 ? (
          <div className="px-6 py-12 text-center text-sm text-slate-400">
            Abhi tak koi website add nahi ki gayi hai. Upar form se apna pehla domain deploy karein.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-900 text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-6 py-3.5">Domain</th>
                  <th className="px-6 py-3.5">PHP Version</th>
                  <th className="px-6 py-3.5">SSL Status</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {websites.map((site) => (
                  <tr key={site._id} className="hover:bg-slate-800/30">
                    <td className="px-6 py-4 font-semibold text-white">
                      {site.domain}
                    </td>
                    <td className="px-6 py-4 text-slate-300">
                      PHP {site.phpVersion}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                          site.sslActive
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : 'bg-amber-500/15 text-amber-300'
                        }`}
                      >
                        {site.sslActive ? (
                          <>
                            <Lock className="h-3 w-3" /> Active HTTPS
                          </>
                        ) : (
                          <>
                            <Unlock className="h-3 w-3" /> SSL Off
                          </>
                        )}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          onClick={() => handleToggleSsl(site._id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-800"
                        >
                          {site.sslActive ? (
                            <>
                              <ShieldOff className="h-3.5 w-3.5" /> Disable SSL
                            </>
                          ) : (
                            <>
                              <Shield className="h-3.5 w-3.5" /> Enable SSL
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => handleDeleteSite(site._id, site.domain)}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 px-3 py-1.5 text-xs font-medium text-red-400 transition hover:bg-red-500/15"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}