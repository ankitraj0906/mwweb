'use client';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  CreditCard,
  Globe,
  IndianRupee,
  RefreshCw,
  Save,
  Search,
  Server,
  Shield,
  ShieldAlert,
  Trash2,
  Users,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';
interface AdminStats {
  totalUsers: number;
  activePaidCount: number;
  totalWebsites: number;
  totalRevenue: number;
}
interface AdminUserRow {
  userId: string;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
  plan: 'FREE' | 'STARTER' | 'BUSINESS' | 'TURBO';
  status: string;
  endDate: string | null;
}
interface AdminWebsiteRow {
  _id: string;
  userId: string;
  ownerEmail: string;
  domain: string;
  phpVersion: string;
  sslActive: boolean;
  status: string;
  createdAt: string;
}
interface EditablePlan {
  planId: 'STARTER' | 'BUSINESS' | 'TURBO';
  name: string;
  tagline: string;
  price: number;
  maxWebsites: number;
  storage: string;
  bandwidth: string;
  popular: boolean;
  features: string[];
  featuresText: string;
}
type AdminTab = 'plans' | 'users' | 'websites';
export default function AdminPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>('plans');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    activePaidCount: 0,
    totalWebsites: 0,
    totalRevenue: 0,
  });
  const [plans, setPlans] = useState<EditablePlan[]>([]);
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [websites, setWebsites] = useState<AdminWebsiteRow[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [savingPlanId, setSavingPlanId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const loadAdminData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const [statsRes, plansRes, usersRes, websitesRes] = await Promise.all([
        apiFetch<AdminStats>('/admin/stats'),
        apiFetch<Omit<EditablePlan, 'featuresText'>[]>('/plans'),
        apiFetch<AdminUserRow[]>('/admin/users'),
        apiFetch<AdminWebsiteRow[]>('/admin/websites'),
      ]);
      setStats(statsRes);
      setPlans(
        plansRes.map((p) => ({
          ...p,
          featuresText: (p.features || []).join('\n'),
        })),
      );
      setUsers(usersRes);
      setWebsites(websitesRes);
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Admin data load failed',
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);
  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
      return;
    }
    if (user && user.role === 'ADMIN') {
      loadAdminData();
    } else if (user && user.role !== 'ADMIN') {
      setLoading(false);
    }
  }, [authLoading, user, router, loadAdminData]);
  const updateLocalPlanField = <K extends keyof EditablePlan>(
    planId: string,
    key: K,
    value: EditablePlan[K],
  ) => {
    setPlans((prev) =>
      prev.map((p) => (p.planId === planId ? { ...p, [key]: value } : p)),
    );
  };
  const handleSavePlan = async (plan: EditablePlan) => {
    setSavingPlanId(plan.planId);
    setToast(null);
    try {
      const features = plan.featuresText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
      await apiFetch(`/admin/plans/${plan.planId}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name: plan.name,
          tagline: plan.tagline,
          price: Number(plan.price),
          maxWebsites: Number(plan.maxWebsites),
          storage: plan.storage,
          bandwidth: plan.bandwidth,
          popular: Boolean(plan.popular),
          features,
        }),
      });
      setToast({
        type: 'success',
        text: `${plan.name} updated! Naya price aur features site & Razorpay par live ho gaye hain.`,
      });
      await loadAdminData(true);
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Plan update failed',
      });
    } finally {
      setSavingPlanId(null);
    }
  };
  const handleChangeUserPlan = async (
    userId: string,
    plan: AdminUserRow['plan'],
  ) => {
    setBusyId(`plan-${userId}`);
    setToast(null);
    try {
      await apiFetch(`/admin/users/${userId}/plan`, {
        method: 'PATCH',
        body: JSON.stringify({ plan }),
      });
      setToast({
        type: 'success',
        text: `User plan updated to ${plan}.`,
      });
      await loadAdminData(true);
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Plan change failed',
      });
    } finally {
      setBusyId(null);
    }
  };
  const handleChangeUserRole = async (
    userId: string,
    role: AdminUserRow['role'],
  ) => {
    setBusyId(`role-${userId}`);
    setToast(null);
    try {
      await apiFetch(`/admin/users/${userId}/role`, {
        method: 'PATCH',
        body: JSON.stringify({ role }),
      });
      setToast({
        type: 'success',
        text: `User role updated to ${role}.`,
      });
      await loadAdminData(true);
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Role change failed',
      });
    } finally {
      setBusyId(null);
    }
  };
  const handleDeleteWebsite = async (id: string, domain: string) => {
    setBusyId(`site-${id}`);
    setToast(null);
    try {
      await apiFetch(`/admin/websites/${id}`, { method: 'DELETE' });
      setWebsites((prev) => prev.filter((w) => w._id !== id));
      setToast({
        type: 'success',
        text: `${domain} admin console se delete kar diya gaya.`,
      });
      await loadAdminData(true);
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Website delete failed',
      });
    } finally {
      setBusyId(null);
    }
  };
  if (authLoading || loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center text-sm text-slate-400">
        Loading MWWeb Admin Console...
      </div>
    );
  }
  if (!user) return null;
  if (user.role !== 'ADMIN') {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/15 text-red-400">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-white">
          Admin Access Required
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Aapka account ({user.email}) standard USER role par hai. Sirf MWWeb
          Admins hi ye console access kar sakte hain.
        </p>
        <Link
          href="/dashboard"
          className="mt-6 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500"
        >
          Back to Client cPanel
        </Link>
      </div>
    );
  }
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase()),
  );
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded bg-amber-500/15 px-2.5 py-1 text-xs font-bold uppercase text-amber-300">
            <Shield className="h-3.5 w-3.5" />
            MWWeb Super Admin
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-white">
            Dynamic Control Panel
          </h1>
          <p className="text-sm text-slate-400">
            Live hosting plans, client subscriptions, roles aur hosted domains manage karein
          </p>
        </div>
        <button
          onClick={() => loadAdminData(true)}
          disabled={refreshing}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 disabled:opacity-60"
        >
          <RefreshCw
            className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`}
          />
          {refreshing ? 'Refreshing...' : 'Refresh Data'}
        </button>
      </div>
      {/* Toast */}
      {toast && (
        <div
          className={`mt-6 rounded-xl border px-4 py-3 text-sm font-medium ${
            toast.type === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
              : 'border-red-500/40 bg-red-500/10 text-red-300'
          }`}
        >
          {toast.text}
        </div>
      )}
      {/* KPI Cards */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase text-slate-400">
              Active MRR
            </p>
            <IndianRupee className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-white">
            ₹{stats.totalRevenue}
          </p>
          <p className="mt-1 text-xs text-slate-400">Monthly active revenue</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase text-slate-400">
              Total Clients
            </p>
            <Users className="h-4 w-4 text-blue-400" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-white">
            {stats.totalUsers}
          </p>
          <p className="mt-1 text-xs text-slate-400">Registered accounts</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase text-slate-400">
              Paid Subscriptions
            </p>
            <CreditCard className="h-4 w-4 text-amber-400" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-white">
            {stats.activePaidCount}
          </p>
          <p className="mt-1 text-xs text-slate-400">Active hosting plans</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase text-slate-400">
              Hosted Domains
            </p>
            <Globe className="h-4 w-4 text-cyan-400" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-white">
            {stats.totalWebsites}
          </p>
          <p className="mt-1 text-xs text-slate-400">Live sites on cluster</p>
        </div>
      </div>
      {/* Tabs */}
      <div className="mt-10 flex flex-wrap gap-2 border-b border-slate-800 pb-4">
        <button
          onClick={() => setActiveTab('plans')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
            activeTab === 'plans'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          <Server className="h-4 w-4" />
          Dynamic Plans ({plans.length})
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
            activeTab === 'users'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          <Users className="h-4 w-4" />
          Users &amp; Roles ({users.length})
        </button>
        <button
          onClick={() => setActiveTab('websites')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
            activeTab === 'websites'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          <Globe className="h-4 w-4" />
          All Domains ({websites.length})
        </button>
      </div>
      {/* TAB 1: DYNAMIC PLANS EDITOR */}
      {activeTab === 'plans' && (
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.planId}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-blue-500/15 px-2.5 py-1 text-xs font-bold text-blue-400">
                    {plan.planId}
                  </span>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300">
                    <input
                      type="checkbox"
                      checked={plan.popular}
                      onChange={(e) =>
                        updateLocalPlanField(
                          plan.planId,
                          'popular',
                          e.target.checked,
                        )
                      }
                      className="h-4 w-4 rounded border-slate-700 bg-slate-950 text-blue-600"
                    />
                    Popular Badge
                  </label>
                </div>
                <div>
                  <label className="text-xs text-slate-400">Plan Name</label>
                  <input
                    type="text"
                    value={plan.name}
                    onChange={(e) =>
                      updateLocalPlanField(plan.planId, 'name', e.target.value)
                    }
                    className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400">Tagline</label>
                  <input
                    type="text"
                    value={plan.tagline}
                    onChange={(e) =>
                      updateLocalPlanField(
                        plan.planId,
                        'tagline',
                        e.target.value,
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-400">
                      Price (₹/mo)
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={plan.price}
                      onChange={(e) =>
                        updateLocalPlanField(
                          plan.planId,
                          'price',
                          Number(e.target.value),
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400">
                      Max Sites (-1 = ∞)
                    </label>
                    <input
                      type="number"
                      value={plan.maxWebsites}
                      onChange={(e) =>
                        updateLocalPlanField(
                          plan.planId,
                          'maxWebsites',
                          Number(e.target.value),
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-400">Storage</label>
                    <input
                      type="text"
                      value={plan.storage}
                      onChange={(e) =>
                        updateLocalPlanField(
                          plan.planId,
                          'storage',
                          e.target.value,
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400">Bandwidth</label>
                    <input
                      type="text"
                      value={plan.bandwidth}
                      onChange={(e) =>
                        updateLocalPlanField(
                          plan.planId,
                          'bandwidth',
                          e.target.value,
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400">
                    Features (har feature nayi line me likhein)
                  </label>
                  <textarea
                    rows={5}
                    value={plan.featuresText}
                    onChange={(e) =>
                      updateLocalPlanField(
                        plan.planId,
                        'featuresText',
                        e.target.value,
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs leading-relaxed text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
              <button
                onClick={() => handleSavePlan(plan)}
                disabled={savingPlanId === plan.planId}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
              >
                <Save className="h-4 w-4" />
                {savingPlanId === plan.planId
                  ? 'Saving...'
                  : `Save ${plan.planId}`}
              </button>
            </div>
          ))}
        </div>
      )}
      {/* TAB 2: USERS & ROLES */}
      {activeTab === 'users' && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-6 py-4">
            <h2 className="text-base font-bold text-white">
              Registered Clients ({filteredUsers.length})
            </h2>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search name ya email..."
                className="w-full rounded-xl border border-slate-800 bg-slate-950 py-2 pr-3 pl-9 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-900 text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-6 py-3.5">Client</th>
                  <th className="px-6 py-3.5">Hosting Plan</th>
                  <th className="px-6 py-3.5">Validity</th>
                  <th className="px-6 py-3.5">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredUsers.map((u) => (
                  <tr key={u.userId} className="hover:bg-slate-800/30">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-white">{u.name}</p>
                      <p className="text-xs text-slate-400">{u.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={u.plan}
                        disabled={busyId === `plan-${u.userId}`}
                        onChange={(e) =>
                          handleChangeUserPlan(
                            u.userId,
                            e.target.value as AdminUserRow['plan'],
                          )
                        }
                        className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white focus:border-blue-500 focus:outline-none"
                      >
                        <option value="FREE">FREE</option>
                        <option value="STARTER">STARTER</option>
                        <option value="BUSINESS">BUSINESS</option>
                        <option value="TURBO">TURBO</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-400">
                      {u.endDate
                        ? new Date(u.endDate).toLocaleDateString('en-IN')
                        : '—'}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={u.role}
                        disabled={
                          busyId === `role-${u.userId}` ||
                          u.userId === user.userId
                        }
                        onChange={(e) =>
                          handleChangeUserRole(
                            u.userId,
                            e.target.value as AdminUserRow['role'],
                          )
                        }
                        className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white focus:border-blue-500 focus:outline-none disabled:opacity-60"
                      >
                        <option value="USER">USER</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {/* TAB 3: ALL HOSTED DOMAINS */}
      {activeTab === 'websites' && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
          <div className="border-b border-slate-800 px-6 py-4">
            <h2 className="text-base font-bold text-white">
              All Hosted Websites ({websites.length})
            </h2>
          </div>
          {websites.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-slate-400">
              Abhi kisi bhi client ne koi domain host nahi kiya hai.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-800 bg-slate-900 text-xs uppercase text-slate-400">
                  <tr>
                    <th className="px-6 py-3.5">Domain</th>
                    <th className="px-6 py-3.5">Owner Email</th>
                    <th className="px-6 py-3.5">PHP &amp; SSL</th>
                    <th className="px-6 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {websites.map((site) => (
                    <tr key={site._id} className="hover:bg-slate-800/30">
                      <td className="px-6 py-4 font-semibold text-white">
                        {site.domain}
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-300">
                        {site.ownerEmail}
                      </td>
                      <td className="px-6 py-4 text-xs">
                        <span className="mr-2 rounded bg-slate-800 px-2 py-0.5 text-slate-300">
                          PHP {site.phpVersion}
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 font-semibold ${
                            site.sslActive
                              ? 'bg-emerald-500/15 text-emerald-400'
                              : 'bg-amber-500/15 text-amber-300'
                          }`}
                        >
                          {site.sslActive ? 'SSL Active' : 'SSL Off'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() =>
                            handleDeleteWebsite(site._id, site.domain)
                          }
                          disabled={busyId === `site-${site._id}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 px-3 py-1.5 text-xs font-medium text-red-400 transition hover:bg-red-500/15 disabled:opacity-60"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}