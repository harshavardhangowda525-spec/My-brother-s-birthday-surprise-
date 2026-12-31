/* Everything personal lives in this file. Change the words here, nothing else.
   Photos go in the photos folder; put the file name in "photo". An empty photo shows a drawn sample. */
window.CONTENT = {
  name: 'Brother',

  memories: [
    { photo: '', title: 'You and me', text: 'The best team I have ever been on.' },
    { photo: '', title: 'Side by side', text: 'Every good day has you in it.' },
    { photo: '', title: 'Big sky days', text: 'Everything is more fun with you around.' },
    { photo: '', title: 'Rain or shine', text: 'I am always on your side.' },
    { photo: '', title: 'Growing up', text: 'You got taller. You stayed the same good person.' },
    { photo: '', title: 'Today', text: 'Your day. All of it.' }
  ],

  lanterns: [
    { photo: '', caption: 'May this be your best year yet' },
    { photo: '', caption: 'More wins, big and small' },
    { photo: '', caption: 'More trips together' },
    { photo: '', caption: 'More laughing until it hurts' },
    { photo: '', caption: 'Good people around you' },
    { photo: '', caption: 'You and me, always' }
  ],

  /* every answer is right. Each answer is [button, reply] */
  quiz: [
    { q: 'What do you like the most?', a: [['Playing', 'Good. Keep that in mind today.'], ['Eating', 'Then today is going to be a great day.'], ['Sleeping', 'Respect. You have earned a nap.'], ['Music', 'Turn it up. It is your day.']] },
    { q: 'What do you want to eat today?', a: [['Cake', 'Obviously. Biggest slice is yours.'], ['Pizza', 'Extra cheese. No arguments.'], ['Ice cream', 'Any weather is ice cream weather.'], ['All of it', 'Correct. That is how birthdays work.']] },
    { q: 'What is your perfect day?', a: [['Out with friends', 'They are lucky to have you.'], ['A long match', 'And you bat first.'], ['Movies all day', 'You pick. I bring the snacks.'], ['Doing nothing', 'A true professional.']] },
    { q: 'Pick a superpower.', a: [['Flying', 'Take me with you.'], ['Stopping time', 'Then today can last forever.'], ['Being invisible', 'Too late. Everyone is looking at you today.'], ['Endless snacks', 'The smartest choice here.']] },
    { q: 'How do you feel right now?', a: [['Happy', 'Good. It gets even better.'], ['Excited', 'You should be. Something is waiting.'], ['Hungry', 'Cake is coming.'], ['Like a king', 'Happy birthday, Your Majesty.']] }
  ],

  /* the screen says exactly where to look. The number is on the card hidden there; together they open the padlock. */
  hunt: [
    { riddle: 'Go to the fridge. Open the door. Your first card is inside.', number: 0, hide: 'Inside the fridge door' },
    { riddle: 'Now find your shoes. Your next card is in one of them.', number: 1, hide: 'Inside one of his shoes' },
    { riddle: 'Go to the bathroom mirror. Your next card is stuck on it.', number: 0, hide: 'Taped on the bathroom mirror' },
    { riddle: 'Last one. Go to your bed and look under your pillow.', number: 1, hide: 'Under his pillow' }
  ],
  giftSpot: 'You did it. Now ask your brother for the box.',

  /* rises out of the box when the lock opens. The 3D ball itself is drawn in index.html. */
  gift: { title: 'The one you asked for.', text: 'A red SG Shield 20 leather ball. Tap it to give it a spin.' },

  letter: [
    'The whole world stays up for the first of January. I am the only one who knows the real reason.',
    'Thank you for every laugh, every good day, and every time you showed up without being asked.',
    'I do not say it enough, so I built something that says it for me.',
    'Happy birthday. Now put this down and open the real box.'
  ]
};
