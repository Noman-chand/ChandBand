// Details used across the whole site. Edit this file first.

export const site = {
  name: 'Chand Music Band',

  // WhatsApp number for bookings and messages: country code + number.
  // No +, no spaces, no leading 0. Example: '923001234567'
  whatsappNumber: '923059447026',
  // The same number as people write it.
  whatsappDisplay: '0305 9447026',

  // Numbers people can call directly. Shown in the footer and on the Contact page.
  // `number` is country code + number (no +, no leading 0); `display` is how it is written.
  phones: [
    { display: '0316 0601711', number: '923160601711' },
    { display: '0305 9447026', number: '923059447026' },
  ],

  // Optional. Leave '' to hide.
  city: '',

  // Full links to your pages, e.g. 'https://www.facebook.com/yourpage'.
  // An empty one is hidden on the live site (it shows faded while you run `npm run dev`).
  facebook: '',
  instagram: '',
  tiktok: '',
  youtube: '',
}

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About us' },
  { to: '/contact', label: 'Contact' },
]
