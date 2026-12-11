// =====================================================================
//  BACKGROUND SETTINGS: edit this file to change the background wall.
// =====================================================================
//
//  HOW TO ADD YOUR OWN PHOTO
//  1. Put the image file in the  public/photos/  folder
//     (jpg, png, webp or gif; under ~500 KB loads fastest).
//  2. Add a line to PHOTOS below, for example:
//       { photo: 'my-picture.jpg', caption: 'Si Boss, **kapatid ni Bonus**, dumating na 🎉' },
//  3. Save, then upload/commit to GitHub. Netlify updates on its own.
//
//  - photo:   the file name inside public/photos/ (leave it out for an emoji-only card)
//  - caption: the headline. Put ** around words to give them a yellow highlight.
//  - emoji:   (optional) shown when there's no photo
//  - color:   (optional) card color when there's no photo
//
//  To remove a sample, delete its line (and its file in public/photos/ if you like).
//  Cards repeat to fill the screen, so even a few photos are enough.
// =====================================================================

const PHOTOS = [
  { photo: 'kerwin1.jpg',   },
  { photo: 'kerwin2.jpg',     },
  { photo: 'kerwin3.jpg',     },
  { photo: 'kerwin4.jpg',   },
  { photo: 'kerwin5.jpg',  },
  { photo: 'kerwin6.jpg',     },
  { photo: 'kerwin7.jpg',   },
  { photo: 'kerwin8.jpg',    },

  // Emoji-only cards (no photo needed)
  { caption: 'Si Ninong, **kuya ni Ninang**, nawawala na naman tuwing Disyembre 🙈', emoji: '🙈', color: '#1565c0' },
  { caption: 'Queso de Bola, **pinsan ni Hamon**, dumalaw sa Noche Buena 🧀', emoji: '🧀', color: '#f9a825' },
  { caption: 'Tumbler, **apo ni Mug**, natanggap ulit sa exchange gift 😭', emoji: '🥤', color: '#00897b' },
  { caption: '13th month, **kapatid ni Bonus**, nawala agad 💸', emoji: '💸', color: '#2e7d32' },
  { caption: 'Lechon, **tito ni Belly**, nag-viral sa handaan 🐷', emoji: '🍖', color: '#ad1457' },
  { caption: 'Jowa, **kapatid ni Forever**, hindi pa rin dumating 💔', emoji: '💔', color: '#37474f' },
];

// Scrolling headlines in the yellow BREAKING bar at the top.
const TICKER = [
  'SECRET SANTA: PINOY EDITION 🎅',
  'Ninong, nawawala na naman tuwing Disyembre 🙈',
  'Queso de Bola, pinsan ni Hamon, dumating na 🧀',
  'Tumbler, apo ni Mug, natanggap ulit 😭',
  'Bawal mag-spoil kung sino nabunot mo 🤐',
  'Lechon, tito ni Belly, nag-viral sa handaan 🐷',
  'Budget ₱500, bawal tipid 💸',
];
