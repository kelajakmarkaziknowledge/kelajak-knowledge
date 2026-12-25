const $ = id => document.getElementById(id);
const symbols = ['⌘','♧','▤','◇','◉'];
const cards = $('directionCards');

directions.forEach((name, i) => {
  const button = document.createElement('button');
  button.className = 'direction';
  button.type = 'button';
  const symbol = document.createElement('span');
  symbol.className = 'symbol';
  symbol.textContent = symbols[i] || '✳';
  const title = document.createElement('strong');
  title.textContent = name;
  const mini = document.createElement('span');
  mini.className = 'mini';
  mini.textContent = 'KELAJAK MARKAZLARI';
  button.append(symbol, title, mini);
  button.addEventListener('click', () => {
    if (i === 0) {
      $('emptyDirection').hidden = true;
      $('schools').scrollIntoView({behavior:'smooth'});
    } else {
      $('emptyDirection').hidden = false;
      $('emptyDirection').scrollIntoView({behavior:'smooth', block:'center'});
    }
  });
  cards.append(button);
});

function renderSchools() {
  const query = $('search').value.trim().toLocaleLowerCase();
  const list = schools.filter(s => s.name.toLocaleLowerCase().includes(query) || String(s.id).includes(query));
  $('schoolCards').replaceChildren();
  $('noSearch').hidden = list.length > 0;
  list.forEach(s => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'school';
    const region = document.createElement('span');
    region.textContent = `IT VA AI · ${s.region.toLocaleUpperCase()}`;
    const title = document.createElement('strong');
    title.textContent = s.name;
    const action = document.createElement('span');
    action.className = 'school-action';
    action.textContent = 'Natijalarni ko‘rish  ↗';
    button.append(region, title, action);
    button.addEventListener('click', () => showResults(s));
    $('schoolCards').append(button);
  });
}

function showResults(s) {
  const panel = $('results');
  panel.replaceChildren();
  panel.hidden = false;
  const back = document.createElement('button');
  back.className = 'back';
  back.type = 'button';
  back.textContent = '← Maktablar ro‘yxatiga';
  back.addEventListener('click', () => {
    panel.hidden = true;
    $('schoolCards').scrollIntoView({behavior:'smooth', block:'center'});
  });
  const heading = document.createElement('h3');
  heading.textContent = s.name;
  panel.append(back, heading);
  if (!s.winners.length) {
    const message = document.createElement('p');
    message.className = 'winner-name';
    message.textContent = 'Ma’lumot topilmadi.';
    panel.append(message);
  } else {
    const subheading = document.createElement('p');
    subheading.className = 'section-index';
    subheading.textContent = 'MAKTAB G‘OLIBLARI';
    const podium = document.createElement('div');
    podium.className = 'podium';
    s.winners.forEach(w => {
      const card = document.createElement('div');
      card.className = 'winner';
      const medal = document.createElement('span');
      medal.textContent = ['🥇','🥈','🥉'][w.place - 1] || '✦';
      medal.style.fontSize = '27px';
      const place = document.createElement('b');
      place.textContent = `${w.place}-o‘rin`;
      const name = document.createElement('span');
      name.className = 'winner-name';
      name.textContent = w.name;
      card.append(medal, place, name);
      podium.append(card);
    });
    panel.append(subheading, podium);
  }
  panel.scrollIntoView({behavior:'smooth', block:'center'});
}

$('search').addEventListener('input', () => {
  $('results').hidden = true;
  renderSchools();
});

$('menu').addEventListener('click', () => {
  const open = $('nav').classList.toggle('open');
  $('menu').setAttribute('aria-expanded', String(open));
  $('menu').setAttribute('aria-label', open ? 'Menyuni yopish' : 'Menyuni ochish');
});
$('nav').addEventListener('click', event => {
  if (event.target.closest('a')) {
    $('nav').classList.remove('open');
    $('menu').setAttribute('aria-expanded', 'false');
    $('menu').setAttribute('aria-label', 'Menyuni ochish');
  }
});

// Keyboard shortcut: "/" focuses the school search unless the user is typing.
document.addEventListener('keydown', event => {
  if (event.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    $('search').focus();
  }
});

const coordinatorCards = $('coordinatorCards');
coordinators.forEach(c => {
  const card = document.createElement('article');
  card.className = 'coord-card';
  const role = document.createElement('p');
  role.className = 'eyebrow';
  role.textContent = c.role.toLocaleUpperCase();
  const name = document.createElement('h3');
  name.textContent = c.name;
  const link = document.createElement('a');
  link.className = 'btn';
  link.href = c.telegram;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'Telegram bilan bog‘lanish ↗';
  card.append(role, name, link);
  coordinatorCards.append(card);
});

renderSchools();
