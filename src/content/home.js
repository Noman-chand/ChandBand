// Text for the Home page.

export const hero = {
  title: 'Live music for your events.',
  titleHighlight: 'Book soon!',
  text: 'Chand Music Band sings and plays live at weddings and private events. Send us your date on WhatsApp and we will tell you if it is free.',
  bookButton: 'Book on WhatsApp',
  servicesButton: 'See services',
  drumHint: 'Tap the moon. It is a tabla.',
  tags: ['Mehndi', 'Barat', 'Walima', 'Qawwali', 'Ghazal', 'Birthdays', 'Corporate'],
}

export const eventsIntro = {
  kicker: 'What we play',
  title: 'Music for every celebration',
  text: 'From the mehndi to the walima, from ghazal nights to birthdays and company dinners, the set changes with the event.',
  moreTitle: 'Something else?',
  moreText: 'Tell us about your event and we will tell you if we can play it.',
}

export const legacy = {
  kicker: 'Our story',
  title: 'A band named after our father',
  text: 'Chand Kamran taught us music. The band carries his name, and every night we play, we play what he taught us.',
  button: 'Read our story',
}

// Photos in the `public` folder, shown on the Home page.
// The first and last look best wide, the middle two tall.
export const gallery = {
  kicker: 'From our nights',
  title: 'See the band live',
  photos: [
    {
      src: '/mehdiEvent.jpg',
      alt: 'The band playing at a mehndi in front of a yellow and white flower wall',
      caption: 'Mehndi night',
    },
    {
      src: '/leadSinger.jpg',
      alt: 'Zeeshan Chand Tawakkal singing on a stage decorated with flowers and chandeliers',
      caption: 'Zeeshan Chand Tawakkal',
    },
    {
      src: '/shadiEvent.jpg',
      alt: 'Zeeshan Chand Tawakkal singing at a wedding, with marigold garlands behind him',
      caption: 'Wedding function',
    },
    {
      src: '/iub_event.jpg',
      alt: 'The band seated with harmoniums and tabla at a university event',
      caption: 'University event, IUB',
    },
  ],
}

export const instrumentsIntro = {
  kicker: 'A little music lesson',
  title: 'Know the sound of a desi band',
  text: 'Each instrument has its own job on the night. Here is what you hear, and why.',
}

export const faqIntro = {
  kicker: 'Good to know',
  title: 'Questions families ask',
}

export const reviewsIntro = {
  title: 'What families say',
  urduTitle: 'ہمارے کلائنٹس کی رائے',
}

export const booking = {
  title: 'Tell us your date',
  text: 'Booking happens on WhatsApp, directly with the band.',
  // The popup after the form is sent. {event} is replaced with the event they chose.
  toastTitle: 'Booking request ready!',
  toastText: 'Your {event} booking request is open in WhatsApp. Press Send there to confirm it with the band.',
}

// Optional YouTube videos. Use the ID: youtube.com/watch?v=THIS_PART
// Example: { id: 'abc123', title: 'Mehndi night in Lahore' }
export const videos = []
