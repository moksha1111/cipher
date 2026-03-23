import useInView from '../hooks/useInView'
import useCountUp from '../hooks/useCountUp'

const STATS = [
  { value: 2400,  suffix: '+',   prefix: '',  label: 'Threats Neutralized', isFloat: false },
  { value: 99.97, suffix: '%',   prefix: '',  label: 'Uptime SLA',          isFloat: true  },
  { value: 150,   suffix: '+',   prefix: '',  label: 'Enterprise Clients',  isFloat: false },
  { value: 4,     suffix: 'min', prefix: '<', label: 'Response Time',       isFloat: false },
]

function StatItem({ stat, active }) {
  const count = useCountUp(stat.value, { active, isFloat: stat.isFloat })
  const display = stat.isFloat ? count.toFixed(2) : count.toLocaleString()
  return (
    <div className="text-center">
      <p className="font-display font-bold text-neon neon-text mb-2"
         style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}>
        {stat.prefix}{display}{stat.suffix}
      </p>
      <p className="font-mono text-[0.6rem] tracking-widest uppercase text-c-muted">{stat.label}</p>
    </div>
  )
}

export default function Stats() {
  const [ref, inView] = useInView()
  return (
    <section className="bg-c-bg border-y border-c-border py-20 px-6">
      <div ref={ref} className={`max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 fade-up ${inView ? 'visible' : ''}`}>
        {STATS.map(s => <StatItem key={s.label} stat={s} active={inView} />)}
      </div>
    </section>
  )
}
