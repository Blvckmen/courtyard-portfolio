/* An example for schools, courses, clubs and charities. Made up. To use it, copy this file over content.js. */
window.PORTFOLIO = {
  title: 'Never too late', name: 'The Evening School', job: 'Classes after work', intro: 'The lights are on. Turn round and pick a door.', accent: '#7A3B6B', firstNumber: 1,
  rooms: [
    { kind: 'hello', name: 'The hall', line: 'What this place is.', items: [
      { title: 'School, but you chose it', photos: ['photos/pages.jpg'], text: ['Classes from seven to nine, for people who’ve already had a day. No exams unless you ask for one.'] }, { big: '14', title: 'classes a week' }, { big: '8', title: 'people in each' }, { big: '£0', title: 'if you can’t pay', text: ['One place in every class is free. Tell the office, and nobody else will know.'] }] },
    { kind: 'shop', name: 'Classes', line: 'This term, ten weeks each.', items: [
      { title: 'Bread', price: '£90', photos: ['photos/pancakes.jpg'], text: ['Tuesdays. Take home what you make, if it survives the bus.'] }, { title: 'Reading group', price: '£20', photos: ['photos/pages.jpg'], text: ['Mondays. One book, no homework if you don’t want it.'] }, { title: 'Framing', price: '£110', photos: ['photos/frames.jpg'], text: ['Thursdays. Bring a picture you like.'] }, { title: 'First programs', price: '£70', text: ['Wednesdays. For people who think they can’t.'] }, { title: 'Bookkeeping', price: '£80', text: ['Mondays. For anyone with a shoebox.'] }, { title: 'Another language', price: '£70', text: ['Every evening. Eleven to choose from.'] }] },
    { kind: 'gallery', name: 'What people made', line: 'All by beginners.', items: [
      { title: 'Every colour we had', sub: 'Framing, week ten', photos: ['photos/frames.jpg'] }, { title: 'Still life with jar', sub: 'Photography, week three', photos: ['photos/table.jpg'] }, { title: 'Last class of term', photos: ['photos/candles.jpg'] }, { title: 'Harvest supper', photos: ['photos/apricots.jpg'] }] },
    { kind: 'cinema', name: 'A look inside', line: 'One evening, five rooms.', items: [
      { title: 'Seven o’clock', photos: ['photos/window.jpg'], text: ['People arrive looking tired. Give it ten minutes.'] }, { title: 'Half past eight', photos: ['photos/beans.jpg'], text: ['The noisy part.'] }, { title: 'Lights out', photos: ['photos/chandelier.jpg'] }] },
    { kind: 'table', name: 'Tutors', line: 'They all have day jobs too.', items: [
      { title: 'Mr Adeyemi', sub: 'Bread' }, { title: 'Hana Brook', sub: 'Framing' }, { title: 'Kit Mensah', sub: 'First programs' }, { title: 'Olga Marsh', sub: 'Bookkeeping' }] },
    { kind: 'post', name: 'The office', line: 'Ask anything. We’ve heard it.', email: 'office@example.com', phone: '+44 20 7946 0105', hours: { Mon: '16:00-21:30', Tue: '16:00-21:30', Wed: '16:00-21:30', Thu: '16:00-21:30' }, address: ['The Evening School', 'Clay Lane', 'Your town'], map: 'https://www.openstreetmap.org', links: [{ title: 'Term dates', link: 'https://example.com' }, { title: 'Volunteer', link: 'https://example.com' }] }
  ], credit: true
};
