import {chapters} from "./score.js"
import {views} from "./stage.js"

const paths={
  back:'<path d="M21 12H3m7-7-7 7 7 7"/>',
  next:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
  eye:'<path d="M2 12Q12-4 22 12 12 28 2 12Z"/><circle cx="12" cy="12" r="3.5"/>',
  lab:'<path d="M2 10v4m4-8v12m4-15v18m4-15v12m4-10v8m4-6v4"/>',
  film:'<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m10 9 5 3-5 3Z"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  record:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2.5"/><path d="M5 12a7 7 0 0 1 7-7m0 14a7 7 0 0 0 7-7"/>',
  play:'<path fill="currentColor" d="M6 4 20 12 6 20Z"/>',
  pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',
  stop:'<rect x="5" y="5" width="14" height="14" rx="1" fill="currentColor"/>',
  source:'<path d="M3 6h18M3 12h11M3 18h6m9-4v8m-4-4h8"/>',
  add:'<path d="M12 4v16M4 12h16"/>',
  jack:'<path d="M6 14 16 4l4 4-10 10-4-4Zm2-2 4 4m6-10 4-4M8 16l-6 6M5 13l6 6"/>',
  screen:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8m-4-3v3M8 10v2m4-5v8m4-6v4"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',
  collapse:'<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',
  orbit:'<ellipse cx="12" cy="12" rx="10" ry="4"/><path d="M8 9c1-9 7-9 8 0M8 15c1 9 7 9 8 0"/>',
  prev:'<path d="M5 5v14M19 5 8 12l11 7Z" fill="currentColor"/>',
  skip:'<path d="M19 5v14M5 5l11 7-11 7Z" fill="currentColor"/>',
  repeat:'<path d="m15 2 4 4-4 4m4-4H8a5 5 0 0 0-5 5m6 11-4-4 4-4m-4 4h11a5 5 0 0 0 5-5"/>',
  volume:'<path d="M3 9h4l5-4v14l-5-4H3Z M15 9q3 3 0 6m3-9q6 6 0 12"/>',
  mute:'<path d="M3 9h4l5-4v14l-5-4H3Z M16 10l5 5m-5 0 5-5"/>',
  book:'<path d="M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1zM12 6v14"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  v0:[0,120,240].map(a=>'<ellipse cx="12" cy="8.6" rx="5.2" ry="6.9" transform="rotate('+a+' 12 12)"/>').join(""),
  v1:[0,1,2,3,4].map(i=>'<path d="M2 '+(8+i*2)+'q5 -10 10 -2t10 -2"/>').join(""),
  v2:'<path d="m12 2 9 5v10l-9 5-9-5V7zm0 20V12L3 7m9 5 9-5M7 9v6l5 3 5-3V9l-5-3Z"/>',
  v3:'<ellipse cx="12" cy="12" rx="4" ry="11" transform="rotate(42 12 12)"/><ellipse cx="12" cy="12" rx="4" ry="11" transform="rotate(-42 12 12)"/>',
  v4:'<path d="M2 19h20L15 8l-3 5-4-9ZM5 19l4-8 4 8m1 0 2-4 3 4"/>',
  c0:'<circle cx="12" cy="8" r="6.2"/><circle cx="8.4" cy="14.6" r="6.2"/><circle cx="15.6" cy="14.6" r="6.2"/>',
  c1:'<path d="M13 13a1 1 0 0 1-2 0 2 2 0 0 1 4 0 3.5 3.5 0 0 1-7 0 5.5 5.5 0 0 1 11 0 8.5 8.5 0 0 1-17 0A11 11 0 0 1 15 2"/>',
  c2:'<circle cx="8.5" cy="12" r="6.75"/><circle cx="15.5" cy="12" r="6.75"/><path d="m10 8 4 4-4 4"/>',
  c3:'<path d="m12 2 9 5v10l-9 5-9-5V7zm0 0v20M3 7l18 10M3 17 21 7M3 7l9 15 9-15ZM3 17 12 2l9 15Z"/>',
  c4:'<path d="M3 4h18v16H3zm6 0v16m6-16v16M3 10h18M3 15h18"/><path d="M4 5h4v4H4zm6 6h4v3h-4zm6 5h4v3h-4z" fill="currentColor"/>',
  c5:'<path d="M2 12C2 2 9 6 12 12s10 10 10 0-7-6-10 0-10 10-10 0Z"/>',
  c6:'<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 20V12L3 7m9 5 9-5M12 2v10M3 17l9-5 9 5"/>'
}
export const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+paths[name]+'</svg>'
const btn=(id,text,path,cls="")=>`<button class="icon ${cls}" id="${id}" title="${text}" aria-label="${text}">${icon(path)}</button>`
const option=(id,path,title,note)=>`<button class="option" id="${id}">${icon(path)}<span><b>${title}</b><small>${note}</small></span>${icon("check")}</button>`

