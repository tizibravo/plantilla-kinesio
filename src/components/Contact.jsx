import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Clock, MapPin, MessageSquare } from 'lucide-react'
import { clientConfig } from '../data/clientConfig'
import { trackAndOpenWhatsApp } from '../utils/whatsapp'
import { MaskedHeading, ParallaxFrame } from './MotionPrimitives'

export function Contact({ selectedMotiveId, onSelectMotive }) {
  const { contact, hero, brand, images } = clientConfig

  const [patientName, setPatientName] = useState('')
  const [selectedModality, setSelectedModality] = useState(contact.modalities[0].id)
  const [selectedTime, setSelectedTime] = useState(contact.timePreferences[0].id)
  const [openFaqIndex, setOpenFaqIndex] = useState(0)

  const activeMotive =
    hero.quickMotives.find((m) => m.id === selectedMotiveId) || hero.quickMotives[0]
  const activeModality =
    contact.modalities.find((m) => m.id === selectedModality) || contact.modalities[0]
  const activeTime =
    contact.timePreferences.find((t) => t.id === selectedTime) || contact.timePreferences[0]

  const composedMessage = [
    `Hola${patientName.trim() ? `, soy ${patientName.trim()}` : ''}. Quisiera consultar por un turno de kinesiología.`,
    `• Motivo: ${activeMotive.label}`,
    `• Modalidad: ${activeModality.label}`,
    `• Franja horaria: ${activeTime.label}`,
  ].join('\n')

  const handleSubmit = (e) => {
    e.preventDefault()
    trackAndOpenWhatsApp({
      message: composedMessage,
      source: 'smart_whatsapp_builder',
      motive: activeMotive.label,
    })
  }

  return (
    <section
      id="turnos"
      className="bg-bg-primary py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Selector Inteligente de Turnos por WhatsApp (7 cols) */}
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              {contact.code}
            </span>
            <MaskedHeading
              as="h2"
              className="mt-2 text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-text-primary"
            >
              {contact.title}
            </MaskedHeading>
            <p className="mt-3 text-base leading-relaxed text-text-muted">
              {contact.subtitle}
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-6 rounded-2xl border border-slate-200/90 bg-bg-secondary p-6 sm:p-8"
            >
              {/* 1. Motivo de consulta */}
              <div>
                <label className="block font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
                  1. Motivo de consulta
                </label>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {hero.quickMotives.map((motive) => {
                    const active = motive.id === activeMotive.id
                    return (
                      <button
                        key={motive.id}
                        type="button"
                        onClick={() => onSelectMotive(motive.id)}
                        className={`min-h-[44px] rounded-lg border px-3.5 py-2.5 text-left text-sm font-semibold transition-colors duration-150 cursor-pointer active:scale-[0.985] ${
                          active
                            ? 'border-accent bg-accent text-accent-text'
                            : 'border-slate-200 bg-bg-primary/70 text-text-primary [@media(hover:hover)_and_(pointer:fine)]:hover:border-slate-300'
                        }`}
                      >
                        {motive.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* 2. Modalidad */}
              <div>
                <label className="block font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
                  2. Modalidad de atención
                </label>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {contact.modalities.map((mod) => {
                    const active = mod.id === activeModality.id
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setSelectedModality(mod.id)}
                        className={`min-h-[44px] rounded-lg border px-3 py-2.5 text-center text-xs font-bold transition-colors duration-150 cursor-pointer active:scale-[0.985] ${
                          active
                            ? 'border-bg-dark bg-bg-dark text-white'
                            : 'border-slate-200 bg-bg-primary/70 text-text-primary [@media(hover:hover)_and_(pointer:fine)]:hover:border-slate-300'
                        }`}
                      >
                        {mod.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* 3. Franja horaria + Nombre */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="patient-time"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-text-primary"
                  >
                    3. Preferencia horaria
                  </label>
                  <select
                    id="patient-time"
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-bg-primary/60 px-3 text-sm font-medium text-text-primary focus:border-accent focus:outline-none"
                  >
                    {contact.timePreferences.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="patient-name"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-text-primary"
                  >
                    4. Tu nombre (Opcional)
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Ej. Lucas Fernández"
                    className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-bg-primary/60 px-3.5 text-sm text-text-primary placeholder:text-slate-400 focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              {/* Vista previa en tiempo real del mensaje */}
              <div className="rounded-xl border border-slate-200 bg-bg-primary p-4">
                <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                  <MessageSquare className="h-3.5 w-3.5 text-accent" />
                  <span>Vista previa del mensaje a enviar</span>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-text-primary">
                  {composedMessage}
                </pre>
              </div>

              <button
                type="submit"
                className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-bold text-accent-text transition-transform duration-150 ease-out active:scale-[0.98] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-95 cursor-pointer"
              >
                <span>Enviar consulta por WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Columna Derecha: Ubicación + Fotografía 5/5 + FAQs (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Tarjeta de Ubicación y Horarios */}
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-bg-secondary p-4 sm:p-5">
              <ParallaxFrame
                src={images.clinicEnvironment.url}
                alt={images.clinicEnvironment.alt}
                aspectClass="aspect-[16/9]"
                className="rounded-xl"
                offset={12}
              />

              <div className="mt-4 space-y-2.5">
                <div className="flex items-start gap-2.5 text-sm text-text-primary">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="font-bold">{brand.addressLine}</p>
                    <p className="text-xs text-text-muted">{brand.city}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-text-muted">
                  <Clock className="h-4 w-4 shrink-0 text-accent" />
                  <span>{brand.scheduleSummary}</span>
                </div>
              </div>

              <a
                href={brand.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-bg-primary/70 px-4 py-2.5 text-xs font-bold text-text-primary transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-bg-primary"
              >
                <span>Abrir ubicación en Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-text-muted" />
              </a>
            </div>

            {/* Preguntas Frecuentes */}
            <div className="rounded-2xl border border-slate-200/90 bg-bg-secondary p-5 sm:p-6">
              <h3 className="text-base font-extrabold tracking-tight text-text-primary">
                {contact.faqsTitle}
              </h3>

              <div className="mt-4 divide-y divide-slate-200/80">
                {contact.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx
                  return (
                    <div key={faq.question} className="py-3 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        className="flex min-h-[44px] w-full items-center justify-between gap-3 text-left text-sm font-bold text-text-primary cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-text-muted transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-accent' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-xs leading-relaxed text-text-muted sm:text-sm">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
