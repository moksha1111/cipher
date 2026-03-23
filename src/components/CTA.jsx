import useInView from '../hooks/useInView'

export default function CTA() {
  const [ref, inView] = useInView()
  return (
    <section id="contact" className="bg-c-bg border-y border-c-border py-28 px-6 text-center relative overflow-hidden">
      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none"
           style={{
             backgroundImage: 'linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.03) 1px, transparent 1px)',
             backgroundSize: '60px 60px',
           }} />

      <div ref={ref} className={`relative z-10 fade-up ${inView ? 'visible' : ''}`}>
        <p className="font-mono text-xs text-neon tracking-widest uppercase mb-4">// Security Assessment</p>
        <h2 className="font-display font-bold text-c-text mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
          Is Your Infrastructure<br />Secure?
        </h2>
        <p className="font-body text-sm text-c-muted mb-10 max-w-md mx-auto leading-relaxed">
          Most breaches go undetected for 200+ days. Find out where you stand before your adversaries do.
        </p>
        <a href="mailto:hello@cipher.io"
           className="inline-block font-display font-semibold px-12 py-4 bg-neon text-c-bg rounded neon-glow hover:opacity-90 transition-opacity text-base tracking-wide">
          Request a Free Assessment
        </a>
        <p className="font-mono text-xs text-c-muted mt-6 tracking-wider">
          No commitment. Results delivered in 48 hours.
        </p>
      </div>
    </section>
  )
}
