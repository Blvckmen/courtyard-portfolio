# Courtyard: a 3D website you walk around, for any kind of business

A free website set in a sunlit clay courtyard. There are eight doors, and behind each one is a real room: a gallery, a shop with prices on the shelves, a cinema, a library, a long table laid for lunch. Visitors walk in, look round, and open things.

![Come in, painted in white on a clay wall under a tree](images/preview.jpg)

![A round clay hut with its doors open on to a bright gallery](images/preview-door.jpg)

![A shop: nine things on wooden shelves, each with a price](images/preview-shop.jpg)

![A green library with books facing outwards on the shelves](images/preview-library.jpg)

- **Rooms, not pages.** Walk through a door and you're inside. Drag to look round. Turn back and you'll see the courtyard through the doorway.
- **Things to open.** Drawers slide out, books come off the shelf, the cinema lights go down, and the clock in the post room tells the right time.
- **For any industry.** You choose which rooms you need and what they're called. A restaurant's shop is its menu. A school's gallery is its pupils' work.
- **Five complete examples:** a studio, a restaurant, a builder, a clinic and an evening school. Switch between them on the first wall.
- **It takes enquiries.** Visitors can put things from the shop on a list, which becomes a letter to you. The post room says whether you're open now.
- **Real light.** Sun falls through the windows and lamps glow on the walls, worked out in advance with the same method films use.
- **One file to edit.** Everything is in `content.js`. You don't need to know any 3D.
- **Everyone can use it.** It works on phones and with a keyboard, and respects reduced motion. Everything is also on one ordinary page, which people without 3D see straight away.
- **No build step, no tracking**, and nothing loaded from other sites.

The businesses and people in the examples are made up. The photographs are real, free to use, and credited in [PHOTOS.md](PHOTOS.md).

## Make it yours

1. Click **Use this template** on GitHub, or download the ZIP.
2. If one of the examples is close to what you do, copy it over `content.js`: for a restaurant, copy `examples/kitchen.js`.
3. Put your photos in the `photos` folder. About 1,500 pixels on the long side is plenty.
4. Open `content.js` in any text editor and change the words. It has notes beside each part.
5. Change the four marked lines at the top of `index.html`. Search engines and shared links read those.
6. Delete the `examples` line in `content.js`, the `examples` folder, the photos you don't use and `PHOTOS.md`.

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

Some ways to use them:

| | Studio | Restaurant | Builder | Clinic | School |
| --- | --- | --- | --- | --- | --- |
| `gallery` | The work | The dishes | Finished houses | The rooms | Pupils' work |
| `shop` | Services | The menu | Fixed-price jobs | Appointments | Classes |
| `library` | Articles | Recipes | Advice | Common questions | Reading lists |
| `table` | The team | The kitchen | The crew | The doctors | The teachers |

## Add a room

```js
{
  kind: 'gallery', name: 'Finished houses', line: 'Go on, open a cupboard.',
  colour: '#C9D6CF',
  items: [
    { title: 'Mill Lane', sub: 'Kitchen, 2026', photos: ['photos/mill.jpg'],
      text: ['One paragraph.', 'Another paragraph.'],
      more: [['Took', 'Nine weeks']],
      link: 'https://example.com', linkText: 'See the house' }
  ]
},
```

| Part of an item | What it does |
| --- | --- |
| `title`, `sub`, `text` | The words. `text` can have several paragraphs |
| `photos` | One or more. The first is the one in the room. To add a description or a credit, write `{ file: 'photos/a.jpg', alt: 'A red door', credit: 'Ama Owusu' }`. Without a photo you get a printed poster made from the title |
| `price` | For the shop, on the shelf label. Any words work: `'from £300'`, `'ask'` |
| `big` | A number or date, for the first room and the notes on the wall |
| `more` | Small facts, as pairs of label and value |
| `link`, `linkText` | A button |
| `video` | For the cinema: `'videos/film.mp4'`. It plays silently on the big screen, and the card beside it has a player with sound |

The post room is different: it has `email`, `phone`, `hours`, `address`, `map`, `photo` and `links`. The letter opens in the visitor's own email app, so there's no server to set up.

You can send people straight to a room or a thing: `yoursite.com/#the-shop`, or `yoursite.com/#the-shop/yard-mug`.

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
| `examples/` | The same site for four other kinds of business |
| `photos/` | Your photos |
| `rooms/` | The eight rooms: their shapes, and how light falls in them |
| `yard/` | The courtyard, the same way |
| `rooms.js` | Everything inside the rooms |
| `yard.js` | The sun, shadows, leaves, doors and turning |
| `visit.js` | Words, keys, the list, the letter and the page of everything |
| `style.css` | Type, colours and layout |
| `lib/`, `fonts/` | three.js and the typefaces, with their licences |

## Licence

[MIT](LICENSE), including the courtyard and the rooms. The example photos are not part of it: see [PHOTOS.md](PHOTOS.md). Use it for yourself or for clients, and change anything. The small "Design by Daniel Obeng" link on the page of everything is optional: set `credit: false` in `content.js` to remove it. three.js is MIT licensed. Caprasimo and Familjen Grotesk use the SIL Open Font License.

Designed and made by [Daniel Obeng](https://danielobeng.dev).
