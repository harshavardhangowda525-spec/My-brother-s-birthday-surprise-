/* Everything personal lives in this file. Change the words here, nothing else.
   Photos go in the photos folder; put the file name in "photo". An empty photo shows a drawn sample. */
window.CONTENT = {
  name: 'Brother',

  memories: [
    { photo: '', title: 'Where it all started', text: 'Before either of us knew how to pose.' },
    { photo: '', title: 'First day of trouble', text: 'You did it. I got blamed.' },
    { photo: '', title: 'The kite summer', text: 'We never told anyone about the roof.' },
    { photo: '', title: 'Rain, no umbrella', text: 'You said it would not rain.' },
    { photo: '', title: 'The growing up part', text: 'It happened while nobody was looking.' },
    { photo: '', title: 'Today', text: 'Same two people. Better haircuts.' }
  ],

  lanterns: [
    { photo: '', caption: 'The one where you would not smile' },
    { photo: '', caption: 'Your first big win' },
    { photo: '', caption: 'That trip we still talk about' },
    { photo: '', caption: 'Caught in the act' },
    { photo: '', caption: 'The whole gang' },
    { photo: '', caption: 'Us, always' }
  ],

  /* right: position of the correct answer, counting from 0 */
  quiz: [
    { q: 'What did we break and never tell Mum about?', a: ['The TV remote', 'Her favourite mug', 'The balcony window', 'The good umbrella'], right: 2, yes: 'Correct. This secret stays between us.', no: 'Wrong. Wait, did we break that too?' },
    { q: 'Who starts every fight?', a: ['You', 'Me', 'The TV remote', 'Nobody remembers'], right: 3, yes: 'Correct. We are both innocent.', no: 'That is exactly how a fight starts.' },
    { q: 'What do I say when you take my things?', a: ['Keep it', 'Give it back', 'Nothing, I just stare', 'Muuum!'], right: 1, yes: 'Correct. So give it back.', no: 'You clearly were not listening. Typical.' },
    { q: 'Who gets the last slice?', a: ['The birthday boy', 'Whoever is faster', 'We split it', 'It was already gone'], right: 0, yes: 'Correct. Today only.', no: 'On any other day, yes. Not today.' },
    { q: 'What are you to me?', a: ['A headache', 'My best friend', 'Free tech support', 'All of these'], right: 3, yes: 'Correct. Every single one.', no: 'Close. There is a better answer.' }
  ],

  /* word and number go on the hidden card. The four numbers open the padlock. */
  hunt: [
    { riddle: 'I stay cold all year, and you visit me at midnight without saying hello.', word: 'FROST', number: 0, hint: 'You are probably hungry right now anyway.', hide: 'Inside the fridge door' },
    { riddle: 'We go everywhere with you, always in pairs, and we sleep by the door.', word: 'LACES', number: 1, hint: 'Look down. Then look inside.', hide: 'Inside one of his shoes' },
    { riddle: 'Smile at me and I smile back. I saw you a year older before anyone.', word: 'ECHO', number: 0, hint: 'You fixed your hair in me this morning.', hide: 'Behind the bathroom mirror' },
    { riddle: 'Every dream you had this year, you had on top of me.', word: 'DREAM', number: 1, hint: 'Go back to where the day started.', hide: 'Inside his pillowcase' }
  ],
  giftSpot: 'Now look in the one place you never clean.',

  /* rises out of the box when the lock opens. The 3D ball itself is drawn in index.html. */
  gift: { title: 'The one you asked for.', text: 'A red SG Shield 20 leather ball. Tap it to give it a spin.' },

  letter: [
    'The whole world stays up for the first of January. I am the only one who knows the real reason.',
    'Thank you for every fight we forgot by dinner, every secret you kept, and every time you showed up without being asked.',
    'I do not say it enough, so I built something that says it for me.',
    'Happy birthday. Now put this down and open the real box.'
  ]
};
