# Courtyard: a guide for AI assistants

This is a portfolio website for designers, small studios and most other small businesses. It's plain HTML, CSS and JavaScript, with nothing to install or build. This guide describes the project. The person you're helping decides what happens to it.

## What to change

| File | Change |
| --- | --- |
| `content.js` | All the words, colours and lists. Nearly everything happens here |
| `photos/` | Their pictures |
| `index.html` | Only the marked lines at the top: the title, the description and the picture for shared links |

Leave the other files alone unless they ask for something `content.js` can't do.

## Three jobs

1. **Review.** Look at what they have and say what fits. Change nothing.
2. **Fill in.** Ask for what's missing, write `content.js`, then run the checker.
3. **Match their colours.** Change the colours in `content.js`, then look at the words on top of them and make sure they're easy to read.

## What to ask for

- Name, what they do, and one sentence about it
- Which rooms they want. The five round ones (`tree`, `radio`, `water`, `plates`, `desk`) suit most people. Eight at most
- For each room, the things in it: title, a sentence and a picture
- Email, and opening hours or an address if they have them

Ask a few questions at a time. If they have a CV, an old site or a folder of work, offer to start from that.

## Rules

- Use only facts they gave you. Leave something out if it's missing. Never invent a client, number, quote, award or date.
- Ama Verrell, her work and her clients are made up. Replace every word of it, and every sample picture.
- Describe each picture in `alt`, for people who can't see it. Look at the picture first. If you can't, ask.
- Keep the quotes and commas. If the words contain ' then use "double quotes".
- File names are case-sensitive on a live site: `Photo.JPG` and `photo.jpg` are different files.
- There are eight doors, and each room's name is painted on its own. Keep names short. Doors nobody uses stay shut. Extra rooms only appear on the page of everything.
- Each `kind` of room holds a set number of things. README.md, "The rooms", has the list.
- The `examples/` folder has finished content for other trades. Start from the nearest one.

It doesn't suit one short list of work. A single room of pictures is better in a smaller template.

## Every setting

README.md has every setting: see "The rooms" and "What goes in a room". Read it before you write a room, and never guess a word.

## Before you say it's finished

1. Run `node check.js`. A misspelt word, a missing picture and leftover sample text all show up. Fix each one and run it again. Without Node, open the site on the computer and read the yellow box.
2. Look at it: run `python -m http.server` in this folder and open `http://localhost:8000`. Try a phone-sized window too.
3. In `index.html`, the title, description and picture for shared links are theirs. `images/preview.jpg` is a picture of their site.
4. Press every link and the email button.
5. Tell them what is still sample text, and what you couldn't check.

## Ask first

- Before you install anything, or put the site online.
- Never ask for passwords or access keys, and never save them in these files.
