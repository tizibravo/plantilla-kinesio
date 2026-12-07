import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { clientConfig } from '../data/clientConfig'
import { trackAndOpenWhatsApp } from '../utils/whatsapp'

export function Navbar({ selectedMotiveLabel }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { brand, navigation } = clientConfig

  const handleQuickTurn = (source) => {
    const motiveSuffix = selectedMotiveLabel
      ? ` por consulta sobre ${selectedMotiveLabel}`
      : ''
    trackAndOpenWhatsApp({
      message: `Hola, quisiera solicitar un turno${motiveSuffix}.`,
      source,
      motive: selectedMotiveLabel || 'general',
    })
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-bg-primary/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Marca + Código de Matrícula */}
          <a
            href="#"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-bg-dark font-mono text-xs font-semibold text-white">
              +
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-extrabold tracking-tight text-text-primary">
                {brand.shortName}
              </span>
              <span className="hidden font-mono text-[10px] tracking-wider text-text-muted sm:block">
                {brand.licenseCode}
              </span>
            </div>
          </a>

          {/* Navegación Desktop */}
          <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-7">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-text-muted transition-colors duration-150 hover:text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Desktop + Toggle Móvil */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleQuickTurn('navbar_desktop')}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-accent-text transition-transform duration-150 ease-out active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-95 cursor-pointer"
            >
              <span>{clientConfig.hero.primaryCtaLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-bg-secondary text-text-primary md:hidden active:scale-[0.96] transition-transform duration-150"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Panel desplegable móvil */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-bg-secondary px-4 py-5 md:hidden">
            <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-text-muted">
              {brand.licenseCode} • {brand.city}
            </div>
            <nav aria-label="Menú móvil" className="flex flex-col space-y-1">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2.5 text-base font-semibold text-text-primary hover:bg-bg-primary"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-text-muted" />
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Barra fija inferior de conversión en móvil (< 768px) con safe-area */}
      <div
        style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/90 bg-bg-secondary/95 px-4 pt-2.5 backdrop-blur-md md:hidden"
      >
        <button
          type="button"
          onClick={() => handleQuickTurn('mobile_sticky_bar')}
          className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-bold text-accent-text shadow-sm transition-transform duration-150 active:scale-[0.98]"
        >
          <span>{clientConfig.hero.primaryCtaLabel}</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </>
  )
}
