/* A short, blank portfolio to fill in. Copy this file over content.js, then change everything in quotes. */
window.PORTFOLIO = {
  title: "Hello",
  name: "Your name",
  job: "What you do",
  intro: "Turn round. There’s a room behind every door.",
  accent: "#A8432A",

  rooms: [
    {
      kind: "radio",
      name: "About me",
      line: "Who I am.",
      items: [
        { big: "2020", title: "Where it started", sub: "In a few words.", text: ["A little more about you."] },
        { big: "Now", title: "What you’re doing", sub: "In a few words." },
        { big: "Friend", title: "“Something they really said.”", sub: "Their name, and who they are" },
      ],
    },
    {
      kind: "tree",
      name: "The work",
      line: "Things I’ve made.",
      items: [
        { title: "First project", sub: "What it was", text: ["Who it was for, and what you did."] },
        { title: "Second project", sub: "What it was", text: ["Who it was for, and what you did."] },
        { title: "Third project", sub: "What it was", text: ["Who it was for, and what you did."] },
      ],
    },
    {
      kind: "plates",
      name: "Hire me",
      line: "What I do, and what it costs.",
      items: [
        { title: "First service", price: "£000", text: ["What people get."] },
        { title: "Second service", price: "£000", text: ["What people get."] },
      ],
    },
    {
      kind: "desk",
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
