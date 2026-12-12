// Audio lives in this tab. No microphone, recorder, persistent storage or remote analysis.
(()=>{
  const $=id=>document.getElementById(id),box=$('studio'),audio=$('ownAudio'),seek=$('liveSeek');
  const names=['Corona','Pelagos','Iris'],eq=new Float32Array(64),sound=new Float32Array(4);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let mouse=[0,0],goal=[0,0],gfx,ctx,meter,trackNode,liveNode,bins,stream,url,kind='',generation=0;
  let scene=0,raf,clock=2,prev=0,rolling=0,hideTimer,msgTimer,playing=false;
  function message(s){
    clearTimeout(msgTimer);$('feedback').textContent=s;
    if(s)msgTimer=setTimeout(()=>message(''),5400);
  }
  function wake(){
    clearTimeout(hideTimer);box.classList.remove('quiet');
    if(playing)hideTimer=setTimeout(()=>{
      if(playing&&!box.querySelector(':focus-visible:is(button,input)'))box.classList.add('quiet')
    },2900);
  }
  function updateState(){
    playing=kind==='stream'||(kind==='file'&&!audio.paused);
    $('playLocal').setAttribute('aria-label',playing?'Pause':'Play');
    $('playLocal').querySelector('use').setAttribute('href',playing?'#i-pause':'#i-play');
    wake();
  }
  function changeScene(n){
    scene=(scene+n+names.length)%names.length;
    $('sceneName').textContent='0'+(scene+1)+'  ·  '+names[scene];wake();
  }
  function setup(){
    if(!ctx){
      ctx=new AudioContext();
      meter=ctx.createAnalyser();meter.fftSize=4096;meter.smoothingTimeConstant=.52;
      meter.minDecibels=-88;meter.maxDecibels=-14;
      bins=new Uint8Array(meter.frequencyBinCount);
      trackNode=ctx.createMediaElementSource(audio);
      trackNode.connect(ctx.destination);trackNode.connect(meter);
    }
    ctx.resume().catch(()=>message('Select the audio source again to enable sound.'));
  }
  function reset(){
    generation++;kind='';message('');audio.pause();
    if(audio.hasAttribute('src')){audio.removeAttribute('src');audio.load()}
    if(url){URL.revokeObjectURL(url);url=null}
    if(liveNode){liveNode.disconnect();liveNode=null}
    if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}
    $('localTrack').value='';$('share').disabled=false;
    $('sources').hidden=false;$('listening').hidden=true;box.classList.remove('active');
    $('now').textContent='';$('liveTime').textContent='';seek.value=0;
    sound.fill(0);eq.fill(0);rolling=0;updateState();
  }
  function start(type,label){
    kind=type;$('sources').hidden=true;$('listening').hidden=false;box.classList.add('active');
    $('now').textContent=label;
    $('playLocal').hidden=seek.hidden=$('liveTime').hidden=type==='stream';
    $('stopInput').textContent=type==='stream'?'Stop sharing':'Change audio';
    updateState();
  }
  async function open(file){
    reset();const id=generation;
    try{
      setup();
      audio.src=file?(url=URL.createObjectURL(file)):$('audio').src;
      start('file',file?file.name:'Spooks · PiK0 Remix');
      await audio.play();
    }catch(e){if(id===generation){reset();message('Could not open this track. Try an MP3, M4A or WAV file.')}}
  }
  async function share(){
    reset();const id=generation;$('share').disabled=true;
    try{
      setup();
      const selected=await navigator.mediaDevices.getDisplayMedia({
        video:true,audio:{suppressLocalAudioPlayback:false},systemAudio:'include',selfBrowserSurface:'exclude'
      });
      selected.getVideoTracks().forEach(t=>t.stop());
      if(id!==generation||!box.open){selected.getTracks().forEach(t=>t.stop());return}
      const track=selected.getAudioTracks().find(t=>t.readyState==='live');
      if(!track){selected.getTracks().forEach(t=>t.stop());reset();message('No sound was shared. Select a playing tab and turn on “Share audio”.');return}
      stream=selected;liveNode=ctx.createMediaStreamSource(new MediaStream([track]));
      liveNode.connect(meter); // The original tab already plays the sound.
      track.addEventListener('ended',()=>{if(id===generation){reset();message('Audio sharing ended.')}},{once:true});
      start('stream','Shared audio');
    }catch(e){
      if(id!==generation)return;
      reset();message(e.name==='NotAllowedError'?'Sharing cancelled. You can open a local track instead.':'Audio sharing is unavailable here. Try a desktop browser or open a file.');
    }
  }
  function analyse(dt){
    if(!kind){
      for(let i=0;i<64;i++)eq[i]=.16+.1*Math.sin(clock*1.2+i*.47);
      sound.set([.09,.20,.13,0]);return;
    }
    if(!playing)return;
    meter.getByteFrequencyData(bins);
    let low=0,mid=0,hi=0;
    for(let i=0;i<64;i++){
      const hz=32*Math.pow(520,i/64),a=Math.floor(hz*meter.fftSize/ctx.sampleRate);
      const b=Math.min(bins.length,Math.max(a+1,Math.ceil(hz*1.1025*meter.fftSize/ctx.sampleRate)));
      let sum=0;for(let n=a;n<b;n++)sum+=bins[n]*bins[n];
      const e=Math.min(1,Math.sqrt(sum/Math.max(1,b-a))/255*(.98+.013*i));
      eq[i]+=(e-eq[i])*(1-Math.exp(-dt*(e>eq[i]?34:8)));
      if(i<16)low+=eq[i];else if(i<43)mid+=eq[i];else hi+=eq[i];
    }
    sound[0]=low/16;sound[1]=mid/27;sound[2]=hi/21;
    rolling+=(sound[0]-rolling)*(1-Math.exp(-dt*3));
    sound[3]=Math.max(Math.min(1,(sound[0]-rolling)*3.2),sound[3]*Math.exp(-dt*7));
  }
  function fallback(){
    let c=$('aether'),el=c.cloneNode();c.replaceWith(el);
    const g=el.getContext('2d');
    return {render(t,m,f,s){
      const w=el.width=innerWidth,h=el.height=innerHeight,r=Math.min(w,h);
      g.fillStyle='#030b17';g.fillRect(0,0,w,h);g.translate(w/2,h/2);
      g.globalCompositeOperation='lighter';g.lineWidth=.8;
      for(let j=0;j<92;j++){
        const b=j*.068,q=f[j%64],k=(m===1?173:m===2?341:33);
        g.strokeStyle='hsla('+(k+34*Math.sin(b+t*.3))+',75%,67%,.39)';g.beginPath();
        for(let i=0;i<=400;i++){
          const a=i*Math.PI/200,p=.3+.053*Math.cos(7*a+t+b)+q*.09+.028*Math.sin(4*a-t+b*2);
          const rad=m===0?p:Math.sin(4*a+b*.27+t*.14)*p;
          const x=m===1?w*(i/400-.5):r*rad*Math.cos(a);
          const y=m===1?r*(.16*Math.sin(3*a+b+t)+.06*Math.cos(5*a+.2*b-t)+.3*(j/92-.5)+q*.18):r*rad*Math.sin(a);
          g.lineTo(x,y)
        }
        g.stroke();
      }
    }}
  }
  function frame(now){
    if(!box.open)return;
    raf=requestAnimationFrame(frame);
    let dt=Math.min(.09,(now-prev)/1000);
    if(dt<.015||(!kind&&dt<.032))return;
    prev=now;
    analyse(dt);
    if(playing||(!kind&&!reduced.matches))clock+=dt*(1+sound[0]*.37+sound[3]*.52);
    for(let i=0;i<2;i++)mouse[i]+=(goal[i]-mouse[i])*dt*4;
    gfx.render(clock,scene,eq,sound,mouse);
  }
  function toggle(){if(kind==='file'){if(audio.paused)audio.play().catch(()=>message('Unable to resume.'));else audio.pause()}}
  function fmt(t){return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')}
  function position(){
    if(kind!=='file'||!isFinite(audio.duration))return;
    seek.max=audio.duration;seek.value=audio.currentTime;
    $('liveTime').textContent=fmt(audio.currentTime)+' / '+fmt(audio.duration);
  }
  function route(){
    if(location.hash==='#live'){
      if(box.open)return;
      if(!document.body.classList.contains('cover'))$('home').click();
      box.showModal();prev=0;changeScene(0);
      if(!gfx){
        try{gfx=new Constellations($('aether'));$('aether').addEventListener('webglcontextlost',()=>{gfx=fallback()})}
        catch(e){console.warn('Canvas rendering',e);gfx=fallback()}
      }
      raf=requestAnimationFrame(frame);
    }else if(box.open){
      reset();cancelAnimationFrame(raf);box.close();$('launch').focus({preventScroll:true});
    }
  }
  function leave(){history.replaceState(null,'',location.pathname+location.search);route()}
  if(!navigator.mediaDevices?.getDisplayMedia){
    $('share').hidden=true;$('hint').textContent='Your audio stays on this device. This browser does not offer screen audio sharing.';
  }
  const root=document.documentElement;
  if(!root.requestFullscreen||!document.fullscreenEnabled)$('studioFull').hidden=true;
  $('studioFull').onclick=async()=>{
    try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen()}
    catch{message('Fullscreen unavailable.')}
  };
  document.addEventListener('fullscreenchange',()=>{
    $('studioFull').querySelector('use').setAttribute('href',document.fullscreenElement?'#i-exit':'#i-expand');
    $('studioFull').setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Fullscreen');
  });
  for(const evt of ['play','pause'])audio.addEventListener(evt,updateState);
  for(const evt of ['loadedmetadata','timeupdate','durationchange'])audio.addEventListener(evt,position);
  audio.onended=()=>{reset();$('pick').focus()};
  audio.onerror=()=>{if(kind==='file'&&audio.error){reset();message('Unsupported audio. Try a different file.')}};
  seek.oninput=()=>{if(isFinite(audio.duration))audio.currentTime=Number(seek.value)};
  $('exitStudio').onclick=leave;$('pick').onclick=()=>$('localTrack').click();
  $('localTrack').onchange=e=>{const f=e.target.files[0];if(f)open(f)};
  $('example').onclick=()=>open();$('share').onclick=share;$('playLocal').onclick=toggle;
  $('stopInput').onclick=()=>{reset();$('pick').focus()};
  $('prev').onclick=()=>changeScene(-1);$('next').onclick=()=>changeScene(1);
  box.oncancel=e=>{e.preventDefault();leave()};
  box.ondragover=e=>e.preventDefault();
  box.ondrop=e=>{e.preventDefault();const f=e.dataTransfer.files[0];if(f)open(f)};
  box.onpointermove=e=>{
    if(!reduced.matches)goal=[e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1];
    wake();
  };
  box.onpointerdown=wake;
  box.onkeydown=e=>{
    if(e.altKey||e.metaKey||e.ctrlKey)return;
    wake();
    if(e.target===seek||e.key==='Tab')return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight')changeScene(e.key==='ArrowLeft'?-1:1);
    else if(e.key.toLowerCase()==='f')$('studioFull').click();
    else if(e.key===' '&&!e.target.closest('button'))toggle();
    else return;
    e.preventDefault();
  };
  addEventListener('pagehide',()=>{if(box.open)reset()});
  addEventListener('hashchange',route);route();
})();
