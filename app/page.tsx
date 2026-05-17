export default function Page() {
  const faqs = [
    {
      q: "Which Stripe accounts are supported?",
      a: "Any Stripe account — standard, Express, or Connect platforms. Just connect via OAuth and we pull your transaction history automatically."
    },
    {
      q: "How does the fee optimization work?",
      a: "We analyze your fee patterns across products, regions, and payment methods, then surface specific actions like switching card networks or adjusting billing cycles to lower your effective rate."
    },
    {
      q: "Is my Stripe data secure?",
      a: "We use read-only Stripe API access. Your credentials are never stored — only aggregated fee metrics are cached for dashboard performance."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Fintech Tools
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Stop Guessing Where Stripe Takes Its Cut
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          See your Stripe fees broken down by product, customer segment, region, and payment method — with concrete suggestions to reduce them.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Tracking Fees — $15/mo
        </a>
        <div className="mt-10 grid grid-cols-3 gap-6 text-center">
          {[
            ["4 Dimensions", "Product · Customer · Region · Method"],
            ["Real-Time", "Webhook-powered live updates"],
            ["Actionable", "Specific cost-reduction suggestions"]
          ].map(([title, sub]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-[#58a6ff] font-bold text-sm mb-1">{title}</div>
              <div className="text-[#8b949e] text-xs">{sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited Stripe transactions analyzed",
              "Fee breakdown by product, region & method",
              "Customer segment fee comparison",
              "Optimization recommendations",
              "Real-time webhook updates",
              "CSV export"
            ].map(item => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors text-sm"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
