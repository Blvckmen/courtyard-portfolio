/* Courtyard portfolio template. Copyright (c) 2026 Daniel Obeng, danielobeng.dev. MIT licence.

   THIS IS THE ONLY FILE YOU NEED TO EDIT.

   Three rules:
     1. Words go between double quotes:  "Like this"
     2. Every line inside { } or [ ] ends with a comma.
     3. To write a double quote inside your words, use a curly one:  “ ”

   If something goes wrong, the page tells you which line to look at.
   Ama Verrell, her clients and her projects are made up. The photographs are by real photographers, credited in PHOTOS.md. */

window.PORTFOLIO = {

  // ===== 1. YOU ==================================================================================

  title: "Come in",                                    // Painted on the first wall. One to four words
  name: "Ama Verrell",
  job: "Design, pictures and painted signs",           // Painted under the title
  intro: "Turn round. There’s a room behind every door.",
  accent: "#A8432A",                                   // Your colour: lampshades, chairs, rugs and prices
  time: "auto",                                        // "auto" follows your visitor's clock. Or: "morning", "day", "evening", "night"
  flyIn: true,                                         // The flight over the village when someone first arrives. false starts in the courtyard
  film: true,                                          // Sunbeams, dust, reflections and film colours. false is plainer and quicker, for older phones
  sound: true,                                         // Shows a sound button. It's silent until someone presses it. false removes it

  // ===== 2. YOUR ROOMS ===========================================================================
  //
  // One block per room, in the order of the doors. Five are plenty; up to 8 will open.
  // Move a block to move the room. Delete a block to close it. Change  name  to call it what you like.
  // To paint the walls, add a line:  colour: "#C9D6CF",   and to paint the door:  door: "#2F5D3A",
  //
  // Copy this to add something to a room. Only the title is needed, so delete the lines you don't use:
  //
  //   {
  //     title: "Name of the project",
  //     sub: "What it was, and when",
  //     photos: ["photos/one.jpg", "photos/two.jpg"],
  //     text: ["First paragraph.", "Second paragraph."],
  //     more: [["Client", "Their name"], ["Year", "2026"]],
  //     link: "https://example.com", linkText: "See it live",
  //   },

  rooms: [

    // ----- The work: up to 8 pictures, hanging from a tree ---------------------------------------------
    //       Put your best two first, because they hang nearest the door.
    //       A project can have a room of its own, behind its picture. Add  room: { }  as in the first one. It's the place to show how you work.
    //       Everything in it is optional: up to 4 pictures, 3 notes, 3 numbers, a before and after, and a quote.
    {
      kind: "tree",
      name: "The work",
      line: "Eight projects, hanging from a tree. Choose one and it turns to face you.",
      items: [
        {
          title: "Loose Leaves",
          sub: "Identity and covers for a small press",
          photos: ["photos/pages.jpg"],
          text: [
            "A publisher of forgotten books, printing forty a year with no two alike. They needed to look like a family.",
            "Every cover starts as a real page from inside the book. The name sits wherever the words leave room.",
          ],
          more: [["My part", "Name, covers, website"], ["Took", "Four months"], ["Year", "2026"]],
          link: "https://example.com",
          linkText: "See the books",
          room: {
            line: "How forty books became one family.",
            colour: "#F1EDE4",
            pictures: [
              { file: "photos/book.jpg", title: "A page that wants to be a cover", text: ["We looked for one sentence in each book that made you want the next. That page became the cover."] },
              { file: "photos/cards.jpg", title: "Forty titles, one drawer", text: ["Every book gets a card. The card is the brief, the archive and, twice so far, the cover."] },
              { file: "photos/pages.jpg", title: "The wall", text: ["Four hundred pages, pinned up for a month. People kept stopping to read."] },
              { file: "photos/pen.jpg", title: "The name", text: ["Written forty times, on the back of proofs. Number thirty-one won."] },
            ],
            notes: [
              { title: "The problem", sub: "Forty books, forty strangers.", text: ["Each cover had been made by whoever was free. In a shop, nobody could tell they came from the same place."] },
              { title: "The idea", sub: "The book is its own cover.", text: ["No illustrations. One real page, one name, one colour taken from the paper."] },
              { title: "The result", sub: "People collect them.", text: ["Shops started shelving them together. That was the whole plan."] },
            ],
            numbers: [["40", "covers a year"], ["1", "typeface"], ["3×", "more shop orders"]],
            quote: ["She read four of our books before she drew anything.", "Femi Drake, Loose Leaves"],
          },
        },
        {
          title: "Eleven flowers",
          sub: "Labels for a perfume maker",
          photos: ["photos/flowers.jpg"],
          text: ["One label, eleven scents. Only the name changes, so she can add a twelfth without calling me. She calls anyway."],
          more: [["My part", "Labels, boxes, photographs"], ["Year", "2025"]],
        },
        {
          title: "One blue wall",
          sub: "Pictures for a paint company",
          photos: ["photos/table.jpg"],
          text: ["They sent forty colours. I asked for one tin and a room with a window."],
          more: [["My part", "Photographs, art direction"], ["Year", "2025"]],
          room: {
            line: "One tin, one wall, one morning.",
            colour: "#DDE6EA",
            before: "photos/table-before.jpg",
            after: "photos/table.jpg",
            compareText: ["Same table, same light, nine hours apart. Slide the line to paint the wall."],
            pictures: [
              { file: "photos/table.jpg", title: "The picture they used", text: ["It ran on the tin, the van and one very large billboard."] },
              { file: "photos/cubes.jpg", title: "Where the blue came from", text: ["A wall I’d walked past for years. I took the paint company there on a bus."] },
            ],
            notes: [
              { title: "The problem", sub: "Paint is hard to photograph.", text: ["Forty colours in forty identical rooms look like forty identical rooms."] },
              { title: "The idea", sub: "Show less.", text: ["One colour, one table and the time it takes to dry."] },
              { title: "The result", sub: "They sold out of it.", text: ["And then rang to ask what we were painting next."] },
            ],
            numbers: [["1", "tin"], ["9", "hours"], ["2", "coats"]],
          },
        },
        {
          title: "Third door on the left",
          sub: "Signs for a college",
          photos: ["photos/escalator.jpg"],
          text: ["I followed new students for a week and wrote down every time they stopped walking. Then we put a sign there."],
          more: [["My part", "Research, signs"], ["Year", "2024"]],
        },
        {
          title: "Everything with legs",
          sub: "Poster series for a chair workshop",
          photos: ["photos/frames.jpg"],
          text: ["They had a hundred frames waiting for seats. That was the picture."],
          more: [["My part", "Photographs, posters"], ["Year", "2024"]],
        },
        {
          title: "Slow Sunday",
          sub: "Menu and pictures for a café",
          photos: ["photos/pancakes.jpg"],
          text: ["Six dishes, one page, no descriptions longer than a breath. Shot between nine and ten, when the light comes in."],
          more: [["My part", "Menu, photographs"], ["Year", "2023"]],
          room: {
            line: "Everything we ate, in the order we ate it.",
            colour: "#F3E3D3",
            pictures: [
              { file: "photos/pancakes.jpg", title: "Nine o’clock", text: ["The first plate out. We took this one before anyone was properly awake."] },
              { file: "photos/berries.jpg", title: "Half past", text: ["From the market across the road. Two boxes for the kitchen, one for the photographer."] },
              { file: "photos/pudding.jpg", title: "Ten", text: ["The light had moved, so we moved the table."] },
              { file: "photos/beans.jpg", title: "Coffee", text: ["Hal, sorting by hand. He does this every Saturday and says it’s the best part."] },
            ],
            notes: [
              { title: "The problem", sub: "A menu with fifty-one things on it.", text: ["The kitchen was good at six of them."] },
              { title: "The idea", sub: "Print the six.", text: ["One sheet of paper, one side. If it isn’t on the page, you can ask."] },
              { title: "The result", sub: "Shorter queue, better eggs.", text: ["People choose in half the time, and nothing waits under a lamp."] },
            ],
            numbers: [["6", "dishes"], ["1", "sheet of paper"], ["11", "minutes of good light"]],
            quote: ["People photograph the menu. It’s one sheet of paper.", "Hal Okoro, Slow Sunday"],
          },
        },
        {
          title: "A seat in the window",
          sub: "Campaign for a reading charity",
          photos: ["photos/window.jpg"],
          text: ["No books in the picture. Everybody asks what she’s waiting for, and then they read the line underneath."],
          more: [["My part", "Idea, pictures, words"], ["Year", "2023"]],
        },
        {
          title: "Upright",
          sub: "Name and mark for a cleaning firm",
          text: ["A broom that stands up by itself. It’s on the van, the aprons and the biscuits."],
          more: [["My part", "Name, mark"], ["Year", "2022"]],
        },
      ],
    },

    // ----- About you: a radio with up to 8 buttons -----------------------------------------------------
    //       big  is what's on the button: a year, or somebody's first name. For kind words, use things people really said, and ask them first.
    {
      kind: "radio",
      name: "About me",
      line: "Press a button. Every station is a year, or a friend.",
      items: [
        {
          big: "2015", title: "First job", sub: "Making tea, then making posters.", photos: ["photos/lodge.jpg"],
          text: [
            "I’m Ama, an independent designer. I draw the name, take the pictures and, if there’s a wall, paint the sign.",
            "It started in a print shop that took me on for the summer. I learnt that a deadline is a time of day.",
          ],
        },
        { big: "2018", title: "First sign", sub: "A bakery, for payment in bread.", text: ["It took four days and I misspelt “patisserie”. The second version is still up."] },
        { big: "2021", title: "On my own", sub: "One table, one lamp, one client.", text: ["I left the studio with a good reference and a client who followed me. We still work together."] },
        { big: "Now", title: "Free from March", sub: "For one big job or two small ones.", text: ["Three jobs at a time. Any more than that and somebody gets my second-best idea.", "Tell me what you’re making. If I’m not right for it, I’ll know someone who is."] },
        { big: "Femi", title: "“She read four of our books before she drew anything.”", sub: "Femi Drake, Loose Leaves", text: ["“Nobody has ever done that.”"] },
        { big: "Rosa", title: "“I asked for something elegant.”", sub: "Rosa Lind, perfume maker", text: ["“She asked what my workshop smelt like. Now I have both.”"] },
        { big: "Hal", title: "“People photograph the menu.”", sub: "Hal Okoro, Slow Sunday", text: ["“It’s one sheet of paper.”"] },
        { big: "Theo", title: "“She turned up in boots.”", sub: "Theo Marsh, chair workshop", text: ["“And stayed for the glue-up.”"] },
      ],
    },

    // ----- Films or slides: as many as you like. For a film, add  video: "films/film.mp4" --------------
    {
      kind: "water",
      name: "Films",
      line: "Mind the water. Every film plays twice, once at your feet.",
      items: [
        { title: "Waiting for ten o’clock", sub: "Behind Slow Sunday", photos: ["photos/pudding.jpg"], text: ["The good light lasts eleven minutes. This is what the other forty-nine look like."], more: [["Length", "2 minutes"]] },
        { title: "A sign goes up", sub: "Four days in one minute", photos: ["photos/parlour.jpg"], text: ["Chalk, snap line, first coat, rain, second coat."], more: [["Length", "1 minute"]] },
        { title: "Two hundred candles", sub: "A film for a choir", photos: ["photos/candles.jpg"], text: ["No lamps, no second take. Everyone had to light one and then stand very still."], more: [["Length", "3 minutes"]] },
        { title: "The last chandelier", sub: "Portrait of a repairer", photos: ["photos/chandelier.jpg"], text: ["He has a drawer for every missing piece, and one for the pieces he can’t place."], more: [["Length", "5 minutes"]] },
      ],
    },

    // ----- What you sell: up to 6 painted plates -------------------------------------------------------
    //       Visitors take them off the wall, and the list becomes a letter to you.
    {
      kind: "plates",
      name: "Hire me",
      line: "Six things I do, and what they cost. Take one down.",
      items: [
        { title: "Name and mark", price: "£1,800", text: ["A name you can say on the phone and a mark you can draw with a stick. Four weeks."] },
        { title: "The whole look", price: "from £4,500", text: ["Name, mark, colours, type, and the first five things you need them on."] },
        { title: "A day of pictures", price: "£700", photos: ["photos/beans.jpg"], text: ["Your place, your people, your work, in the light that’s already there. Around forty finished photographs."] },
        { title: "A painted sign", price: "from £600", text: ["By hand, on your wall or on a board. Includes the ladder."] },
        { title: "One good page", price: "£1,200", text: ["A single page that says what you do, what it costs and how to reach you."] },
        { title: "An hour of opinions", price: "£90", text: ["Show me what you have. I’ll tell you what to keep, what to change and what to leave alone."] },
      ],
    },

    // ----- Contact: this room is different. Fill in what you want people to see, and delete the rest ---
    {
      kind: "desk",
      name: "Say hello",
      line: "Write me a letter. It knows the way out.",
      email: "hello@example.com",
      phone: "+44 20 7946 0101",
      hours: {                                         // 24-hour times. Leave out the days you're closed
        Mon: "09:30-17:30",
        Tue: "09:30-17:30",
        Wed: "09:30-17:30",
        Thu: "09:30-17:30",
        Fri: "09:30-15:00",
      },
      address: ["Ama Verrell", "8 Clay Lane", "Your town"],
      map: "https://www.openstreetmap.org",
      photo: "photos/lodge.jpg",
      links: [                                         // Up to 6
        { title: "Instagram", link: "https://example.com" },
        { title: "LinkedIn", link: "https://example.com" },
        { title: "Newsletter", link: "https://example.com", text: ["One letter a month. It’s mostly about mistakes."] },
      ],
    },

    // ----- More rooms, if you want them ---------------------------------------------------------------
    //       Smaller, square rooms you can add or swap in:  hello  (a front desk),  gallery,  workshop  (notes and drawers),  shop,
    //       cinema,  library  (a journal),  table  (people)  and  post.  See them all in examples/eight.js

  ],

  // ===== 3. LAST THINGS ==========================================================================

  // The "See it as" menu on the first wall. When your own words are in, delete from here to  },  and the examples folder.
  examples: {
    mine: "A designer",
    eight: "A designer, in eight small rooms",
    photographer: "A photographer",
    filmmaker: "A filmmaker",
    developer: "A developer",
    studio: "A studio",
    kitchen: "A restaurant",
    builder: "A builder",
    clinic: "A clinic",
    school: "An evening school",
  },

  // A small "Design by Daniel Obeng" link under all the rooms. Change true to false to remove it.
  credit: true,
};
