import { ArrowDownRight, ArrowUpRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react'
import { motion } from 'motion/react'
import { clientConfig } from '../data/clientConfig'
import { trackAndOpenWhatsApp } from '../utils/whatsapp'
import { MaskedHeading, ParallaxFrame, TACTILE_SPRING } from './MotionPrimitives'

export function Hero({ selectedMotiveId, onSelectMotive }) {
  const { brand, hero, images } = clientConfig
  const activeMotive =
    hero.quickMotives.find((item) => item.id === selectedMotiveId) || hero.quickMotives[0]

  const handleHeroWhatsApp = () => {
    trackAndOpenWhatsApp({
      message: `Hola, quisiera solicitar una evaluación inicial. Motivo de consulta: ${activeMotive.label}.`,
      source: 'hero_primary_cta',
      motive: activeMotive.label,
    })
  }

  return (
    <section className="relative border-b border-slate-200/80 bg-bg-primary pt-8 pb-14 sm:pt-12 sm:pb-20 lg:min-h-[calc(100dvh-4rem)] lg:flex lg:items-center">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Columna Izquierda (7 cols): Titular display + Selector rápido de patología */}
          <div className="lg:col-span-7">
            {/* Badge técnico con Matrícula y Ciudad */}
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-300/90 bg-bg-secondary px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-text-primary">
                <ShieldCheck className="h-3.5 w-3.5 text-accent" />
                {brand.licenseCode}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-bg-secondary/70 px-2.5 py-1 font-mono text-[11px] tracking-wider text-text-muted">
                <MapPin className="h-3.5 w-3.5 text-text-muted" />
                {brand.city}
              </span>
              <span className="hidden sm:inline-flex items-center rounded-md bg-bg-dark px-2.5 py-1 font-mono text-[11px] tracking-wider text-white">
                {brand.sessionDurationLabel}
              </span>
            </div>

            {/* Titular Display de Impacto con Máscara */}
            <h1 className="text-[clamp(2.4rem,5.2vw,4.75rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-text-primary">
              <MaskedHeading as="span" className="block">
                {hero.headlineLine1}
              </MaskedHeading>
              <MaskedHeading as="span" className="block text-accent" delay={0.07}>
                {hero.headlineLine2}
              </MaskedHeading>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
              {hero.subheadline}
            </p>

            {/* Selector Rápido de Motivo de Consulta */}
            <div className="mt-8 rounded-xl border border-slate-200/90 bg-bg-secondary p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  {hero.quickSelectorLabel}
                </span>
                <span className="hidden font-mono text-[11px] text-accent sm:inline">
                  {activeMotive.tag}
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label={hero.quickSelectorLabel}
                className="grid grid-cols-1 gap-2 sm:grid-cols-2"
              >
                {hero.quickMotives.map((motive) => {
                  const isSelected = motive.id === activeMotive.id
                  return (
                    <button
                      key={motive.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => onSelectMotive(motive.id)}
                      className={`relative flex min-h-[48px] items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition-colors duration-150 cursor-pointer active:scale-[0.985] ${
                        isSelected
                          ? 'border-accent bg-accent/8 text-text-primary'
                          : 'border-slate-200 bg-bg-primary/60 text-text-muted [@media(hover:hover)_and_(pointer:fine)]:hover:border-slate-300 [@media(hover:hover)_and_(pointer:fine)]:hover:text-text-primary'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="heroMotiveIndicator"
                          transition={TACTILE_SPRING}
                          className="absolute inset-0 rounded-lg border-2 border-accent pointer-events-none"
                        />
                      )}
                      <div className="pr-2">
                        <div className="text-sm font-bold leading-tight text-text-primary">
                          {motive.label}
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] tracking-wider text-text-muted">
                          {motive.tag}
                        </div>
                      </div>
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 transition-opacity duration-150 ${
                          isSelected ? 'text-accent opacity-100' : 'opacity-20'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>

              {/* Acciones Principales */}
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleHeroWhatsApp}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-bold text-accent-text transition-transform duration-150 ease-out active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-95 cursor-pointer"
                >
                  <span>{hero.primaryCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <a
                  href="#metodologia"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-bg-secondary px-4 py-3 text-sm font-semibold text-text-primary transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-bg-primary"
                >
                  <span>{hero.secondaryCtaLabel}</span>
                  <ArrowDownRight className="h-4 w-4 text-text-muted" />
                </a>
              </div>
            </div>
          </div>

          {/* Columna Derecha (5 cols): Fotografía Editorial + Tarjeta Técnica Superpuesta */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-bg-secondary p-2 shadow-sm">
                <ParallaxFrame
                  src={images.heroMain.url}
                  alt={images.heroMain.alt}
                  aspectClass="aspect-[4/4] sm:aspect-[4/3] lg:aspect-[4/4]"
                  className="rounded-xl"
                  priority={true}
                  offset={16}
                />
              </div>

              {/* Ficha Técnica Superpuesta */}
              <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 sm:max-w-xs rounded-xl border border-slate-800 bg-bg-dark p-4 text-white shadow-lg">
                <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-2">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-accent">
                    {hero.telemetryCard.code}
                  </span>
                  <span className="font-mono text-[10px] tracking-wider text-slate-400">
                    {brand.modalityBadge.split('•')[0].trim()}
                  </span>
                </div>
                <p className="mt-2 text-sm font-bold leading-snug text-white">
                  {hero.telemetryCard.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {hero.telemetryCard.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
