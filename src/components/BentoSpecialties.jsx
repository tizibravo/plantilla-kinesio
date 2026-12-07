import { ArrowUpRight } from 'lucide-react'
import { clientConfig } from '../data/clientConfig'
import { trackAndOpenWhatsApp } from '../utils/whatsapp'
import { MaskedHeading, ParallaxFrame } from './MotionPrimitives'

export function BentoSpecialties({ onSelectMotive }) {
  const { specialties, images } = clientConfig

  const handleSpecialtyClick = (item) => {
    if (onSelectMotive) {
      onSelectMotive(item.id)
    }
    trackAndOpenWhatsApp({
      message: item.whatsappMessage,
      source: `bento_${item.id}`,
      motive: item.title,
    })
  }

  return (
    <section
      id="especialidades"
      className="border-b border-slate-200/80 bg-bg-primary py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado de Sección */}
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            {specialties.code}
          </span>
          <MaskedHeading
            as="h2"
            className="mt-2 text-[clamp(1.85rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-text-primary"
          >
            {specialties.title}
          </MaskedHeading>
          <p className="mt-3 text-base leading-relaxed text-text-muted">
            {specialties.subtitle}
          </p>
        </div>

        {/* Bento Grid Asimétrico */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {specialties.items.map((item) => {
            if (item.featuredDark) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSpecialtyClick(item)}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-bg-dark p-6 sm:p-8 text-left text-white transition-transform duration-200 ease-out active:scale-[0.99] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 cursor-pointer ${item.spanClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="rounded-md border border-slate-700 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-accent">
                        {item.code}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-text transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  {/* Fotografía Editorial 2/5 integrada en el bloque protagonista */}
                  <div className="mt-6">
                    <ParallaxFrame
                      src={images.specialtyFeatured.url}
                      alt={images.specialtyFeatured.alt}
                      aspectClass="aspect-[16/9]"
                      className="rounded-xl border border-slate-800"
                      offset={14}
                    />
                    <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 font-mono text-xs text-slate-300">
                      <span>{item.metrics}</span>
                      <span className="text-accent">WhatsApp →</span>
                    </div>
                  </div>
                </button>
              )
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSpecialtyClick(item)}
                className={`group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-bg-secondary p-6 text-left transition-all duration-200 ease-out active:scale-[0.985] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:border-slate-300 cursor-pointer ${item.spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-text-muted">
                      {item.code}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-bg-primary text-text-primary transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-accent [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-accent [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-accent-text">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold tracking-tight text-text-primary sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-[11px] text-text-muted">
                  <span>{item.metrics}</span>
                  <span className="font-semibold text-accent">Consultar →</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
