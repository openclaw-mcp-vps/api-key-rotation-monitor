export default function Home() {
  const faqs = [
    {
      q: 'Which services does it support?',
      a: 'AWS, GitHub, Stripe, Twilio, SendGrid, and any service with an API key — with custom integrations available.'
    },
    {
      q: 'How does automated rotation work?',
      a: 'Background jobs detect keys nearing expiry, generate new credentials via the provider API, update your secrets manager, and retire the old key — zero downtime.'
    },
    {
      q: 'Where are my keys stored?',
      a: 'Keys are encrypted at rest in PostgreSQL using AES-256. We never log plaintext credentials and support bring-your-own KMS.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Developer Security
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Never let an API key expire<br />
          <span className="text-[#58a6ff]">unnoticed again</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Monitor expiry dates, automate rotation workflows, and receive Slack or email alerts before keys expire — across every service your team uses.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block px-8 py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-lg hover:bg-[#79b8ff] transition-colors"
        >
          Start monitoring — $39/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required for 14-day trial</p>

        {/* Feature pills */}
        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {['AWS', 'GitHub', 'Stripe', 'Twilio', 'SendGrid', 'Custom APIs'].map((s) => (
            <span key={s} className="px-4 py-2 rounded-full bg-[#161b22] border border-[#30363d] text-sm text-[#c9d1d9]">{s}</span>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-3 gap-6 max-w-xl mx-auto">
          {[['5 min', 'Setup time'], ['99.9%', 'Uptime SLA'], ['0', 'Keys missed']].map(([val, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl font-bold text-[#58a6ff]">{val}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8">
          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-4xl font-bold text-white">$39</span>
            <span className="text-[#8b949e]">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to keep keys safe</p>
          <ul className="space-y-3 mb-8">
            {[
              'Unlimited API key tracking',
              'Automated rotation workflows',
              'Slack & email alerts',
              'AWS, GitHub, Stripe integrations',
              'Encrypted key storage (AES-256)',
              'Audit log & compliance reports',
              'Priority support'
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full text-center px-6 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} API Key Rotation Monitor. All rights reserved.
      </footer>
    </main>
  )
}
