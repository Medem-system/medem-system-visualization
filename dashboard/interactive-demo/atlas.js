'use strict';
const byId = id => document.getElementById(id);
const {departments, crew, links, stories} = atlas;
const asset = '../../assets/';
const department = id => departments.find(item => item.id === id);
const text = (id, value) => { byId(id).textContent = value; };
function button(label, action) {
  const element = document.createElement('button');
  element.textContent = label;
  element.addEventListener('click', action);
  return element;
}
function mark(container, index) {
  Array.from(container.children).forEach((el, i) => el.setAttribute('aria-pressed', String(i === index)));
}
function describeTeam(team) {
  const peers = links.filter(([from,to]) => from === team.id && from !== to).map(([,to]) => department(to).name);
  text('relation', team.name + ' · Outgoing to other departments: ' + (peers.join(', ') || 'none recorded') + '.');
}
function selectTeam(team) {
  mark(byId('teams'), departments.indexOf(team));
  text('team-title',team.name);
  text('team-about',team.about);
  const sheet = asset + 'departments/' + team.id + '.jpg';
  byId('sheet-link').href = sheet;
  byId('sheet-art').alt = team.name + ' · the full team illustration with all ' + team.count + ' characters';
  byId('sheet-art').src = sheet;
  describeTeam(team);
  const items = crew.filter(person => person.dept === team.id).map(person => {
    const card = button('', () => {
      byId('portrait').src = asset+'crew/'+person.portrait+'.jpg';
      text('group',team.name); text('alias',person.name); text('role',person.role);
      for (const field of ['kind','activity','input','work','output','authority']) {
        text(field,person[field]);
      }
      byId('detail').setAttribute('aria-labelledby','alias');
      byId('detail').showModal();
    });
    const img = document.createElement('img'); img.src = asset+'crew/'+person.portrait+'.jpg'; img.alt = '';
    const name = document.createElement('span'); name.textContent = person.name;
    card.append(img,name); return card;
  });
  byId('crew').replaceChildren(...items);
}
departments.forEach(team => byId('teams').append(button(team.name+' · '+team.count, () => selectTeam(team))));
byId('close').onclick = () => byId('detail').close();
byId('trace').onclick = () => byId('detail').close();
function heading(row, value, scope) {
  const th = document.createElement('th'); th.scope = scope; th.textContent = value; row.append(th);
}
const matrix = byId('matrix');
const head = matrix.createTHead().insertRow(); heading(head,'From ↓ / To →','col');
departments.forEach(team => heading(head,team.name,'col'));
const body = matrix.createTBody();
departments.forEach(from => {
  const row = body.insertRow(); heading(row,from.name,'row');
  departments.forEach(to => {
    const cell = row.insertCell();
    if (links.some(([a,b]) => a===from.id && b===to.id)) {
      const phrase = from.name+' → '+to.name;
      const link = button('●', () => text('relation',phrase+' · recorded in the source snapshot.'));
      link.setAttribute('aria-label',phrase); cell.append(link);
    } else {cell.textContent = '—'; cell.setAttribute('aria-label','No recorded link');}
  });
});
function showStory(story) {
  mark(byId('stories'),stories.indexOf(story)); text('episode',story.number + ' · 16 seconds'); text('story-title',story.title); text('synopsis',story.description);
  const isFactory = story.id === 'factory';
  const image = asset + 'scenes/' + story.id + '.jpg?v=' + (isFactory ? 'factory-original-panels' : 'full-art');
  byId('story-link').href = image;
  const video=byId('film'); video.pause(); video.poster=image;
  video.src='../../animation/previews/'+story.id+'.mp4?v='+(isFactory ? 'factory-original-panels' : 'full-episodes'); video.setAttribute('aria-label',story.title);
  video.defaultPlaybackRate=Number(byId('speed').value); video.playbackRate=video.defaultPlaybackRate;
}
byId('speed').onchange = e => { byId('film').defaultPlaybackRate=byId('film').playbackRate=Number(e.target.value); };
stories.forEach(story => byId('stories').append(button(story.title, () => showStory(story))));
selectTeam(departments[0]);
const selectedScene = new URLSearchParams(location.search).get('scene');
showStory(stories.find(story => story.id === selectedScene) || stories[1]);

byId('open-shield').addEventListener('click', () => {
  selectTeam(department('operations'));
  Array.from(byId('crew').children).find(card => card.textContent === 'Shield Keeper').click();
});

for (const scene of stories.slice(1)) {
  const item = document.createElement('li');
  item.textContent = scene.title + ' — ' + scene.description;
  byId('scene-guide').append(item);
}
