import { clientConfig } from '../data/clientConfig'

export function Footer() {
  const { brand, footer, navigation } = clientConfig
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800 bg-bg-dark pb-24 pt-12 text-slate-300 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-slate-800 pb-8 md:flex-row md:items-center">
          <div>
            <div className="text-base font-extrabold tracking-tight text-white">
              {brand.clinicName}
            </div>
            <div className="mt-1 font-mono text-xs text-slate-400">
              {brand.licenseCode} • {brand.addressLine} ({brand.city})
            </div>
          </div>

          <nav aria-label="Navegación pie de página" className="flex flex-wrap gap-6">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-semibold text-slate-300 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p className="max-w-2xl leading-relaxed">{footer.disclaimer}</p>
          <p className="font-mono shrink-0">
            © {currentYear} {footer.copyrightHolder}
          </p>
        </div>
      </div>
    </footer>
  )
}
