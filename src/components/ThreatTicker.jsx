const items = ['Ransomware', 'Zero-Day Exploits', 'APT Attacks', 'Data Breaches', 'Phishing', 'DDoS', 'Insider Threats', 'Supply Chain Attacks', 'SQL Injection', 'Man-in-the-Middle']
const doubled = [...items, ...items]

export default function ThreatTicker() {
  return (
    <div className="bg-c-card border-y border-c-border overflow-hidden py-4">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center shrink-0">
            <span className="font-mono text-[0.65rem] tracking-widest uppercase text-c-muted px-8 whitespace-nowrap">
              {item}
            </span>
            <span className="text-neon text-xs">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
