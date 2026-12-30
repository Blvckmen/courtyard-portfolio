/* An example for restaurants, cafés and bars. Made up. To use it, copy this file over content.js. */
window.PORTFOLIO = {
  title: 'Sit anywhere', name: 'Second Helping', job: 'Lunch, supper and late soup', intro: 'Turn round and pick a door. The kitchen\u2019s open.', accent: '#C2571A', firstNumber: 1,
  rooms: [
    { kind: 'hello', name: 'Front of house', line: 'Thirty chairs and one cook.', items: [
      { title: 'Thirty chairs', photos: ['photos/table.jpg'], text: ['We cook what came in this morning. When it\u2019s gone, we wipe the board and make soup.'] },
      { big: '30', title: 'chairs', text: ['No two match. The red one wobbles.'] }, { big: '6', title: 'dishes a day', text: ['Written on the board at eleven.'] }, { big: '0', title: 'televisions', text: ['There\u2019s a window.'] }] },
    { kind: 'shop', name: 'The menu', line: 'Today, while it lasts.', items: [
      { title: 'Pancakes', price: '\u00a37', photos: ['photos/pancakes.jpg'], text: ['Buttermilk, with whatever fruit is best. Until noon.'], more: [['Contains', 'Milk, egg, wheat']] },
      { title: 'Bean stew', price: '\u00a39', photos: ['photos/beans.jpg'], text: ['Slow beans, smoked paprika, a lot of parsley.'], more: [['Contains', 'Celery'], ['Suits', 'Vegans']] },
      { title: 'Late soup', price: '\u00a36', text: ['After ten. Never the same twice.'], more: [['Contains', 'Ask us on the night']] },
      { title: 'Apricot tart', price: '\u00a36', photos: ['photos/apricots.jpg'], text: ['Thin, dark at the edges, served warm.'], more: [['Contains', 'Wheat, milk, almond']] },
      { title: 'Berry pudding', price: '\u00a35', photos: ['photos/pudding.jpg'], text: ['Chia, berries, mint. Pretends to be breakfast.'], more: [['Suits', 'Vegans']] },
      { title: 'Bread and butter', price: '\u00a33', text: ['Our bread. Someone else\u2019s cow.'], more: [['Contains', 'Wheat, milk']] }] },
    { kind: 'gallery', name: 'The plates', line: 'What it looks like when it lands.', items: [
      { title: 'Saturday, ten o\u2019clock', photos: ['photos/pancakes.jpg'], text: ['The first plate of the day always goes to the window table.'] }, { title: 'August', photos: ['photos/apricots.jpg'], text: ['Forty kilos, one crate at a time.'] }, { title: 'The one people photograph', photos: ['photos/pudding.jpg'] }, { title: 'Before the beans', photos: ['photos/beans.jpg'], text: ['Sorted by hand, with the radio on.'] }, { title: 'After service', photos: ['photos/candles.jpg'] }, { title: 'Flowers on Friday', photos: ['photos/flowers.jpg'] }] },
    { kind: 'workshop', name: 'The kitchen', line: 'How a day goes.', items: [
      { big: '7am', title: 'Market', sub: 'We buy, then decide.' }, { big: '9am', title: 'Bread', sub: 'Forty loaves.' }, { big: '11am', title: 'The board', sub: 'Six dishes, in chalk.' }, { big: '10pm', title: 'Soup', sub: 'Whatever\u2019s left, made good.' },
      { title: 'Allergies', text: ['Tell us and we\u2019ll cook round them. Every dish lists what\u2019s in it, and the cook will come out if you\u2019d like to ask.'] }, { title: 'Big tables', text: ['Up to fourteen, if you ring first.'] }] },
    { kind: 'library', name: 'Recipes', line: 'Take one home.', items: [
      { title: 'Beans, slowly', text: ['Soak them overnight. Cook them on the lowest heat you have with half an onion, two bay leaves and more oil than feels right. Salt at the end.'] }, { title: 'Pancakes for four', text: ['Two eggs, 250 g flour, 300 ml buttermilk, a spoon of sugar, a spoon of baking powder. Mix less than you want to.'] }, { title: 'What to do with old bread', text: ['Fry it, soup it, crumb it or pudding it. In that order.'] }, { title: 'A good dressing', text: ['Three oil, one lemon, half a spoon of mustard, a pinch of salt. Shake it in a jar.'] }] },
    { kind: 'table', name: 'The team', line: 'Who\u2019s in tonight.', items: [
      { title: 'Rosa Quill', sub: 'Cooks', text: ['Learnt from two grandmothers who didn\u2019t agree.'] }, { title: 'Femi Lark', sub: 'Bread', text: ['Asleep by eight.'] }, { title: 'Nell Amoah', sub: 'Your table', text: ['Remembers what you had last time.'] }, { title: 'Sunday lunch', sub: 'Everyone', photos: ['photos/apricots.jpg'], text: ['One long table, one big pot, one price. Children eat free.'] }] },
    { kind: 'post', name: 'Book a table', line: 'Ring, write or just turn up.', email: 'table@example.com', phone: '+44 20 7946 0102', hours: { Tue: '09:00-22:30', Wed: '09:00-22:30', Thu: '09:00-22:30', Fri: '09:00-23:30', Sat: '09:00-23:30', Sun: '10:00-16:00' }, address: ['Second Helping', '3 Clay Lane', 'Your town'], map: 'https://www.openstreetmap.org', links: [{ title: 'Instagram', link: 'https://example.com' }, { title: 'Gift cards', link: 'https://example.com' }] }
  ], credit: true
};
