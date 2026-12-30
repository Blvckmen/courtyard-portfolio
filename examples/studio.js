/* An example for a studio with several people. Made up. To use it, copy this file over content.js. */
window.PORTFOLIO = {
  title: 'Come in',
  name: 'Open Yard',
  job: 'Software, pictures and good signs',

  intro: 'Turn round. There’s a room behind every door.',
  accent: '#A8432A',
  firstNumber: 101,

  rooms: [
    {
      kind: 'hello', name: 'Reception', line: 'Who we are, and how long we’ve been here.',
      items: [
        { title: 'We make things people use', photos: ['photos/lodge.jpg'], text: ['Open Yard is nine people round one courtyard. Some of us write software, some take photographs, and one of us mostly paints signs.', 'We started by building tools for our own jobs. When other people asked to borrow them, we had a company.'] },
        { big: '9', title: 'people, one kettle', text: ['Everyone you’ll work with is in the building. Go and meet them at the long table.'] },
        { big: '4', title: 'jobs at a time', text: ['Four is as many as we can do well. If we’re full, we say so, and tell you when we won’t be.'] },
        { big: '12', title: 'years in the yard', text: ['We got the keys in 2014. The roof was optional.'] },
        { big: '2014', title: 'One room', sub: 'A borrowed laptop and a shared camera.', text: ['Two of us, photographing weddings at the weekend and writing software in the week. The two jobs started to argue, then to help each other.'] },
        { big: '2018', title: 'First thing we sold', sub: 'A tool we’d made for ourselves.', text: ['It sorted a day’s photographs in an hour. We showed a friend, and she wouldn’t give it back.'] },
        { big: '2022', title: 'The other seven doors', sub: 'We took the whole courtyard.', text: ['The potter next door retired. She left us the wall of pots on condition that we never move it.'] },
        { big: 'Now', title: 'Still small', sub: 'On purpose.', text: ['We’d rather be good at four things than busy with forty.'] }
      ]
    },
    {
      kind: 'gallery', name: 'The work', line: 'Things we made that are out in the world.',
      items: [
        { title: 'Grandmother tongue', sub: 'Language app, live', photos: ['photos/pages.jpg'], text: ['A place to learn a language that has more speakers than textbooks. Lessons, stories and a dictionary, all written by people who grew up with it.', 'Every word waits until a second person has checked it. A wrong word, taught with confidence, is worse than a missing one.'], more: [['We did', 'Design, software, recordings'], ['Took', 'Six months']] },
        { title: 'The last good bit', sub: 'Clip finder, live', text: ['Somebody streams for five hours and the best moment lasts nine seconds. This finds it.', 'It listens for the crowd: when the chat suddenly speeds up, something just happened. It keeps the last few minutes ready, so nothing is lost by the time anyone notices.'], more: [['We did', 'Idea, design, software'], ['Runs on', 'The creator’s own computer']] },
        { title: 'Keepers', sub: 'Photo sorting, in testing', photos: ['photos/frames.jpg'], text: ['A wedding is two thousand photographs and forty keepers. This gets you from one to the other before the tea goes cold.', 'It spots blinks, blurs and near-copies. The last word is always yours.'] },
        { title: 'Nobody double-booked', sub: 'Booking assistant, working model', photos: ['photos/window.jpg'], text: ['It reads an enquiry, checks the diary, works out what’s missing and writes the reply. Then it stops, and waits for a person to press send.', 'It has never once sent an email by itself. That’s the feature.'] },
        { title: 'One blue wall', sub: 'Website for decorators', photos: ['photos/table.jpg'], text: ['Three pages: what they do, what it costs, when they can come. The phone rang the same afternoon.'] },
        { title: 'Eleven flowers', sub: 'Labels for a perfume maker', photos: ['photos/flowers.jpg'], text: ['One label, eleven scents. Only the name changes, so she can add a twelfth without calling us.'] },
        { title: 'Third door on the left', sub: 'Signs for a college', photos: ['photos/escalator.jpg'], text: ['We followed new students for a week and wrote down every time they stopped walking. Then we put a sign there.'] },
        { title: 'Upright', sub: 'Name and mark for a cleaning firm', text: ['A broom that stands up by itself. It’s on the van, the aprons and the biscuits.'] }
      ]
    },
    {
      kind: 'workshop', name: 'The workshop', line: 'How we work, and the drawers where old things live.',
      items: [
        { title: 'Do the job first', sub: 'Before we design it, we spend a day doing it.', text: ['We’ve answered your phones, packed your boxes and stood in your queue. It’s the quickest way to find out what’s really wrong.'] },
        { title: 'Draw it badly', sub: 'Early, on paper, with you in the room.', text: ['A bad drawing gets honest answers. A beautiful one gets polite ones.'] },
        { title: 'A person says yes', sub: 'Machines can suggest. They don’t decide.', text: ['We use automation wherever it saves someone a dull afternoon. Anything that matters still waits for a human to agree.'] },
        { title: 'Say what broke', sub: 'Out loud, the same day.', text: ['Things go wrong. You’ll hear it from us first, with what we’re doing about it.'] },
        { title: 'Bus tickets', sub: '2021', text: ['An app for sharing a journey. It never ran, but every form we’ve made since is better for it.'] },
        { title: 'Business cards', sub: '2015 to now', text: ['We still print our own. Ask for one and you’ll get whatever colour is in the machine.'] },
        { title: 'A bank, once', sub: '2019', text: ['A practice piece. We learnt how frightening the word “declined” is, and wrote eleven kinder ones.'] },
        { title: 'Music player', sub: '2017', text: ['A redesign of the player we all had as teenagers. Nobody asked for it.'] },
        { title: 'Test prints', sub: 'All years', photos: ['photos/shelf.jpg'], text: ['The ones with the wrong blue. Some of them are better.'] },
        { title: 'Lost keys', sub: 'Unsolved', text: ['If one of these is yours, tell the front desk.'] }
      ]
    },
    {
      kind: 'shop', name: 'The shop', line: 'What we do, with the price on the shelf.',
      items: [
        { title: 'One good page', price: '£900', text: ['A single page that says what you do, what it costs and how to reach you. Written, designed and online in two weeks.'] },
        { title: 'Name and mark', price: '£1,400', text: ['A name you can say on the phone and a mark you can draw with a stick.'] },
        { title: 'A day of photographs', price: '£650', photos: ['photos/pancakes.jpg'], text: ['Your place, your people, your work, in the light that’s already there. Around forty finished pictures.'] },
        { title: 'Look at my idea', price: '£120', text: ['An hour with two of us and a big sheet of paper. We’ll tell you if it’s a good idea, and what we’d do first.'] },
        { title: 'Fix the slow bit', price: 'from £300', text: ['There’s one step in your week that takes four times too long. Show us and we’ll quote for removing it.'] },
        { title: 'Software, properly', price: 'ask', text: ['Bigger things start with a small paid week. If either of us doesn’t enjoy it, we stop there and you keep everything.'] },
        { title: 'Yard mug', price: '£14', text: ['Made next door. No two handles are the same, which we’re told is a feature.'] },
        { title: 'Poster, A2', price: '£24', photos: ['photos/frames.jpg'], text: ['Printed here, on the noisy machine.'] },
        { title: 'Square notebook', price: '£9', text: ['Paper you can draw badly on.'] }
      ]
    },
    {
      kind: 'cinema', name: 'The cinema', line: 'Short films about long jobs.',
      items: [
        { title: 'Nine seconds out of five hours', photos: ['photos/chandelier.jpg'], text: ['How the clip finder decides that something just happened. With real mistakes, left in.'], more: [['Length', '4 minutes']] },
        { title: 'A word gets checked', photos: ['photos/window.jpg'], text: ['One word, three aunties, two dialects and a kettle. This is what “reviewed” means.'], more: [['Length', '6 minutes']] },
        { title: 'Two thousand to forty', photos: ['photos/candles.jpg'], text: ['A whole wedding, sorted in front of you, in real time.'], more: [['Length', '11 minutes']] },
        { title: 'The week it all fell over', photos: ['photos/parlour.jpg'], text: ['We ran out of database on a Tuesday. This is the film we made so that we’d never do it again.'], more: [['Length', '3 minutes']] }
      ]
    },
    {
      kind: 'library', name: 'The library', line: 'Things we’ve written down so we don’t forget them.',
      items: [
        { title: 'Record first, decide afterwards', sub: 'On catching moments', text: ['By the time anyone claps, the moment has gone. If you start recording when something happens, you will always miss it.', 'So keep the last few minutes, all the time, and throw most of it away. It feels wasteful. It’s the only way to have the thing you wanted.', 'We now do this with ideas as well.'] },
        { title: 'The script that wiped the edits', sub: 'On being careful', text: ['We had a script for filling an empty website. One evening somebody ran it on a full one.', 'It did exactly what it was told, and a week of corrections disappeared.', 'Now our scripts can only add what’s missing. To change something, you use a different tool, which shows you what it’s about to do and keeps a copy of what was there.'] },
        { title: 'Three people per sentence', sub: 'On getting it right', text: ['One person writes it. A second checks it. A third lets it out of the door. They’re never the same person.', 'It’s slow. We’d rather be slow than teach ten thousand people the wrong word for “thank you”.'] },
        { title: 'Fifteen rows, not thirty thousand', sub: 'On finding the leak', text: ['The site kept stopping at midnight. We blamed the visitors, then the host, then the weather.', 'It was one small check, running quietly in the corner, reading every record we had to find the fifteen that had changed.', 'It’s always something small in the corner.'] },
        { title: 'How to write a sign', photos: ['photos/pen.jpg'], sub: 'On fewer words', text: ['Write it. Halve it. Stand where the reader will stand. Halve it again.'] },
        { title: 'Questions before you hire anyone', sub: 'Including us', text: ['What have you made that’s still running? Who answers when it breaks? What will I be able to change by myself? What did the last job cost in the end?'] },
        { title: 'What a small job costs', sub: 'With real sums', text: ['We’ve put our own prices on the shelves in the shop. This is how we worked them out: days, times people, plus one day for the thing nobody mentioned.'] },
        { title: 'Tools for the people who make', sub: 'On why we started', text: ['Everything good we’ve built began as a complaint. If you do the job yourself, you never run out of them.'] },
        { title: 'Things we say no to', sub: 'A short list', text: ['Work we’d be embarrassed to show you. Deadlines that need somebody to miss a bedtime. Anything that only works if people don’t read the small print.'] },
        { title: 'Other people’s photographs', sub: 'On looking after things', text: ['A picture of your wedding is yours. We keep it as long as the job lasts, on machines we can point at, and then we delete it and tell you we have.'] },
        { title: 'When to use a robot', sub: 'And when not to', text: ['Use one for anything you do every day, in the same way, while thinking about lunch.', 'Don’t use one to say sorry.'] },
        { title: 'The last ten per cent', sub: 'On finishing', text: ['The first ninety takes a month and gets all the praise. The last ten takes another month, and it’s the part people actually touch.'] }
      ]
    },
    {
      kind: 'table', name: 'The long table', line: 'Lunch is at one. Pull up a chair.',
      items: [
        { title: 'Esi Marlow', sub: 'Runs the yard', text: ['Knows where everything is. Says no more kindly than anyone we’ve met.'] },
        { title: 'Tomasz Reed', sub: 'Software', text: ['Writes the parts you never see. Has a list of things that will break, and in what order.'] },
        { title: 'Abena Holt', sub: 'Photographs', text: ['Started the picture side. Will move your lamp.'] },
        { title: 'Joss Amadi', sub: 'Signs and lettering', text: ['Painted the one outside. Did it freehand, on a Sunday, for a bet.'] },
        { title: 'Wen Okafor', sub: 'Design', text: ['Halves things.'] },
        { title: 'Lucia Penn', sub: 'Words', text: ['Edits the website, the invoices and occasionally the conversation.'] },
        { title: 'Kofi Barnes', sub: 'Automation', text: ['Makes robots that ask permission.'] },
        { title: 'You', sub: 'There’s a seat free', text: ['We take one or two people a year, and we don’t mind what you did before. Write and tell us what you’d fix first.'] },
        { title: 'Friday lunch', photos: ['photos/apricots.jpg'], text: ['Clients, neighbours and whoever is passing. If you’re nearby on a Friday, you’re invited.'] }
      ]
    },
    {
      kind: 'post', name: 'The post room', line: 'Write, ring or knock.',
      email: 'hello@example.com',
      phone: '+44 20 7946 0101',
      hours: { Mon: '09:00-17:30', Tue: '09:00-17:30', Wed: '09:00-17:30', Thu: '09:00-17:30', Fri: '09:00-15:00' },
      address: ['Open Yard', '8 Clay Lane', 'Your town'], map: 'https://www.openstreetmap.org', photo: 'photos/lodge.jpg',
      links: [{ title: 'Instagram', link: 'https://example.com' }, { title: 'LinkedIn', link: 'https://example.com' }, { title: 'Newsletter', link: 'https://example.com', text: ['One letter a month. It’s mostly about mistakes.'] }]
    }
  ],
  credit: true
};
