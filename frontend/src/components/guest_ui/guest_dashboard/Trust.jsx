import { MapPin, ShieldCheck, KeyRound, MessageSquare } from "lucide-react";

const features = [
  {
    icon: <MapPin className="size-6 text-primary" />,
    badge: "Elasticsearch + Geo",
    title: "Location-Aware Discovery",
    description:
      "Search nearby equipment using Elasticsearch fuzzy matching with MongoDB 2dsphere spatial queries and automatic regex fallback.",
    tag: "5–100 km Radius Search",
    badgeColor: "border-primary/30 bg-primary/10 text-primary",
  },
  {
    icon: <ShieldCheck className="size-6 text-secondary-accent" />,
    badge: "Razorpay Escrow",
    title: "Verified Payments & Refunds",
    description:
      "Server-side pricing, HMAC-SHA256 signature verification, and order-to-booking binding protect every transaction from replay attacks.",
    tag: "10% Fee / 90% Owner Share",
    badgeColor: "border-secondary-accent/30 bg-secondary-accent/10 text-secondary-accent",
  },
  {
    icon: <KeyRound className="size-6 text-primary" />,
    badge: "Zero-Fraud Handover",
    title: "15s Dynamic Rotating PIN",
    description:
      "Time-sensitive 6-digit codes with 5-attempt lockout ensure equipment is only handed over and returned in person.",
    tag: "In-Person Verification",
    badgeColor: "border-primary/30 bg-primary/10 text-primary",
  },
  {
    icon: <MessageSquare className="size-6 text-secondary-accent" />,
    badge: "BullMQ + Socket.IO",
    title: "Real-Time Chat & Async Jobs",
    description:
      "Socket.IO powers live messaging and booking state sync, while BullMQ + Redis handle emails, search sync, and 3-day media cleanup.",
    tag: "Live Sync + Background Queues",
    badgeColor: "border-secondary-accent/30 bg-secondary-accent/10 text-secondary-accent",
  },
];

export default function Trust() {
  return (
    <section className="py-20 border-t border-divider bg-app relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold text-text-primary leading-[1.15] mb-4 tracking-tight">
            Built on Trust. <br className="hidden sm:inline" />
            Engineered for Reliability.
          </h2>
          <p className="text-base md:text-lg text-text-secondary leading-relaxed font-normal">
            From conflict-free bookings and Razorpay payments to 15-second PIN verification and background job queues — Rentora keeps every rental simple and secure.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl p-6 bg-surface border border-divider transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl cursor-default overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-white/5 border border-white/10 transition-all duration-300 group-hover:scale-105 group-hover:border-primary/20">
                    {feature.icon}
                  </div>
                  <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${feature.badgeColor}`}>
                    {feature.badge}
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="text-lg font-bold text-text-primary mb-2.5 tracking-tight leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary text-xs sm:text-sm leading-relaxed font-normal">
                    {feature.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-white/5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-text-muted bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                  {feature.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
