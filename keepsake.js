'use strict';
// Celestial keepsakes are rendered entirely on the recipient's device.
// Every relationship has its own visual metaphor and three color editions.
(() => {
  const $k = id => document.getElementById(id);
  const editions = {
    close: { motif:'binary', title:'Kindred Stars', line:'Two lights, one familiar orbit.', variants:[
      ['Twin Flame','#17132f','#694384','#e8b7e8','#fedda4'],['Rose Nebula','#211830','#8a456d','#eeb1c0','#fff0cd'],['Midnight Alloy','#091e32','#3d6990','#a9d2ee','#ffdb9d']]},
    family: {motif:'roots',title:'Roots of Stardust',line:'Different branches. The same sky.',variants:[
      ['Ancient Gold','#0b1a28','#56694b','#b5d4ab','#ffda91'],['Jade Nebula','#092d32','#277c74','#8ddec8','#f4d4a0'],['Amber Night','#241b2c','#99523b','#f0b78b','#ffd88d']]},
    friend: {motif:'comets',title:'Crossing Paths',line:'Two journeys under one universe.',variants:[
      ['Aurora Trails','#111a34','#4c658b','#a9f1df','#ffcf8d'],['Blue Comets','#111936','#3a65ae','#a6cbff','#e7cbff'],['Sunset Passage','#23192d','#a14f79','#ffc38f','#b2d5ed']]},
    acquaintance: {motif:'meteor',title:'A Passing Light',line:'A brief light can still be remembered.',variants:[
      ['Wish at Dusk','#191a36','#775b8e','#b8b3f4','#ffd49c'],['Quiet Horizon','#0e2c39','#206d7c','#a2dbe3','#fff1bf'],['Golden Meteor','#29172d','#955d57','#f2bd96','#ffe8bd']]},
    colleague: {motif:'orbits',title:'Aligned Orbits',line:'Different worlds, moving together.',variants:[
      ['Celestial Mechanics','#101c2b','#3b6185','#acc9ed','#e7c989'],['Copper Eclipse','#211b29','#80594d','#f1bb8d','#d0e3d9'],['Teal Transit','#0b2330','#347b86','#97dfdc','#ead18a']]},
    mentor: {motif:'north',title:'The Guiding Star',line:'A light that helps others find their way.',variants:[
      ['Polaris','#111a37','#45629a','#acccff','#fff0bb'],['Golden Compass','#20202d','#726a50','#d5d5b3','#ffdc89'],['Violet Beacon','#1d1935','#7553a0','#c6bbff','#e8dbff']]},
    undefined: {motif:'moon',title:'An Unwritten Sky',line:'Some constellations need no name.',variants:[
      ['Lunar Reverie','#18182e','#635489','#bdafea','#f8d29d'],['Beyond the Veil','#0c2936','#356b7f','#a3e2df','#d0d5ff'],['Infinite Violet','#251633','#82508c','#e8a8d9','#ffddc3']]}
  };
  const modal = $k('keepsake-dialog'), canvas = $k('keepsake-canvas');
  const ctx = canvas.getContext('2d');
  let current=null, lastEdition=-1;
  const W=1080,H=1500;
  function random(seed){return ()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}}
  function getSeed(){try{return crypto.getRandomValues(new Uint32Array(1))[0]}catch{return Math.floor(Math.random()*4294967296)}}
  function alpha(hex,a){const n=Number.parseInt(hex.slice(1),16);return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'}
  function ellipse(x,y,rx,ry,rot,stroke,width=1,dash=[]){ctx.save();ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot,0,Math.PI*2);ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.stroke();ctx.restore()}
  function line(x1,y1,x2,y2,color,width=1){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
  function halo(x,y,r,color,intensity=.6){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,alpha(color,intensity));g.addColorStop(.20,alpha(color,intensity*.42));g.addColorStop(1,alpha(color,0));ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
  function spark(x,y,r,color,bright=true){
    if(bright)halo(x,y,r*7,color,.28);
    ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x+r*.15,y-r*.13,x+r*.55,y);ctx.quadraticCurveTo(x+r*.15,y+r*.13,x,y+r);ctx.quadraticCurveTo(x-r*.15,y+r*.13,x-r*.55,y);ctx.quadraticCurveTo(x-r*.15,y-r*.13,x,y-r);ctx.fill();
    if(r>10){line(x-r*.8,y,x+r*.8,y,alpha(color,.43));line(x,y-r*1.5,x,y+r*1.5,alpha(color,.38))}
  }
  function arc(x1,y1,bx,by,x2,y2,color,width=2,dash=[]){
    ctx.save();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(x1,y1);ctx.quadraticCurveTo(bx,by,x2,y2);ctx.stroke();ctx.restore();
  }
  function comet(x,y,tx,ty,color,rand){
    const dx=x-tx,dy=y-ty;
    for(let i=0;i<230;i++){const t=rand(),spread=8+55*(1-t);const xx=tx+dx*t+(rand()-.5)*spread,yy=ty+dy*t+(rand()-.5)*spread;ctx.fillStyle=alpha(color,(.05+.55*t)*rand());ctx.beginPath();ctx.arc(xx,yy,.6+rand()*2.5*t,0,Math.PI*2);ctx.fill()}
    for(let j=0;j<3;j++)arc(tx+(j-1)*20,ty+(j-1)*22,(tx+x)/2+dy*.18,(ty+y)/2-dx*.16,x,y,alpha(color,.35-j*.08),4-j);
    halo(x,y,100,color,.55);spark(x,y,24,color);
  }
  function planet(x,y,r,color,shade,random){
    halo(x,y,r*1.8,color,.28);const g=ctx.createRadialGradient(x-r*.45,y-r*.5,5,x,y,r);g.addColorStop(0,color);g.addColorStop(.55,shade);g.addColorStop(1,'#0b132b');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
    ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.clip();
    for(let i=0;i<22;i++){const yy=y-r+random()*r*2;arc(x-r,yy,x,yy+random()*30-15,x+r,yy,alpha(color,.07+random()*.15),1+random()*5)}
    ctx.restore();ctx.strokeStyle=alpha(color,.48);ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,r,Math.PI*.55,Math.PI*1.65);ctx.stroke()
  }
  function constellation(points,links,light,other){
    links.forEach(([a,b])=>line(points[a][0],points[a][1],points[b][0],points[b][1],alpha(light,.52),1.5));
    points.forEach(([x,y],i)=>spark(x,y,i%3===0?10:6,i%3===0?other:light));
  }
  function nebula(v,rand){
    const [,dark,cloud,cold,warm]=v;
    const bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,dark);bg.addColorStop(.5,'#0b1528');bg.addColorStop(1,'#090e19');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    // Soft atmospheric clouds and a granular spiral galaxy, behind the selected motif.
    for(let i=0;i<36;i++){const a=rand()*Math.PI*2,rr=rand()*430;const x=540+Math.cos(a)*rr,y=525+Math.sin(a)*rr*.75;halo(x,y,120+rand()*180,i%4===0?cold:cloud,.10+rand()*.12)}
    const tilt=-.4+rand()*.9;
    for(let i=0;i<9000;i++){
      const arm=i%3,rad=30+Math.pow(rand(),.9)*485;const theta=arm*2.094+rad*.013+(rand()-.5)*(.25+rad/450);
      const xp=Math.cos(theta)*rad,yp=Math.sin(theta)*rad*.53;
      const x=540+xp*Math.cos(tilt)-yp*Math.sin(tilt),y=520+xp*Math.sin(tilt)+yp*Math.cos(tilt);
      const size=.3+Math.pow(rand(),3)*2.3;
      ctx.fillStyle=alpha(i%5===0?warm:i%3===0?cold:cloud,.035+Math.pow(rand(),2)*.30);
      ctx.fillRect(x,y,size,size);
    }
    for(let i=0;i<1100;i++){
      const x=55+rand()*970,y=58+rand()*1390;const size=.35+Math.pow(rand(),4)*2.5;
      ctx.fillStyle=alpha(i%7===0?warm:i%3===0?cold:'#e2edff',.13+rand()*.55);ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fill();
    }
    for(let i=0;i<27;i++){const x=90+rand()*900,y=145+rand()*780;spark(x,y,3+rand()*7,i%4===0?warm:cold)}
    // Intentional quiet area for the lower dedication.
    const fade=ctx.createLinearGradient(0,830,0,1450);fade.addColorStop(0,'#0a102000');fade.addColorStop(.42,'#0a1020d9');fade.addColorStop(1,'#090e19');ctx.fillStyle=fade;ctx.fillRect(0,830,W,670);
  }
  function motif(kind,v,r){
    const [,dark,cloud,cold,warm]=v;
    ctx.save();ctx.beginPath();ctx.rect(94,210,892,715);ctx.clip();
    halo(540,545,350,cloud,.14);
    const thin=alpha(warm,.32);
    ellipse(540,555,312,312,0,thin,1);
    ellipse(540,555,325,325,0,alpha(cold,.24),1,[4,10]);
    if(kind==='binary'){
      ellipse(540,553,312,164,-.58,alpha(cold,.65),2);
      ellipse(540,553,312,164,.62,alpha(warm,.65),2,[6,9]);
      arc(390,626,540,470,696,474,alpha(warm,.7),3);
      halo(390,626,180,warm,.82);spark(390,626,42,warm);
      halo(696,474,170,cold,.72);spark(696,474,34,cold);
      constellation([[280,420],[345,350],[444,380],[488,300],[580,343]],[[0,1],[1,2],[2,3],[3,4]],cold,warm);
    }else if(kind==='roots'){
      const nodes=[[540,765],[540,645],[540,528],[540,419],[414,489],[324,408],[268,342],[473,397],[444,305],[667,495],[756,408],[810,341],[605,406],[637,309],[449,729],[375,780],[620,729],[707,780]];
      const links=[[0,1],[1,2],[2,3],[2,4],[4,5],[5,6],[4,7],[7,8],[2,9],[9,10],[10,11],[9,12],[12,13],[0,14],[14,15],[0,16],[16,17]];
      links.forEach(([a,b])=>{const [x,y]=nodes[a],[xx,yy]=nodes[b];arc(x,y,(x+xx)/2+(r()-.5)*25,(y+yy)/2,xx,yy,alpha(warm,.45),2.5)});
      nodes.forEach(([x,y],i)=>{if(i<4)halo(x,y,60,warm,.38);spark(x,y,i<4?13:i%3===0?11:7,i<4?warm:cold)});
      halo(540,528,110,warm,.30);spark(540,528,25,warm);
    }else if(kind==='comets'){
      ellipse(540,555,300,170,-.58,thin,1,[4,10]);
      ellipse(540,555,300,170,.62,alpha(cold,.32),1,[4,10]);
      comet(721,398,255,732,warm,r);
      comet(708,701,270,355,cold,r);
      halo(535,541,85,'#f2e4cc',.48);spark(535,541,17,'#fff5da');
    }else if(kind==='meteor'){
      planet(390,636,112,cold,cloud,r);ellipse(390,638,181,39,-.36,alpha(cold,.65),2);
      comet(745,404,264,560,warm,r);
      spark(745,404,25,warm);
      constellation([[551,320],[620,289],[679,330],[750,290]],[[0,1],[1,2],[2,3]],cold,warm);
    }else if(kind==='orbits'){
      const centerX=540,centerY=555;
      for(let i=0;i<3;i++){ellipse(centerX,centerY,143+i*78,83+i*48,-.42,alpha(i===1?cold:warm,.55),1.8,i===2?[6,7]:[])}
      halo(centerX,centerY,115,warm,.6);spark(centerX,centerY,33,warm);
      planet(667,478,43,cold,cloud,r);planet(350,635,34,warm,cloud,r);planet(765,638,26,cold,cloud,r);
      ellipse(765,638,43,13,-.45,alpha(warm,.64),2);
      [[417,490],[584,631],[744,415],[299,562]].forEach(([x,y])=>spark(x,y,7,warm));
    }else if(kind==='north'){
      const x=540,y=478;
      for(let i=0;i<16;i++){const a=i*Math.PI/8;line(x+Math.cos(a)*89,y+Math.sin(a)*89,x+Math.cos(a)*267,y+Math.sin(a)*267,alpha(cold,i%4===0?.4:.14),i%4===0?2:1)}
      ellipse(x,y,185,185,0,alpha(warm,.6),2);ellipse(x,y,208,208,0,thin,1,[3,8]);
      halo(x,y,240,warm,.7);spark(x,y,92,warm);spark(x,y,22,'#fffbe1');
      arc(540,540,320,690,540,813,alpha(cold,.68),2,[2,7]);spark(540,813,13,cold);
      ctx.fillStyle=alpha(warm,.8);ctx.font='23px Georgia';ctx.textAlign='center';ctx.fillText('N',x,y-230);
    }else{
      glowMoon(540,520,157,cold,warm,cloud);
      constellation([[298,402],[373,335],[449,371],[507,297],[582,329]],[[0,1],[1,2],[2,3],[3,4]],cold,warm);
      constellation([[652,699],[729,625],[802,668],[849,583]],[[0,1],[1,2],[2,3]],cold,warm);
      arc(288,706,540,877,795,691,alpha(warm,.32),1,[5,8]);
    }
    ctx.restore();
  }
  function glowMoon(x,y,r,cold,warm,cloud){
    halo(x,y,r*2.1,cold,.23);
    const grad=ctx.createLinearGradient(x-r,y-r,x+r,y+r);grad.addColorStop(0,warm);grad.addColorStop(.52,cold);grad.addColorStop(1,cloud);
    ctx.save();ctx.fillStyle=grad;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.arc(x+r*.45,y-r*.20,r*.91,0,Math.PI*2,true);ctx.fill('evenodd');ctx.restore();
    ellipse(x,y,r+30,r+30,0,alpha(warm,.45),1.3,[3,8]);spark(x+r*.55,y-r*.45,13,warm)
  }
  function fitText(text,y,maxWidth,size,color,italic=false){
    let s=size;
    while(s>19){ctx.font=(italic?'italic ':'')+s+'px Georgia';if(ctx.measureText(text).width<=maxWidth)break;s--}
    ctx.fillStyle=color;ctx.textAlign='center';ctx.fillText(text,W/2,y);
  }
  function wrapped(text,width,size){
    ctx.font='italic '+size+'px Georgia';const words=text.split(' ');let lines=[],l='';
    for(const w of words){const t=l?l+' '+w:w;if(ctx.measureText(t).width>width&&l){lines.push(l);l=w}else l=t}if(l)lines.push(l);return lines;
  }
  function ornament(x,y,reflectX,reflectY,color){
    ctx.save();ctx.translate(x,y);ctx.scale(reflectX,reflectY);ctx.strokeStyle=alpha(color,.8);ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(0,90);ctx.lineTo(0,15);ctx.quadraticCurveTo(0,0,15,0);ctx.lineTo(90,0);ctx.stroke();
    ctx.beginPath();ctx.moveTo(11,65);ctx.quadraticCurveTo(11,14,65,11);ctx.stroke();
    spark(23,23,10,color,false);ctx.restore()
  }
  function draw(relationship,forceNext=false){
    const item=editions[relationship]||editions.friend;
    const seed=getSeed(), r=random(seed);
    const num=forceNext&&lastEdition>=0?(lastEdition+1)%item.variants.length:Math.floor(r()*item.variants.length);
    lastEdition=num;const v=item.variants[num], [variant,dark,cloud,cold,warm]=v;
    current={seed,variant,item,relationship};canvas.width=W;canvas.height=H;
    nebula(v,r);motif(item.motif,v,r);
    ctx.textAlign='center';ctx.fillStyle=alpha(warm,.9);ctx.font='25px Georgia';ctx.fillText('THE LITTLE BOOK OF YOU',540,118);
    fitText(variant.toUpperCase(),165,865,22,alpha(cold,.86));
    ctx.strokeStyle=alpha(warm,.7);ctx.lineWidth=2;ctx.strokeRect(36,36,W-72,H-72);
    ctx.strokeStyle=alpha(warm,.44);ctx.lineWidth=1;ctx.strokeRect(52,52,W-104,H-104);
    ornament(70,70,1,1,warm);ornament(1010,70,-1,1,warm);ornament(70,1430,1,-1,warm);ornament(1010,1430,-1,-1,warm);
    line(340,950,472,950,alpha(warm,.55));line(608,950,740,950,alpha(warm,.55));spark(540,950,14,warm);spark(510,950,5,cold,false);spark(570,950,5,cold,false);
    fitText(item.title,1028,870,70,'#fff2d5');
    const titles=chosen().map(m=>m[0]);
    fitText(titles.slice(0,2).join(' · '),1076,870,29,cold,true);
    if(titles.length>2)fitText(titles.slice(2).join(' · '),1110,870,29,cold,true);
    fitText('FOR LITTLE STAR',1152,870,26,warm);
    const q=path().quote.replace(/^“|”$/g,'');const lines=wrapped('“'+q+'”',850,36);
    lines.forEach((l,i)=>fitText(l,1212+i*47,855,36,'#f6ebd7',true));
    fitText('With warmth, Waz',1380,850,31,warm,true);
    const serial=seed.toString(16).toUpperCase().padStart(8,'0').slice(0,8);
    fitText('CELESTIAL KEEPSAKE  ·  '+serial,1420,850,18,alpha(cold,.7));
    $k('keepsake-name').textContent=item.title+' · '+variant;
    $k('keepsake-caption').textContent='Your chosen moments appear on this picture. It’s made in your browser. Save it only if you’d like to.';
    canvas.setAttribute('aria-label',item.title+', '+variant+' celestial keepsake for Little Star');
  }
  function show(){
    const relationship=path().id;lastEdition=-1;modal.showModal();draw(relationship);
  }
  function saveCard(){
    if(!current)return;
    const filename='little-star-'+current.item.title.toLowerCase().replace(/[^a-z]+/g,'-')+'-'+current.variant.toLowerCase().replace(/[^a-z]+/g,'-')+'.png';
    // Download exactly the previewed card, without re-randomizing it.
    canvas.toBlob(blob=>{
      if(!blob){$k('keepsake-status').textContent='Unable to create the PNG. Try again.';return}
      const a=document.createElement('a');const url=URL.createObjectURL(blob);a.href=url;a.download=filename;
      document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);
      $k('keepsake-status').textContent='Your PNG is ready to save.';
    },'image/png');
  }
  window.openCelestialKeepsake=show;
  $k('keepsake-regenerate').addEventListener('click',()=>{draw(path().id,true);$k('keepsake-status').textContent='A new sky is ready.'});
  $k('keepsake-save').addEventListener('click',saveCard);
  $k('keepsake-close').addEventListener('click',()=>modal.close());
  modal.addEventListener('close',()=>{$k('keepsake-status').textContent=''});
})();
