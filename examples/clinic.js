/* An example for clinics, therapists and other practices. Made up. To use it, copy this file over content.js. */
window.PORTFOLIO = {
  title: 'Take your time', name: 'Clay Lane Practice', job: 'Physiotherapy and movement', intro: 'There’s no rush. Turn round and pick a door.', accent: '#3F7A78', firstNumber: 1,
  rooms: [
    { kind: 'hello', name: 'Reception', line: 'What to expect when you come in.', items: [
      { title: 'You talk first', photos: ['photos/flowers.jpg'], text: ['Your first visit is mostly listening. We’ll ask what hurts, what you’d like to do again, and what you’ve already tried.'] }, { big: '45', title: 'minutes, not ten' }, { big: '3', title: 'treatment rooms' }, { big: '0', title: 'steps at the door', text: ['Level entrance, wide doors and a toilet you can turn round in.'] },
      { title: 'Bring', sub: 'A list of your medicines and any letters.' }, { title: 'Wear', sub: 'Something you can move in.' }, { title: 'Parking', sub: 'Two spaces outside, for people who need them.' }, { title: 'With someone?', sub: 'They’re welcome in the room.' }] },
    { kind: 'shop', name: 'Appointments', line: 'How long, and how much.', items: [
      { title: 'First visit', price: '£65', text: ['Forty-five minutes. You leave with a plan in writing.'] }, { title: 'Follow-up', price: '£45', text: ['Thirty minutes.'] }, { title: 'Home visit', price: '£85', text: ['Within five miles.'] }, { title: 'Small class', price: '£12', text: ['Six people, once a week, at your own speed.'] }, { title: 'Phone call', price: 'free', text: ['Ten minutes, to find out if we’re the right place. If we aren’t, we’ll say who is.'] }] },
    { kind: 'library', name: 'Questions', line: 'The ones people save for the door.', items: [
      { title: 'Do I need a referral?', text: ['No. You can book directly. If you’re claiming on insurance, check with your insurer first.'] }, { title: 'Will it hurt?', text: ['Tell us if it does, and we’ll stop. You’re in charge of the session.'] }, { title: 'How many visits?', text: ['It depends, and we’ll be honest after the first one. We don’t sell packages.'] }, { title: 'What if it’s urgent?', text: ['We aren’t an emergency service. If you’re worried now, call your local emergency number or your doctor.'] }] },
    { kind: 'table', name: 'The team', line: 'Everyone here is registered. Ask to see it.', items: [
      { title: 'Ines Farrow', sub: 'Physiotherapist', text: ['Backs, knees and people who sit too much.'] }, { title: 'Dayo Birch', sub: 'Physiotherapist', text: ['Sports, and going back to them.'] }, { title: 'Mei Calder', sub: 'Classes' }, { title: 'Pat Enright', sub: 'Front desk', text: ['Will find you a time.'] }] },
    { kind: 'post', name: 'Get in touch', line: 'Please don’t send medical details by email. We’ll ask when we call.', email: 'desk@example.com', phone: '+44 20 7946 0104', hours: { Mon: '08:00-19:00', Tue: '08:00-19:00', Wed: '08:00-13:00', Thu: '08:00-19:00', Fri: '08:00-17:00' }, address: ['Clay Lane Practice', '12 Clay Lane', 'Your town'], map: 'https://www.openstreetmap.org', links: [{ title: 'Book online', link: 'https://example.com' }] }
  ], credit: true
};
