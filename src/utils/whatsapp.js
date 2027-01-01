import { site } from '../content/site.js'

export const hasWhatsappNumber = site.whatsappNumber !== ''

/** Link that opens WhatsApp with a message already written. */
export function whatsappLink(message) {
  const number = site.whatsappNumber.replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

/** WhatsApp link to book the band, for one event (e.g. 'Mehndi') or in general. */
export function bookingLink(eventName) {
  const what = eventName ? ` for a ${eventName.toLowerCase()}` : ''
  return whatsappLink(`Assalam o Alaikum, I want to book ${site.name}${what}. Is my date free?`)
}

/** WhatsApp link to ask the band a question. */
export function questionLink() {
  return whatsappLink(`Assalam o Alaikum, I would like more information about ${site.name}.`)
}

/** Turn the Contact page form into a message. */
export function contactText({ name, message }) {
  return `Assalam o Alaikum, my name is ${name}.\n\n${message}`
}

/** Link that starts a phone call, from a number like '923001234567'. */
export function phoneLink(number) {
  return `tel:+${number}`
}

/** Turn the booking form values into a readable message. */
export function bookingMessage({ name, event, date, city, note }) {
  const lines = [
    `Assalam o Alaikum, I want to book ${site.name}.`,
    '',
    `Name: ${name}`,
    `Event: ${event}`,
    `Date: ${formatDate(date)}`,
    `City / venue: ${city}`,
  ]
  if (note) lines.push(`Note: ${note}`)
  return lines.join('\n')
}

/** Today as YYYY-MM-DD in the visitor's own time zone. */
export function today() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

function formatDate(value) {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
