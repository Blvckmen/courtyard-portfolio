/* An example for a developer. Made up. To use it, copy this file over content.js. */
window.PORTFOLIO = {
  title: "It works here", name: "Suri Penhale", job: "Websites, apps and the bits behind", intro: "Turn round. Every door opens, and I’ve tested them.", accent: "#3E6B48", firstNumber: 1,
  rooms: [
    { kind: "gallery", name: "Projects", line: "All of these are running right now.", items: [
      { title: "Tide", sub: "App for sea swimmers", photos: ["photos/lodge.jpg"], text: ["Tells you when the water’s high, how cold it is, and who else is going.", "It works with no signal, because beaches don’t have any."], more: [["My part", "Everything"], ["Built with", "React Native, SQLite"]], link: "https://example.com", linkText: "Open the app" },
      { title: "Shelfie", sub: "Library for a village hall", photos: ["photos/pages.jpg"], text: ["Point your phone at a spine and the book’s yours for three weeks."], more: [["My part", "Design, code"], ["Built with", "Next.js, Postgres"]], link: "https://example.com", linkText: "See the code" },
      { title: "Quiet Queue", sub: "Bookings for a barber", photos: ["photos/shelf.jpg"], text: ["Your turn arrives as a text. The bench is for people who like the bench."], more: [["Built with", "Node, Redis"]] },
      { title: "Halfpenny", sub: "Splitting bills", text: ["It rounds in favour of whoever cooked."], more: [["Built with", "Svelte"]] },
      { title: "Lunchbox", sub: "Menus for a school", photos: ["photos/apricots.jpg"], text: ["Parents see the allergens first. Children see the pudding first."], more: [["Built with", "Astro"]] }] },
    { kind: "workshop", name: "How I build", line: "Four habits, and some drawers of old code.", items: [
      { title: "Smallest thing first", sub: "Working by Friday." }, { title: "Write the test", sub: "Then the code that passes it." }, { title: "Make it fast enough", sub: "On a cheap phone, on a train." }, { title: "Leave notes", sub: "For whoever comes next. Often it’s me." },
      { title: "First website", sub: "2012", text: ["It had a visitor counter. The visitor was my mum."] }, { title: "Chess, losing", sub: "2019", text: ["An opponent that lets you win and hides it well."] }, { title: "Weekend games", sub: "Eleven", text: ["Two are finished. One of those is fun."] }, { title: "Small tools", sub: "Open source", text: ["Three little packages that each do one thing."], link: "https://example.com", linkText: "Look at the code" }] },
    { kind: "library", name: "Notes", line: "Things I had to look up twice.", items: [
      { title: "The bug that only happened on Tuesdays", text: ["The backup ran on Tuesdays. It locked one table for nine minutes. Somebody always tried to pay in those nine minutes."] }, { title: "You may not need an app", text: ["If people will use it twice a year, build a page and make it good."] }, { title: "Reading old code", text: ["Assume the person was clever, tired and in a hurry. You’ll find the reason faster."] }, { title: "Forms people finish", text: ["Ask for less. Say why. Keep what they typed when something goes wrong."] }] },
    { kind: "shop", name: "Hire me", line: "Three ways to work together.", items: [
      { title: "A small site", price: "from £1,500", text: ["Up to five pages, live in three weeks."] }, { title: "A week of building", price: "£2,400", text: ["Five days on your list, starting with the one that hurts."] }, { title: "Look at my code", price: "£280", text: ["Half a day reading, then a call about what I’d fix first."] }] },
    { kind: "hello", name: "About me", line: "Hello from the other side of the screen.", items: [
      { title: "I build things and then I look after them", photos: ["photos/window.jpg"], text: ["I’m Suri. I’ve built software for a hospital, a harbour and a man who sells hats."] }, { big: "14", title: "sites still up" }, { big: "6", title: "years" }, { big: "1", title: "broken kettle" }, { big: "2020", title: "First job", sub: "Fixing forms." }, { big: "Now", title: "Freelance", sub: "Two days a week free." }] },
    { kind: "post", name: "Say hello", line: "Email is best. I answer it.", email: "suri@example.com", links: [{ title: "GitHub", link: "https://example.com" }, { title: "LinkedIn", link: "https://example.com" }] },
  ], credit: true,
};
