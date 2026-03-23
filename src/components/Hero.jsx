import useTyping from '../hooks/useTyping'

const THREATS = [
  'Ransomware Attack',
  'Zero-Day Exploit',
  'APT Intrusion',
  'Phishing Campaign',
  'DDoS Flood',
  'Credential Stuffing',
]

export default function Hero({ isDark }) {
  const typed = useTyping(THREATS)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-l-bg dark:bg-c-bg transition-colors duration-300">

      {/* Grid background */}
      <div className="absolute inset-0 pointer-events-none"
           style={{
             backgroundImage: isDark
               ? 'linear-gradient(rgba(0,255,136,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.04) 1px, transparent 1px)'
               : 'linear-gradient(rgba(13,31,20,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(13,31,20,0.04) 1px, transparent 1px)',
             backgroundSize: '60px 60px',
             animation: isDark ? 'gridPulse 4s ease-in-out infinite' : 'none',
           }} />

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none"
           style={{ background: isDark
             ? 'radial-gradient(ellipse 70% 50% at 50% 40%, rgba(0,255,136,0.05) 0%, transparent 65%)'
             : 'radial-gradient(ellipse 70% 50% at 50% 40%, rgba(0,168,85,0.04) 0%, transparent 65%)' }} />

      {/* Scan line — dark mode only */}
      {isDark && <div className="scan-line" />}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="font-mono text-xs tracking-[0.45em] uppercase text-neon mb-8">
          // Threat Intelligence Platform
        </p>

        <h1 className="font-display font-bold text-l-text dark:text-c-text leading-[0.95] mb-8"
            style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', letterSpacing: '-0.02em' }}>
          Zero Compromise<br />
          <span className="text-neon dark:neon-text">Security.</span>
        </h1>

        {/* Terminal typing block */}
        <div className="inline-flex items-center gap-3 font-mono text-sm
                        border border-l-border dark:border-c-border
                        bg-l-card dark:bg-c-card
                        rounded px-5 py-3 mb-10 max-w-sm mx-auto">
          <span className="text-neon text-xs shrink-0">▶</span>
          <span className="text-l-muted dark:text-c-muted shrink-0">Blocking:</span>
          <span className="text-neon terminal-cursor min-w-0 text-left">{typed}</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#contact"
             className="font-display font-semibold text-sm px-9 py-3.5 bg-neon text-c-bg rounded neon-glow hover:opacity-90 transition-opacity">
            Get Assessment
          </a>
          <a href="#services"
             className="font-display font-semibold text-sm px-9 py-3.5 border border-l-border dark:border-c-border text-l-text dark:text-c-text rounded hover:border-neon dark:hover:border-neon transition-colors duration-300">
            View Services
          </a>
        </div>

        {/* Scroll */}
        <div className="mt-16 flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-gradient-to-b from-neon/40 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  )
}
