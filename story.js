'use strict';
const paths=[
{id:'close',symbol:'✦',name:'A Kindred Soul',label:'Someone particularly close',world:'The Celestial Garden',chapter:'The Invisible Thread',scene:'stars',intro:'There are connections that feel quietly familiar. Their presence can make an ordinary moment feel a little easier.',quote:'Some people become a familiar kind of home, wherever life takes us.',notes:['Thank you for being someone whose presence matters.','There is something precious about being understood without needing a perfect explanation.','Even ordinary moments can mean more than we realize.','I hope you know your place in this story is yours alone.'],letter:'I’m glad I get to be myself around you.'},
{id:'family',symbol:'♧',name:'A Familiar Root',label:'Family or relative',world:'The Ancient Tree',chapter:'Roots That Remember',scene:'tree',intro:'In a garden beyond the familiar world grows a tree of many branches. Each branch has its own direction, yet all are part of a story older than this book.',quote:'Our branches may grow in different directions, but there is always a place for you in this story.',notes:['Family can mean having a familiar thread across changing seasons.','Your own journey deserves to be celebrated.','I appreciate the chance to be connected to you.','May there always be a place where you can feel welcome.'],letter:'I’m glad we’re family.'},
{id:'friend',symbol:'✧',name:'A Fellow Wanderer',label:'Friend',world:'The Wandering Forest',chapter:'The Roads We Share',scene:'forest',intro:'Two wanderers need never follow exactly the same road to make a lovely part of each other’s journey. Somewhere in this curious forest, our paths crossed.',quote:'Of all the paths we could have taken, I am glad ours crossed.',notes:['Thank you for being part of my journey.','I hope our paths leave us with moments worth smiling about.','Good company can make even the ordinary feel special.','Your friendship has its own little place in this book.'],letter:'I’m really glad we became friends.'},
{id:'acquaintance',symbol:'✺',name:'A Passing Light',label:'Acquaintance',world:'The Meadow of Encounters',chapter:'A Beautiful Encounter',scene:'meadow',intro:'Every meadow is made of tiny flowers. A chance encounter can be one of them, beautiful in its own right without needing to become anything else.',quote:'Even brief encounters can leave something beautiful behind.',notes:['I am glad we had the chance to cross paths.','A small kindness can be remembered longer than we expect.','Every person carries a world we may never fully see.','I hope the road ahead holds good things for you.'],letter:'I’m glad our paths crossed, even for a little while.'},
{id:'colleague',symbol:'⚒',name:'A Trusted Companion',label:'Colleague or teammate',world:'The Enchanted Workshop',chapter:'The Things We Build',scene:'workshop',intro:'Inside a workshop beneath a golden sky, tiny lanterns are lit by curious people who bring their own gifts. Every contribution has a place in the work.',quote:'Thank you for the effort and time we have shared along the way.',notes:['The time you give to what we do matters.','Your perspective is yours to offer, and that makes it valuable.','I hope you get to celebrate what you have helped create.','May the work ahead be rewarding and kind to you.'],letter:'I’m glad I get to work alongside you.'},
{id:'mentor',symbol:'☼',name:'A Guiding Lantern',label:'Teacher or mentor',world:'The Lighthouse',chapter:'The Light You Leave',scene:'lighthouse',intro:'A lighthouse need not travel alongside every little ship. Its light can still help someone find a direction of their own.',quote:'A little guidance can become part of someone’s story.',notes:['Thank you for sharing your time and perspective.','The chance to learn from others is something I value.','I appreciate the patience behind good guidance.','May you have time for your own dreams, too.'],letter:'I’ll carry what you’ve taught me into whatever I do next.'},
{id:'undefined',symbol:'☽',name:'An Unwritten Chapter',label:'A connection beyond labels',world:'The Moonlit Library',chapter:'Beyond Words',scene:'library',intro:'In the moonlit library, some books have no labels on their spines. A connection can have meaning even when it does not fit neatly inside a name.',quote:'Perhaps some connections are better experienced than explained.',notes:['Our connection does not need a perfect definition.','I am glad our paths have crossed.','You deserve kindness regardless of what anyone calls our story.','I hope this little book brings you a moment of warmth.'],letter:'I’m glad you’re here, whatever we call this.'}
];
const durations=[
{id:'new',name:'Our paths crossed recently',desc:'The first pages are still taking shape.',line:'Even a new connection can give a story a lovely beginning.'},
{id:'while',name:'A little while',desc:'A few chapters written together.',line:'Some chapters are still new, while others have already found their place.'},
{id:'seasons',name:'Many seasons',desc:'Our stories have changed with time.',line:'It is lovely to know that our paths have remained connected through different seasons.'},
{id:'lifetime',name:'It feels like a lifetime',desc:'A story with deep, familiar roots.',line:'There is something special about a connection that feels woven into so much of life.'},
{id:'timeless',name:'Time matters little',desc:'Some stories are measured in moments.',line:'Perhaps the meaning of a connection cannot be counted in years.'}
];
const memories = {
 close:[
 ['Late talks','I love how we sometimes forget what started a conversation.','May the next long night end in laughter and a good sleep.'],
 ['Easy silence','With you I can run out of words and still feel understood.','May you always have a quiet place beside someone you trust.'],
 ['Checking in','A few words from you can change my whole day.','May a kind message arrive just when you need one.'],
 ['Being silly','I love that I can be ridiculous around you.','May we still laugh at the same nonsense years from now.']],
 family:[
 ['Shared meals','When I picture us around a table, I remember the voices first.','May there always be a seat saved for you.'],
 ['Old stories','I love the bits of a family story everyone remembers differently.','May someone ask for your side of the story and stay for every detail.'],
 ['Looking out for me','I notice how you look out for me, even when I forget to say thanks.','May someone take a few things off your hands this week.'],
 ['Time apart','Even with miles or months between us, you’re part of home to me.','May our next hello come sooner than we expect.']],
 friend:[
 ['Inside jokes','I love how one ordinary word can set us both off.','May your next laugh be too good to keep to yourself.'],
 ['Honest talks','I can tell you the messy version before I’ve figured it out.','May you feel heard even when you start a sentence twice.'],
 ['Little adventures','I’d take another unplanned detour with you any day.','May your next wrong turn lead to a favorite place.'],
 ['Picking up again','I like how we find our rhythm after a long pause.','May a familiar name light up your phone with good news.']],
 acquaintance:[
 ['A first hello','I’m glad one of us found the courage to say hello.','May the next unfamiliar room hold a friendly face.'],
 ['A kind gesture','Small gestures stay with me. Thank you for yours.','May someone return that kindness when you least expect it.'],
 ['An idea we shared','I liked getting a glimpse of how you think.','May a passing thought grow into something you love doing.'],
 ['A chance meeting','Of all the places we might have been, I’m glad we ended up in the same one.','May chance bring you another lovely surprise.']],
 colleague:[
 ['Solving things','I appreciate seeing a problem through your eyes when I’m stuck.','May that missing piece finally click.'],
 ['Sharing the load','I notice what you take care of behind the scenes.','May your work leave plenty of room for life.'],
 ['Small wins','I’m glad we celebrate the little wins between deadlines.','May someone notice the effort behind your next win.'],
 ['Taking breaks','Those little breaks make a busy day feel human again.','May your next break last long enough to enjoy it.']],
 mentor:[
 ['Patient guidance','Your patience makes it easier to admit when I’m lost.','May you get to be a beginner at something you enjoy.'],
 ['Good questions','I like how a question from you can follow me home.','May a new question bring you the joy of discovery.'],
 ['Encouragement','Sometimes I borrow a little of your belief in me.','May someone remind you how much your words matter.'],
 ['Room to try','Thank you for letting me find my way through a mistake.','May you have room for an experiment of your own.']],
 undefined:[
 ['Curiosity','I like that there’s still so much to discover about you.','May something catch your curiosity and carry you somewhere wonderful.'],
 ['Quiet understanding','I’m glad we can leave some things unspoken.','May you feel understood without explaining every detail.'],
 ['An unexpected turn','I couldn’t have planned how our paths crossed.','May the next surprise be one you want to remember.'],
 ['Space to grow','I’m happy to give our story time.','May you have all the time you need to decide what comes next.']]
};
const seasons=['We’ve only just met, and already I have something to thank you for.','I’m glad we’ve had a little time to get to know each other.','After all these seasons, I’m still glad our paths crossed.','It feels like you’ve always been somewhere in my story.','I’ll leave the dates out of this one.'];
function chosen(){return memories[path().id].filter((_,i)=>state.moments.includes(i))}
function resetReveals(){
 Object.assign(state,{stars:[],wishes:[],letter:false,lantern:false,progress:state.page});
 currentStar=currentWish=null;
}
const chapters=['Cover','The Keeper of Stories','The Seasons of Us','Once Upon a You','The Hidden Stars','A Pocketful of Wishes','A Letter Beyond the Pages','The Story Continues','The Last Page'];
const key='little-book-of-you-v1';
function load(){try{const v=JSON.parse(localStorage.getItem(key)||'{}');return v&&typeof v==='object'?v:{}}catch{return {}}}
const saved=load();
let state={page:0,moments:[0,1,2,3].filter(i=>Array.isArray(saved.moments)&&saved.moments.includes(i)),progress:Number.isInteger(saved.progress)&&saved.progress>=1&&saved.progress<=8?saved.progress:0,relationship:paths.some(p=>p.id===saved.relationship)?saved.relationship:null,duration:durations.some(d=>d.id===saved.duration)?saved.duration:null,stars:Array.isArray(saved.stars)?saved.stars.filter(i=>Number.isInteger(i)&&i>=0&&i<4):[],wishes:Array.isArray(saved.wishes)?saved.wishes.filter(i=>Number.isInteger(i)&&i>=0&&i<4):[],letter:!!saved.letter,lantern:!!saved.lantern,note:typeof saved.note==='string'?saved.note:''};
let currentStar=null,currentWish=null,turning=false;
if(!state.moments.length){state.progress=Math.min(state.progress,2);resetRevealsLegacy()}
function resetRevealsLegacy(){state.wishes=[];state.stars=[];state.letter=state.lantern=false}
const $=id=>document.getElementById(id), stage=$('stage'),nav=$('navigation'),announce=$('announcement');
const path=()=>paths.find(p=>p.id===state.relationship)||paths[2], duration=()=>durations.find(d=>d.id===state.duration)||durations[4];
function save(){try{localStorage.setItem(key,JSON.stringify({...state,progress:Math.max(state.progress,state.page)}))}catch{}}
function speak(t){announce.textContent=t}
function cover(){return `<section class="cover-view" aria-label="The book cover"><div class="cover"><div class="cover-inner"><span class="cover-ornament tl">❦</span><span class="cover-ornament tr">❦</span><span class="cover-ornament bl">❦</span><span class="cover-ornament br">❦</span><p class="cover-kicker">Dear Little Star,</p><canvas class="cover-art" id="cover-art" aria-hidden="true"></canvas><h1><span>The Little</span>Book <i>of You</i></h1><div class="cover-rule">· ✧ ·</div><p class="cover-dedication">A little gift from me to you</p><p class="cover-bottom">Waz ♡</p></div><button class="book-lock" data-action="open" aria-label="Unlock the enchanted book">✦</button></div><p class="cover-caption">I made this because there are things I don’t say often enough.</p><div class="cover-actions"><button class="gold-button" data-action="open">Open your gift <span aria-hidden="true">✧</span></button>${state.progress>1&&state.relationship?'<button class="small-btn" data-action="continue">Continue reading</button>':''}</div><small class="music-tip">♫ Tap Sound if you’d like a little music.</small></section>`}
function art(scene,caption,extra=''){return `<section class="page left art-page ${extra}"><p class="chapter-tag">${caption}</p><figure><div class="art-frame"><canvas id="scene" data-scene="${scene}" aria-label="An original illustration of ${caption}" role="img"></canvas>${state.page===7?'<span class="lantern-token" id="lantern-token" aria-hidden="true">'+(state.lantern?'':'🏮')+'</span>':''}</div></figure><p class="caption">${state.page===1?'A story takes shape in the hands of its reader.':state.page===2?'Every connection has its own season.':state.page===3?'A little world for your connection.':state.page===4?'Little lights are easier to see in the dark.':state.page===5?'A wish for the days that lie ahead.':state.page===6?'A little letter, sealed with care.':state.page===7?'Let your light travel wherever it may.':'Keep a little piece of this book.'}</p></section>`}
function title(k,h){return `<p class="chapter-tag">${k}</p><h2>${h}</h2><div class="pretty-rule" aria-hidden="true">✧</div>`}
function choice(p,kind,selected){return `<button class="choice ${selected?'selected':''}" data-action="${kind}" data-id="${p.id}" aria-pressed="${selected}"><span class="symbol" aria-hidden="true">${p.symbol||'✦'}</span><span><strong>${p.label||p.name}</strong><small>${p.label?p.name:p.desc}</small></span><span class="check" aria-hidden="true">✓</span></button>`}
function spread(left,right){const locked=(state.page===1&&!state.relationship)||(state.page===2&&!state.moments.length);return `<article class="book">${left}<section class="page right ${turning?'turning':''}">${right}<span class="page-num">✧ &nbsp; ${state.page} / 8 &nbsp; ✧</span></section><button class="flip-corner corner-back" data-flip="-1" aria-label="Flip to the previous page" title="Drag or tap to flip back"><span aria-hidden="true">✧</span></button><button class="flip-corner corner-forward" data-flip="1" aria-label="Flip to the next page" title="Drag or tap to turn the page" ${locked?'disabled':''}><span aria-hidden="true">✧</span></button></article>`}
function contents(){
const p=path();
switch(state.page){
case 0:return cover();
case 1:return spread(art('book','The prologue','intro-art'),title('Prologue','How would you describe us?')+`<p>Choose what feels closest. Your answers stay in this browser. I won’t see what you pick.</p><div class="choice-grid">${paths.map(a=>choice(a,'relationship',state.relationship===a.id)).join('')}</div><p class="fine" style="margin-top:10px">There is no wrong answer. Every connection has a place here.</p>`);
case 2:return spread(art(p.scene,p.world),title('The seasons of us','What feels like us?')+`
  <p>Pick one, a few or all four. Each holds a different wish for you.</p>
  <div class="choice-grid">${memories[p.id].map(([name],i)=>choice({name,id:i,desc:'',symbol:['✧','☾','❦','☼'][i]},'moment',state.moments.includes(i))).join('')}</div>
  <div class="actions moment-actions"><button class="line-button" data-action="all">${state.moments.length===4?'Clear choices':'Choose all four'}</button>
  <span class="fine">${state.moments.length} of 4 chosen</span></div>
  <label for="season">How long have we known each other? (optional)</label>
  <select id="season">${durations.map(d=>`<option value="${d.id}" ${duration()===d?'selected':''}>${d.id==='timeless'?'Leave time out of it':d.name}</option>`).join('')}</select>`);
case 3:return spread(art(p.scene,p.world),title('Chapter I',p.chapter)+`<p>${p.intro}</p><blockquote>${p.quote}</blockquote><p>${duration().line}</p><p>${chosen().map(m=>m[0]).join(' · ')}</p>`);
case 4:return spread(art('constellation','A constellation of gratitude'),title('Chapter II','The things you may never notice')+`<p>Tap the little lights. Each holds a thought I wanted to leave with you.</p><div class="reveal-grid">${['A little kindness','Your own light','The ordinary moments','Your place here'].map((s,i)=>`<button class="star-choice ${state.stars.includes(i)?'opened':''}" data-action="star" data-id="${i}" aria-expanded="${currentStar===i}"><span aria-hidden="true">${state.stars.includes(i)?'✦':'✧'}</span>${s}</button>`).join('')}</div><div class="message-box" id="star-msg" aria-live="polite"><small>${currentStar===null?'Choose a light':'A thought for you'}</small>${currentStar===null?'There is a little message waiting behind each star.':p.notes[currentStar]}</div><p class="fine">${state.stars.length} of 4 lights discovered. You can turn the page whenever you wish.</p>`);
case 5:return spread(art('wishes','The wishkeeper’s garden'),title('Chapter III','A pocketful of wishes')+`<p>I made a wish for each moment you chose. Tap a symbol to open it.</p><div class="reveal-grid">${chosen().map((w,i)=>`<button class="wish-choice ${state.wishes.includes(i)?'opened':''}" data-action="wish" data-id="${i}" aria-expanded="${currentWish===i}"><span aria-hidden="true">${['☀','✧','☾','❦'][i]}</span>${w[0]}</button>`).join('')}</div><div class="message-box" aria-live="polite"><small>${currentWish===null?'A wish awaits':chosen()[currentWish][0]}</small>${currentWish===null?'Open these in any order.':chosen()[currentWish][2]}</div><p class="fine">${state.wishes.length} of ${chosen().length} opened.</p>`);
case 6:return spread(art('letter','A sealed little secret'),title('Chapter IV','A letter beyond the pages')+(state.letter?`<div class="letter"><p>Dear Little Star,</p><p>${seasons[durations.indexOf(duration())]}</p>${chosen().map(m=>`<p>${m[1]}</p>`).join('')}<p>${p.letter}</p><p>With warmth,</p><p class="signature">Waz ♡</p></div>`:`<p>I saved these words for you, Little Star.</p><button class="envelope" data-action="letter" aria-label="Break the seal and open the letter"><span class="wax">✧</span></button><p class="fine" style="text-align:center">Open the seal to read my letter, or turn the page to leave it sealed.</p>`));
case 7:return spread(art('lanterns','The sky of little wishes'),title('Epilogue','Under the same sky')+`<p>We have reached the end of this little book, but your own story is still being written.</p><blockquote>And somewhere in this enormous universe, someone is very glad that you exist. That someone is me.</blockquote><p>${state.lantern?'May something beautiful find its way to you.':'Send a lantern into the sky. No wish needs to be spoken aloud.'}</p><button class="gold-button" data-action="lantern" ${state.lantern?'disabled':''}>${state.lantern?'Lantern released ✧':'Release a lantern ✧'}</button>`);
case 8:return spread(art(p.scene,'A little keepsake'),title('The last page','A piece of our sky')+`
 <p>Here’s something to take with you, Little Star. ♡</p>
 <div class="actions"><button class="gold-button" data-action="download">Reveal my keepsake</button></div>
 <h3>A little note for Waz?</h3>
 <p class="fine">Only if you feel like it. Your draft stays in this browser after you close the book. Anyone using this browser could see it.</p>
 <label for="guest-note" class="sr-only">Optional note for Waz</label>
 <textarea class="guestbook" id="guest-note" maxlength="600" placeholder="Dear Waz…"></textarea>
 <div class="actions"><button class="line-button" data-action="copy">Copy my words</button><button class="line-button" data-action="clear">Clear draft</button></div>
 <p class="fine">Opening WhatsApp shares your draft with WhatsApp. Check ${window.giftNumber?.()?'the number +'+window.giftNumber():'that you select Waz'} before pressing Send.</p>
 <button class="whatsapp-button" data-action="whatsapp">Open WhatsApp</button>
 <div id="toast" class="toast" role="status"></div>
 <p class="fine">Prefer a guestbook? Tally stores submitted notes for Waz. No name needed. Copy your draft first if you’d like to paste it there.</p>
 <a class="line-button tally-link" href="https://tally.so/r/e5E6ox" target="_blank" rel="noopener noreferrer">Write in the guestbook ↗</a>
 <button class="line-button" data-action="replay">Read our story again</button>`);
default:return cover();
}}
function render(animate=false){
turning=animate;stage.innerHTML=contents();turning=false;
nav.hidden=state.page===0;document.body.classList.toggle('is-reading',state.page!==0);$('path-button').hidden=state.page===0;
$('prev').disabled=false;$('prev').textContent=state.page===1?'Close book':'Previous page';
$('next').textContent=state.page===8?'Close the book':'Turn page';$('next').disabled=(state.page===1&&!state.relationship)||(state.page===2&&!state.moments.length);$('flip-hint').textContent=$('next').disabled?(state.page===1?'Choose a story':'Pick a moment'):'Drag a page corner or swipe';
$('progress').innerHTML=chapters.slice(1).map((c,i)=>`<span class="progress-dot ${i+1===state.page?'current':i+1<state.page?'past':''}" title="${c}"></span>`).join('')+`<span class="progress-text">${state.page} / 8</span>`;
$('progress').setAttribute('aria-label',`Page ${state.page} of 8`);
if($('season'))$('season').onchange=e=>{state.duration=e.target.value;resetReveals();save()};
if($('guest-note')){$('guest-note').value=state.note;$('guest-note').addEventListener('input',e=>{state.note=e.target.value;save()})}
if($('cover-art'))drawCover($('cover-art'));
if($('scene'))drawScene($('scene'),$('scene').dataset.scene);
save();
}
function go(page,animate=true){if(page>1&&!state.relationship)page=1;if(page>2&&!state.moments.length)page=2;state.page=Math.max(0,Math.min(8,page));state.progress=Math.max(state.progress,state.page);render(animate);const heading=stage.querySelector('h1,h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})};window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});pageSound()}
function resetStory(){if(state.note&&!confirm('Start over and clear your unfinished note?'))return;state={moments:[],page:0,progress:0,relationship:null,duration:null,stars:[],wishes:[],letter:false,lantern:false,note:''};currentStar=null;currentWish=null;go(0)}
$('prev').onclick=()=>requestFlip(-1);$('next').onclick=()=>requestFlip(1);$('home').onclick=()=>go(0);$('path-button').onclick=()=>go(1);$('about').onclick=()=>$('about-dialog').showModal();$('close-dialog').onclick=()=>$('about-dialog').close();
stage.addEventListener('click',async e=>{
const b=e.target.closest('[data-action]');if(!b){if(e.target.closest('.cover'))stage.querySelector('.book-lock')?.click();return};const a=b.dataset.action,i=b.dataset.id;
if(a==='open'){const cover=stage.querySelector('.cover');if(cover&&!reduced){if(cover.classList.contains('opening'))return;cover.classList.add('opening');sparkleSound();setTimeout(()=>go(1),480)}else go(1)}
else if(a==='continue')go(state.progress);
else if(a==='relationship'){if(state.relationship!==i){state.relationship=i;state.moments=[];state.duration=null;state.stars=[];state.wishes=[];state.letter=false;state.lantern=false;state.progress=1;currentStar=null;currentWish=null}render();stage.querySelector('[data-id="'+i+'"]').focus({preventScroll:true});speak('Story selected: '+path().name)}
else if(a==='moment'||a==='all'){
 state.moments=a==='all'?(state.moments.length===4?[]:[0,1,2,3]):
   state.moments.includes(+i)?state.moments.filter(n=>n!==+i):[...state.moments,+i];
 resetReveals();render();
 stage.querySelector(a==='all'?'[data-action="all"]':'[data-id="'+i+'"]').focus({preventScroll:true});
 speak(state.moments.length+' moments selected');
}
else if(a==='clear'){
 state.note='';$('guest-note').value='';save();$('toast').textContent='Draft cleared.';$('guest-note').focus();
}
else if(a==='star'){currentStar=Number(i);if(!state.stars.includes(currentStar))state.stars.push(currentStar);render();stage.querySelector('[data-action="star"][data-id="'+i+'"]').focus({preventScroll:true});speak(path().notes[currentStar]);sparkleSound()}
else if(a==='wish'){currentWish=Number(i);if(!state.wishes.includes(currentWish))state.wishes.push(currentWish);render();stage.querySelector('[data-action="wish"][data-id="'+i+'"]').focus({preventScroll:true});speak(chosen()[currentWish][2]);sparkleSound()}
else if(a==='letter'){state.letter=true;render();stage.querySelector('.letter').tabIndex=-1;stage.querySelector('.letter').focus();sparkleSound();speak('Your letter is open.')}
else if(a==='lantern'){state.lantern=true;save();const token=$('lantern-token');b.disabled=true;b.classList.add('released');b.textContent='Lantern released ✧';if(token)token.classList.add('lantern-glow');sparkleSound();setTimeout(()=>{if(state.page===7)render()},1700)}
else if(a==='download')openCelestialKeepsake();
else if(a==='replay')resetStory();
else if(a==='whatsapp')sendGuestbookWhatsApp();
else if(a==='copy'||a==='share'){const note=state.note.trim();if(!note){$('toast').textContent='Write a note first, if you’d like.';return}try{if(a==='share'&&navigator.share){await navigator.share({title:'A little note for Waz',text:note});$('toast').textContent='Your note is ready to share.'}else if(navigator.clipboard){await navigator.clipboard.writeText(note);$('toast').textContent='Note copied. You can paste it into a message.'}else{$('guest-note').select();$('toast').textContent='Select and copy your note manually.'}}catch(err){if(err.name!=='AbortError')$('toast').textContent='Sharing was unavailable. Copy the note manually.'}}
});
document.addEventListener('keydown',e=>{if(e.target.matches('textarea,input,button,select,a')||document.querySelector('dialog[open]'))return;if(e.key==='ArrowRight'&&!$('next').disabled&&state.page>0){e.preventDefault();requestFlip(1)}if(e.key==='ArrowLeft'&&state.page>0){e.preventDefault();requestFlip(-1)}});
function rng(seed){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
function gline(c,x1,y1,x2,y2,color,width=1){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
function star(c,x,y,r,color='#efd492'){c.fillStyle=color;c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x+1,y-1,x+r*.65,y);c.quadraticCurveTo(x+1,y+1,x,y+r);c.quadraticCurveTo(x-1,y+1,x-r*.65,y);c.quadraticCurveTo(x-1,y-1,x,y-r);c.fill()}
function glow(c,x,y,r,color='rgba(250,207,115,'){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+'.7)');g.addColorStop(.2,color+'.22)');g.addColorStop(1,color+'0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function circle(c,x,y,r,fill){c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function moon(c,x,y,r,fill='#f3d58c',bg='#234441'){c.save();c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.arc(x+r*.39,y-r*.24,r*.91,0,Math.PI*2,true);c.fill('evenodd');c.restore()}
function tree(c,x,y,z,col,random){c.fillStyle=col;c.beginPath();c.moveTo(x-z*.11,y);c.quadraticCurveTo(x-z*.03,y-z*.72,x-z*.05,y-z);c.lineTo(x+z*.05,y-z);c.quadraticCurveTo(x+z*.04,y-z*.35,x+z*.14,y);c.closePath();c.fill();for(let i=0;i<4;i++){let cy=y-z*(.36+i*.16),w=z*(.5-i*.1);c.beginPath();c.moveTo(x,cy-z*.42);c.quadraticCurveTo(x-w*.5,cy-z*.09,x-w*.6,cy+z*.12);c.quadraticCurveTo(x,cy+z*.03,x+w*.62,cy+z*.12);c.quadraticCurveTo(x+w*.25,cy-z*.17,x,cy-z*.42);c.fill()}}
function hills(c,w,h,y,color,seed){let rand=rng(seed);c.fillStyle=color;c.beginPath();c.moveTo(0,h);c.lineTo(0,y);for(let x=0;x<=w+80;x+=80){const yy=y+(rand()-.5)*h*.16;c.quadraticCurveTo(x+35,yy-h*.025,x+80,yy)}c.lineTo(w,h);c.closePath();c.fill()}
function pathShape(c,w,h,from=.5){let g=c.createLinearGradient(0,h*.5,0,h);g.addColorStop(0,'#c4a769');g.addColorStop(.5,'#9d8350');g.addColorStop(1,'#daa972');c.fillStyle=g;c.beginPath();c.moveTo(w*.48,h*.56);c.bezierCurveTo(w*.5,h*.72,w*.1,h*.74,w*from-w*.18,h);c.lineTo(w*from+w*.27,h);c.bezierCurveTo(w*.64,h*.78,w*.6,h*.67,w*.49,h*.56);c.closePath();c.fill()}
function lantern(c,x,y,s){glow(c,x,y,s*2.2);c.fillStyle='#f1bc6b';c.fillRect(x-s*.33,y-s*.45,s*.66,s*.83);c.strokeStyle='#765137';c.strokeRect(x-s*.33,y-s*.45,s*.66,s*.83);gline(c,x,y-s*.45,x,y+s*.38,'#9b693c',1);c.fillStyle='#8f6a38';c.fillRect(x-s*.44,y-s*.52,s*.88,s*.12);c.fillRect(x-s*.44,y+s*.36,s*.88,s*.1)}
function drawCover(canvas){canvas.width=500;canvas.height=270;const c=canvas.getContext('2d'),r=rng(16);c.clearRect(0,0,500,270);c.strokeStyle='#d3af65bb';c.lineWidth=1.5;c.beginPath();c.arc(250,127,111,Math.PI,Math.PI*2);c.lineTo(361,228);c.lineTo(139,228);c.closePath();c.stroke();c.beginPath();c.arc(250,127,102,Math.PI,Math.PI*2);c.stroke();glow(c,249,105,92,'rgba(244,207,122,');moon(c,250,103,43,'#eccc85','#284137');for(let i=0;i<39;i++){const x=143+r()*215,y=27+r()*173;if(Math.hypot(x-250,y-104)>46)star(c,x,y,1+r()*3,i%3?'#c5aa72':'#ffdd96')}c.strokeStyle='#d2b379';for(let side of [-1,1]){let x=250+side*112;c.beginPath();c.moveTo(x,233);c.quadraticCurveTo(250+side*150,175,250+side*136,104);c.stroke();for(let i=0;i<8;i++){let yy=208-i*13,xx=250+side*(125+Math.sin(i*.4)*17);c.beginPath();c.ellipse(xx,yy,6,14,side*.7,0,Math.PI*2);c.stroke()}}for(let i=0;i<3;i++){c.strokeStyle=['#bfa467','#ab935c','#e0b978'][i];c.beginPath();c.moveTo(142,214+i*8);for(let x=142;x<363;x+=3){c.lineTo(x,205+i*9+Math.sin(x*.036+i*.8)*12+Math.sin(x*.09)*4)}c.stroke()}for(let side of [-1,1]){for(let i=0;i<5;i++){let x=250+side*(32+i*14),y=223+i*2,s=20+(i%3)*13;gline(c,x,y,x,y-s,'#d4b77a');for(let j=0;j<3;j++){gline(c,x,y-s+j*7,x-8-j*3,y-s+8+j*8,'#d4b77a');gline(c,x,y-s+j*7,x+8+j*3,y-s+8+j*8,'#d4b77a')}}}star(c,250,240,11,'#dbbd7a')}
function drawScene(canvas,scene){const w=640,h=690;canvas.width=w;canvas.height=h;const c=canvas.getContext('2d'),rand=rng(scene.split('').reduce((a,ch)=>a+ch.charCodeAt(0),77));let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,scene==='meadow'||scene==='seasons'?'#474e5a':'#101c2a');g.addColorStop(.55,scene==='meadow'?'#768269':scene==='seasons'?'#886e4f':'#2d514a');g.addColorStop(1,'#0b2722');c.fillStyle=g;c.fillRect(0,0,w,h);
for(let i=0;i<150;i++){const x=rand()*w,y=rand()*h*.72;star(c,x,y,rand()*2.2+.5,i%4?'#d1c7a280':'#f3d996')}
glow(c,w*.54,h*.23,160);moon(c,w*.54,h*.2,scene==='constellation'?52:38,'#f5dca2');
if(scene==='constellation'||scene==='stars'||scene==='lanterns'){
hills(c,w,h,h*.73,'#193c39',40);hills(c,w,h,h*.85,'#102e2d',55);
const dots=[[100,245],[218,150],[305,270],[400,210],[514,330],[390,423],[250,383],[155,455]];
for(let i=0;i<dots.length-1;i++)gline(c,...dots[i],...dots[i+1],'#d5c48477',1.6);
dots.forEach(([x,y],i)=>{glow(c,x,y,35);star(c,x,y,i%2?8:12,'#fff0b6')});
if(scene==='stars')for(let j=0;j<17;j++)tree(c,rand()*w,h*.98,60+rand()*180,'#0e2a2a',rand);
if(scene==='lanterns')for(let j=0;j<15;j++){let x=56+rand()*528,y=145+rand()*405;lantern(c,x,y,12+rand()*21)}
}else if(scene==='lighthouse'){
hills(c,w,h,h*.63,'#365653',95);c.fillStyle='#153b40';c.fillRect(0,h*.63,w,h*.37);for(let i=0;i<70;i++){const yy=h*.65+rand()*h*.32,xx=rand()*w;gline(c,xx,yy,xx+20+rand()*70,yy,'#c2be8d36',rand()*2+1)}
hills(c,w,h,h*.88,'#1c2e2b',94);c.fillStyle='#e0cca0';c.beginPath();c.moveTo(290,h*.86);c.lineTo(311,h*.39);c.lineTo(354,h*.39);c.lineTo(378,h*.86);c.closePath();c.fill();for(let y=h*.48;y<h*.8;y+=70){c.fillStyle='#ad7f60';c.fillRect(309-(y-h*.39)*.02,y,49+(y-h*.39)*.04,24)}
c.fillStyle='#5e4b37';c.fillRect(300,h*.33,65,h*.075);c.fillStyle='#ecca79';c.fillRect(310,h*.34,45,h*.05);c.beginPath();c.moveTo(293,h*.33);c.lineTo(333,h*.26);c.lineTo(374,h*.33);c.fillStyle='#4e4238';c.fill();glow(c,332,h*.355,115);let beam=c.createLinearGradient(332,0,640,0);beam.addColorStop(0,'#f3d98b70');beam.addColorStop(1,'#f3d98b00');c.fillStyle=beam;c.beginPath();c.moveTo(332,h*.35);c.lineTo(640,h*.24);c.lineTo(640,h*.42);c.fill();
}else if(scene==='workshop'||scene==='library'||scene==='letter'||scene==='book'){
c.fillStyle='#19342f';c.fillRect(0,h*.57,w,h*.43);for(let i=0;i<5;i++){let xx=i*137-18;c.fillStyle='#1c2b29';c.fillRect(xx,0,35,h*.75);c.fillStyle='#a7884e66';c.fillRect(xx+29,0,4,h*.75)}
for(let j=0;j<3;j++)for(let i=0;i<20;i++){const x=i*32+rand()*7,y=160+j*134,hh=48+rand()*58;c.fillStyle=['#98744b','#465f54','#614748','#b29a63','#2f4846'][Math.floor(rand()*5)];c.fillRect(x,y+105-hh,25,hh);gline(c,x+3,y+110-hh,x+22,y+110-hh,'#c4ab6e77',1)}for(let j=0;j<3;j++){c.fillStyle='#3a2e22';c.fillRect(0,270+j*134,w,10)}
c.fillStyle='#584a33';c.beginPath();c.moveTo(0,h*.69);c.lineTo(w,h*.69);c.lineTo(w,h);c.lineTo(0,h);c.fill();for(let i=0;i<80;i++){const y=h*.7+rand()*h*.3,x=rand()*w;gline(c,x,y,x+rand()*120,y,'#c9a45d22',1)}
lantern(c,115,h*.65,37);lantern(c,514,h*.66,28);glow(c,320,h*.78,240);
if(scene==='letter'){c.save();c.translate(w*.5,h*.8);c.rotate(-.14);c.fillStyle='#e4cf9d';c.fillRect(-163,-90,326,180);c.fillStyle='#af9662';c.beginPath();c.moveTo(-163,-90);c.lineTo(0,30);c.lineTo(163,-90);c.closePath();c.fill();circle(c,0,30,27,'#874037');star(c,0,30,17,'#e7bf85');c.restore()}
else {c.save();c.translate(w*.5,h*.79);c.fillStyle='#ecdbad';c.beginPath();c.moveTo(-176,-95);c.quadraticCurveTo(-80,-112,0,-59);c.quadraticCurveTo(80,-112,176,-95);c.lineTo(183,85);c.quadraticCurveTo(78,65,0,105);c.quadraticCurveTo(-78,65,-183,85);c.closePath();c.fill();gline(c,0,-59,0,105,'#77674a',3);for(let i=0;i<9;i++){gline(c,-152,-62+i*15,-20,-39+i*14,'#a28f68',2);gline(c,20,-39+i*14,152,-62+i*15,'#a28f68',2)}c.restore()}
}else{
hills(c,w,h,h*.47,'#3d6157',13);hills(c,w,h,h*.59,'#2c5448',23);hills(c,w,h,h*.74,'#204739',31);
if(scene==='forest'||scene==='seasons'){for(let i=0;i<32;i++){let x=rand()*w,y=h*.53+rand()*h*.13,z=80+rand()*140;tree(c,x,y,z,['#31594e','#234b43','#1b4038'][i%3],rand)}pathShape(c,w,h);for(let i=0;i<18;i++){let x=rand()<.5?rand()*190:450+rand()*190;tree(c,x,h*.91+rand()*70,160+rand()*220,'#14392f',rand)}}
if(scene==='tree'){pathShape(c,w,h);c.strokeStyle='#513d2c';c.lineCap='round';function branch(x,y,len,angle,thick,depth){if(depth<1)return;let ex=x+Math.cos(angle)*len,ey=y+Math.sin(angle)*len;c.strokeStyle=depth>3?'#574532':'#806745';c.lineWidth=thick;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(angle-.2)*len*.6,y+Math.sin(angle-.2)*len*.6,ex,ey);c.stroke();if(depth<=3){for(let i=0;i<10;i++){let xx=ex+(rand()-.5)*90,yy=ey+(rand()-.5)*65;circle(c,xx,yy,8+rand()*17,['#4e7259','#82915f','#bd9e5b','#627f58'][i%4]);if(i%3===0)star(c,xx,yy,3,'#ffdf9a')}}branch(ex,ey,len*.70,angle-.42-rand()*.27,thick*.67,depth-1);branch(ex,ey,len*.67,angle+.45+rand()*.26,thick*.59,depth-1)}branch(320,h*.85,210,-Math.PI/2,55,5);for(let i=0;i<6;i++)lantern(c,165+i*64,h*.52+Math.sin(i)*45,13)}
if(scene==='meadow'||scene==='wishes'){for(let i=0;i<145;i++){let x=rand()*w,y=h*.58+rand()*h*.43,sz=2+rand()*7;gline(c,x,y,x+2,y-14-rand()*20,'#56765a',1.5);for(let j=0;j<5;j++){let a=j*2*Math.PI/5;circle(c,x+Math.cos(a)*sz,y-12+Math.sin(a)*sz,sz*.8,['#dac585','#dbac8e','#ddd1ac','#a3a6bd'][i%4])}circle(c,x,y-12,sz*.65,'#dfae62')}}
if(scene==='wishes'){const count=chosen().length;for(let i=0;i<count;i++){let x=(i+1)*w/(count+1),y=h*.58+Math.sin(i)*24;glow(c,x,y,90);c.fillStyle='#cfdbb94d';c.strokeStyle='#f5d691';c.lineWidth=2;c.beginPath();c.roundRect(x-36,y-48,72,98,18);c.fill();c.stroke();c.fillStyle='#d0ad73';c.fillRect(x-18,y-67,36,19);star(c,x,y-3,18,'#ffe5a2')}}
for(let i=0;i<40;i++){let x=rand()*w,y=h*.45+rand()*h*.5;glow(c,x,y,8+rand()*12);circle(c,x,y,1.5+rand()*1.5,'#f8d68c')}
}
// Fine paper texture, vignette and border.
let vignette=c.createRadialGradient(w/2,h*.46,h*.15,w/2,h*.49,h*.68);vignette.addColorStop(0,'#0000');vignette.addColorStop(1,'#081815b3');c.fillStyle=vignette;c.fillRect(0,0,w,h);c.globalAlpha=.12;for(let i=0;i<13000;i++){c.fillStyle=i%2?'#eecb8a':'#091712';c.fillRect(rand()*w,rand()*h,rand()*1.3+0.3,1)}c.globalAlpha=1;c.strokeStyle='#a99360aa';c.lineWidth=2;c.strokeRect(9,9,w-18,h-18);
}
const dust=$('dust'),dc=dust.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let motes=[];function resize(){const ratio=Math.min(1.5,devicePixelRatio);dust.width=innerWidth*ratio;dust.height=innerHeight*ratio;dc.setTransform(ratio,0,0,ratio,0,0);let r=rng(190);motes=Array.from({length:innerWidth<761?24:52},()=>({x:r()*innerWidth,y:r()*innerHeight,r:.6+r()*1.6,phase:r()*6.28,s:.15+r()*.32}))}resize();window.addEventListener('resize',resize);let lastFrame=0;function animate(t){requestAnimationFrame(animate);if(document.hidden||$("keepsake-dialog").open||t-lastFrame<33)return;lastFrame=t;dc.clearRect(0,0,innerWidth,innerHeight);motes.forEach(m=>{m.y-=m.s;m.x+=Math.sin(t*.0008+m.phase)*.15;if(m.y<0)m.y=innerHeight;const op=.25+(Math.sin(t*.0015+m.phase)+1)*.2;dc.fillStyle='rgba(242,208,132,'+op+')';dc.shadowColor='#f2d084';dc.shadowBlur=7;dc.beginPath();dc.arc(m.x,m.y,m.r,0,Math.PI*2);dc.fill()})}if(!reduced)requestAnimationFrame(animate);
let audio=null,master=null,soundOn=false,musicTimer=null,musicStep=0;
function note(freq,amp=.055,length=2,type='sine'){if(!soundOn||!audio||!master)return;const o=audio.createOscillator(),gain=audio.createGain();o.type=type;o.frequency.value=freq;gain.gain.setValueAtTime(0,audio.currentTime);gain.gain.linearRampToValueAtTime(amp,audio.currentTime+.04);gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+length);o.connect(gain).connect(master);o.start();o.stop(audio.currentTime+length+.1)}
function music(){const seq=[261.63,329.63,392,523.25,293.66,349.23,440,587.33,220,329.63,392,493.88,196,293.66,392,440];note(seq[musicStep++%seq.length],.05,2.3);if(musicStep%4===1)note(seq[(musicStep+14)%seq.length]/2,.027,3.4)}
function sparkleSound(){note(659.25,.07,.9);setTimeout(()=>note(880,.045,1.1),120)}function pageSound(){note(392,.035,.45)}
$('sound').onclick=async()=>{if(soundOn){soundOn=false;clearInterval(musicTimer);if(master)master.gain.setTargetAtTime(0,audio.currentTime,.1)}else{try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();if(!master){master=audio.createGain();master.connect(audio.destination)}await audio.resume();if(document.hidden||soundOn)return;master.gain.setTargetAtTime(.65,audio.currentTime,.2);soundOn=true;music();musicTimer=setInterval(music,850)}catch{speak('Audio is unavailable in this browser.')}}$('sound').setAttribute('aria-pressed',String(soundOn));$('sound-label').textContent=soundOn?'Sound on':'Sound off'};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&soundOn)$('sound').click()});
render();
