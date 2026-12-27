'use strict';
// A gift link can carry a WhatsApp destination in its URL fragment.
// The number is never hard-coded into the repo or sent to any service
// until the recipient explicitly opens WhatsApp.
(() => {
  const $g=id=>document.getElementById(id);
  const setup=$g('gift-setup-dialog'), number=$g('gift-number'), output=$g('gift-link');
  function normalize(value){
    const normalized=value.trim().replace(/^\+/, '').replace(/[\s()-]/g,'');
    return /^[1-9][0-9]{7,14}$/.test(normalized)?normalized:'';
  }
  function destination(){
    try{return normalize(new URLSearchParams(location.hash.slice(1)).get('wa')||'')}catch{return ''}
  }
  function sendWhatsApp(){
    const field=$g('guest-note'),text=field?.value.trim()||'';
    const status=$g('toast');
    if(!text){if(status)status.textContent='Write a little note first, if you’d like.';field?.focus();return}
    const message='Hi Waz! A little note from Little Star, after reading The Little Book of You:\n\n'+text;
    const phone=destination();
    if(phone&&!confirm('Open your note in WhatsApp for +'+phone+'? Only continue if you recognize this number.'))return;
    const url='https://wa.me/'+phone+'?text='+encodeURIComponent(message);
    // This opens the WhatsApp compose experience, not an automatic send.
    // The recipient can review, edit and choose to send the message.
    const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';document.body.append(link);link.click();link.remove();
    if(status)status.textContent=phone?'If WhatsApp opens, check the chat. Press Send there when you’re ready.':'If WhatsApp opens, check the chat. Select Waz as the recipient, then press Send.';
  }
  window.sendGuestbookWhatsApp=sendWhatsApp;
  window.giftNumber=destination;
  $g('gift-plain').onclick=()=>{
    output.value=location.origin+location.pathname;
    $g('gift-copy').disabled=false;
    $g('gift-status').textContent='This link contains no WhatsApp number.';
  };
  window.giftHasWhatsApp=()=>!!destination();
  function makeLink(){
    const phone=normalize(number.value);
    if(!phone){$g('gift-status').textContent='Enter a WhatsApp number with the country code and no leading zero.';output.value='';$g('gift-copy').disabled=true;number.focus();return}
    const url=new URL(location.href);url.hash=new URLSearchParams({wa:phone}).toString();output.value=url.toString();
    $g('gift-copy').disabled=false;$g('gift-status').textContent='This link contains your number. Share it directly with someone you trust.';
  }
  function openSetup(){
    if(!setup.open)setup.showModal();
    $g('gift-setup-title').tabIndex=-1;
    $g('gift-setup-title').focus();
  }
  $g('gift-form').addEventListener('submit',e=>{e.preventDefault();makeLink()});
  number.addEventListener('input',()=>{output.value='';$g('gift-copy').disabled=true;$g('gift-status').textContent=''});
  $g('gift-copy').addEventListener('click',async()=>{
    if(!output.value)return;
    try{await navigator.clipboard.writeText(output.value);$g('gift-status').textContent='Gift link copied. You can send it to Little Star.'}
    catch{output.select();$g('gift-status').textContent='Select and copy the link above.'}
  });
  $g('gift-close').addEventListener('click',()=>setup.close());
  setup.addEventListener('close',()=>{if(location.hash==='#prepare')history.replaceState(null,'',location.pathname+location.search)});
  function checkSetup(){if(location.hash==='#prepare')openSetup()}
  window.addEventListener('hashchange',()=>{checkSetup();if(state.page===8)render()});
  checkSetup();
})();
