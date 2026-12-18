import { apiFetch } from './api';
export type HostingPlanId = 'STARTER' | 'BUSINESS' | 'TURBO';
declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}
function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window !== 'undefined' && window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}
export async function startRazorpayCheckout(params: {
  plan: HostingPlanId;
  userEmail: string;
  userName: string;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
}) {
  try {
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      params.onError('Razorpay SDK load nahi ho paya. Internet check karein.');
      return;
    }
    const order = await apiFetch<{
      orderId: string;
      amount: number;
      currency: string;
      keyId: string;
      plan: HostingPlanId;
    }>('/payments/create-order', {
      method: 'POST',
      body: JSON.stringify({ plan: params.plan }),
    });
    const options = {
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      name: 'MWWeb Hosting',
      description: `${params.plan} Monthly Hosting Plan`,
      order_id: order.orderId,
      prefill: {
        name: params.userName,
        email: params.userEmail,
      },
      theme: { color: '#2563eb' },
      handler: async (response: {
        razorpay_order_id: string;
        razorpay_payment_id: string;
        razorpay_signature: string;
      }) => {
        try {
          const verified = await apiFetch<{ message: string }>(
            '/payments/verify',
            {
              method: 'POST',
              body: JSON.stringify({
                ...response,
                plan: params.plan,
              }),
            },
          );
          params.onSuccess(verified.message || 'Plan activated!');
        } catch (err) {
          params.onError(
            err instanceof Error ? err.message : 'Payment verification failed',
          );
        }
      },
      modal: {
        ondismiss: () => {
          params.onError('Payment cancelled');
        },
      },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  } catch (err) {
    params.onError(
      err instanceof Error ? err.message : 'Could not start checkout',
    );
  }
}