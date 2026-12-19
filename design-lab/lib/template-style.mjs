export const templateCSS = `
.ds,.ds *,.dp,.dp *{box-sizing:border-box}
.ds,.dp{container-type:inline-size;background:var(--paper);color:var(--ink-d);font:400 16px/1.4 'Outfit Variable',sans-serif;text-align:left;isolation:isolate;overflow-wrap:anywhere;color-scheme:normal}
:is(.ds,.dp) :is(button,input){border:none;background:none;font:inherit;color:inherit;cursor:pointer;padding:0;accent-color:var(--tint);letter-spacing:normal}
:is(.ds,.dp) button:focus-visible{outline:2px solid currentColor;outline-offset:3px}
.ds :is(h1,h2,p,figure,pre),.dp p{margin:0}
.ds [hidden],.dp [hidden]{display:none!important}
.ds .d-hero{position:relative;height:58cqw;display:flex;align-items:center;padding:9cqw 6cqw 3cqw;isolation:isolate;overflow:hidden}
.d-top{display:flex;justify-content:space-between;align-items:center;position:absolute;inset:0 6cqw auto;height:9cqw;gap:1em;border-bottom:.1cqw solid color-mix(in srgb,currentColor 25%,transparent);font-size:1.56cqw}
.d-top b{font:600 2.45cqw/1 var(--display);letter-spacing:-.05em}
.d-lead{width:48%;position:relative;z-index:1;pointer-events:none}
.d-lead button{pointer-events:auto}
.ds .d-lead h1,.ds .d-body h2{font:600 7.55cqw/.98 var(--display);letter-spacing:-.057em;text-wrap:balance}
.ds .d-lead p{margin:2cqw 0 3cqw;max-width:35cqw;font-size:1.74cqw;text-wrap:pretty;opacity:.89}
.ds button.d-btn{background:var(--tint);color:var(--on-tint);padding:1.38cqw 2.2cqw;font-size:1.6cqw;border-radius:var(--curve);font-weight:550;transition:transform .3s,box-shadow .3s}
.ds button.d-btn:hover{transform:translateY(-.22em);box-shadow:0 .4em 1.7em color-mix(in srgb,var(--tint) 33%,transparent)}
.d-photo,.d-data,.d-week,.d-notes,.ds .d-code{position:absolute;right:6cqw;width:40cqw;top:13cqw;height:40cqw;border-radius:var(--curve);object-fit:cover;z-index:-1}
.ds .d-body{padding:5cqw 6cqw;outline:none;border-top:1px solid color-mix(in srgb,currentColor 25%,transparent);font-size:clamp(15px,1.7cqw,23px)}
.d-body small{letter-spacing:.08em;opacity:.8}
.ds .d-body h2{font-size:max(28px,5cqw);margin:1.4cqw 0 4cqw}
.d-row,.d-mix{display:flex;gap:.65em;align-items:center;flex-wrap:wrap;margin-bottom:1.5em}
.d-mix{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr))}
.ds .d-body button,.d-body input:not([type=range]){font:inherit;border:1px solid color-mix(in srgb,currentColor 33%,transparent);padding:.54em .92em;border-radius:var(--curve)}
.d-body input:not([type=range]){max-width:100%;background:white;color:black}
.ds .d-body button[aria-pressed=true]{background:var(--ink-d);color:var(--paper)}
.d-body input[type=range]{display:block;width:95%;margin:.9em 0;accent-color:var(--tint)}
.d-body img{width:100%;display:block;max-height:58cqw;object-fit:cover;border-radius:var(--curve);margin-bottom:1em}
.d-reading{padding:2em;border-radius:var(--curve);background:color-mix(in srgb,currentColor 7%,transparent);margin:1.5em 0}
.d-reading p,.d-reading pre{max-width:60ch;white-space:pre-wrap;margin-top:1em;overflow-wrap:anywhere;line-height:1.6}
.ds .d-body [data-top]{display:block;margin-top:2em;border:0;padding:0;font-size:.85em}
.d-result{display:block;margin-top:1.2em}
.ds-ledger .d-lead{align-self:flex-start;margin-top:6cqw}
.ds-ledger .d-lead h1{font-size:5.8cqw}
.d-data,.d-week{padding:3cqw;background:#fff;color:#172139;box-shadow:0 2cqw 3cqw #10275012;font-size:1.65cqw}
.d-data b{font-size:4.6cqw;letter-spacing:-.05em}
.d-data em{color:#167852;background:#d9fbeb;border-radius:2em;padding:.3em .55em;font:inherit}
.d-bars{height:19cqw;display:flex;align-items:flex-end;gap:2%;margin:2cqw auto;background:repeating-linear-gradient(#8299af33 0 1px,transparent 1px 25%)}
.d-data :is(.d-bars,.d-months){display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:2%}
.d-data .d-months{text-align:center;font-variant-numeric:tabular-nums;font-size:.8em}
.d-bars i{flex:1;background:var(--tint);border-radius:.6cqw .6cqw 0 0;transition:height .42s}
.d-bars i:nth-child(3n+1){opacity:.55}
.ds-prism .d-hero{background:radial-gradient(ellipse at 70% 50%,#4c217a,transparent 68%)}
.d-light,.d-stars{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.d-stars{background:radial-gradient(1px 1px at 11% 16%,#fffc,transparent) 0 0/37px 41px,linear-gradient(90deg,var(--paper),transparent 65%);pointer-events:none}
.ds-prism .d-lead h1{font-size:9cqw}
.ds-prism .d-btn{box-shadow:0 0 2cqw color-mix(in srgb,var(--tint) 40%,transparent),inset 0 1px 0 white}
.ds .d-code{font:1.85cqw/1.5 monospace;padding:4cqw 3cqw;border:.12cqw solid #8886;background:#191d1f;color:#fff;border-radius:var(--curve);white-space:pre-wrap}
.d-code span{color:#acff8f}
.ds-signal .d-lead h1{font-size:6.35cqw}
.ds-signal .d-hero{background-image:radial-gradient(#a3dc562c .09cqw,transparent .12cqw);background-size:2cqw 2cqw}
.d-space{position:absolute;inset:13cqw 4cqw auto auto;width:44cqw;height:44cqw;transition:rotate .8s,filter .65s}
.d-space i,.d-planet{position:absolute;inset:12%;border-radius:50%;background:radial-gradient(at 28% 20%,#fff6cd,#ff9e73 21%,#ff2b95 51%,#9f1cc3 72%,#b4a1ff);box-shadow:inset 1cqw -2cqw 4cqw #5013cf66,0 3cqw 4cqw #17045865}
.d-space i:nth-child(2){inset:5% 69% 69% 5%;filter:hue-rotate(226deg)}
.d-space i:nth-child(3){inset:59% 6% 4% 57%;filter:hue-rotate(70deg)}
.d-space:after{content:"";position:absolute;inset:36% -9%;border:1.3cqw solid #fff394;border-top-color:transparent;border-radius:50%;transform:rotate(-33deg)}
.d-planet{position:relative;inset:auto;width:25cqw;height:25cqw}
.ds-orbit .d-lead h1{font-size:6.3cqw;transform:rotate(-6deg);margin-bottom:4cqw;text-shadow:.4cqw .5cqw #fa45aa}
.ds-form .d-photo{top:0;right:0;width:50%;height:100%}
.ds-form .d-lead h1,.ds-flora .d-lead h1{font-weight:400}
.ds-flora .d-photo{border-radius:50% 50% var(--curve) var(--curve);width:36cqw;right:9cqw;outline:.15cqw solid;outline-offset:1.2cqw}
.ds-flora .d-lead{text-align:center}
.ds-flora .d-lead p{margin-inline:auto}
.ds-sprint .d-lead h1{font-size:17cqw;line-height:.77;text-transform:uppercase;font-weight:400;transform:skew(-10deg)}
.ds-sprint .d-lead p{display:none}
.ds-sprint .d-btn{margin-top:3cqw}
.ds-sprint .d-photo{width:52%;height:68%;right:2%;transform:rotate(-12deg);clip-path:polygon(15% 0,100% 0,85% 100%,0% 100%)}
.ds-hertz .d-photo{border-radius:50%;outline:1.5cqw solid var(--ink-d);outline-offset:-.1cqw}
.ds-hertz .d-lead h1{font-size:10.3cqw;line-height:.88}
.ds-grid .d-photo{inset:auto 6% 5%;height:46%;width:88%}
.ds-grid .d-lead{width:100%;align-self:start;padding-top:3cqw;display:grid;grid-template-columns:1.6fr 1fr;gap:0 5cqw;align-items:center}
.ds-grid .d-lead h1{grid-row:span 2;font-size:6.3cqw}
.ds-grid .d-lead p{margin:.5em 0}
.ds-grid .d-lead button{justify-self:start}
.ds-muse .d-photo{top:0;right:12%;width:43%;height:100%;filter:sepia(.35)}
.ds-muse .d-lead{width:65%}
.ds-muse .d-lead h1,.ds-mirage .d-lead h1,.ds-cove .d-lead h1{font-weight:400;font-size:12cqw;line-height:.94}
.ds-offset .d-photo{transform:rotate(8deg);box-shadow:1.1cqw 1.1cqw var(--ink-d);border:.4cqw solid}
.ds-offset .d-lead h1{font-size:9.6cqw;line-height:.86;font-weight:850}
:is(.ds-mirage,.ds-cove,.ds-grove,.ds-after) .d-photo{inset:0;height:100%;width:100%;filter:brightness(.59);border-radius:0;z-index:-2}
:is(.ds-mirage,.ds-cove,.ds-after) .d-lead{width:100%;text-align:center}
:is(.ds-mirage,.ds-cove,.ds-after) .d-lead p{margin-inline:auto;max-width:50cqw}
.ds-mirage .d-lead h1{font-size:10cqw;font-style:italic}
.d-week b{font-size:2cqw;color:var(--tint)}
.d-week div{display:grid;grid-template-columns:repeat(7,1fr);gap:.7cqw;margin-top:4cqw}
.d-week i{display:grid;place-items:center;background:#edf5fb;border-radius:50%;aspect-ratio:1;font-style:normal}
.d-week i:nth-child(10){background:var(--tint);color:var(--on-tint)}
.ds-care .d-hero{background:radial-gradient(ellipse at 90% 100%,#80ccca69,transparent 65%)}
.ds-care .d-lead h1{font-size:6.6cqw;line-height:1.06}
.ds-cove .d-lead h1{letter-spacing:-.04em}
.ds-cove .d-hero{box-shadow:inset 0 0 0 1cqw var(--paper)}
.ds-tavola .d-photo{border-radius:50%;width:32%;height:66%;right:11%;transform:rotate(18deg);outline:.6cqw double;outline-offset:1cqw}
.ds-tavola .d-lead h1{font-size:10cqw;font-style:italic;line-height:.9}
.ds-sol .d-photo{inset:12% auto auto 5%;height:82%;border-radius:50%;clip-path:ellipse(40% 50% at center);transform:rotate(-18deg)}
.ds-sol .d-lead{margin-left:48%;width:52%}
.ds-sol .d-lead h1{font-weight:750;line-height:.96;font-size:6.4cqw}
.ds-sol[lang=es] .d-lead h1{font-size:5.25cqw}
.ds .d-lead h1{overflow-wrap:normal}
.ds .d-lead h1.d-custom{font-size:var(--heading-size);overflow-wrap:anywhere;line-height:1.06}
.ds .d-lead .d-btn{max-width:100%;overflow-wrap:anywhere}
.ds-muse .d-lead h1{text-shadow:0 .02em .25em #0008}
.ds .d-lead p{color:inherit}
.ds .d-top button{white-space:nowrap}
.ds .d-top{z-index:2}
.ds-form .d-top button,.ds-muse .d-top button,.ds-sol .d-top b{background:var(--paper);padding:.4em .65em;border-radius:var(--curve)}
.ds-after .d-lead h1{font-size:7.6cqw}
.ds .d-hero:has(.d-custom){height:auto;min-height:58cqw}
.ds .d-lead h1.d-custom{letter-spacing:-.038em}
.d-notes{right:10%;top:26%;height:34cqw;width:31cqw;transform:rotate(10deg);box-shadow:-2cqw 1cqw #ffaa64,-4cqw 2cqw #f6dd70;background:var(--tint);color:var(--on-tint);padding:2cqw;display:flex;flex-direction:column;justify-content:space-between;font-size:2.6cqw}
.d-notes b{font-size:12cqw;letter-spacing:-.1em}
.d-notes i{position:absolute;right:-4cqw;bottom:0;color:#f79788;font:15cqw/1 sans-serif}
.ds-grove .d-lead{align-self:end;padding-bottom:3cqw}
.ds-grove .d-hero{background:linear-gradient(35deg,#081c0bce,transparent 65%)}
.ds-grove .d-lead h1{font-size:11.5cqw;line-height:.85;font-weight:400}
.ds-commons .d-lead h1{font-size:11cqw;font-weight:400;line-height:.85}
.ds-commons .d-photo{clip-path:polygon(0 0,100% 0,100% 80%,80% 100%,0 100%);filter:grayscale(1)}
.ds-after .d-photo{filter:brightness(.58) saturate(1.8)}
.ds-after .d-lead h1{font-size:8cqw;text-transform:uppercase;color:var(--tint);text-shadow:0 0 3cqw #d420b7}
.ds-codex .d-code{height:24cqw;top:21cqw;box-shadow:0 2cqw 5cqw #0002}
.ds-codex .d-lead h1{font-size:6.8cqw}
.ds-alpine .d-photo{top:14%;height:86%;right:43%;width:51%}
.ds-alpine .d-lead{width:38%;margin-left:auto}
.ds-alpine .d-lead h1{font-size:6.6cqw;font-weight:500}
.ds-swell .d-photo{inset:auto 0 0;width:100%;height:53%;clip-path:ellipse(78% 98% at 61% 100%)}
.ds-swell .d-lead{align-self:start;width:100%;display:flex;align-items:center;justify-content:space-between;margin-top:3cqw}
.ds-swell .d-lead h1{font-size:9cqw}
.ds-swell .d-lead p{display:none}
.ds-void .d-photo{inset:11cqw 4cqw auto auto;width:50%;height:75%;filter:grayscale(1) contrast(1.6);mix-blend-mode:luminosity}
.ds-void .d-lead h1{font-size:10cqw;text-transform:uppercase;line-height:.93;letter-spacing:-.09em}
.ds.d-use-stellar .d-lead button{border-radius:8em;border:.15em solid currentColor;box-shadow:0 0 .53em #fff8,0 0 2em var(--tint),inset 0 0 1em #fff7;animation:d-glow var(--tempo) ease-in-out infinite alternate}
.ds.d-use-magnet .d-lead button{transition:translate .22s ease-out,transform .3s}
.ds.d-use-echo .d-lead h1{text-shadow:0 .06em color-mix(in srgb,currentColor 36%,transparent),0 .12em color-mix(in srgb,currentColor 20%,transparent),0 .18em color-mix(in srgb,currentColor 10%,transparent)}
@keyframes d-glow{to{box-shadow:0 0 1em var(--tint),inset 0 0 1em #fff2}}
@container (max-width:580px){
.ds .d-hero{min-height:114cqw;height:auto;padding:23cqw 7cqw 10cqw;align-items:flex-start;flex-direction:column;justify-content:center}
.ds .d-top{height:16cqw;font-size:3.5cqw}
.ds .d-top b{font-size:5.5cqw}
.ds .d-hero .d-lead{width:100%;margin:0;padding:0;display:block}
.ds .d-hero .d-lead h1{font-size:11cqw;line-height:1}
.ds-sol[lang=es] .d-hero .d-lead h1{font-size:9cqw}
.ds .d-hero .d-lead h1.d-custom{font-size:min(10cqw,calc(var(--heading-size)*1.8))}
.ds .d-hero .d-lead p{font-size:4.1cqw;max-width:75cqw;margin-block:4cqw 5cqw;display:block}
.ds .d-hero .d-btn{font-size:4cqw;padding:3cqw 5cqw}
.ds:not(.ds-mirage,.ds-cove,.ds-grove,.ds-after) .d-photo,.ds .d-code,.d-data,.d-week,.d-notes,.d-space{position:relative;inset:auto;width:100%;height:55cqw;margin:7cqw auto 0;order:2;transform:none;font-size:3cqw;max-height:62cqw}
.ds .d-code{height:auto;padding:6cqw}
.ds .d-data b{font-size:7cqw}
.d-bars{height:30cqw}
.d-week div{margin:1cqw auto;width:63%}
.d-week b{font-size:4cqw}
.d-space,.ds-hertz .d-hero .d-photo,.ds-flora .d-hero .d-photo,.ds-tavola .d-hero .d-photo{width:55cqw!important}
.d-lead{align-self:center!important}
.d-light{height:65%;top:35%}
.ds-prism .d-hero{justify-content:flex-start;min-height:130cqw}
}
`
