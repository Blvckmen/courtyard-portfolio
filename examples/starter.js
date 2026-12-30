/* A short, blank portfolio to fill in. Copy this file over content.js, then change everything in quotes. */
window.PORTFOLIO = {
  title: "Hello",
  name: "Your name",
  job: "What you do",
  intro: "Turn round. There’s a room behind every door.",
  accent: "#A8432A",
  firstNumber: 1,

  rooms: [
    {
      kind: "hello",
      name: "About me",
      line: "Who I am.",
      items: [
        { title: "One sentence about you", text: ["A little more about you."] },
        { big: "10", title: "years at it" },
        { big: "2026", title: "Something that happened", sub: "In a few words." },
      ],
    },
    {
      kind: "gallery",
      name: "The work",
      line: "Things I’ve made.",
      items: [
        { title: "First project", sub: "What it was", text: ["Who it was for, and what you did."] },
        { title: "Second project", sub: "What it was", text: ["Who it was for, and what you did."] },
        { title: "Third project", sub: "What it was", text: ["Who it was for, and what you did."] },
      ],
    },
    {
      kind: "shop",
      name: "Hire me",
      line: "What I do, and what it costs.",
      items: [
        { title: "First service", price: "£000", text: ["What people get."] },
        { title: "Second service", price: "£000", text: ["What people get."] },
      ],
    },
    {
      kind: "post",
      name: "Say hello",
      line: "I’d love to hear from you.",
      email: "you@example.com",
      links: [
        { title: "Instagram", link: "https://example.com" },
      ],
    },
  ],

  credit: true,
};
