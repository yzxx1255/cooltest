import { POSTS } from './posts.js';

const TOPICS = ['Cuba', 'Iran', 'Sudan', 'Ukraine', 'Gaza', 'Myanmar', 'Others'];
const $ = id => document.getElementById(id);
const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

function make(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;   // textContent keeps posts from injecting code
  if (className) el.className = className;
  return el;
}

['Home', ...TOPICS].forEach(name => {
  const link = make('a', name);
  link.href = name === 'Home' ? '#/' : '#/topic/' + encodeURIComponent(name);
  $('tabs').append(link);
});

function render() {
  const [, kind, raw] = location.hash.split('/');
  const value = raw && decodeURIComponent(raw);
  document.querySelectorAll('nav a').forEach(a =>
    a.classList.toggle('on', a.hash === (kind === 'topic' ? '#/topic/' + raw : '#/')));
  const list = posts.filter(p =>
    kind === 'post' ? p.id === value : kind === 'topic' ? p.topic === value : true);
  $('feed').textContent = '';
  if (!list.length) $('feed').append(make('p', 'No stories here yet.'));

  for (const p of list) {
    const full = kind === 'post';
    const card = make('article', '', full ? 'full' : 'card');
    if (p.image) {
      const img = make('img');
      img.src = p.image;
      img.alt = '';
      card.append(img);
    }
    const heading = make('h3');
    const link = make('a', p.title);
    link.href = '#/post/' + p.id;
    heading.append(link);
    const date = new Date(p.date + 'T00:00').toLocaleDateString();
    card.append(heading, make('div', `${p.topic}, ${date}`, 'meta'));
    const paragraphs = p.body.split(/\n\s*\n/);
    if (full) paragraphs.forEach(t => card.append(make('p', t)));
    else card.append(make('p', p.body.slice(0, 160) + (p.body.length > 160 ? '...' : '')));
    $('feed').append(card);
  }
}
addEventListener('hashchange', render);
render();
