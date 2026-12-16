const categories = {
  ice: { label: 'РАЗЧУПИ ЛЕДА', cards: range(1,15) },
  filter: { label: 'БЕЗ ФИЛТЪР', cards: range(16,30) },
  between: { label: 'МЕЖДУ НАС', cards: range(31,45) },
  do: { label: 'НАПРАВИ ГО', cards: range(46,60) }
};
function range(a,b){ return Array.from({length:b-a+1},(_,i)=>a+i); }
const screens = [...document.querySelectorAll('.screen')];
const categoryButtons = [...document.querySelectorAll('.category-option')];
const selected = new Set();
let deck = [], currentIndex = 0;
const $ = id => document.getElementById(id);
function show(id){ screens.forEach(s=>s.classList.toggle('active',s.id===id)); window.scrollTo({top:0,behavior:'instant'}); }
function updateSelection(){
  categoryButtons.forEach(btn=>{const on=selected.has(btn.dataset.category);btn.setAttribute('aria-pressed',String(on));});
  $('begin-game').disabled = selected.size===0;
  $('selection-hint').textContent = selected.size ? `${selected.size} КАТЕГОРИИ · ${[...selected].reduce((n,k)=>n+categories[k].cards.length,0)} КАРТИ` : 'ИЗБЕРИ ПОНЕ ЕДНА КАТЕГОРИЯ';
  $('select-all').textContent = selected.size===4 ? 'ПРЕМАХНИ ВСИЧКИ' : 'ИЗБЕРИ ВСИЧКИ';
}
function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function startGame(){
  deck=shuffle([...selected].flatMap(k=>categories[k].cards.map(n=>({number:n,category:k}))));
  currentIndex=0;show('game');renderCard();
}
function renderCard(){
  if(currentIndex>=deck.length){show('finished');return;}
  const item=deck[currentIndex];
  $('playing-card').src=`${String(item.number).padStart(2,'0')}.png`;
  $('playing-card').alt=`Карта ${item.number} – ${categories[item.category].label}`;
  $('card-category').textContent=categories[item.category].label;
  $('progress').innerHTML=`${currentIndex+1} <small>от ${deck.length}</small>`;
  $('progress-fill').style.width=`${((currentIndex+1)/deck.length)*100}%`;
  $('next-btn').textContent=currentIndex===deck.length-1?'КЪМ ФИНАЛА':'СЛЕДВАЩА КАРТА';
}
function resetToCategories(){selected.clear();updateSelection();show('categories');}
$('start-btn').addEventListener('click',()=>show('categories'));
categoryButtons.forEach(btn=>btn.addEventListener('click',()=>{const key=btn.dataset.category;selected.has(key)?selected.delete(key):selected.add(key);updateSelection();}));
$('select-all').addEventListener('click',()=>{if(selected.size===4)selected.clear();else Object.keys(categories).forEach(k=>selected.add(k));updateSelection();});
$('begin-game').addEventListener('click',startGame);

let changingCard = false;

$('next-btn').addEventListener('click', async () => {
  if (changingCard) return;
  changingCard = true;

  const card = $('playing-card');
  const nextButton = $('next-btn');

  nextButton.disabled = true;
  card.classList.add('card-flipping');

  await new Promise(resolve => setTimeout(resolve, 350));

  currentIndex++;
  renderCard();

  requestAnimationFrame(() => {
    card.classList.remove('card-flipping');
    nextButton.disabled = false;
    changingCard = false;
  });
});

$('restart-btn').addEventListener('click',()=>{$('confirm-modal').classList.add('open');$('confirm-modal').setAttribute('aria-hidden','false');});
function closeModal(){$('confirm-modal').classList.remove('open');$('confirm-modal').setAttribute('aria-hidden','true');}
$('cancel-restart').addEventListener('click',closeModal);
$('confirm-restart').addEventListener('click',()=>{closeModal();startGame();});
$('play-again').addEventListener('click',startGame);
document.querySelectorAll('[data-go]').forEach(btn=>btn.addEventListener('click',()=>{if(btn.dataset.go==='categories')resetToCategories();else show(btn.dataset.go);}));
$('confirm-modal').addEventListener('click',e=>{if(e.target.id==='confirm-modal')closeModal();});
updateSelection();
