const cols = {
  Services: ['Penetration Testing', 'SOC as a Service', 'Incident Response', 'Cloud Security', 'Compliance', 'Red Team'],
  Company:  ['About', 'Case Studies', 'Blog', 'Careers', 'Contact'],
  Legal:    ['Privacy Policy', 'Terms of Service', 'Responsible Disclosure'],
}

export default function Footer() {
  return (
    <footer className="border-t border-l-border dark:border-c-border bg-l-surface dark:bg-c-surface transition-colors duration-300 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-14">
          <div className="col-span-2 md:col-span-1">
            <p className="font-mono text-xl tracking-widest text-neon mb-2">CIPHER</p>
            <p className="font-body text-xs text-l-muted dark:text-c-muted leading-relaxed mb-5">
              Zero Compromise Security.<br />Since 2011.
            </p>
            <div className="flex gap-4">
              {['Li', 'Tw', 'Gh'].map(s => (
                <a key={s} href="#"
                   className="font-mono text-[0.6rem] tracking-widest text-l-muted dark:text-c-muted hover:text-neon transition-colors border border-l-border dark:border-c-border px-2.5 py-1.5 rounded hover:border-neon">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(cols).map(([col, items]) => (
            <div key={col}>
              <p className="font-mono text-[0.6rem] tracking-widest uppercase text-neon mb-5">{col}</p>
              <ul className="flex flex-col gap-3">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="font-body text-xs text-l-muted dark:text-c-muted hover:text-green-pro dark:hover:text-neon transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="neon-rule mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[0.6rem] tracking-widest text-l-muted dark:text-c-muted">
            © 2026 Cipher Security Inc. All rights reserved.
          </p>
          <p className="font-mono text-[0.6rem] tracking-widest text-c-muted/40">
            ISO 27001 Certified · SOC 2 Type II · CREST Accredited
          </p>
        </div>
      </div>
    </footer>
  )
}
