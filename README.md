# Courtyard: a 3D portfolio for hotels, interiors, architects and travel

A free portfolio website set in a sunlit clay courtyard. You stand in the middle and turn round. Every numbered door is a project. When you face one it opens a little, and when you go in, you walk through it and the photo becomes the page.

![Come in, painted in white on a clay wall under a tree](images/preview.jpg)

![A round clay hut with a thatched roof and a wooden door numbered 102](images/preview-door.jpg)

![Doors standing open onto a bright blue room](images/preview-open.jpg)

- **Turn, don't scroll.** Drag, swipe, scroll, use the arrow keys, or tap a number. The courtyard goes all the way round.
- **Doors that open.** The photo behind each one shifts as you move, like a real room.
- **Real light.** Leaf shadows move in the wind, doors cast shadows as they swing, and the soft light on the clay was worked out in advance with the same method films use.
- **Your title, painted on the wall**, and your own numbers on the doors.
- **A page for every project**, with your words and as many photos as you like, and its own link to share.
- **One file to edit.** Everything is in `content.js`. You don't need to know any 3D.
- **Everyone can use it.** It works on phones and with a keyboard, and respects reduced motion. Every project is also on an ordinary page, which people without 3D see straight away.
- **No build step, no tracking**, and nothing loaded from other sites.

Efua Linden, the designer in the example, and her projects are made up. The photographs are real, free to use, and credited in [PHOTOS.md](PHOTOS.md).

## Make it yours

1. Click **Use this template** on GitHub, or download the ZIP.
2. Put your photos in the `photos` folder. About 1,900 pixels on the long side is plenty.
3. Open `content.js` in any text editor and change the words. It has notes beside each part.
4. Change the four marked lines at the top of `index.html`. Search engines and shared links read those.
5. Delete the example photos and `PHOTOS.md`.

## Add a project

```js
{
  title: 'Garden room', place: 'Guesthouse, Accra', year: '2026',
  text: ['One paragraph.', 'Another paragraph.'],
  photos: [
    { file: 'photos/garden.jpg', alt: 'A daybed under a wide window' },
    { file: 'photos/garden-2.jpg', alt: 'The same room at night' }
  ]
},
```

The first 8 projects get a door each. With fewer, the other doors stay shut and the turn skips them. With more, the rest appear on the page of all the work.

| Part | What it does |
| --- | --- |
| `title`, `place`, `year` | Shown when you face the door, and on the project's page |
| `text` | One or more paragraphs |
| `photos` | The first one is behind the door. Each can have `alt`, a description for people who can't see it, and `credit`, if someone else took it |
| `number` | Something else to paint on the tag, such as `'12b'` |
| `link_url`, `link_text` | A link to the finished place |
| `firstNumber` (at the top) | The number on the first door |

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
| `content.js` | Your words and projects |
| `photos/` | Your photos |
| `yard/` | The courtyard: its shape, and how soft light falls in it |
| `yard.js` | The sun, shadows, leaves, doors and turning |
| `visit.js` | Words, door numbers, keys and the project pages |
| `style.css` | Type, colours and layout |
| `lib/`, `fonts/` | three.js and the typefaces, with their licences |

## Licence

[MIT](LICENSE), including the courtyard itself. The example photos are not part of it: see [PHOTOS.md](PHOTOS.md). Use it for yourself or for clients, and change anything. The small "Design by Daniel Obeng" link on the page of all the work is optional: set `credit: false` in `content.js` to remove it. three.js is MIT licensed. Caprasimo and Familjen Grotesk use the SIL Open Font License.

Designed and made by [Daniel Obeng](https://danielobeng.dev).
