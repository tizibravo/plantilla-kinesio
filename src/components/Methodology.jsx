import { Check, FileCheck2 } from 'lucide-react'
import { clientConfig } from '../data/clientConfig'
import { MaskedHeading, ParallaxFrame } from './MotionPrimitives'

export function Methodology() {
  const { methodology, images } = clientConfig

  return (
    <section
      id="metodologia"
      className="border-b border-slate-200/80 bg-bg-secondary py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Columna Izquierda Sticky en Desktop */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                {methodology.code}
              </span>
              <MaskedHeading
                as="h2"
                className="mt-2 text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-text-primary"
              >
                {methodology.title}
              </MaskedHeading>
              <p className="mt-4 text-base leading-relaxed text-text-muted">
                {methodology.stickyLead}
              </p>

              {/* Caja de Coberturas y Orden Médica */}
              <div className="mt-8 rounded-2xl border border-slate-200 bg-bg-primary p-5 sm:p-6">
                <div className="flex items-center gap-2.5 text-sm font-extrabold text-text-primary">
                  <FileCheck2 className="h-4 w-4 text-accent" />
                  <span>{methodology.coverageBox.title}</span>
                </div>

                <ul className="mt-4 space-y-3">
                  {methodology.coverageBox.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-text-muted"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Columna Derecha: 3 Pasos + Fotografía Única 3/5 */}
          <div className="lg:col-span-7 space-y-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-bg-primary p-2">
              <ParallaxFrame
                src={images.processStep.url}
                alt={images.processStep.alt}
                aspectClass="aspect-[16/9]"
                className="rounded-xl"
                offset={16}
              />
            </div>

            {methodology.steps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-slate-200/90 bg-bg-primary/60 p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-4">
                  <span className="font-mono text-2xl font-bold tabular-nums text-accent">
                    {step.number}
                  </span>
                  <span className="rounded-md bg-bg-secondary px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-text-muted border border-slate-200">
                    {step.tag}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-extrabold tracking-tight text-text-primary">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-text-muted sm:text-base">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