export function mount(){
 document.getElementById("studio").innerHTML=`
  <header><div class="wrap mast">
    <a class="home" href="../" aria-label="Back to xMella.me">${icon("back")}<span>xMella<span>.me</span></span></a>
    <div class="identity">Discrete Math</div>
    <nav class="layouts" aria-label="Layout">
      <a href="../math/" data-layout="visual">${icon("eye")}Visualizer</a>
      <a href="../discrete/" data-layout="lab">${icon("lab")}Sound Lab</a>
    </nav>
    <a id="movie" href="../math/film.html" aria-haspopup="dialog">${icon("film")}Film</a>
  </div></header>
  <main id="player">
    <div class="sky"><canvas id="silk" aria-hidden="true"></canvas></div>
    <div class="hero wrap">
      <section class="info" aria-labelledby="title">
        <div id="eyebrow" class="micro"></div>
        <h1 id="title"></h1>
        <div id="metadata"></div>
        <p id="intro"></p>
        <div class="actions">
          <button id="play" class="solid"></button>
          <button id="source" class="outline" aria-haspopup="dialog">${icon("source")}Audio source${icon("down")}</button>
        </div>
        <div id="notice" role="status"></div>
      </section>
      <section class="art" aria-label="Visual stage">
        <div class="dust" aria-hidden="true"></div>
        <div id="surface" tabindex="0" role="img"><canvas></canvas><canvas hidden></canvas></div>
        <div class="corner"><span id="gesture"></span>${btn("focus","Immersive view (F)","expand","outline")}</div>
        <div id="modes" role="group" aria-label="Visual mode">${views.map(([name,,help],i)=>`<button title="${help}" data-view="${i}">${icon("v"+i)}${name}</button>`).join("")}</div>
      </section>
    </div>
    <section class="deck wrap" aria-label="Playback">
      <div class="deckhead">
        <div class="titleline"><span id="index" class="micro"></span><h2 id="playing"></h2><span id="formula"></span></div>
        <div class="tools">
          <button id="loopPart" class="outline">${icon("repeat")}Loop chapter</button>
          ${btn("repeat","Repeat track","repeat")}${btn("mute","Mute (M)","volume")}
          <input id="volume" type="range" min="0" max="100" value="80" aria-label="Volume">
        </div>
      </div>
      <div class="transport">
        ${btn("prev","Previous chapter","prev")}${btn("mini","Play","play","solid")}
        <time id="time">0:00</time>
        <div class="seek"><canvas id="wave" aria-hidden="true"></canvas>
          <input id="seek" aria-label="Playback position" type="range" min="0" max="56" value="0" step="0.01">
        </div>
        <time id="duration">0:56</time>${btn("next","Next chapter","skip")}
      </div>
      <nav class="score" id="chapters" aria-label="Score chapters">${chapters.map((part,i)=>`
        <button style="--chapter:${part.color}" title="${part.title}" aria-label="${part.label}, ${part.title}, ${i*8} seconds">
          ${icon("c"+i)}<span>${part.label}</span>
        </button>`).join("")}</nav>
      <div class="annotation"><p id="cue"></p><button id="learn">${icon("book")}<span></span>${icon("next")}</button></div>
    </section>
  </main>
  <section id="study" aria-labelledby="studytitle" hidden>
    <div class="readbar">
      <div class="wrap">
        <button id="returnStage" aria-label="Return to stage">${icon("back")}<span>Stage</span></button>
        <div class="pager">${btn("earlier","Previous lesson","back")}<span id="lesson"></span>${btn("later","Next lesson","next")}</div>
        <button id="listen" class="solid"></button>
      </div>
    </div>
    <div class="wrap spread">
      <article><div class="micro" id="chapterTag"></div><h2 id="studytitle"></h2>
        <p id="theory"></p><p id="music"></p>
        <div class="experiment"><p id="prompt"></p><div id="figure" aria-hidden="true"></div><div id="choices"></div><output id="answer"></output></div>
      </article>
      <aside>
        <div class="subhead"><h3 id="figureTitle"></h3><button id="hold" class="outline"></button></div>
        <div id="diagram"></div>
        <p id="diagramnote"></p>
        <div class="subhead"><h3 id="lens"></h3><span id="level"></span></div>
        <div id="meters">${["Bass","Mid","Treble"].map(b=>`<span>${b}<i></i></span>`).join("")}</div>
        <p id="mapping"></p>
      </aside>
    </div>
  </section>
  <dialog id="sources" aria-labelledby="sourceTitle">
    <div class="dlghead"><h2 id="sourceTitle">Audio source</h2>${btn("close","Close sources","close","outline")}</div>
    ${option("original","record","Cardinality","Original score · 120 BPM · 0:56")}
    ${option("local","lab","Local track","On this device")}
    ${option("browse","add","Add a track","Choose or drop an audio file. It stays on this device.")}
    <input type="file" id="file" accept="audio/*,.wav,.mp3,.m4a,.flac,.ogg,.aac,.opus" hidden>
    <div class="micro">Live audio</div>
    <label id="inputLabel">Input device<select id="input"><option value="">System default</option></select></label>
    ${option("connect","jack","Connect input","Microphone, line-in or audio interface")}
    ${option("share","screen","Tab or system audio","Choose a source and enable audio sharing.")}
    <button id="end" class="outline">Disconnect live audio</button>
    <p class="note" id="privacy">Live audio drives the visuals with monitoring off to prevent feedback.</p>
    <label id="outputLabel">Playback output<select id="output"><option value="">System default</option></select></label>
    <p class="note" id="deviceNote"></p>
    <div id="sourceMessage" role="status"></div>
  </dialog>
  <dialog id="film" aria-label="The Hidden Code"></dialog>
  <div id="drop" hidden>Drop an audio file to play it locally</div>`
}
