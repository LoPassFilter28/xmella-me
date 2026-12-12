// The music playhead is the clock. Skipping a render never slows down the score.
(()=>{
  const el=id=>document.getElementById(id);
  const stage=el('stage'),audio=el('audio'),canvas=el('scene'),seek=el('seek'),choice=el('choices');
  const intro=el('intro'),notice=el('notice'),ink=new Ink(el('ink'));
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const body=document.body;
  const duration=110;
  let cover=true,renderer,ready=false,fatal=false,requested='auto',level=matchMedia('(pointer:coarse)').matches?1:2;
  let px=0,py=0,mx=0,my=0,idle,timer,frameTime=0,lastCost=0,slow=0,fast=0;
  let dirty=true,usingGL=false,audioCtx,analyser,data,source,scrubbing=false,waiting=false;
  let cTime=0,then=0;
  function announce(text,life=2900){
    clearTimeout(timer);notice.textContent=text;
    timer=setTimeout(()=>{notice.textContent=''},life);
  }
  function icon(id,name,label,key){
    const b=el(id);b.querySelector('use').setAttribute('href','#i-'+name);
    b.setAttribute('aria-label',label);b.title=label+(key?' ('+key+')':'');
  }
  function controls(){
    clearTimeout(idle);body.classList.remove('idle');
    if(!cover&&!audio.paused&&choice.hidden&&!scrubbing&&!waiting)idle=setTimeout(()=>{
      if(!cover&&!audio.paused&&choice.hidden&&!scrubbing&&!waiting&&!stage.querySelector('.tools :focus-visible, .tools:focus-visible'))body.classList.add('idle');
    },2400);
  }
  function closeSettings(){
    choice.hidden=true;el('tune').setAttribute('aria-expanded','false');controls()
  }
  function unavailable(err){
    console.warn('Using the Canvas 2D interpretation.',err);
    ready=false;fatal=true;usingGL=false;body.classList.remove('live');dirty=true;
    for(const radio of choice.querySelectorAll('input')){radio.disabled=radio.value!=='ink';radio.checked=!radio.disabled}
    if(!cover)announce('Canvas 2D mode');
  }
  function loadGL(){
    try{renderer=new Observatory(canvas);fatal=false;ready=false}
    catch(err){unavailable(err)}
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();unavailable('Graphics paused')});
  canvas.addEventListener('webglcontextrestored',()=>{
    for(const r of choice.querySelectorAll('input')){r.disabled=false;r.checked=r.value===requested}
    loadGL();dirty=true;
  });
  // Optional live transient analysis. The 24 synchronized envelopes are always available offline.
  function meter(){
    if(!window.AudioContext||location.protocol==='file:')return;
    try{
      if(!audioCtx)audioCtx=new AudioContext();
      audioCtx.resume().then(()=>{
        if(source||audioCtx.state!=='running')return;
        const meterNode=audioCtx.createAnalyser();meterNode.fftSize=512;meterNode.smoothingTimeConstant=.62;
        source=audioCtx.createMediaElementSource(audio);
        source.connect(audioCtx.destination);source.connect(meterNode);
        analyser=meterNode;data=new Uint8Array(analyser.frequencyBinCount);
      }).catch(()=>{});
    }catch{}
  }
  function render(now){
    requestAnimationFrame(render);
    if(document.hidden||el('studio').open)return;
    if(!ready&&!fatal){
      try{ready=renderer.ready();if(ready)dirty=true}catch(err){unavailable(err)}
    }
    const playing=!cover&&!audio.paused;
    const dt=Math.min(150,Math.max(0,now-frameTime));
    if(!dirty&&((cover&&reduce.matches)||(!cover&&!playing)))return;
    const wantGL=ready&&!fatal&&requested!=='ink'&&level>=0;
    const limit=cover?30:wantGL?60:30;
    if(!dirty&&dt<1000/limit-1.5)return;
    if(playing&&wantGL&&requested==='auto'&&frameTime&&!dirty){
      lastCost=lastCost*.92+dt*.08;
      slow=lastCost>(level>0?43:86)?slow+1:Math.max(0,slow-2);
      fast=lastCost<19?fast+1:0;
      if(slow>19||fast>210&&level<2){
        level=clamp(level+(slow>19?-1:1),-1,2);slow=fast=0;lastCost=20;
        if(level<0)announce('Canvas 2D mode for smoother playback');
      }
    }
    frameTime=now;
    const f=1-Math.exp(-Math.max(dt,12)/190);
    mx+=(px-mx)*f;my+=(py-my)*f;
    let time=cover?(reduce.matches?0:cTime):Math.min(duration,audio.currentTime||0);
    if(!cover&&!scrubbing)updateTime(time);
    if(playing&&analyser){
      analyser.getByteFrequencyData(data);
      window.transient=(data[11]+data[12]+data[13])/(3*255);
    }
    if(cover&&then&&now-then<220)cTime+=(now-then)/1000;
    then=now;
    try{
      if(wantGL){
        renderer.paint(time,cover,requested==='auto'?level:+requested,mx,my);
      }else ink.paint(time,cover,0,mx,my);
      if(usingGL!==wantGL){usingGL=wantGL;body.classList.toggle('live',usingGL);}
      dirty=false;
    }catch(err){if(wantGL)unavailable(err);else throw err}
  }
  function updateTime(t){
    el('clock').textContent=String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0');
    el('progress').style.width=Math.min(t/duration*100,100)+'%';
    if(!scrubbing)seek.value=t;
    seek.setAttribute('aria-valuetext',el('clock').textContent+' of 01:50');
  }
  function home(ended=false){
    const moveFocus=stage.contains(document.activeElement);
    cover=true;audio.pause();if(audio.readyState)audio.currentTime=0;
    scrubbing=false;waiting=false;dirty=true;then=0;mx=my=px=py=0;
    body.classList.add('cover');body.classList.remove('idle');
    el('invitation').textContent=ended?'Replay':'Play';el('enter').setAttribute('aria-label',ended?'Replay Living Library':'Play Living Library');
    updateTime(0);closeSettings();notice.textContent='';
    if(moveFocus)el('enter').focus({preventScroll:true});
  }
  function play(){
    meter();
    if(cover){
      cover=false;dirty=true;then=0;mx=my=px=py=0;
      intro.querySelector('button').blur();body.classList.remove('cover');
      if(audio.readyState)audio.currentTime=0;
    }
    if(audio.error)audio.load();
    notice.textContent='';waiting=false;controls();
    audio.play().catch(e=>{
      if(e.name==='AbortError')return;
      home(false);announce('Audio could not start. Check the connection and try again.',6000);
    });
  }
  function toggle(){if(cover||audio.paused)play();else audio.pause()}
  function jump(t){
    if(cover)return;
    const at=clamp(t,0,109.999);
    audio.currentTime=at;updateTime(at);dirty=true;controls();
  }
  function volume(){
    audio.muted=!audio.muted;
    icon('sound',audio.muted?'mute':'volume',audio.muted?'Unmute':'Mute','M');controls();
  }
  function repeat(){
    audio.loop=!audio.loop;
    el('loop').setAttribute('aria-pressed',String(audio.loop));controls();
  }
  const root=document.documentElement;
  const fs=()=>document.fullscreenElement||document.webkitFullscreenElement;
  async function fullscreen(){
    try{
      if(fs()) await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
      else await (root.requestFullscreen||root.webkitRequestFullscreen).call(root);
    }catch{announce('Fullscreen is unavailable in this window.')}
  }
  function changed(){
    icon('full',fs()?'exit':'expand',fs()?'Exit fullscreen':'Fullscreen','F');
    dirty=true;controls();
  }
  if(!(root.requestFullscreen||root.webkitRequestFullscreen)||document.fullscreenEnabled===false)el('full').hidden=true;
  document.addEventListener('fullscreenchange',changed);document.addEventListener('webkitfullscreenchange',changed);
  audio.addEventListener('pause',()=>{icon('pause','play','Play','Space');controls();dirty=true});
  audio.addEventListener('play',()=>{icon('pause','pause','Pause','Space');dirty=true;controls()});
  audio.addEventListener('playing',()=>{waiting=false;notice.textContent='';controls()});
  audio.addEventListener('waiting',()=>{if(!cover){waiting=true;controls();setTimeout(()=>{if(waiting&&!cover)announce('Loading audio…')},550)}});
  audio.addEventListener('ended',()=>home(true));
  audio.addEventListener('seeked',()=>{dirty=true;if(!cover)updateTime(audio.currentTime)});
  el('enter').addEventListener('click',play);
  el('pause').addEventListener('click',toggle);
  el('sound').addEventListener('click',volume);
  el('loop').addEventListener('click',repeat);
  el('home').addEventListener('click',()=>home());
  el('full').addEventListener('click',fullscreen);
  el('tune').addEventListener('click',()=>{
    choice.hidden=!choice.hidden;el('tune').setAttribute('aria-expanded',String(!choice.hidden));controls()
  });
  choice.addEventListener('change',event=>{
    requested=event.target.value;slow=fast=0;level=matchMedia('(pointer:coarse)').matches?1:2;lastCost=18;
    dirty=true;closeSettings();el('tune').focus();
  });
  seek.addEventListener('pointerdown',()=>{scrubbing=true;controls()});
  seek.addEventListener('input',()=>jump(+seek.value));
  for(const ev of ['pointerup','pointercancel','change','blur'])seek.addEventListener(ev,()=>{scrubbing=false;controls()});
  stage.addEventListener('pointermove',e=>{
    if(!reduce.matches){
      px=clamp(2*e.clientX/innerWidth-1,-1,1);py=clamp(2*e.clientY/innerHeight-1,-1,1);
    }
    if(!cover&&(e.pointerType!=='touch'||e.buttons))controls();
  });
  stage.addEventListener('pointerleave',()=>{px=py=0});
  stage.addEventListener('click',e=>{
    if(e.target.closest('button,#transport,fieldset'))return;
    if(!choice.hidden){closeSettings();return}
    if(cover)return;
    if(body.classList.contains('idle')||e.pointerType==='touch')controls();
    else toggle();
  });
  window.addEventListener('keydown',e=>{
    if(el('studio').open||e.altKey||e.ctrlKey||e.metaKey)return;
    const key=e.key.toLowerCase();
    if(key==='tab'){controls();return}
    if(key==='escape'){if(!choice.hidden){closeSettings();el('tune').focus()}else if(!cover&&!fs())home();return}
    if(e.target.matches('input[type="radio"]'))return;
    if(e.target.matches('button')&&(key===' '||key==='enter')&&!body.classList.contains('idle'))return;
    if(e.target===seek&&['arrowup','arrowdown','home','end'].includes(key))return;
    if(key===' '||key==='k')toggle();
    else if(key==='m')volume();
    else if(key==='f'&&!el('full').hidden)fullscreen();
    else if(key==='l'&&!cover)repeat();
    else if(!cover&&['arrowleft','arrowright'].includes(key))jump(audio.currentTime+(key==='arrowright'?5:-5));
    else return;
    e.preventDefault();controls();
  });
  window.addEventListener('resize',()=>{dirty=true});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&!audio.paused)audio.pause();
    dirty=true;then=0;
  });
  ink.paint(0,true,0,0,0);loadGL();requestAnimationFrame(render);
})();
