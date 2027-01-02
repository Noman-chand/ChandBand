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

// Photos in the `public` folder, shown in the Home page gallery.
// They repeat in groups of four: wide, tall, tall, wide. Wide photos suit the 1st and 4th place of each group.
// `position` (optional) chooses which part stays in view when the tile crops the photo.
export const gallery = {
  kicker: 'From our nights',
  title: 'See the band live',
  photos: [
    { src: '/Group_Pic.jpeg', alt: 'The whole band on a stage decorated with roses', caption: 'The band together' },
    {
      src: '/zeesahn_black_pic.jpeg',
      alt: 'Zeeshan Chand Tawakkal singing at the harmonium under soft stage light',
      caption: 'Zeeshan at the harmonium',
      position: 'center 45%',
    },
    {
      src: '/marriage_event.jpeg',
      alt: 'Zeeshan Chand Tawakkal singing at a wedding stage decorated with roses',
      caption: 'Wedding function',
      position: 'center 30%',
    },
    { src: '/audiance.jpeg', alt: 'Guests gathered around the band in a decorated hall', caption: 'A full hall' },
    { src: '/kips_event.jpeg', alt: 'The band on stage under purple lights, playing to a full hall', caption: 'KIPS event' },
    {
      src: '/IUB_Event.jpeg',
      alt: 'Zeeshan Chand Tawakkal singing at the harmonium at a university event',
      caption: 'University event, IUB',
      position: 'center 30%',
    },
    {
      src: '/zeesahn_solo_2.jpeg',
      alt: 'Zeeshan Chand Tawakkal singing on a stage with chandeliers and flowers',
      caption: 'Under the chandeliers',
      position: 'center 65%',
    },
    {
      src: '/Mehndi_Qawali_Night.jpeg',
      alt: 'The band playing a qawwali at a mehndi, with marigold garlands behind them',
      caption: 'Mehndi qawwali night',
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
  photo: '/Group_Pic.jpeg',
  photoAlt: 'The whole band on a stage decorated with roses',
  title: 'Tell us your date',
  text: 'Booking happens on WhatsApp, directly with the band.',
  // The popup after the form is sent. {event} is replaced with the event they chose.
  toastTitle: 'Booking request ready!',
  toastText: 'Your {event} booking request is open in WhatsApp. Press Send there to confirm it with the band.',
}

// Optional YouTube videos. Use the ID: youtube.com/watch?v=THIS_PART
// Example: { id: 'abc123', title: 'Mehndi night in Lahore' }
export const videos = []
