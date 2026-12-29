/* Courtyard portfolio template. Copyright (c) 2026 Daniel Obeng, danielobeng.dev. MIT licence. */
/* This is the only file you need to edit. Keep the quotes and commas where they are.
   Efua Linden and her projects are made up. The photographs are by real photographers, credited here and in PHOTOS.md. */
window.PORTFOLIO = {
  /* Painted on the wall you see first. One to four words look best. */
  title: 'Come in',
  name: 'Efua Linden',
  job: 'Rooms and small hotels',                      /* Painted under the title */

  intro: 'Turn round. There\u2019s a project behind every door.',

  firstNumber: 101,                                   /* The number on the first door. The rest count up from it. */

  /* The first 8 projects get a door each. Any more appear in the list of all the work.
     The first photo of each project is the one behind the door. */
  works: [
    {
      title: 'Blue breakfast room', place: 'Guesthouse, Ghent', year: '2025',
      text: ['The owners had one blue wall and wanted it gone. We painted the other three to match.', 'Everything else is white, second-hand, or both.'],
      photos: [
        { file: 'photos/table.jpg', alt: 'A white table with a small vase against a bright blue wall', credit: 'Alex' },
        { file: 'photos/flowers.jpg', alt: 'Pink and white flowers in an enamel jug', credit: 'Leonardo Wong' }
      ]
    },
    {
      title: 'House on the bend', place: 'Six rooms, Taichung', year: '2024',
      text: ['An old farmhouse that floods every spring. We moved the bedrooms up and let the water have the ground floor.'],
      photos: [{ file: 'photos/lodge.jpg', alt: 'A low house with a wide roof reflected in still water', credit: 'JCS Chen' }]
    },
    {
      title: 'The coat room', place: 'Hotel lobby, Montr\u00e9al', year: '2024',
      text: ['Guests kept leaving things behind. Now the lobby is made of them.', 'If you spot your jacket, tell the desk.'],
      photos: [{ file: 'photos/shelf.jpg', alt: 'A wooden wall hung with frames, a black jacket and old bottles', credit: 'Clark Street Mercantile' }]
    },
    {
      title: 'Seat with a view', place: 'Top floor, Tokyo', year: '2023',
      text: ['The room was too small for a chair, so the window became one.'],
      photos: [
        { file: 'photos/window.jpg', alt: 'Someone sitting in a deep window above the city', credit: 'Freddie Marriage' },
        { file: 'photos/reader.jpg', alt: 'Someone reading in bed behind a large book', credit: 'Samantha Sophia' }
      ]
    },
    {
      title: 'Every colour we tried', place: 'Studio project', year: '2023',
      text: ['We test paint on old picture frames. After ten years there are four hundred of them, and people started asking to buy them.'],
      photos: [{ file: 'photos/frames.jpg', alt: 'Stacks of empty wooden frames painted in bright colours', credit: 'Jessica Ruscello' }]
    },
    {
      title: 'Breakfast until two', place: 'Caf\u00e9, Lisbon', year: '2022',
      text: ['Every table has a window. There are only four tables.'],
      photos: [{ file: 'photos/pancakes.jpg', alt: 'Pancakes on a blue plate beside a sunny window', credit: 'Ornella Binni' }]
    },
    {
      title: 'Back parlour', place: 'Private house', year: '2021',
      text: ['The brief was one line long: somewhere to fall asleep at three in the afternoon.'],
      photos: [{ file: 'photos/parlour.jpg', alt: 'A dark brick room with someone asleep on the sofa under a window', credit: 'Benjamin Combs' }]
    },
    {
      title: 'Supper room', place: 'Inn, Gruy\u00e8re', year: '2020',
      text: ['The chandelier was already there. We took out every other light.'],
      photos: [
        { file: 'photos/chandelier.jpg', alt: 'A crystal chandelier glowing in a dark room', credit: 'Camille Brodard' },
        { file: 'photos/candles.jpg', alt: 'Rows of small candles in the dark', credit: 'Mike Labrum' }
      ]
    }
  ],

  about: {
    title: 'Efua Linden',
    text: ['I design rooms people sleep, eat and wait in. Mostly small hotels, sometimes one room in one house.', 'I take on four projects a year and visit every one of them again after the first winter.'],
    email: 'efua@example.com',
    links: [{ name: 'Instagram', url: 'https://example.com' }]
  },

  /* A small "Design by Daniel Obeng" link under all the work. Change true to false to remove it. */
  credit: true
};
