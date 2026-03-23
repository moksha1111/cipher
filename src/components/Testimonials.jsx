import useInView from '../hooks/useInView'

const reviews = [
  {
    quote: "Cipher found a critical vulnerability in our core banking system that three previous auditors missed. Their team is in a different league.",
    name: 'Marcus Webb',
    role: 'CISO, Tier-1 Investment Bank',
  },
  {
    quote: "The SOC service gave us enterprise-grade security overnight. We went from zero visibility to full threat detection in 72 hours.",
    name: 'Dr. Layla Osei',
    role: 'CTO, National Health Network',
  },
  {
    quote: "Their red team humbled us — then fixed us. Best security investment we have ever made, and we've spent millions elsewhere.",
    name: 'James R. Halcott',
    role: 'Director of Security, US Federal Agency',
  },
]

export default function Testimonials() {
  const [ref, inView] = useInView()

  return (
    <section className="py-24 px-6 bg-l-surface dark:bg-c-surface transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-mono text-xs text-neon tracking-widest uppercase mb-3">// Client Voices</p>
          <h2 className="font-display font-bold text-l-text dark:text-c-text"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Trusted by the Best
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-l-border dark:divide-c-border">
          {reviews.map((r, i) => (
            <div key={i} className={`px-8 py-8 fade-up ${inView ? 'visible' : ''}`}
                 style={{ transitionDelay: `${i * 100}ms` }}>
              <p className="font-mono text-4xl text-neon opacity-40 leading-none mb-4 select-none">"</p>
              <p className="font-body text-sm text-l-text dark:text-c-text leading-relaxed mb-6 italic">{r.quote}</p>
              <div className="neon-rule w-8 mb-4" />
              <p className="font-display font-semibold text-sm text-l-text dark:text-c-text">{r.name}</p>
              <p className="font-mono text-[0.6rem] tracking-widest uppercase text-l-muted dark:text-c-muted mt-1">{r.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
