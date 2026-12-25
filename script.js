(() => {
  const cfg = window.BIRTHDAY_CONFIG || {};
  const $ = (s) => document.querySelector(s);
  const names = cfg.name || 'Beautiful';
  document.title = `Happy Birthday, ${names} ♡`;
  $(".hero h1").innerHTML = `<em>happiest birthday Jenilll!</em>`;
  $('#birthdayMessage').textContent = cfg.birthdayMessage || '';
  const photoImgs = document.querySelectorAll('.photo img');
  photoImgs.forEach((img,i) => { if(cfg.photos?.[i]) img.src = cfg.photos[i]; });
  document.querySelectorAll('.caption').forEach((el,i) => { if(cfg.captions?.[i]) el.textContent=cfg.captions[i]; });
  const letter = cfg.letter || '';
  $('.letter-heading').hidden = true;
  const audio = $('#music'); audio.src = cfg.music || '/music/birthday.mp3';
  const musicBtn = $('#musicBtn');
  let musicStarted = false;
  musicBtn.addEventListener('click', async () => {
    try {
      if (audio.paused) { await audio.play(); musicStarted=true; musicBtn.classList.add('playing'); $('#musicLabel').textContent='Playing'; musicBtn.setAttribute('aria-label','Pause background music'); }
      else { audio.pause(); musicBtn.classList.remove('playing'); $('#musicLabel').textContent='Music'; musicBtn.setAttribute('aria-label','Play background music'); }
    } catch { toast('Add music/birthday.mp3 to include your song ♡'); }
  });
  audio.addEventListener('error',()=>{ if(musicStarted) toast('Add music/birthday.mp3 to include your song ♡'); musicBtn.classList.remove('playing'); $('#musicLabel').textContent='Music'; });
  $('#openBtn').addEventListener('click',()=>{ showPage('cake'); startMusic(); });
  document.querySelectorAll('.next-page').forEach(button=>button.addEventListener('click',()=>showPage(button.dataset.next)));
  function showPage(id){const page=document.getElementById(id);if(!page)return;page.hidden=false;if(id==='final')document.getElementById('siteFooter').hidden=false;page.scrollIntoView({behavior:'smooth',block:'start'});}
  async function startMusic(){try{await audio.play();musicStarted=true;musicBtn.classList.add('playing');$('#musicLabel').textContent='Playing'}catch{}}
  $('#lightBtn').addEventListener('click',()=>{const flames=[...document.querySelectorAll('.flame')];const light=flames.some(f=>f.classList.contains('off'));flames.forEach(f=>f.classList.toggle('off',!light));$('#lightBtn').innerHTML=light?'✦ &nbsp; Blow the candles':'✦ &nbsp; Light the candles';$('#cakeMessage').textContent=light?'A little light for your very special day ✨':'The candles are out. Make a wish...'});
  $('#wishBtn').addEventListener('click',()=>{const flames=[...document.querySelectorAll('.flame')];const row=document.querySelector('.candle-row');row.classList.remove('blow');void row.offsetWidth;row.classList.add('blow');flames.forEach((f,i)=>setTimeout(()=>f.classList.add('off'),220+i*100));$('#lightBtn').innerHTML='✦ &nbsp; Light the candles';$('#cakeMessage').textContent='Make a wish, handsome... 😊';toast('Whoosh! Make a wish 😊')});
  $('#cutBtn').addEventListener('click',()=>{const section=$('#cake');section.classList.remove('cut');void section.offsetWidth;section.classList.add('cut');setTimeout(()=>section.classList.remove('cut'),2600);document.querySelectorAll('.flame').forEach((f,i)=>setTimeout(()=>f.classList.add('off'),i*90));$('#lightBtn').innerHTML='✦ &nbsp; Light the candles';$('#cakeMessage').textContent='Your birthday deserves all the happiness in the world! ♡';confetti(90);});
  $('#unwrapBtn').addEventListener('click',()=>{const wrap=$('#giftWrap');if(!wrap.classList.contains('open')){wrap.classList.add('open');$('#revealMessage').classList.add('show');$('#unwrapBtn').textContent='Sending you all my love ♡';confetti(110);setTimeout(()=>$('#revealMessage').scrollIntoView({behavior:'smooth',block:'center'}),500)}});
  let typed=false;
  $('#envelope').addEventListener('click',()=>{const envelope=$('#envelope');if(envelope.classList.contains('open')) return;envelope.classList.add('open');$('#tapNote').textContent='A little something from my heart...';const panel=$('#letterContent');panel.classList.add('show');if(!typed){typed=true;typeText($('#typedLetter'),letter,18)}setTimeout(()=>panel.scrollIntoView({behavior:'smooth',block:'center'}),850)});
  $('#backTop').addEventListener('click',()=>$('#welcome').scrollIntoView({behavior:'smooth'}));
  function typeText(el,text,speed){let i=0;const timer=setInterval(()=>{el.textContent+=text[i++]||'';if(i>=text.length)clearInterval(timer)},speed)}
  function confetti(n){const root=$('#confetti');const colors=['#f0bd8b','#e884a0','#fff0d4','#c85e82','#d8a8bb'];for(let i=0;i<n;i++){const bit=document.createElement('i');bit.style.left=Math.random()*100+'%';bit.style.background=colors[i%colors.length];bit.style.setProperty('--drift',(Math.random()*180-90)+'px');bit.style.animationDelay=(Math.random()*.75)+'s';bit.style.animationDuration=(2+Math.random()*1.8)+'s';root.appendChild(bit);setTimeout(()=>bit.remove(),4500)}}
  let toastTimer; function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  const petalRoot=$('.petals');for(let i=0;i<19;i++){const p=document.createElement('i');p.className='petal';p.style.left=Math.random()*100+'%';p.style.animationDuration=(9+Math.random()*12)+'s';p.style.animationDelay=(-Math.random()*18)+'s';p.style.opacity=.3+Math.random()*.5;petalRoot.appendChild(p)}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('reveal');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.section').forEach(el=>observer.observe(el));
})();
(() => {
  const cake=document.querySelector('#cakeArt');
  if(cake && !cake.querySelector('.slice-piece')) {
    const slice=document.createElement('div');
    slice.className='slice-piece';
    slice.setAttribute('aria-hidden','true');
    cake.appendChild(slice);
    const knife=document.createElement('div');
    knife.className='cake-knife';
    knife.setAttribute('aria-hidden','true');
    cake.appendChild(knife);
  }
})();
