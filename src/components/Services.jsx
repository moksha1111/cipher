import useInView from '../hooks/useInView'

const services = [
  {
    name: 'Penetration Testing',
    desc: 'Simulate real-world attacks against your infrastructure before adversaries do. Full-scope, zero-warning engagements.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/>
      </svg>
    ),
  },
  {
    name: 'SOC as a Service',
    desc: '24/7 Security Operations Center staffed by elite analysts. Continuous monitoring, detection, and real-time alerting.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3"/>
      </svg>
    ),
  },
  {
    name: 'Incident Response',
    desc: 'When breach occurs, every second counts. Our DFIR teams are on-call to contain, investigate, and recover.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"/>
      </svg>
    ),
  },
  {
    name: 'Cloud Security',
    desc: 'Secure your AWS, Azure, and GCP environments. Misconfiguration audits, IAM hardening, and runtime protection.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z"/>
      </svg>
    ),
  },
  {
    name: 'Compliance & GRC',
    desc: 'Navigate SOC 2, ISO 27001, HIPAA, and PCI-DSS. We build compliance programs that actually strengthen security.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/>
      </svg>
    ),
  },
  {
    name: 'Red Team Operations',
    desc: 'Full adversary simulation — physical, social engineering, and technical. Test your people, process, and technology.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.864 4.243A7.5 7.5 0 0119.5 10.5c0 2.92-.556 5.709-1.568 8.268M5.742 6.364A7.465 7.465 0 004.5 10.5a7.464 7.464 0 01-1.15 3.993m1.989 3.559A11.209 11.209 0 008.25 10.5a3.75 3.75 0 117.5 0c0 .527-.021 1.049-.064 1.565M12 10.5a14.94 14.94 0 01-3.6 9.75m6.633-4.596a18.666 18.666 0 01-2.485 5.33"/>
      </svg>
    ),
  },
]

export default function Services() {
  const [headRef, headIn] = useInView()

  return (
    <section id="services" className="py-24 px-6 bg-l-bg dark:bg-c-bg transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div ref={headRef} className={`mb-14 fade-up ${headIn ? 'visible' : ''}`}>
          <p className="font-mono text-xs text-neon tracking-widest uppercase mb-3">// What We Do</p>
          <h2 className="font-display font-bold text-l-text dark:text-c-text"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Full-Spectrum Protection
          </h2>
          <div className="neon-rule w-16 mt-5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const [ref, inView] = useInView()
            return (
              <div key={s.name} ref={ref}
                   className={`service-card bg-l-card dark:bg-c-card border border-l-border dark:border-c-border rounded-lg p-7
                               hover:border-green-pro dark:hover:border-neon dark:hover:shadow-[0_0_24px_rgba(0,255,136,0.1)]
                               fade-up ${inView ? 'visible' : ''}`}
                   style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <div className="w-10 h-10 rounded-lg bg-neon/10 flex items-center justify-center mb-5 text-green-pro dark:text-neon">
                  {s.icon}
                </div>
                <h3 className="font-display font-semibold text-l-text dark:text-c-text mb-2">{s.name}</h3>
                <p className="font-body text-sm text-l-muted dark:text-c-muted leading-relaxed mb-5">{s.desc}</p>
                <a href="#contact" className="font-mono text-xs text-green-pro dark:text-neon tracking-wider hover:underline">
                  Learn More →
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
