import PricingSection from '@/components/PricingSection';
export default function PricingPage() {
  const faqs = [
    {
      q: 'Payment ke kitni der baad hosting activate hoti hai?',
      a: 'Razorpay payment verify hote hi turant (under 2 seconds) aapka plan activate ho jata hai aur aap cPanel me domains add kar sakte hain.',
    },
    {
      q: 'Kya main baad me Starter se Business plan me upgrade kar sakta hoon?',
      a: 'Haan, kisi bhi waqt Dashboard ya Pricing page se higher plan par upgrade kar sakte hain—aapki existing websites safe rahengi.',
    },
    {
      q: 'SSL certificate ke liye extra charges lagte hain kya?',
      a: 'Nahi, har MWWeb plan ke saath unlimited free Let’s Encrypt SSL aur one-click toggle included hai.',
    },
  ];
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="mb-14 text-center">
        <span className="rounded-full bg-blue-500/15 px-3.5 py-1 text-xs font-bold text-blue-400">
          NVMe CLOUD PLANS
        </span>
        <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">
          Simple, Powerful Hosting Plans
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
          Apni zaroorat ke hisaab se plan chunein aur bina setup delay ke online aayein.
        </p>
      </div>
      <PricingSection />
      <div className="mx-auto mt-20 max-w-3xl">
        <h2 className="text-center text-2xl font-bold text-white">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 space-y-4">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <h3 className="text-base font-semibold text-white">{item.q}</h3>
              <p className="mt-2 text-sm text-slate-400">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}