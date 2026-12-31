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
  firstNumber: 101,                                    // The number on the first door
  time: "auto",                                        // "auto" follows your visitor's clock. Or: "morning", "day", "evening", "night"
  flyIn: true,                                         // The flight over the village when someone first arrives. false starts in the courtyard
  film: true,                                          // Sunbeams, dust, reflections and film colours. false is plainer and quicker, for older phones
  sound: true,                                         // Shows a sound button. It's silent until someone presses it. false removes it

  // ===== 2. YOUR ROOMS ===========================================================================
  //
  // One block per room, in the order of the doors. Up to 8.
  // Move a block to move the room. Delete a block to close it. Change  name  to call it what you like.
  // To paint the walls, add a line:  colour: "#C9D6CF",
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

    // ----- About you: 1 picture, 3 numbers, then 4 notes on the wall --------------------------------
    {
      kind: "hello",
      name: "About me",
      line: "Who I am, and how I got here.",
      items: [
        {
          title: "I make things people keep",
          photos: ["photos/lodge.jpg"],
          text: [
            "I’m Ama, an independent designer. I draw the name, take the pictures and, if there’s a wall, paint the sign.",
            "Most of my clients are small, stubborn and very good at one thing. I help everyone else see it.",
          ],
        },
        { big: "1", title: "pair of hands", text: ["You talk to me, and I do the work. When a job needs more people, I’ll introduce you to them first."] },
        { big: "3", title: "jobs at a time", text: ["Any more than that and somebody gets my second-best idea."] },
        { big: "11", title: "years at it", text: ["Six in other people’s studios, five in my own."] },
        { big: "2015", title: "First job", sub: "Making tea, then making posters.", text: ["A print shop took me on for the summer. I learnt that a deadline is a time of day."] },
        { big: "2018", title: "First sign", sub: "A bakery, for payment in bread.", text: ["It took four days and I misspelt “patisserie”. The second version is still up."] },
        { big: "2021", title: "On my own", sub: "One table, one lamp, one client.", text: ["I left the studio with a good reference and a client who followed me. We still work together."] },
        { big: "Now", title: "Free from March", sub: "For one big job or two small ones.", text: ["Tell me what you’re making. If I’m not right for it, I’ll know someone who is."] },
      ],
    },

    // ----- Your projects: 8 frames. Put your best one first, because it hangs opposite the door -------
    //       A project can have a room of its own, behind its picture. Add  room: { }  as in the first one.
    //       Everything in it is optional: up to 4 pictures, 3 notes, 3 numbers, a before and after, and a quote.
    {
      kind: "gallery",
      name: "The work",
      line: "Eight projects. Start with the big one.",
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

    // ----- How you work: 4 notes on the wall, then 6 drawers for small or old things ------------------
    {
      kind: "workshop",
      name: "How I work",
      line: "Four steps, and some drawers you may open.",
      items: [
        { title: "Come and look", sub: "I spend a day where you work.", text: ["I’ll answer your phone, pack your boxes and stand in your queue. It’s the quickest way to find out what’s worth saying."] },
        { title: "Draw it badly", sub: "Early, on paper, with you in the room.", text: ["A bad drawing gets honest answers. A beautiful one gets polite ones."] },
        { title: "One idea, not three", sub: "And the reasons for it.", text: ["If you don’t like it, we talk about why, and I come back with another. You won’t be asked to pick from a tray."] },
        { title: "Hand it over", sub: "With instructions a person can follow.", text: ["Every file, every font, and two pages on how to use them. You shouldn’t need me to change a phone number."] },
        { title: "Sketchbooks", sub: "2015 to now", photos: ["photos/pen.jpg"], text: ["Thirty-one of them. The good ideas are on the pages with coffee."] },
        { title: "Test prints", sub: "All years", photos: ["photos/shelf.jpg"], text: ["The ones with the wrong blue. Some of them are better."] },
        { title: "Rejected", sub: "With love", text: ["Nine names for a dog hotel. They went with the tenth."] },
        { title: "Business cards", sub: "Every version", text: ["I print a few whenever there’s a gap at the end of a sheet. No two people have the same one."] },
        { title: "Typefaces, unfinished", sub: "Three", text: ["One of them has no letter Q. I’m waiting to be asked."] },
        { title: "Lost keys", sub: "Unsolved", text: ["If one of these is yours, say so in the letter."] },
      ],
    },

    // ----- What you sell: 9 things on shelves. Visitors put them on a list, which becomes a letter to you
    {
      kind: "shop",
      name: "Hire me",
      line: "What I do, with the price on the shelf.",
      items: [
        { title: "Name and mark", price: "£1,800", text: ["A name you can say on the phone and a mark you can draw with a stick. Four weeks."] },
        { title: "The whole look", price: "from £4,500", text: ["Name, mark, colours, type, and the first five things you need them on."] },
        { title: "A day of pictures", price: "£700", photos: ["photos/beans.jpg"], text: ["Your place, your people, your work, in the light that’s already there. Around forty finished photographs."] },
        { title: "A painted sign", price: "from £600", text: ["By hand, on your wall or on a board. Includes the ladder."] },
        { title: "One good page", price: "£1,200", text: ["A single page that says what you do, what it costs and how to reach you."] },
        { title: "An hour of opinions", price: "£90", text: ["Show me what you have. I’ll tell you what to keep, what to change and what to leave alone."] },
        { title: "Print: Legs", price: "£35", photos: ["photos/frames.jpg"], text: ["A2, signed on the back, sent in a tube."] },
        { title: "Print: Apricots", price: "£35", photos: ["photos/apricots.jpg"], text: ["A2. People hang it in kitchens and then buy apricots."] },
        { title: "Square notebook", price: "£9", text: ["Paper you can draw badly on."] },
      ],
    },

    // ----- Films or slides: as many as you like. For a film, add  video: "videos/film.mp4" ------------
    {
      kind: "cinema",
      name: "Showreel",
      line: "Sit anywhere. The lights go down by themselves.",
      items: [
        { title: "Waiting for ten o’clock", sub: "Behind Slow Sunday", photos: ["photos/pudding.jpg"], text: ["The good light lasts eleven minutes. This is what the other forty-nine look like."], more: [["Length", "2 minutes"]] },
        { title: "A sign goes up", sub: "Four days in one minute", photos: ["photos/parlour.jpg"], text: ["Chalk, snap line, first coat, rain, second coat."], more: [["Length", "1 minute"]] },
        { title: "Two hundred candles", sub: "A film for a choir", photos: ["photos/candles.jpg"], text: ["No lamps, no second take. Everyone had to light one and then stand very still."], more: [["Length", "3 minutes"]] },
        { title: "The last chandelier", sub: "Portrait of a repairer", photos: ["photos/chandelier.jpg"], text: ["He has a drawer for every missing piece, and one for the pieces he can’t place."], more: [["Length", "5 minutes"]] },
      ],
    },

    // ----- Writing: 12 books ----------------------------------------------------------------------------
    {
      kind: "library",
      name: "Journal",
      line: "Short things I’ve written down. Take one off the shelf.",
      items: [
        { title: "How to write a sign", sub: "On fewer words", photos: ["photos/pen.jpg"], text: ["Write it. Halve it. Stand where the reader will stand. Halve it again."] },
        { title: "What a logo can’t do", sub: "On expectations", text: ["It can’t make the coffee better. It can make someone walk in once.", "After that it’s up to the coffee."] },
        { title: "The brief behind the brief", sub: "On listening", text: ["People ask for a new website when they mean “nobody rings”. They ask for a logo when they mean “I’m embarrassed by my van”.", "Fix the van."] },
        { title: "Why I show one idea", sub: "On choosing", text: ["Three ideas look generous. They usually mean I haven’t decided yet, and I’m asking you to do it for me."] },
        { title: "How I set my prices", sub: "With real sums", text: ["Days, times what a day costs me to live, plus one day for the thing nobody mentioned.", "There’s always a thing nobody mentioned."] },
        { title: "Questions to ask a designer", sub: "Including me", text: ["What have you made that’s still in use? Who owns the files? What happens if I hate it? What did the last job cost in the end?"] },
        { title: "In praise of the wrong blue", sub: "On accidents", text: ["The printer had run out of the right one. The client saw it before I could apologise, and that’s been their blue for six years."] },
        { title: "The last ten per cent", sub: "On finishing", text: ["The first ninety takes a month and gets the praise. The last ten takes another month, and it’s the part people touch."] },
        { title: "Things I say no to", sub: "A short list", text: ["Work I’d be embarrassed to show you. Deadlines that need somebody to miss a bedtime. Anything that only works if people don’t read the small print."] },
        { title: "Old paint", sub: "On walls with history", text: ["Before you paint a sign, wash the wall. Twice now I’ve found a better one underneath."] },
      ],
    },

    // ----- People: 8 places at the table. The last item with a photo hangs on the wall -----------------
    //       For kind words, use things people really said, and ask them first. It works for a team too.
    {
      kind: "table",
      name: "Kind words",
      line: "The people I work with. Find a name card.",
      items: [
        { title: "Femi Drake", sub: "Loose Leaves", text: ["“She read four of our books before she drew anything. Nobody has ever done that.”"] },
        { title: "Rosa Lind", sub: "Perfume maker", text: ["“I asked for something elegant. She asked what my workshop smelt like. Now I have both.”"] },
        { title: "Hal Okoro", sub: "Slow Sunday", text: ["“People photograph the menu. It’s one sheet of paper.”"] },
        { title: "Mina Castell", sub: "College estates team", text: ["“Late students used to blame the building. They’ve had to find new excuses.”"] },
        { title: "Theo Marsh", sub: "Chair workshop", text: ["“She turned up in boots and stayed for the glue-up.”"] },
        { title: "Your name", sub: "This seat’s free", text: ["The next one is yours. The letterbox is in the last room."] },
        { title: "Friday lunch", photos: ["photos/apricots.jpg"], text: ["If we’re working together, you’re invited. Somebody always brings fruit."] },
      ],
    },

    // ----- Contact: this room is different. Fill in what you want people to see, and delete the rest ---
    {
      kind: "post",
      name: "Say hello",
      line: "Write, ring or knock.",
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

  ],

  // ===== 3. LAST THINGS ==========================================================================

  // The "See it as" menu on the first wall. When your own words are in, delete from here to  },  and the examples folder.
  examples: {
    mine: "A designer",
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
