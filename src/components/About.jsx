import useInView from '../hooks/useInView'

const differentiators = [
  { title: 'Offensive-First Mindset', text: 'Our team is built from former NSA, GCHQ, and elite red team operators who think like the adversary.' },
  { title: 'Transparent Reporting', text: 'Every engagement delivers actionable findings — not jargon. Board-ready reports, engineer-level detail.' },
  { title: 'Continuous Coverage', text: 'Security is not a project. Our retainer clients receive monthly threat intelligence and quarterly assessments.' },
]

export default function About() {
  const [leftRef, leftIn] = useInView()
  const [rightRef, rightIn] = useInView()

  return (
    <section id="about" className="py-24 px-6 bg-l-surface dark:bg-c-surface transition-colors duration-300">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div ref={leftRef} className={`fade-up ${leftIn ? 'visible' : ''}`}>
          <p className="font-mono text-xs text-neon tracking-widest uppercase mb-4">// About Cipher</p>
          <h2 className="font-display font-bold text-l-text dark:text-c-text leading-tight mb-6"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 2.75rem)' }}>
            Security Is Not a Product.<br />
            <span className="text-neon">It's a Practice.</span>
          </h2>
          <p className="font-body text-sm text-l-muted dark:text-c-muted leading-relaxed mb-4">
            Founded in 2011, Cipher has protected the world's most critical infrastructure — from global banks to government agencies to healthcare networks. We don't sell software. We provide expertise.
          </p>
          <p className="font-body text-sm text-l-muted dark:text-c-muted leading-relaxed">
            Our analysts are embedded in the threat landscape 24 hours a day. When a new attack vector emerges, we already know about it — and our clients are already protected.
          </p>
          <div className="neon-rule w-16 mt-10" />
        </div>

        <div ref={rightRef} className={`space-y-4 fade-up ${rightIn ? 'visible' : ''}`} style={{ transitionDelay: '150ms' }}>
          {differentiators.map((d, i) => (
            <div key={i} className="flex items-start gap-4 bg-l-card dark:bg-c-card border border-l-border dark:border-c-border rounded-lg p-5">
              <span className="text-neon text-lg mt-0.5 shrink-0 font-mono">✓</span>
              <div>
                <h4 className="font-display font-semibold text-l-text dark:text-c-text mb-1">{d.title}</h4>
                <p className="font-body text-xs text-l-muted dark:text-c-muted leading-relaxed">{d.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
