'use strict';
// The turning leaf is a real two-sided visual copy of the book's paper.
// Pointer position controls the angle. On release it settles or returns.
let flipSession=null, dragIntent=null, preventCornerClickUntil=0;
const interactiveSelector='button,input,textarea,select,a,[contenteditable],label';
const prefersStill=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const isNarrow=()=>matchMedia('(max-width:760px)').matches;
function turnAllowed(direction){return state.page>0&&(direction<0||!$('next').disabled)}
function turnTarget(direction){return direction<0?state.page-1:state.page===8?0:state.page+1}
function clearFlip(){
  if(!flipSession)return;
  flipSession.leaf.remove();flipSession.under.remove();
  flipSession.book.classList.remove('is-flipping');
  clearTimeout(flipSession.timer);flipSession=null;
}
function visualCopy(node){
  const copy=node.cloneNode(true);copy.inert=true;copy.setAttribute("aria-hidden","true");
  const orig=node.querySelectorAll('canvas'),clone=copy.querySelectorAll('canvas');
  orig.forEach((canvas,i)=>{if(clone[i]){clone[i].width=canvas.width;clone[i].height=canvas.height;clone[i].getContext('2d').drawImage(canvas,0,0)}});
  copy.querySelectorAll('.flip-corner,.page-leaf,.flip-under').forEach(el=>el.remove());
  copy.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
  copy.removeAttribute('id');copy.classList.remove('turning','is-flipping');copy.classList.add('flip-copy');
  return copy;
}
function destinationBook(target){
  if(target===0)return null;
  const original=state.page;
  const holder=document.createElement('div');
  try{state.page=target;holder.innerHTML=contents()}finally{state.page=original}
  const result=holder.querySelector('.book');
  result.querySelectorAll('canvas[data-scene]').forEach(canvas=>drawScene(canvas,canvas.dataset.scene));
  const season=result.querySelector('select');if(season)season.value=duration().id;
  const note=result.querySelector('textarea');if(note)note.value=state.note;
  return result;
}
function blankLeaf(){
  const el=document.createElement('div');el.className='blank-leaf';el.innerHTML='<div class="blank-ornament">✧</div>';return el;
}
function pictureFace(face,content){
  const el=document.createElement('div');el.className='leaf-face '+face;
  el.append(content?visualCopy(content):blankLeaf());
  const sheen=document.createElement('span');sheen.className='leaf-shade';el.append(sheen);
  return el;
}
function beginFlip(direction){
  if(flipSession||!turnAllowed(direction))return null;
  const book=stage.querySelector('.book');if(!book)return null;
  const narrow=isNarrow();
  const front=narrow?book:book.querySelector(direction>0?'.page.right':'.page.left');
  const target=turnTarget(direction);
  const dest=destinationBook(target);
  const underneath=dest?(narrow?dest:dest.querySelector(direction>0?'.page.right':'.page.left')):null;
  const reverse=dest?(narrow?dest:dest.querySelector(direction>0?'.page.left':'.page.right')):null;
  const bounds=front.getBoundingClientRect();
  const width=narrow?book.clientWidth:front.offsetWidth,height=narrow?book.clientHeight:front.offsetHeight;
  const left=narrow?0:front.offsetLeft,top=narrow?0:front.offsetTop;
  const under=document.createElement('div');under.className='flip-under';
  const leaf=document.createElement('div');leaf.className='page-leaf '+(direction>0?'leaf-forward':'leaf-backward');
  for(const el of [under,leaf]){
    el.setAttribute('aria-hidden','true');el.inert=true;
    Object.assign(el.style,{width:width+'px',height:height+'px',left:left+'px',top:top+'px'});
  }
  under.append(underneath?visualCopy(underneath):blankLeaf());
  leaf.append(pictureFace('leaf-front',front),pictureFace('leaf-reverse',reverse));
  book.classList.add('is-flipping');
  book.append(under,leaf);
  flipSession={book,leaf,under,direction,target,original:state.page,width,angle:0,settling:false,narrow,timer:null};
  setFlipAngle(0);
  return flipSession;
}
function setFlipAngle(angle){
  if(!flipSession)return;
  const progress=Math.max(0,Math.min(180,angle));flipSession.angle=progress;
  flipSession.leaf.style.setProperty('--angle',(flipSession.direction>0?-progress:progress)+'deg');
  flipSession.leaf.style.setProperty('--shade',(Math.sin(progress*Math.PI/180)*.55).toFixed(3));
  flipSession.under.style.setProperty('--under-shadow',(Math.cos(progress*Math.PI/360)*.22).toFixed(3));
}
function settleFlip(commit){
  const f=flipSession;if(!f||f.settling)return;
  f.settling=true;const targetAngle=commit?180:0;
  const duration=prefersStill()?0:Math.max(170,Math.min(520,Math.abs(targetAngle-f.angle)*3));
  f.leaf.style.transition=duration?'transform '+duration+'ms cubic-bezier(.22,.68,.22,1)':'none';
  f.under.style.transition='filter '+duration+'ms ease';
  // Commit only if the same book and page are still present.
  requestAnimationFrame(()=>{if(flipSession===f)setFlipAngle(targetAngle)});
  f.timer=setTimeout(()=>{
    if(flipSession!==f)return;
    const valid=stage.contains(f.book)&&state.page===f.original;
    clearFlip();
    if(commit&&valid)go(f.target,false);
  },duration+35);
}
function requestFlip(direction){
  if(!turnAllowed(direction)||flipSession)return;
  if(prefersStill()){go(turnTarget(direction),false);return}
  if(beginFlip(direction))settleFlip(true);
}
function startDrag(event){
  if(event.isPrimary===false||event.button!==0||flipSession||dragIntent)return;
  const book=event.target.closest('.book'),cover=event.target.closest('.cover'),corner=event.target.closest('[data-flip]');
  if(!book&&!cover)return;
  if(!corner&&event.target.closest(interactiveSelector))return;
  if(corner&&corner.disabled)return;
  const box=(book||cover).getBoundingClientRect();
  const x=event.clientX-box.left;
  // On mouse, the outer margins are grabbable. Touch and pen can swipe on the paper.
  if(book&&!corner&&event.pointerType==='mouse'&&x>box.width*.24&&x<box.width*.76)return;
  dragIntent={id:event.pointerId,startX:event.clientX,startY:event.clientY,t:performance.now(),fixed:corner?Number(corner.dataset.flip):cover?1:0,cover:!!cover,book:book||cover,dragging:false,direction:0,dx:0};
}
function moveDrag(event){
  const d=dragIntent;if(!d||d.id!==event.pointerId)return;
  const dx=event.clientX-d.startX,dy=event.clientY-d.startY;d.dx=dx;
  if(!d.dragging){
    if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)*1.18){dragIntent=null;return}
    if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(dy)*1.1)return;
    const direction=dx<0?1:-1;
    if(d.fixed&&direction!==d.fixed){dragIntent=null;return}
    if(!d.cover&&!turnAllowed(direction)){
      if(direction===1)speak($('flip-hint').textContent);
      dragIntent=null;return;
    }
    d.dragging=true;d.direction=direction;
    if(!d.cover&&!prefersStill())beginFlip(direction);
    if(stage.setPointerCapture)try{stage.setPointerCapture(d.id)}catch{}
    d.book.classList.add('dragging-page');
  }
  if(event.cancelable)event.preventDefault();
  if(!d.cover&&flipSession){
    const displacement=Math.max(0,-dx*d.direction);
    const angle=Math.min(177,displacement/Math.max(200,flipSession.width)*180);
    setFlipAngle(angle);
  }
}
function endDrag(event,cancelled=false){
  const d=dragIntent;if(!d||d.id!==event.pointerId)return;dragIntent=null;
  d.book.classList.remove('dragging-page');
  if(stage.hasPointerCapture?.(d.id))try{stage.releasePointerCapture(d.id)}catch{}
  if(!d.dragging)return;
  preventCornerClickUntil=performance.now()+450;
  const displacement=Math.max(0,-d.dx*d.direction);
  const width=flipSession?.width||d.book.clientWidth||300;
  const quick=performance.now()-d.t<420;
  const commit=!cancelled&&(displacement>Math.min(125,width*.20)||(quick&&displacement>47));
  if(d.cover){if(commit)stage.querySelector('.book-lock')?.click();return}
  if(prefersStill()){if(commit&&turnAllowed(d.direction))go(turnTarget(d.direction),false);return}
  settleFlip(commit);
}
stage.addEventListener('pointerdown',startDrag);
window.addEventListener('pointermove',moveDrag,{passive:false});
window.addEventListener('pointerup',e=>endDrag(e));
window.addEventListener('pointercancel',e=>endDrag(e,true));
stage.addEventListener('click',e=>{
  const button=e.target.closest('[data-flip]');if(!button)return;
  e.preventDefault();e.stopPropagation();
  if(performance.now()<preventCornerClickUntil||button.disabled)return;
  requestFlip(Number(button.dataset.flip));
},true);
window.addEventListener('blur',()=>{if(dragIntent){dragIntent.book.classList.remove('dragging-page');dragIntent=null}if(flipSession&&!flipSession.settling)settleFlip(false)});
