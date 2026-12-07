import { BadgeCheck } from 'lucide-react'
import { clientConfig } from '../data/clientConfig'
import { MaskedHeading, ParallaxFrame } from './MotionPrimitives'

export function About() {
  const { about, brand, images } = clientConfig

  return (
    <section
      id="profesional"
      className="bg-bg-dark py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Retrato Editorial 4/5 */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-2">
              <ParallaxFrame
                src={images.professionalPortrait.url}
                alt={images.professionalPortrait.alt}
                aspectClass="aspect-[4/5]"
                className="rounded-xl"
                offset={16}
              />
            </div>
          </div>

          {/* Credenciales y Enfoque Clínico (Ética médica, sin precios agresivos) */}
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              {about.code}
            </span>
            <MaskedHeading
              as="h2"
              className="mt-2 text-[clamp(1.85rem,3.5vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white"
            >
              {about.title}
            </MaskedHeading>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-200">
                <BadgeCheck className="h-4 w-4 text-accent" />
                {brand.professionalName}
              </span>
              <span className="font-mono text-xs text-slate-400">
                {brand.roleTitle}
              </span>
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Grilla de Credenciales Verificadas */}
            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-800 pt-8 sm:grid-cols-2">
              {about.credentials.map((cred) => (
                <div
                  key={cred.label}
                  className="rounded-xl border border-slate-800/90 bg-slate-900/50 p-4"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {cred.label}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-white">
                    {cred.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
