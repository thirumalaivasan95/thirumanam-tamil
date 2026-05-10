import { Metadata } from "next";
import Link from "next/link";
import { Crown, Check, Zap, MessageCircle, Eye, Star, Shield, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Subscription Plans",
  description: "Upgrade to premium for unlimited matches and features",
};

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    features: [
      { text: "Create profile", included: true },
      { text: "Browse profiles", included: true },
      { text: "Send 5 interests/month", included: true },
      { text: "Basic search", included: true },
      { text: "Send messages", included: false },
      { text: "View contact details", included: false },
      { text: "See profile viewers", included: false },
    ],
    cta: "Current Plan",
    popular: false,
    color: "border-gray-200",
  },
  {
    name: "Silver",
    price: "₹499",
    period: "/month",
    features: [
      { text: "25 interests/month", included: true },
      { text: "Basic messaging", included: true },
      { text: "View accepted contacts", included: true },
      { text: "Advanced search", included: true },
      { text: "See profile viewers", included: false },
      { text: "Profile boost", included: false },
    ],
    cta: "Upgrade",
    popular: false,
    color: "border-gray-300",
  },
  {
    name: "Gold",
    price: "₹999",
    period: "/month",
    features: [
      { text: "Unlimited interests", included: true },
      { text: "Unlimited messaging", included: true },
      { text: "View contact details", included: true },
      { text: "See profile viewers", included: true },
      { text: "Profile boost 2x/month", included: true },
      { text: "Priority in search", included: true },
    ],
    cta: "Upgrade to Gold",
    popular: true,
    color: "border-turmeric",
  },
  {
    name: "Platinum",
    price: "₹1,999",
    period: "/month",
    features: [
      { text: "All Gold features", included: true },
      { text: "Featured profile", included: true },
      { text: "Profile boost 5x/month", included: true },
      { text: "Relationship manager", included: true },
      { text: "AI match suggestions", included: true },
      { text: "Priority support", included: true },
    ],
    cta: "Upgrade",
    popular: false,
    color: "border-indigo-deep",
  },
];

export default function SubscriptionPage() {
  return (
    <div className="max-w-6xl mx-auto animate-fade-in space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-display font-bold">
          <Crown className="inline w-8 h-8 text-turmeric-dark mr-2 -mt-1" />
          Choose Your Plan
        </h1>
        <p className="text-muted-foreground mt-2">Find your life partner faster with premium features</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative bg-white rounded-2xl border-2 ${plan.color} p-6 shadow-sm hover:shadow-card transition-shadow flex flex-col ${
              plan.popular ? "ring-2 ring-turmeric ring-offset-2" : ""
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-turmeric text-xs px-3 py-1 rounded-full font-semibold">
                Most Popular
              </span>
            )}
            <h3 className="text-lg font-display font-bold">{plan.name}</h3>
            <div className="mt-2 mb-4">
              <span className="text-3xl font-bold">{plan.price}</span>
              <span className="text-sm text-muted-foreground">{plan.period}</span>
            </div>

            <ul className="space-y-2.5 flex-1">
              {plan.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  {f.included ? (
                    <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                  ) : (
                    <span className="w-4 h-4 text-gray-300 flex-shrink-0">✕</span>
                  )}
                  <span className={f.included ? "" : "text-muted-foreground"}>{f.text}</span>
                </li>
              ))}
            </ul>

            <button
              className={`mt-6 w-full py-2.5 rounded-xl font-medium text-sm transition-colors ${
                plan.popular
                  ? "bg-turmeric-dark text-white hover:bg-turmeric"
                  : plan.name === "Free"
                  ? "bg-gray-100 text-muted-foreground cursor-default"
                  : "bg-kumkum text-white hover:bg-kumkum-600"
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-muted-foreground">
        All prices inclusive of 18% GST. Cancel anytime. Payments processed securely via Razorpay.
      </p>
    </div>
  );
}
