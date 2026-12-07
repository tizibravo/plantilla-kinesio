import { clientConfig } from '../data/clientConfig'

/**
 * Construye una URL de WhatsApp (wa.me) con mensaje codificado y captura
 * automática de parámetros UTM de campaña si existen en la URL.
 */
export function buildWhatsAppUrl(customMessage) {
  const cleanPhone = String(clientConfig.brand.whatsappNumber || '').replace(/\D/g, '')
  let finalMessage = customMessage?.trim() || 'Hola, quisiera consultar por un turno de kinesiología.'

  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search)
    const utmSource = params.get('utm_source')
    const utmCampaign = params.get('utm_campaign')

    if (utmSource || utmCampaign) {
      const originTag = [utmSource, utmCampaign].filter(Boolean).join(' / ')
      finalMessage = `${finalMessage}\n\n[Ref: ${originTag}]`
    }
  }

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(finalMessage)}`
}

/**
 * Dispara un evento listo para GA4 / Meta Pixel y abre WhatsApp en nueva pestaña.
 */
export function trackAndOpenWhatsApp({ message, source = 'general', motive = '' }) {
  if (typeof window !== 'undefined') {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'whatsapp_click', {
        event_category: 'conversion',
        event_label: source,
        motive,
      })
    }
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Contact', {
        content_name: source,
        content_category: motive || 'kinesiologia',
      })
    }
  }

  const url = buildWhatsAppUrl(message)
  window.open(url, '_blank', 'noopener,noreferrer')
}
