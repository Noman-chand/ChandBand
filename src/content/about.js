// Text for the About page.

export const about = {
  title: 'A singer, a band, and a moon for a name',
  paragraphs: [
    'Chand means moon. It is also the name of our father, Chand Kamran, who taught us music, and the band carries his name.',
    'In our part of the world, big nights are set by the moon, and people gather under it to eat, talk and sing.',
    'Chand Music Band plays those nights live. One lead singer, with musicians around him, and songs that grandparents and cousins both know.',
  ],
}

// The band is named after our father. Photos are in the `public` folder.
// `photoPosition` keeps the important part in view when the frame crops the photo.
export const founder = {
  kicker: 'Where our name comes from',
  title: 'Named after our father',
  name: 'Chand Kamran',
  urdu: 'چاند کامران',
  role: 'Our father and our first music teacher',
  photo: '/Papa_Lead_pic.jpeg',
  photoPosition: '43% 50%',
  // Used on the Home page story card.
  storyPhoto: '/with_papa_perform.jpeg',
  storyPhotoAlt: 'Chand Kamran performing on stage with the band',
  storyPhotoPosition: 'center 85%',
  paragraphs: [
    'Chand Music Band carries the name of our father, Chand Kamran.',
    'Most of what we know about music, we first learned from him at home: the rhythms, the old songs, and the respect a stage deserves.',
    'Every night we play, we play with what he taught us.',
  ],
}

export const singer = {
  // Photo in the `public` folder. Replace the file, or write a new name here.
  photo: '/Zeesahn_Lead_Pic.jpeg',
  photoPosition: 'center 25%',
  name: 'Zeeshan Chand Tawakkal',
  role: 'Lead singer and harmonium',
  bio: 'Zeeshan leads the band from the harmonium. From a loud mehndi full of dholak to a soft ghazal at a walima, he sings the songs your family already knows, and takes requests on the night.',
}

// The moving photo strip on the About page. Photos are in the `public` folder.
// Add, remove or reorder freely: the strip loops through them from left to right.
export const photoStrip = {
  kicker: 'On stage',
  title: 'Moments from our nights',
  photos: [
    { src: '/team_pic.jpeg', alt: 'The full band seated on a stage decorated with chandeliers and flowers', caption: 'The full band, live' },
    { src: '/with_papa_perform.jpeg', alt: 'Chand Kamran performing on stage with the band', caption: 'With our father, Chand Kamran' },
    { src: '/Group_Pic.jpeg', alt: 'The whole band on a stage decorated with roses', caption: 'The band together' },
    { src: '/zeesahn_black_pic.jpeg', alt: 'Zeeshan Chand Tawakkal singing at the harmonium under soft stage light', caption: 'Zeeshan at the harmonium' },
    { src: '/group_pic_on_stage.jpeg', alt: 'The band seated on a lit stage in front of a calligraphy backdrop', caption: 'A night on stage' },
    { src: '/audiance.jpeg', alt: 'Guests gathered around the band in a decorated hall', caption: 'A full hall' },
    { src: '/marriage_event.jpeg', alt: 'Zeeshan Chand Tawakkal singing at a wedding stage decorated with roses', caption: 'Wedding function' },
    { src: '/kips_event.jpeg', alt: 'The band on stage under purple lights, playing to a full hall', caption: 'KIPS event' },
    { src: '/with_students_kips_event.jpeg', alt: 'Students gathered in front of the stage while the band plays', caption: 'With the students at KIPS' },
    { src: '/IUB_Event.jpeg', alt: 'Zeeshan Chand Tawakkal singing at the harmonium at a university event', caption: 'University event, IUB' },
    { src: '/Mehndi_Qawali_Night.jpeg', alt: 'The band playing a qawwali at a mehndi, with marigold garlands behind them', caption: 'Mehndi qawwali night' },
    { src: '/zeesahn_solo_2.jpeg', alt: 'Zeeshan Chand Tawakkal singing on a stage with chandeliers and flowers', caption: 'Under the chandeliers' },
    { src: '/stage.jpeg', alt: 'The band on a stage decorated with red, white and blue balloons', caption: 'A birthday stage' },
    { src: '/team_member.jpeg', alt: 'Four members of the band singing with harmonium and tabla', caption: 'Voices together' },
  ],
}

export const howWeWork = {
  title: 'How a booking goes',
  steps: [
    {
      title: 'You send the date',
      text: 'Fill the short form. It opens WhatsApp with your details already written.',
    },
    {
      title: 'We agree the details',
      text: 'We confirm the date, the price, the timings and the sound setup with you in chat.',
    },
    {
      title: 'You choose the songs',
      text: 'Send your must-play list, and anything you do not want to hear.',
    },
    {
      title: 'We play',
      text: 'The band arrives early, sets up, and is ready before your guests are.',
    },
  ],
}
