export const storyCSS = `
.ds{--hair:color-mix(in srgb,currentColor 20%,transparent);--wash:color-mix(in srgb,currentColor 6%,transparent)}
.ds .d-hero{--u:0;--v:0;perspective:110cqw}
.ds .d-top{z-index:3}
.ds .d-top button:hover{text-decoration:underline;text-underline-offset:.26em}
.ds .d-hero .d-photo,.d-data,.d-week,.d-notes,.ds .d-code{transition:translate .55s ease-out,scale .66s,rotate .7s;translate:calc(var(--u)*-1.65cqw) calc(var(--v)*-1.65cqw)}
:is(.ds-mirage,.ds-cove,.ds-grove,.ds-after) .d-hero .d-photo{scale:1.065}
.d-data,.d-week,.d-notes,.ds .d-code{rotate:1 -1 0 calc((var(--u) + var(--v))*9deg)}
.d-week i:nth-child(10){animation:x-breathe 2.8s infinite alternate ease-in-out}
.x-edition,.x-measure,.x-connect{position:absolute;right:6%;bottom:3%;font:500 1.32cqw/1.2 monospace;letter-spacing:.06em;pointer-events:none}
.x-edition{background:var(--paper);color:var(--ink-d);padding:.5em .8em;border-radius:var(--curve)}
:is(.ds-void,.ds-signal,.ds-alpine,.ds-cove,.ds-after,.ds-mirage,.ds-grove,.ds-grid,.ds-sol,.ds-study,.ds-swell,.ds-hertz,.ds-form,.ds-muse) .x-edition{background:none;bottom:4%}
.ds-form .x-edition,.ds-grid .x-edition{display:none}
.x-measure{bottom:6%;right:15%;background:var(--paper);padding:.55em 1em}
.ds-grid .x-measure{right:8%;bottom:8%}
.x-glass{position:absolute;right:36%;top:25%;height:17%;width:17%;background:#2759dd;border:1px solid white;border-radius:1.7cqw;box-shadow:0 1cqw 2cqw #163ba44d;display:none}
.d-hero .sky{position:absolute;pointer-events:none;width:100%;height:100%;inset:0;z-index:-1}
.ds .d-hero .sky-current{opacity:.28;mask-image:linear-gradient(to right,transparent 13%,black 78%);z-index:-2}
.x-connect{background:#c9fe6c;color:#121813;right:4%;bottom:16%;border-radius:2px;transform:rotate(-7deg);padding:1em;box-shadow:0 1em 2em #0005}
.ds-signal .d-code{box-shadow:0 2cqw 5cqw #0009}
.ds-orbit .d-hero{background:radial-gradient(ellipse at 80% 45%,#9245ff,transparent 57%)}
.ds-orbit .sky-warp{opacity:.75;mask-image:linear-gradient(to right,transparent 2%,black 80%)}
.d-space{z-index:0;translate:calc(var(--u)*4cqw) calc(var(--v)*4cqw);transition:translate .45s,rotate .8s,filter .6s}
.d-space i:nth-child(2),.d-space i:nth-child(3){animation:x-breathe 3s infinite alternate ease-in-out}
.d-space i:nth-child(3){animation-delay:-2s}
.x-orbits{position:absolute;right:6%;top:26%;font-size:4cqw;rotate:-13deg}
.x-botany,.x-pin,.x-plus,.x-tag,.x-braces{position:absolute;right:7%;top:21%;font:6cqw/1.1 sans-serif;color:var(--tint);rotate:16deg}
.x-botany{color:#fafdcb;background:#415726;border-radius:50%;padding:.23em .29em;animation:x-rotate 24s linear infinite}
.x-seal{position:absolute;width:12cqw;height:12cqw;color:var(--on-tint);background:var(--tint);border-radius:50%;left:48%;bottom:9%;font:600 10px "Outfit Variable",sans-serif;animation:x-rotate 26s linear infinite}
.ds-sprint .x-seal{top:20%;left:auto;right:6%}
.ds-sprint .d-lead h1{letter-spacing:-.045em}
.ds-hertz .d-hero .sky-ion{width:80%;left:34%;height:130%;top:-7%;z-index:-2;mix-blend-mode:multiply}
.ds-hertz .d-photo{width:37cqw;height:37cqw;top:14.8cqw;right:7.5cqw;outline-width:.7cqw}
.x-film{position:absolute;right:2.5%;height:73%;width:2cqw;bottom:7%;background:repeating-linear-gradient(var(--ink-d) 0 1.4cqw,transparent 1.4cqw 3cqw);opacity:.52}
.ds-muse .d-lead h1{font-style:italic;font-size:10.6cqw}
.ds-muse .d-photo{mask-image:linear-gradient(to right,transparent,#000 34%)}
.d-hero .sky-prismatoid{inset:6% 0 auto auto;width:23%;height:40%;z-index:0;rotate:14deg;translate:calc(var(--u)*-5cqw) calc(var(--v)*-5cqw);transition:translate .5s}
.d-hero .sky-relief{opacity:.44;mask-image:linear-gradient(to right,#000,transparent 40%,transparent 60%,#000)}
.ds-alpine .d-hero .sky-relief{opacity:.45;filter:brightness(.5);z-index:-2;mask-image:linear-gradient(to bottom,transparent 55%,#000)}
.ds-swell .d-hero .sky-sonar{top:35%;height:55%;opacity:.5;mix-blend-mode:screen;z-index:0}
.ds-swell .x-edition{background:#0047bd}
.ds-cove .d-hero .sky-veil{top:-12%;opacity:.69}
.ds-after .sky-warp{mix-blend-mode:screen;opacity:.8}
.ds-after .d-lead{filter:drop-shadow(0 .3em 1em #0c0611)}
.x-rings{position:absolute;left:4%;top:15%;width:42%;height:78%;rotate:-22deg}
.x-rings i{border:.08cqw solid var(--ink-d);border-radius:50%;position:absolute;inset:calc(var(--i)*.55cqw);opacity:.52;scale:calc(1 - var(--i)*.023) 1}
.x-pin,.x-tag{width:1.6em;height:1.6em;border-radius:36%;display:grid;place-items:center;background:var(--tint);color:var(--on-tint);font-size:3.7cqw;box-shadow:0 .3em .65em #10204225;top:19%;right:4%}
.x-tag{right:39%;top:72%;font-size:5.8cqw;border-radius:50%;rotate:-8deg;background:#ff5c32;color:#160f1a}
.x-plus{color:#ff5a92;right:34%;top:17%;font-size:8cqw}
.x-braces{position:absolute;top:67%;right:7%;font:bold 6cqw/1 monospace;rotate:0deg;letter-spacing:-.15em}
.x-sun{position:absolute;top:26%;right:12%;width:18cqw;aspect-ratio:1;border:1px solid #ebffd5cc;border-radius:50%;box-shadow:0 0 0 1.4cqw #fff2,0 0 0 3cqw #fff1,0 0 0 5cqw #fff1;mix-blend-mode:screen;animation:x-breathe 5s ease-in-out infinite alternate}
.x-screen{position:absolute;inset:19% 4% 6% 46%;background:radial-gradient(var(--ink-d) .112cqw,transparent .16cqw);background-size:.58cqw .58cqw;mask-image:linear-gradient(35deg,#000,transparent 74%);pointer-events:none}
.x-cross{font:4.6cqw monospace;position:absolute;inset:45% 25% auto auto;translate:calc(var(--u)*31cqw) calc(var(--v)*44cqw);transition:translate .28s}
@keyframes x-breathe{to{scale:1.09;translate:0 -1.1cqw}}
@keyframes x-rotate{to{rotate:360deg}}
.ds:not(.ds-prism) .d-body{padding:5cqw 6cqw;font-size:clamp(15px,1.85cqw,26px);background:linear-gradient(to bottom,var(--wash),transparent 50%)}
.ds .d-body small{font:500 .76em/1.5 "Outfit Variable",sans-serif;letter-spacing:.07em;opacity:.85}
.ds .d-body h3{font:500 clamp(25px,3.5cqw,58px)/1.1 var(--display);margin:.35em 0 .6em;letter-spacing:-.035em;text-wrap:balance}
.ds .d-body h2{text-wrap:balance}
.d-body p{line-height:1.55;text-wrap:pretty}
.d-body .x-flex,.d-body .x-tabs,.d-body .x-list>div,.d-body .x-set{display:flex;gap:.7em;align-items:center;justify-content:space-between;flex-wrap:wrap}
.x-tabs{margin-bottom:1.45em}
.d-body .x-tabs{justify-content:start}
.d-body .x-tabs button{font-size:.91em;padding:.56em 1em;transition:background .24s,color .24s}
.d-body button{transition:background .22s,transform .28s}
.d-body button:hover{background:var(--wash)}
.ds .d-body .d-btn:hover{background:var(--tint)}
.x-slab,.x-money,.x-facts,.x-practice,.x-sample,.x-ticket,.x-plan,.x-columns,.x-filmstrip{min-width:0}
.x-slab,.x-facts,.x-ticket{border:1px solid var(--hair);border-radius:var(--curve);padding:clamp(15px,3cqw,60px);background:var(--wash)}
.x-columns,.x-plan{display:grid;gap:4cqw;grid-template-columns:minmax(0,1.18fr) minmax(0,1fr);align-items:center}
.x-columns>*,.x-plan>*{min-width:0}
.x-columns article:not([hidden]),.x-exhibit figure:not([hidden]){animation:x-pop .48s ease-out}
@keyframes x-pop{from{opacity:0;translate:0 .45em}}
.x-columns article{margin-bottom:1.5em}
.x-columns .x-console{background:#17191e;color:#f8faff}
.x-console pre{font-size:.88em;white-space:pre-wrap;line-height:1.6;color:#b0facb}
.x-feed{display:grid;gap:.6em;margin-bottom:1em;font-size:.83em}
.x-feed code:first-child{color:var(--tint);animation:x-pop .5s ease-out}
.x-practice,.x-sample{padding:1em;text-align:center;background:#fff;color:#252442;border-radius:var(--curve);font-size:2em;transition:.4s}
.x-practice b{display:block;transition:.22s}
.x-practice p{font-size:.48em}
.x-slide{display:block;margin-top:1.5em;font-size:.92em}
.ds .x-slide input{width:100%}
.x-slide output,.x-columns output{font-variant-numeric:tabular-nums;display:block;margin-top:.72em}
.x-intro{margin-top:5cqw;padding:5cqw 0;border-top:1px solid var(--hair);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:.4em 5cqw}
.x-intro small{grid-column:1/-1}
.ds .x-intro h3{font-size:clamp(27px,4.6cqw,65px);margin:0}
.x-facts,.x-filmstrip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1em}
.x-facts b,.x-money b,.x-ticket b,.x-ticket output{display:block;font:500 clamp(20px,3.6cqw,60px)/1.15 var(--display);margin-top:.26em;letter-spacing:-.045em}
.x-money b{font-size:6cqw}
.ds-ledger .x-slab,.ds-ledger .x-facts{background:#fff;color:#182847;box-shadow:0 .7em 1.4em #21447209}
.x-months{display:flex;height:25cqw;min-height:128px;gap:1%;margin:1em auto;align-items:end}
.ds .d-body .x-months button{height:100%;font-size:.82em;display:flex;flex-direction:column;align-items:center;flex:1;padding:0;gap:.5em;border:0;justify-content:end}
.x-months i{flex:none;width:90%;background:var(--tint);opacity:.42;border-radius:.45em .45em 0 0;transition:height .38s}
.ds .x-months button[aria-pressed=true]{background:none;color:var(--tint)}
.x-months button:hover i,.x-months button[aria-pressed=true] i{opacity:1}
.x-universe{height:42cqw;overflow:hidden;position:relative;background:radial-gradient(circle,#6731ce,#160e33);border-radius:var(--curve);display:grid;place-items:center}
.x-universe>div{position:absolute;width:75%;height:70%;animation:x-rotate var(--period,9s) linear infinite}
.x-universe i{position:absolute;inset:0;border:1px solid #fff6;border-radius:50%;rotate:33deg}
.x-universe i:after{content:"";position:absolute;top:38%;left:-4%;width:9%;aspect-ratio:1;background:radial-gradient(circle at 30% 24%,#ffe8ac,#ff74ba,#9e2291);border-radius:50%}
.x-universe i:nth-child(2){rotate:-35deg;filter:hue-rotate(60deg)}
.x-universe i:nth-child(3){rotate:133deg;filter:hue-rotate(190deg)}
.x-universe b{font:500 4.8cqw var(--display);color:white}
.x-view,.x-exhibit figure,.x-earth,.x-print,.x-tide,.x-route{position:relative;overflow:hidden;border-radius:var(--curve)}
.x-view{aspect-ratio:1/1;display:grid;place-items:center;background:var(--wash)}
.ds .x-view img,.ds .x-exhibit img,.ds .x-route img,.ds .x-print img{display:block;margin:0;height:100%;width:100%;max-height:none;object-fit:cover;transform-origin:var(--focus,50% 50%);transition:transform .58s cubic-bezier(.2,.8,.22,1),filter .35s,width .45s}
.ds .x-view button{position:absolute;bottom:5%;right:6%;background:var(--paper);color:var(--ink-d);font-size:.8em}
.x-product .x-flex{margin:1.25em 0}
.x-product strong{font-size:1.5em}
.ds .x-bag{margin-top:2em}
.x-bag .x-flex{padding-block:.72em}
.ds .x-bag button{padding:.25em .72em}
.x-bag [data-cart]{border-block:1px solid var(--hair)}
.ds .x-zoom img{transform:scale(1.72)}
.x-exhibit figure{height:42cqw}
.x-exhibit figcaption{position:absolute;bottom:2cqw;left:2cqw;color:white;background:#131313bb;padding:.45em 1em;border-radius:var(--curve);font-size:.89em}
.x-exhibit .x-flex{margin-top:1.15em}
.ds .x-filmstrip button{padding:.5em;font-size:.95em;border-color:transparent;text-align:left}
.ds .x-filmstrip img{height:17cqw;margin-bottom:.64em}
.ds .x-filmstrip button[aria-pressed=true]{color:inherit;background:var(--wash);border-color:var(--hair)}
.d-body :is(.x-product,.x-plan) label{font-size:.92em;display:flex;align-items:center;flex-wrap:wrap;gap:.6em;margin:.85em 0}
.x-ticket{position:relative;overflow:hidden;background:var(--tint);color:var(--on-tint);padding:3cqw;box-shadow:0 .9em 2em #130f3014}
.x-ticket:before{content:"";display:block;background:repeating-linear-gradient(90deg,currentColor 0 2px,transparent 2px 5px,currentColor 5px 6px,transparent 6px 10px);height:1.5em;opacity:.52;margin-bottom:1.5em}
.ds .x-ticket b,.ds .x-ticket output{font:500 1.2em/1.5 "Outfit Variable",sans-serif;letter-spacing:0;white-space:pre-line}
.ds .x-ticket p{font-size:.83em;margin-top:1em}
.ds .x-ticket button{border-color:currentColor;font-size:.9em;margin-top:1.45em}
.ds .x-list>div,.ds .x-set{border:0;border-top:1px solid var(--hair);border-radius:0;padding:1.2em 0}
.x-list strong,.x-set span{flex:1}
.ds .x-set{width:100%;text-align:left;gap:1em;padding-inline:.6em}
.ds .x-set.chosen-set span:before{content:"✓ "}
.ds .x-set+.d-btn{margin-top:1em}
.x-earth{width:100%;aspect-ratio:1.34;background:radial-gradient(ellipse,#143966,#070f23);margin:auto}
.x-earth canvas{position:absolute;left:-13%;width:126%;height:100%}
.ds [data-total]{font:500 3.6cqw var(--display);margin:1em auto}
.x-print,.x-route,.x-tide{height:26cqw}
.x-print:after{content:"";position:absolute;inset:0;background:radial-gradient(circle at center,transparent 0 35%,var(--ink-d) 39%);background-size:var(--dot-size) var(--dot-size)}
.x-tide{background:linear-gradient(to top,#51daff var(--tide),#083fba var(--tide));transition:background .5s}
.x-route svg,.x-tide svg{position:absolute;inset:0;width:100%;height:100%;background:#0002;fill:none;stroke:white;stroke-width:2;stroke-dasharray:5}
.x-columns circle{fill:#152c33;stroke-dasharray:none;transition:.35s}
.x-columns .chosen-node{fill:#ff6643;stroke-width:4}
.ds .d-body .d-result:empty{margin:0}
.ds .d-body .d-result:not(:empty){border-left:3px solid var(--tint);padding:.65em 1em;background:var(--wash)}
.ds .d-body [data-top]{padding:.65em 0}
@container(max-width:580px){
.x-columns,.x-plan,.x-intro{grid-template-columns:1fr;gap:1.3em}
.x-view{aspect-ratio:1.5}.x-ticket{padding:1.2em}
.x-facts{gap:.56em}.ds .x-facts b{font-size:4.5cqw}
.ds .x-facts small{font-size:3.4cqw}
.x-filmstrip{gap:.2em}.ds .x-filmstrip button{font-size:.76em}
.ds .x-exhibit .x-flex button{font-size:.8em;padding:.62em .56em}
.ds .x-exhibit figure{height:65cqw}
.x-print,.x-route,.x-tide{height:53cqw}
.x-money b{font-size:8cqw}.ds .d-body .x-months button{font-size:2.65cqw}
.ds [data-total]{font-size:7cqw}
.ds .d-body .x-tabs button{font-size:.88em}
.x-edition,.x-measure,.x-connect,.x-film,.x-plus,.x-pin,.x-tag,.x-braces,.x-botany,.x-rings{display:none}
.ds .x-seal{width:21cqw;height:21cqw;top:auto;bottom:10cqw;left:12%}
.ds .d-hero .sky-veil,.ds .d-hero .sky-prismatoid,.ds .d-hero .sky-sonar,.ds .d-hero .sky-ion{inset:auto 0 0;height:58cqw;width:100%}
.ds .d-hero .sky-prismatoid{width:42%;height:40%;bottom:0}
.x-screen{inset:auto 7% 8%;height:52cqw}
.d-hero .x-cross{top:auto;bottom:24%;font-size:10cqw}
.ds .d-hero .d-lead{z-index:1}
.ds .d-hero .sky-warp{opacity:.42}
}
.ds.has-sky .d-hero>canvas.sky{inset:0;z-index:0;width:100%;height:100%;opacity:var(--veil);mix-blend-mode:normal;rotate:none;translate:none;filter:hue-rotate(var(--hue));mask-image:linear-gradient(to right,transparent 4%,#0009 38%,#000 80%)}
.ds.has-sky .d-hero>*:not(canvas){z-index:1}
.ds.has-sky .d-hero>.d-photo,.ds.has-sky .d-hero>.d-light{z-index:-1}
.ds.has-sky .x-earth{display:grid;place-items:center;color:#baffa3;font-size:12cqw}
.ds.has-sky .d-hero .d-stars{pointer-events:none}
@media(prefers-reduced-motion:reduce){.ds *{animation:none!important;transition:none!important}}
`
