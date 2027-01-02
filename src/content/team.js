// The band members, shown in the carousel on the About page.
//
// The photos below are placeholder pictures from Unsplash. To use your own:
// - paste any image link in `photo`, or
// - put the image in the `public/team` folder and write photo: '/team/ali.jpg'
// Portrait photos (taller than wide) look best. Leave photo: '' to show a coloured card.
// `tone` is the card colour when there is no photo: 'marigold', 'rani', 'moon' or 'light'.

const unsplash = (id) => `https://images.unsplash.com/photo-${id}?w=600&h=750&fit=crop&q=75`

export const teamIntro = {
  kicker: 'The band',
  title: 'Meet the people on stage',
}

export const team = [
  { id: 1, name: 'Zeeshan Chand Tawakkal', role: 'Lead singer', photo: '/zeesahn_solo.jpeg', tone: 'moon' },
  { id: 2, name: 'Member name', role: 'Dholak', photo: unsplash('1519892300165-cb5542fb47c7'), tone: 'rani' },
  { id: 3, name: 'Member name', role: 'Tabla', photo: unsplash('1514320291840-2e0a9bf2a9ae'), tone: 'marigold' },
  { id: 4, name: 'Member name', role: 'Keyboard', photo: unsplash('1525362081669-2b476bb628c3'), tone: 'light' },
  { id: 5, name: 'Member name', role: 'Backing vocals', photo: unsplash('1516280440614-37939bbacd81'), tone: 'rani' },
  { id: 6, name: 'Member name', role: 'Guitar', photo: unsplash('1510915361894-db8b60106cb1'), tone: 'moon' },
]
