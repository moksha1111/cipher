import useInView from '../hooks/useInView'

const cases = [
  {
    sector: 'Financial Services',
    title: 'Stopped a $40M Wire Fraud Before Execution',
    outcome: 'Cipher\'s SOC detected anomalous SWIFT transaction patterns at 2:17am. The transfer was blocked within 11 minutes. Post-incident forensics revealed a 6-month APT dwell time.',
  },
  {
    sector: 'Healthcare',
    title: 'Ransomware Contained to 3 Endpoints',
    outcome: 'A regional hospital network was targeted with a novel ransomware variant. Our deployed EDR and 24/7 monitoring contained the blast radius before patient systems were impacted.',
  },
  {
    sector: 'Government',
    title: 'Critical Infrastructure Red Team',
    outcome: 'In a 30-day red team engagement for a national utility, our team gained access to OT systems through a vendor VPN. Full remediation roadmap delivered within 72 hours.',
  },
]

export default function CaseStudies() {
  const [headRef, headIn] = useInView()

  return (
    <section id="case-studies" className="py-24 px-6 bg-l-bg dark:bg-c-bg transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div ref={headRef} className={`mb-14 fade-up ${headIn ? 'visible' : ''}`}>
          <p className="font-mono text-xs text-neon tracking-widest uppercase mb-3">// Field Reports</p>
          <h2 className="font-display font-bold text-l-text dark:text-c-text"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Case Studies
          </h2>
          <div className="neon-rule w-16 mt-5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((c, i) => {
            const [ref, inView] = useInView()
            return (
              <div key={i} ref={ref}
                   className={`service-card bg-l-card dark:bg-c-card border border-l-border dark:border-c-border rounded-lg p-7 flex flex-col gap-4
                               hover:border-green-pro dark:hover:border-neon dark:hover:shadow-[0_0_20px_rgba(0,255,136,0.08)]
                               fade-up ${inView ? 'visible' : ''}`}
                   style={{ transitionDelay: `${i * 100}ms` }}>
                <span className="font-mono text-[0.6rem] tracking-widest uppercase text-green-pro dark:text-neon border border-green-pro/30 dark:border-neon/30 px-2.5 py-1 rounded-sm self-start">
                  {c.sector}
                </span>
                <h3 className="font-display font-semibold text-l-text dark:text-c-text leading-snug">{c.title}</h3>
                <p className="font-body text-sm text-l-muted dark:text-c-muted leading-relaxed flex-1">{c.outcome}</p>
                <a href="#contact" className="font-mono text-xs text-green-pro dark:text-neon tracking-wider hover:underline mt-auto">
                  Read More →
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
