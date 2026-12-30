/* An example for a photographer. Made up, but the photographs are by real people, named under each one. To use it, copy this file over content.js. */
window.PORTFOLIO = {
  title: "Hold still", name: "Jonah Vey", job: "Photographs of people and tables", intro: "Turn round. The pictures are behind the doors.", accent: "#2F5D62", firstNumber: 1,
  rooms: [
    { kind: "gallery", name: "Pictures", line: "Eight I’d hang at home.", colour: "#EFEBE1", items: [
      { title: "Two hundred candles", sub: "For a choir", photos: [{ file: "photos/candles.jpg", credit: "Mike Labrum" }], text: ["No lamps. Everyone lit one and stood very still."], room: { line: "One evening, one take.", colour: "#3B322C", pictures: [{ file: "photos/candles.jpg", credit: "Mike Labrum", title: "Two hundred candles" }, { file: "photos/chandelier.jpg", credit: "Camille Brodard", title: "Before anyone arrived" }, { file: "photos/parlour.jpg", credit: "Benjamin Combs", title: "After everyone left" }], notes: [{ title: "The room", sub: "Dark by four, freezing by five." }, { title: "The rule", sub: "Nobody moves for two seconds." }], numbers: [["200", "candles"], ["1", "take"], ["2", "seconds"]] } },
      { title: "Window seat", sub: "Personal", photos: [{ file: "photos/window.jpg", credit: "Freddie Marriage" }], text: ["She’d forgotten I was there. That’s the whole job."] },
      { title: "Down, then left", sub: "Architecture", photos: [{ file: "photos/escalator.jpg", credit: "Erez Attias" }] },
      { title: "The house by the water", sub: "Travel", photos: [{ file: "photos/lodge.jpg", credit: "JCS Chen" }], text: ["Four days of rain for this."] },
      { title: "Blue wall", sub: "Interiors", photos: [{ file: "photos/table.jpg", credit: "Alex" }] },
      { title: "From the garden", sub: "Still life", photos: [{ file: "photos/flowers.jpg", credit: "Leonardo Wong" }] },
      { title: "Late breakfast", sub: "Food", photos: [{ file: "photos/pancakes.jpg", credit: "Ornella Binni" }] },
      { title: "Waiting for seats", sub: "Workshops", photos: [{ file: "photos/frames.jpg", credit: "Jessica Ruscello" }] }] },
    { kind: "cinema", name: "Slides", line: "Whole stories, big.", items: [
      { title: "The chandelier", sub: "Portrait of a repairer", photos: [{ file: "photos/chandelier.jpg", credit: "Camille Brodard" }] },
      { title: "After the guests", sub: "One house, one evening", photos: [{ file: "photos/parlour.jpg", credit: "Benjamin Combs" }] },
      { title: "Lunch", sub: "Twelve kitchens", photos: [{ file: "photos/beans.jpg", credit: "Joshua Newton" }] }] },
    { kind: "shop", name: "Bookings and prints", line: "Prices, so you don’t have to ask.", items: [
      { title: "Portrait, one hour", price: "£180", text: ["You, somewhere you like, and ten finished pictures."] }, { title: "Half a day", price: "£420", text: ["For kitchens, workshops and small teams."] }, { title: "A wedding", price: "from £1,600", text: ["From the socks to the last dance. I bring a second photographer."] },
      { title: "Print: Apricots", price: "£40", photos: [{ file: "photos/apricots.jpg", credit: "Anthony Legrand" }], text: ["A3, on cotton paper."] }, { title: "Print: Candles", price: "£40", photos: [{ file: "photos/candles.jpg", credit: "Mike Labrum" }], text: ["A3, on cotton paper."] }] },
    { kind: "library", name: "Before you book", line: "Questions people ask me.", items: [
      { title: "What should I wear?", text: ["What you’d wear to meet a friend you’ve missed."] }, { title: "I hate being photographed", text: ["Most people do. We’ll walk about for ten minutes first, and I’ll carry the camera like I’ve forgotten it."] }, { title: "When do I get them?", text: ["Five days for portraits, four weeks for weddings, one picture the same night."] }, { title: "Who owns the pictures?", text: ["You can print and share them for as long as you like. I’ll ask before I show yours to anyone."] }] },
    { kind: "hello", name: "About me", line: "Behind the camera, usually.", items: [
      { title: "I like people who say they’re not photogenic", photos: [{ file: "photos/shelf.jpg", credit: "Clark Street Mercantile" }], text: ["I’m Jonah. I photograph people and what they put on tables."] }, { big: "2", title: "lenses" }, { big: "9", title: "years" }, { big: "0", title: "“say cheese”" }, { big: "2017", title: "First wedding", sub: "I cried more than the parents." }, { big: "2022", title: "First book", sub: "Twelve kitchens, twelve lunches." }] },
    { kind: "post", name: "Book a day", line: "Tell me who, where and when.", email: "jonah@example.com", phone: "+44 20 7946 0106", links: [{ title: "Instagram", link: "https://example.com" }] },
  ], credit: true,
};
