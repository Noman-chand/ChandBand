// The "Know the sound of a desi band" section on the Home page.
// Keep only the instruments your band really plays, or add your own.
// `image` is a square photo in public/instruments/.

export const instruments = [
  {
    id: 'dholak',
    image: '/instruments/dholak.jpg',
    name: 'Dholak',
    role: 'The heartbeat',
    text: 'A two-headed drum played with the hands. One side gives the deep thump, the other the sharp slap.',
    fact: 'At a mehndi, the dholak is often what gets the family singing tappay and boliyan.',
    heardAt: ['Mehndi', 'Birthday'],
  },
  {
    id: 'tabla',
    image: '/instruments/tabla.jpg',
    name: 'Tabla',
    role: 'The conversation',
    text: 'A pair of drums. The small one rings high, the big one gives a bass that the player can bend up and down.',
    fact: 'The black circle on each drum is a paste of iron filings and flour. It makes the drum ring. It is also the dark spot on the moon at the top of this page.',
    heardAt: ['Qawwali', 'Ghazal', 'Walima'],
  },
  {
    id: 'harmonium',
    image: '/instruments/harmonium.jpg',
    name: 'Harmonium',
    role: 'The melody',
    text: 'A small reed organ. One hand pumps the bellows at the back, the other plays the keys.',
    fact: 'It holds the tune for the singer, which is why nearly every qawwali and ghazal has one.',
    heardAt: ['Qawwali', 'Ghazal', 'Walima'],
  },
  {
    id: 'keyboard',
    image: '/instruments/keyboard.jpg',
    name: 'Keyboard',
    role: 'The full orchestra',
    text: 'Strings, brass and the big film-song arrangements, all from one player.',
    fact: 'It lets a small band sound like the original recording of a film song.',
    heardAt: ['Barat', 'Corporate'],
  },
  {
    id: 'pad',
    image: '/instruments/pad.jpg',
    name: 'Electric pad',
    role: 'The big beat',
    text: 'An electronic drum pad, often called an octapad. Each square the player hits fires a recorded sound: a dhol, a dholak, a clap or a cymbal.',
    fact: 'One player can cover a whole dhol section with it, which is why the barat entrance can sound so big from a small band.',
    heardAt: ['Barat', 'Mehndi', 'Corporate'],
  },
  {
    id: 'vocals',
    image: '/instruments/vocals.jpg',
    name: 'Vocals',
    role: 'The story',
    text: 'The lead singer carries the words. Backing singers answer and fill the chorus.',
    fact: 'In qawwali, the lead sings a line and the group repeats it with hand claps, building up the energy each time.',
    heardAt: ['Every event'],
  },
]
