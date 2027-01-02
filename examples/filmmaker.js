/* An example for a filmmaker, a videographer or a cinematographer. To use it, copy this file over content.js.
   Adjoa Lind, her films and her clients are made up. The short clips were made for this template from photographs by real people, credited in PHOTOS.md.

   YOUR FILMS
     watch: "https://vimeo.com/123456789",     Paste the link to one film on Vimeo or YouTube. It plays full size when someone presses Watch.
     video: "films/low-tide.mp4",              A film file. It also plays silently on the big screen, and inside its frame on the tree.
   Use both to have a short silent clip in the room and the whole film behind the Watch button.
   Keep each clip under about 10 MB: ten or fifteen seconds at 1280 pixels wide is plenty. Wide and upright films keep their shape. */
window.PORTFOLIO = {
  title: "Quiet, please", name: "Adjoa Lind", job: "Director and cinematographer", intro: "Films for people with something to say, and for people who’d rather not say it.",
  accent: "#B4472B", time: "evening",

  // The button on the first wall. It plays straight away, for people with one minute to spare
  reel: { title: "Showreel 2026", sub: "Fifteen shots in twenty seconds", video: "films/reel.mp4", photo: "photos/torch.jpg", more: [["Directed and shot by", "Adjoa Lind"]] },

  rooms: [
    // ----- Your films, on the big screen. Put the best one first -----------------------------------
    { kind: "water", name: "Screening room", line: "Seven films and a reel. Every one plays twice, once at your feet.", items: [
      { title: "Showreel 2026", sub: "Twenty seconds", video: "films/reel.mp4", photos: ["photos/torch.jpg"], text: ["Everything in the other films, faster."], more: [["Directed and shot by", "Adjoa Lind"]] },
      { title: "Low Tide", sub: "Short film", video: "films/low-tide.mp4", photos: ["photos/rocks.jpg"], text: ["Two people walk to the end of a beach to say one sentence. The tide comes in before they manage it."], more: [["Role", "Director, camera"], ["Length", "9 minutes"], ["Year", "2026"]] },
      { title: "Two Hundred Candles", sub: "Documentary", video: "films/two-hundred-candles.mp4", photos: ["photos/candles.jpg"], text: ["A choir that rehearses in the dark, and the woman who lights the room."], more: [["Role", "Director, camera"], ["Length", "24 minutes"], ["Year", "2025"]] },
      { title: "Last Train", sub: "Music video", video: "films/last-train.mp4", photos: ["photos/garage.jpg"], text: ["Shot between the last train and the first one. We had four hours and one trolley."], more: [["Role", "Camera, grade"], ["Length", "3 minutes"], ["Year", "2025"]] },
      { title: "Cold Water", sub: "Commercial for a swimming club", video: "films/cold-water.mp4", photos: ["photos/swimmer.jpg"], text: ["They asked for something warm. I asked them to get in first."], more: [["Role", "Director, camera"], ["Length", "40 seconds"], ["Year", "2026"]] },
      { title: "The Last House", sub: "Short film", video: "films/the-last-house.mp4", photos: ["photos/cabin.jpg"], text: ["A man goes to check on a neighbour he has never liked."], more: [["Role", "Camera"], ["Length", "14 minutes"], ["Year", "2024"]] },
      { title: "The Long Way Down", sub: "Travel film", video: "films/long-way-down.mp4", photos: ["photos/rainbow.jpg"], text: ["Eleven days on foot, following a river to the place it falls off."], more: [["Role", "Everything"], ["Length", "6 minutes"], ["Year", "2024"]] },
      { title: "Going Up", sub: "Made for phones", video: "films/going-up.mp4", photos: ["photos/tunnel.jpg"], text: ["Upright on purpose. If it’s going to be watched on a phone, it should be shot for one."], more: [["Role", "Director, camera"], ["Length", "15 seconds"], ["Year", "2026"]] },
    ] },

    // ----- How they were made. A picture with a film in it starts to move when you come up to it ----
    { kind: "tree", name: "How we made them", line: "Walk into a picture to see behind it.", items: [
      { title: "Low Tide", sub: "Four mornings, one tide table", video: "films/low-tide.mp4", photos: [{ file: "photos/rocks.jpg", credit: "Kace Rodriguez" }], text: ["The gap in those rocks lines up with the sun for eleven minutes a day. The whole film was planned backwards from that."], more: [["Crew", "Four people"], ["Shot in", "Four mornings"]],
        room: { line: "Eleven good minutes a day.", colour: "#D9DCD6", before: "photos/rocks-flat.jpg", after: "photos/rocks.jpg", compareTitle: "Out of the camera, and after the grade", compareText: ["Slide the line. We kept the sand warm and let everything else go cold, because she’s leaving and he isn’t."],
          pictures: [{ file: "photos/rocks.jpg", credit: "Kace Rodriguez", title: "The gap", text: ["We found it in January and came back in May."] }, { file: "photos/walk.jpg", credit: "Seth Doyle", title: "The long walk", text: ["One take, on a long lens, from so far away that the actors forgot about us."] }, { file: "photos/beach.jpg", credit: "Neil Thomas", title: "The last shot", text: ["Nobody planned the reflection. We just didn’t say “cut”."] }],
          notes: [{ title: "The problem", sub: "The sea doesn’t do retakes.", text: ["Every wide shot had one chance a day, so we rehearsed in the car park with the tide drawn in chalk."] }, { title: "The idea", sub: "Never cut on a line.", text: ["Whenever somebody nearly speaks, the camera stays. The audience finishes the sentence."] }, { title: "The result", sub: "People ring their sisters.", text: ["That’s what they tell me afterwards. I didn’t expect sisters."] }],
          numbers: [["4", "mornings"], ["11", "minutes of light"], ["1", "sentence"]], quote: ["She waited for the light like it was a member of the cast.", "Tomas Reiner, producer"] } },
      { title: "Last Train", sub: "Lit by the building", video: "films/last-train.mp4", photos: [{ file: "photos/garage.jpg", credit: "Patrick Schöpflin" }], text: ["We weren’t allowed to bring lights, so we chose a station that already had good ones."],
        room: { line: "Four hours, no lights of our own.", colour: "#C9B8A2", before: "photos/garage-flat.jpg", after: "photos/garage.jpg", compareTitle: "Out of the camera, and after the grade", compareText: ["The pillars really are that orange. The camera just needed reminding."],
          pictures: [{ file: "photos/garage.jpg", credit: "Patrick Schöpflin", title: "Waiting for the first chorus" }, { file: "photos/escalator.jpg", credit: "Erez Attias", title: "The trolley shot", text: ["Two people pushing, one person praying."] }, { file: "photos/yard.jpg", credit: "Dmitrii Vaccinium", title: "Going home", text: ["The sun came up as we were packing. We unpacked."] }],
          notes: [{ title: "The rule", sub: "Out before the first train.", text: ["Every shot had a number, a time and somebody whose job was to say “next”."] }, { title: "The camera", sub: "Small enough for a rucksack.", text: ["One body and two fast lenses. Nothing that needed a second trip."] }], numbers: [["4", "hours"], ["31", "shots"], ["0", "lights"]] } },
      { title: "The Last House", sub: "One torch, one night", video: "films/the-last-house.mp4", photos: [{ file: "photos/torch.jpg", credit: "Dino Reichmuth" }], text: ["The torch in his hand is the only light in the scene. He was the actor and the lighting department."],
        room: { line: "He lit it himself.", colour: "#BFC4CC", before: "photos/torch-flat.jpg", after: "photos/torch.jpg", compareTitle: "Out of the camera, and after the grade", compareText: ["The purple was in the sky already. We only stopped apologising for it."],
          pictures: [{ file: "photos/torch.jpg", credit: "Dino Reichmuth", title: "The bridge" }, { file: "photos/cabin.jpg", credit: "Todd Diemer", title: "The house", text: ["It’s a real one. The owner lent us the key and a shovel."] }, { file: "photos/lift.jpg", credit: "Geoffrey Arduini", title: "The way up", text: ["This was the crew’s way to work."] }], numbers: [["1", "torch"], ["−14°", "at midnight"], ["6", "spare batteries"]] } },
      { title: "Cold Water", sub: "Everyone got in", video: "films/cold-water.mp4", photos: [{ file: "photos/swimmer.jpg", credit: "Julia Joppien" }], text: ["The drone pilot stayed dry. I didn’t."] },
      { title: "Two Hundred Candles", sub: "No lamps, no second take", video: "films/two-hundred-candles.mp4", photos: [{ file: "photos/candles.jpg", credit: "Mike Labrum" }], text: ["We counted them in and counted them out. The fire officer has a credit."] },
      { title: "The Long Way Down", sub: "Eleven days on foot", video: "films/long-way-down.mp4", photos: [{ file: "photos/falls.jpg", credit: "v2osk" }, { file: "photos/canyon.jpg", credit: "Philippe Wuyts" }], text: ["Everything I used had to fit on my back, including lunch."] },
      { title: "From above", sub: "Drone tests", photos: [{ file: "photos/surfers.jpg", credit: "Seth Doyle" }], text: ["They were waiting for a wave. So was I."] },
      { title: "Places I keep going back to", sub: "Scouting", photos: [{ file: "photos/cove.jpg", credit: "Joseph Barrientos" }], text: ["I have a folder of these. Tell me what you’re making and I’ll tell you where."] },
    ] },

    { kind: "radio", name: "About me", line: "Usually behind the camera. Press a button.", items: [
      { big: "2017", title: "Runner", sub: "Tea, tape and parking.", photos: [{ file: "photos/window.jpg", credit: "Freddie Marriage" }], text: ["I’m Adjoa. I direct small films and shoot other people’s bigger ones. I started on a borrowed phone, filming my uncle mending radios.", "The best way to learn a set is to be sent across it forty times a day."] },
      { big: "2020", title: "Camera assistant", sub: "Two years of pulling focus.", text: ["If you did it well, nobody noticed. I liked that."] }, { big: "2022", title: "First film", sub: "Nine minutes, eleven screenings.", text: ["Made with friends, paid for with weddings."] }, { big: "Now", title: "Booking for spring", sub: "One long job, or a few short ones.", text: ["Send me the idea, even if it’s one line. One line is often the best version."] },
      { big: "Tomas", title: "“She waited for the light.”", sub: "Tomas Reiner, producer", text: ["“Like it was a member of the cast. Then she finished early.”"] }, { big: "Ines", title: "“She asks me first.”", sub: "Ines Okafor, sound", text: ["“The only director I know who asks me before she chooses the room.”"] }, { big: "Marta", title: "“Her rushes are labelled.”", sub: "Marta Vig, editor", text: ["“I nearly cried.”"] },
    ] },

    { kind: "plates", name: "Hire me", line: "Day rates, and what comes with them.", items: [
      { title: "A day of filming", price: "£650", text: ["Me, a camera, sound and three small lights. Up to ten hours, with lunch."] }, { title: "A film for your business", price: "from £2,400", text: ["Two minutes. One day of filming, an edit, music with the right licence, and subtitles."] }, { title: "A music video", price: "from £3,000", text: ["We talk about the song first and the camera last."] },
      { title: "Upright films, a set of six", price: "£1,100", photos: [{ file: "photos/tunnel.jpg", credit: "David East" }], text: ["Shot in one day for phones, with captions. Enough for six weeks."] }, 
      { title: "Colour grade", price: "£320 a day", photos: [{ file: "photos/swimmer-flat.jpg", credit: "Julia Joppien" }], text: ["Send me the flat pictures. You’ll get back the ones you remember."] }, { title: "An hour on your script", price: "£70", text: ["I’ll tell you which scenes are expensive, and which ones only look it."] },
    ] },

    { kind: "library", name: "Before we film", line: "Questions people ask me.", items: [
      { title: "What does a film cost?", text: ["Mostly days. Count the days of filming, double it for the edit, and add one for the weather."] }, { title: "How long does it take?", text: ["Three weeks for a short one. If you need it by Friday, tell me on Monday."] }, { title: "Who owns it?", text: ["You do, once it’s paid for. I’d like to show it here, and I’ll ask first."] }, { title: "I hate being on camera", text: ["Good. Do your job, and I’ll film that. We’ll talk afterwards, when you’ve forgotten I’m there."] }, { title: "What should we wear?", text: ["What you’d wear anyway. No thin stripes, because cameras argue with them."] }, { title: "Can we use this song?", text: ["Only with a licence. I’ll find you one you’re allowed to use, and you’ll like it more by the third listen."] }, { title: "What if it rains?", text: ["Then it’s a film with rain in it. If it can’t be, we agree a second date before we start."] },
    ] },

    // ----- Contact.  ask  is the hint in the empty letter -----------------------------------------------
    { kind: "desk", name: "Say hello", line: "One line is enough to start.", email: "adjoa@example.com", phone: "+44 20 7946 0117", ask: "What are you filming, when, and where?", hours: { Mon: "10:00-18:00", Tue: "10:00-18:00", Wed: "10:00-18:00", Thu: "10:00-18:00", Fri: "10:00-16:00" }, address: ["Adjoa Lind", "Unit 4, Tin Lane", "Your town"], map: "https://www.openstreetmap.org", photo: "photos/parlour.jpg",
      links: [{ title: "Vimeo", link: "https://example.com", text: ["Every film, full length."] }, { title: "Instagram", link: "https://example.com", text: ["Stills, and what we had for lunch."] }, { title: "LinkedIn", link: "https://example.com" }] },
  ],
  credit: true,
};
