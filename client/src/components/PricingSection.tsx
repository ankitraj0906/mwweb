'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { HostingPlanId, startRazorpayCheckout } from '@/lib/razorpay';
export interface DynamicPlan {
  planId: HostingPlanId;
  name: string;
  tagline: string;
  price: number;
  maxWebsites: number;
  storage: string;
  bandwidth: string;
  popular?: boolean;
  features: string[];
}
interface PricingSectionProps {
  currentPlan?: string;
  onPlanActivated?: () => void;
}
export default function PricingSection({
  currentPlan,
  onPlanActivated,
}: PricingSectionProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [plans, setPlans] = useState<DynamicPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [payingPlan, setPayingPlan] = useState<HostingPlanId | null>(null);
  const [statusMsg, setStatusMsg] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  useEffect(() => {
    apiFetch<DynamicPlan[]>('/plans')
      .then((data) => setPlans(data))
      .catch(() => setPlans([]))
      .finally(() => setLoading(false));
  }, []);
  const handleBuy = async (planId: HostingPlanId) => {
    setStatusMsg(null);
    if (!user) {
      router.push('/login');
      return;
    }
    setPayingPlan(planId);
    await startRazorpayCheckout({
      plan: planId,
      userEmail: user.email,
      userName: user.name,
      onSuccess: (msg) => {
        setPayingPlan(null);
        setStatusMsg({ type: 'success', text: msg });
        if (onPlanActivated) {
          onPlanActivated();
        } else {
          setTimeout(() => router.push('/dashboard'), 900);
        }
      },
      onError: (errMsg) => {
        setPayingPlan(null);
        setStatusMsg({ type: 'error', text: errMsg });
      },
    });
  };
  if (loading) {
    return (
      <div className="grid gap-6 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="h-[460px] animate-pulse rounded-2xl border border-slate-200 bg-slate-100"
          />
        ))}
      </div>
    );
  }
  return (
    <div>
      {statusMsg && (
        <div
          className={`mb-6 rounded-xl border px-4 py-3 text-sm font-medium ${
            statusMsg.type === 'success'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
              : 'border-red-300 bg-red-50 text-red-700'
          }`}
        >
          {statusMsg.text}
        </div>
      )}
      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const isCurrent = currentPlan === plan.planId;
          const originalPrice = Math.round(plan.price * 4.5);
          const discountLabel = plan.popular ? '85% off' : '80% off';
          return (
            <div
              key={plan.planId}
              className={`relative flex flex-col justify-between rounded-2xl bg-white p-7 transition ${
                plan.popular
                  ? 'border-2 border-[#185ADB] shadow-xl shadow-blue-900/10'
                  : 'border border-slate-200/90 shadow-sm hover:border-slate-300'
              }`}
            >
              {/* MOST POPULAR Top Pill */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-[#185ADB] px-4 py-1 text-[11px] font-bold tracking-wider text-white uppercase shadow-xs">
                    MOST POPULAR
                  </span>
                </div>
              )}
              <div>
                {/* Top Row: Plan Name + Peach Discount Badge */}
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xl font-extrabold text-[#0F172A]">
                    {plan.name.replace('MWWeb ', '')}
                  </h3>
                  <span className="shrink-0 rounded-md bg-[#FFF3E6] px-2.5 py-1 text-xs font-bold text-[#D97706]">
                    {discountLabel}
                  </span>
                </div>
                <p className="mt-2 min-h-[40px] text-sm leading-relaxed text-slate-600">
                  {plan.tagline}
                </p>
                {/* Pricing Display */}
                <div className="mt-5">
                  <p className="text-sm font-medium text-slate-400 line-through">
                    ₹{originalPrice}
                  </p>
                  <div className="mt-0.5 flex items-baseline">
                    <span className="mr-0.5 self-start text-lg font-bold text-[#0F172A]">
                      ₹
                    </span>
                    <span className="text-5xl font-extrabold tracking-tight text-[#0F172A]">
                      {plan.price}
                    </span>
                    <span className="ml-1 text-sm font-medium text-slate-600">
                      /mo
                    </span>
                  </div>
                </div>
                {/* Billing Helper Note */}
                <p className="mt-3 text-xs leading-relaxed text-slate-500">
                  Instant Razorpay activation for 30 days. Zero setup fee.
                  Cancel anytime.
                </p>
                {/* Peach Bonus Pill */}
                <div className="mt-3">
                  <span className="inline-block rounded-md bg-[#FFF4E5] px-3 py-1 text-xs font-semibold text-[#C2410C]">
                    + Free SSL &amp; Mumbai NVMe
                  </span>
                </div>
                {/* Choose Plan Button */}
                <button
                  onClick={() => handleBuy(plan.planId)}
                  disabled={payingPlan === plan.planId || isCurrent}
                  className={`mt-6 w-full rounded-lg py-3 text-sm font-bold transition ${
                    isCurrent
                      ? 'cursor-default border border-emerald-300 bg-emerald-50 text-emerald-700'
                      : plan.popular
                      ? 'bg-[#185ADB] text-white shadow-xs hover:bg-[#1449B8]'
                      : 'border border-[#185ADB] bg-white text-[#185ADB] hover:bg-[#185ADB] hover:text-white'
                  }`}
                >
                  {isCurrent
                    ? 'Active Plan'
                    : payingPlan === plan.planId
                    ? 'Opening Razorpay...'
                    : `Choose ${plan.name.replace('MWWeb ', '')}`}
                </button>
                {/* Divider & Feature List */}
                <ul className="mt-7 space-y-3 border-t border-slate-200 pt-6 text-sm text-slate-700">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.5] text-emerald-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}