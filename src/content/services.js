// All services. `moon` is the phase drawn beside each wedding night:
// 'crescent', 'half' or 'full'. `tone` picks its colour in theme/tones.js:
// 'marigold', 'rani', 'moon', 'light' or 'paper'. `kind` is the small label on the Home page card.
// `photo` (optional) is an image in the `public` folder, shown on the Services page.

export const weddingNights = [
  {
    id: 'mehndi',
    photo: '/mehdiEvent.jpg',
    photoAlt: 'The band playing at a mehndi in front of a yellow and white flower wall',
    name: 'Mehndi',
    urdu: 'مہندی',
    moon: 'crescent',
    kind: 'Wedding night',
    tone: 'marigold',
    summary: 'Dholak, tappay and songs the whole family can sing.',
    details:
      'The loud one. We keep the songs familiar and the breaks short, so the dance floor stays full.',
    includes: ['Dholak and live vocals', 'Folk and film dance songs', 'Family song requests'],
  },
  {
    id: 'barat',
    photo: '/shadiEvent.jpg',
    photoAlt: 'Zeeshan Chand Tawakkal singing at a wedding, with marigold garlands behind him',
    name: 'Barat',
    urdu: 'بارات',
    moon: 'half',
    kind: 'Wedding night',
    tone: 'rani',
    summary: 'A big entrance, then live songs through the evening.',
    details:
      'We play the arrival of the groom, then settle into a set that suits the stage, the photos and dinner.',
    includes: ['Entrance music', 'Live set during the function', 'Songs for the rukhsati'],
  },
  {
    id: 'walima',
    name: 'Walima',
    urdu: 'ولیمہ',
    moon: 'full',
    kind: 'Wedding night',
    tone: 'moon',
    summary: 'Ghazals and soft film songs while guests talk and eat.',
    details:
      'Calmer and lower in volume. Guests can hear the singer, and they can also hear each other.',
    includes: ['Ghazals and classics', 'Soft dinner set', 'A song for the couple'],
  },
]

export const otherEvents = [
  {
    id: 'ghazal',
    photo: '/instruments/harmonium.jpg',
    photoAlt: 'Close-up of hands playing a harmonium',
    name: 'Ghazal night',
    urdu: 'غزل',
    kind: 'Mehfil',
    tone: 'paper',
    summary: 'Soft ghazals and old classics for an evening of listening.',
    details: 'A seated evening of ghazals and old classics with harmonium and tabla, for homes, halls and dinners.',
  },
  {
    id: 'qawwali',
    photo: '/iub_event.jpg',
    photoAlt: 'The band seated with harmoniums and tabla at a university event',
    name: 'Qawwali night',
    urdu: 'قوالی',
    kind: 'Evening',
    tone: 'light',
    summary: 'A seated evening of qawwali, with the claps and the build.',
    details: 'A seated evening of qawwali for homes, halls and farmhouses.',
  },
  {
    id: 'birthday',
    photo: '/leadSinger.jpg',
    photoAlt: 'Zeeshan Chand Tawakkal singing on a stage decorated with flowers and chandeliers',
    name: 'Birthday',
    urdu: 'سالگرہ',
    kind: 'Celebration',
    tone: 'rani',
    summary: 'Live songs and a singalong for the one whose day it is.',
    details: 'Birthdays of any age, at home, in a hall or in a restaurant.',
  },
  {
    id: 'private',
    photo: '/mehdiEvent.jpg',
    photoAlt: 'The band playing in front of a yellow and white flower wall',
    name: 'Private party',
    urdu: 'نجی محفل',
    kind: 'Gathering',
    tone: 'moon',
    summary: 'Anniversaries, reunions and family get-togethers.',
    details: 'Anniversaries, reunions and family gatherings of any size.',
  },
  {
    id: 'corporate',
    photo: '/shadiEvent.jpg',
    photoAlt: 'Zeeshan Chand Tawakkal singing with the band, marigold garlands behind him',
    name: 'Corporate event',
    urdu: 'کارپوریٹ تقریب',
    kind: 'Business',
    tone: 'marigold',
    summary: 'A polished live set for dinners, launches and functions.',
    details: 'Annual dinners, launches and company functions.',
  },
]

export const allEvents = [...weddingNights, ...otherEvents]

export const servicesPage = {
  title: 'What we play, night by night',
  text: 'Choose the event closest to yours. The song list is always settled with you before the day.',
  otherTitle: 'Other events',
}
