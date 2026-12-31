# Courtyard: a 3D portfolio you walk around

A free portfolio for designers, photographers, filmmakers, developers, illustrators and small studios. It's set in a sunlit clay courtyard with eight doors, and behind each one is a real room: your work in frames, your prices on shelves, your films on a big screen. Visitors walk in, look round and open things.

![A clay village from the air, with the designer's name painted on the ground](images/preview-air.jpg)

![Come in, painted in white on a clay wall under a tree](images/preview.jpg)

![The courtyard from above, with a label over each of the eight roofs](images/preview-map.jpg)

![A round clay hut with its doors open on to a bright gallery](images/preview-door.jpg)

![The courtyard in the evening, with a pool that reflects the wall](images/preview-evening.jpg)

![The courtyard at night, lit by lanterns](images/preview-night.jpg)

![A tall white room behind a project's picture, with more pictures, notes and numbers on the walls](images/preview-project.jpg)

![A room called Hire me: nine things on wooden shelves, each with a price](images/preview-shop.jpg)

![A small cinema with red seats, showing a film of two surfers, and a card with a Watch button](images/preview-cinema.jpg)

![A green library with books facing outwards on the shelves](images/preview-library.jpg)

- **An arrival.** The first time someone visits, they fly in over the village, across your name painted on the ground, over the roofs and down into the courtyard. It takes under ten seconds, and anyone can skip it.
- **The view from above.** One button lifts you over the roofs, where every door has a label. Drag to turn, and choose one to land in front of it.
- **Light you can see.** Sunbeams come down through the leaves and in at the windows, dust drifts in them, and a pool reflects whatever is behind it. Each time of day has its own colours, like a film. After dark there are fireflies.
- **Rooms, not pages.** Walk through a door and you're inside. Drag to look round. Turn back and you'll see the courtyard through the doorway.
- **Made for thumbs.** On a phone, one swipe turns one door, and a tap or a swipe up takes you in. Slide along the numbers to spin round. In a room, swipe for the next thing and pull the card down to put it away.
- **Walk into a picture.** Any project can have a room of its own behind its picture: more photos, the story, the numbers, what the client said, and a before and after you can slide between.
- **Made for films too.** Paste a Vimeo or YouTube link, or use a film file, and it plays full size with one press. Clips run silently on the cinema screen and inside their frames, wide and upright films keep their shape, and a showreel button can sit on the first wall. [See it as a filmmaker](https://blvckmen.github.io/courtyard-portfolio/?as=filmmaker).
- **Morning, day, evening and night.** The courtyard follows your visitor's clock, from low morning sun to lanterns and stars. They can change it too.
- **Sound, if they want it.** Leaves, birds, footsteps, a creaking door, rain on the library roof. It's silent until someone presses the button, and made in the browser, so there are no sound files.
- **Things to open.** Drawers slide out, books come off the shelf, the cinema lights go down, and the clock in the last room tells the right time.
- **It gets you hired.** Visitors put services or prints on a list, which becomes a letter to you.
- **One file to edit.** Everything is in `content.js`, in plain words with notes beside them. You don't need to know any 3D.
- **It tells you what's wrong.** Miss a comma and the page names the line. Misspell a photo and a note tells you which one.
- **Everyone can use it.** It works on phones and with a keyboard, and respects reduced motion. Everything is also on one ordinary page, which people without 3D see straight away.
- **No build step, no tracking**, and nothing loaded from other sites, unless you add a Vimeo or YouTube film and someone presses Watch.

The people and businesses in the examples are made up. The photographs are real, free to use, and credited in [PHOTOS.md](PHOTOS.md).

## Make it yours

1. Click **Use this template** on GitHub, or download the ZIP.
2. Open the folder in a code editor. [VS Code](https://code.visualstudio.com) is free, and underlines mistakes as you type.
3. Choose where to start: change the words in `content.js`, or copy one of these over it.

   | Start from | If you are |
   | --- | --- |
   | `examples/starter.js` | Happy with a short, blank version |
   | `examples/photographer.js` | A photographer |
   | `examples/filmmaker.js` | A filmmaker, videographer or cinematographer |
   | `examples/developer.js` | A developer |
   | `examples/studio.js` | A studio with a team |

4. Put your photos in the `photos` folder. About 1,500 pixels on the long side is plenty.
5. Change your name, title and colour at the top of `content.js`, then work down room by room.
6. Change the four marked lines at the top of `index.html`. Search engines and shared links read those.
7. When you're done, delete the `examples` part of `content.js`, the `examples` folder, the photos you don't use and `PHOTOS.md`.

### Quick changes

| To | Do this in `content.js` |
| --- | --- |
| Change the colour of lamps, chairs and prices | Change `accent` |
| Always show the same time of day | Change `time` to `"morning"`, `"day"`, `"evening"` or `"night"` |
| Start in the courtyard, without the flight | Change `flyIn` to `false` |
| Make it plainer and quicker, for older phones | Change `film` to `false`. Slow devices also get a lighter picture by themselves |
| Remove sound | Change `sound` to `false` |
| Paint a room | Add `colour: "#C9D6CF",` under its name |
| Move a room to another door | Move its whole block up or down |
| Close a room | Delete its block, from `{` to `},` |
| Rename a room | Change its `name` |
| Add a project | Copy the block near the top of the file into the room's `items` |
| Change the order of projects | Move their blocks. The first one hangs opposite the door |

### When something looks wrong

- **A yellow note with a line number:** go to that line. It's usually a missing comma or quote, there or on the line above.
- **"Things to check in content.js":** open it for a list, such as a photo that can't be found or a misspelt word. You only see this on your own computer, never on the live site.

## The rooms

Use up to eight, in any order. You can use the same kind twice, or leave kinds out. With fewer than eight, the other doors stay shut.

| `kind` | What's inside | Room for |
| --- | --- | --- |
| `hello` | A reception desk | 1 big picture, 3 numbers, 4 notes on the wall |
| `gallery` | Framed pictures on white walls | 8 frames |
| `workshop` | A bench, tools and a chest | 4 notes on the wall, 6 drawers |
| `shop` | Wooden shelves | 9 things, each with a price |
| `cinema` | A big screen and red seats | Any number of films or slides |
| `library` | Bookshelves and armchairs | 12 books |
| `table` | A long table laid for lunch | 8 places, 1 big picture |
| `post` | A post room | Letter, phone, opening hours, address, 6 links |

The things go into the room in the order you write them. If you add more than a room holds, the extra ones still appear on the page of everything.

### Not a creative?

It works for other businesses too. There are examples for a restaurant, a builder, a clinic and a school in the `examples` folder: a restaurant's shelves are its menu, and a clinic's library answers common questions.

## What goes in a room

```js
{
  kind: "gallery",
  name: "The work",
  line: "Start with the big one.",
  items: [
    {
      title: "Mill Lane",
      sub: "Book cover, 2026",
      photos: ["photos/mill.jpg"],
      text: ["One paragraph.", "Another paragraph."],
      more: [["Client", "Mill Press"]],
      link: "https://example.com",
      linkText: "See the book",
    },
  ],
},
```

| Part of an item | What it does |
| --- | --- |
| `title`, `sub`, `text` | The words. `text` can have several paragraphs |
| `photos` | One or more. The first is the one in the room. To add a description or a credit, write `{ file: "photos/a.jpg", alt: "A red door", credit: "Who took it" }`. Without a photo you get a printed poster made from the title |
| `price` | For the shop, on the shelf label. Any words work: `"from £300"`, `"ask"` |
| `big` | A number or date, for the first room and the notes on the wall |
| `more` | Small facts, as pairs of label and value |
| `link`, `linkText` | A button |
| `watch` | One film on Vimeo or YouTube: `"https://vimeo.com/123456789"`. It adds a **Watch** button that plays it full size, with sound |
| `video` | A film file: `"films/film.mp4"`. It plays silently on the cinema screen, or inside its frame on a wall, and full size from the **Watch** button. With `watch` as well, this is the silent clip and `watch` is the whole film |

### Showing films

To put a showreel button on the first wall, add this near the top of `content.js`:

```js
reel: { title: "Showreel 2026", watch: "https://vimeo.com/123456789" },
```

Use `video: "films/reel.mp4"` instead of `watch` for a film file. Keep files short, about 10 MB or less, and put full-length films on Vimeo or YouTube. Vimeo and YouTube load only when someone presses Watch. Private Vimeo films need their full link, including the part after the number.

### A room behind a picture

Add `room` to any project in the gallery, the first room or the table. Leave out what you don't need.

```js
{
  title: "Mill Lane",
  photos: ["photos/mill.jpg"],
  room: {
    line: "How a wet garage became a bakery.",
    colour: "#F1EDE4",
    pictures: [
      { file: "photos/one.jpg", title: "Day one", text: ["A few words about it."] },
      "photos/two.jpg",
    ],
    notes: [
      { title: "The problem", sub: "One line for the wall.", text: ["More, for the card."] },
    ],
    numbers: [["9", "weeks"], ["2", "ovens"]],
    before: "photos/before.jpg",
    after: "photos/after.jpg",
    compareText: ["Slide the line."],
    quote: ["What they said about it.", "Who said it"],
  },
},
```

It has space for 4 pictures, 3 notes, 3 numbers, one before and after, and one quote. A before and after works best when both photos are taken from the same place.

The post room is different: it has `email`, `phone`, `hours`, `address`, `map`, `photo` and `links`. The letter opens in the visitor's own email app, so there's no server to set up.

You can send people straight to a room or a thing: `yoursite.com/#hire-me`, or `yoursite.com/#hire-me/name-and-mark`. A project's own room works too: `yoursite.com/#the-work/loose-leaves/inside`. To show a time of day, add it before the `#`: `yoursite.com/?time=night`. To always show the flight, use `yoursite.com/?intro`.

## See it on your computer

Browsers don't let 3D scenes use pictures straight from a folder, so opening `index.html` directly shows the ordinary page. To see the courtyard, open a terminal in the folder and run:

```
python -m http.server
```

Then go to `http://localhost:8000`.

## Put it online for free

On GitHub, open **Settings**, then **Pages**, choose the `main` branch and save. Your site appears at `https://your-name.github.io/courtyard-portfolio` after a minute or two. Netlify, Vercel and Cloudflare Pages work too: there is nothing to build.

## The files

| File | What it does |
| --- | --- |
| `content.js` | Your rooms and words |
| `examples/` | A blank starter, and eight other people's versions |
| `photos/` | Your photos |
| `films/` | Your film files |
| `rooms/` | The eight rooms, and the one behind the pictures: their shapes, and how light falls in them |
| `yard/` | The courtyard, the village and the land, the same way |
| `rooms.js` | Everything inside the rooms |
| `yard.js` | The sun, moon, lanterns, shadows, leaves, doors and turning |
| `sky.js` | The village from the air, and how the camera flies |
| `film.js` | Sunbeams, dust, the pool and the film colours |
| `sound.js` | Everything you can hear |
| `visit.js` | Words, keys, the list, the letter and the page of everything |
| `check.js` | Finds mistakes in `content.js` while you're editing |
| `style.css` | Type, colours and layout |
| `lib/`, `fonts/` | three.js and the typefaces, with their licences |

## Licence

[MIT](LICENSE), including the courtyard and the rooms. The example photos are not part of it: see [PHOTOS.md](PHOTOS.md). Use it for yourself or for clients, and change anything. The small "Design by Daniel Obeng" link on the page of everything is optional: set `credit: false` in `content.js` to remove it. three.js is MIT licensed. Caprasimo and Familjen Grotesk use the SIL Open Font License.

Designed and made by [Daniel Obeng](https://danielobeng.dev).
