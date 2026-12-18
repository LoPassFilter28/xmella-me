export const widgetCSS = `
.dw{font:500 3.8cqw/1.15 'Outfit Variable',sans-serif;letter-spacing:-.015em;width:78cqw;padding:4cqw 5cqw;color:var(--pen,#20172f);background:var(--panel,#fff);border-radius:4.8cqw;box-shadow:0 3cqw 9cqw #16102b20;position:relative}
.dw :is(b,strong){font-weight:620}
.dw small{font-size:.86em}
.dw-row,.dw-step,.dw-choices,.dw-colors{display:flex;align-items:center;justify-content:space-between;gap:1.5cqw}
.dw input[type=range]{width:100%;margin:0;accent-color:var(--accent,#5f45eb)}
.dw button{border-radius:2cqw;min-width:7cqw;min-height:8cqw;transition:none}
.dp .dw button:hover{scale:1;background-color:var(--hover,#9e8de12b)}
.dw button:disabled{opacity:.28;cursor:default}
.dw-step{background:#9695b224;border-radius:8cqw;padding:.7cqw;gap:1cqw}
.dw-step b{min-width:6cqw;text-align:center}
.dw-step button{background:var(--step,white);border-radius:50%;width:8.5cqw;height:8.5cqw;font-size:5.2cqw;line-height:1}
.dw-choices{margin:2.5cqw 0}
.dw-choices button{flex:1;background:#98929b26;min-height:9cqw}
.dw .dw-choices button[aria-pressed=true]{background:var(--choice,#282037);color:var(--mark,white)}
.dp-seats .d-inside{background:radial-gradient(ellipse at 48% 115%,#81346f,#271235 80%)}
.dw-seats{background:transparent;box-shadow:none;color:#ffe5f7;padding:0;width:72cqw}
.dw-screen{margin:3.5cqw auto 1cqw;width:88%;border-top:1.2cqw solid #ffc6d6;height:5cqw;border-radius:100%;filter:drop-shadow(0 1cqw 1.2cqw #ff66ba)}
.dw-seats .dw-seats{display:grid;grid-template-columns:repeat(4,1fr) 3cqw repeat(4,1fr);gap:1.5cqw 1cqw}
.dw-seats button{background:#f899bb59;border-radius:2cqw 2cqw .9cqw .9cqw;box-shadow:inset 0 -1.3cqw #18072533,inset 0 .45cqw #ffdfed55;min-width:0;min-height:7.6cqw}
.dw-seats button:nth-child(8n+5){grid-column:6}
.dw-seats button[aria-pressed=true]{background:#ffa367;box-shadow:inset 0 -1cqw #f16255,0 0 2.8cqw #ff866994}
.dw-seats button:disabled{background:#140f27;opacity:.75;box-shadow:inset 0 0 0 .4cqw #ffdef42d}
.dp-stay .d-inside{background:linear-gradient(135deg,#8befe1,#8caaff)}
.dw-stay{width:76cqw;padding:2cqw 4cqw 3cqw}
.dw-stay .dw-row button{font-size:4.8cqw}
.dw-dates{display:grid;grid-template-columns:repeat(7,1fr);gap:1cqw 0;margin:2cqw 0}
.dw-dates button{font-size:3.55cqw;min-height:8.8cqw}
.dw-dates [aria-pressed=true]{background:#d9e5ff;color:#193692;border-radius:.5cqw}
.dw-dates .edge,.dw-dates button[aria-pressed=true]:first-of-type,.dw-dates button[aria-pressed=true]:last-of-type{background:#3857de;color:white;border-radius:50%}
.dw-stay output{display:block;border-top:.35cqw solid #1013331a;padding-top:2cqw;color:#354aa9;text-align:center;font-size:3.3cqw}
.dp-zone .d-inside{background:radial-gradient(ellipse at 0 0,#235764,#10172d)}
.dw-zone{background:none;color:white;width:87cqw;padding:0;box-shadow:none;--accent:#87eee1}
.dw-zone .dw-row{font:500 3.6cqw monospace;color:#b7f6ff;margin:4cqw 0 2cqw}
.dw-cities{display:grid;grid-template-columns:repeat(3,1fr);gap:1.6cqw}
.dw-cities>div{padding:3cqw;border-radius:3cqw;background:linear-gradient(155deg,#ffe998,#ff9a72);color:#33193c;box-shadow:inset 0 .4cqw #fff7}
.dw-cities>div:nth-child(2){background:linear-gradient(155deg,#acffff,#49b0ff)}
.dw-cities>div:last-child{background:linear-gradient(160deg,#645aa9,#252348);color:white}
.dw-cities b{display:block;font-size:7.1cqw;letter-spacing:-.06em;margin-top:3cqw;font-variant-numeric:tabular-nums}
.dp-recipe .d-inside{background:#eed46a}
.dw-recipe,.dw-basket,.dw-variant,.dw-crop,.dw-read,.dw-voucher,.dw-ring{display:flex;gap:5cqw;align-items:center}
.dw-recipe,.dw-basket{width:84cqw;padding:2.4cqw 5cqw 2.4cqw 2.4cqw}
.dw-recipe>img,.dw-basket>img{display:block;object-fit:cover;width:31cqw;height:43cqw;border-radius:3cqw}
.dw-recipe{--panel:#fffcde;--pen:#18471d}
.dw-recipe>div,.dw-basket>div,.dw-crop>div,.dw-read>div,.dw-voucher>div,.dw-variant>div{flex:1;min-width:0}
.dw-recipe .dw-step{width:31cqw;margin:2cqw 0}
.dw-recipe label,.dw-consent label{display:flex;align-items:center;gap:1.5cqw;font-size:3.25cqw;min-height:6cqw}
.dw label input[type=checkbox]{width:4.2cqw;height:4.2cqw;accent-color:currentColor;margin:0}
.dw-recipe input:checked+span{text-decoration:line-through;opacity:.7}
.dp-basket .d-inside{background:linear-gradient(130deg,#edc6f9,#bcadff)}
.dw-basket>img{width:35cqw;height:37cqw}
.dw-basket small,.dw-variant small{font-size:2.8cqw;letter-spacing:.12em}
.dw-basket>div>b,.dw-variant>div>b{display:block;letter-spacing:-.04em;font-size:4.6cqw;margin:1cqw 0 2cqw}
.dw-basket output{font-size:6.4cqw;letter-spacing:-.055em;display:block;margin-top:1.8cqw;font-weight:650}
.dp-variant .d-inside{background:#fff1df}
.dw-variant{width:90cqw;padding:0;background:transparent;box-shadow:none;gap:4cqw}
.dw-variant>div:first-child{flex:none;width:42cqw;height:44cqw;rotate:-7deg;overflow:hidden;box-shadow:1cqw 2cqw #1f1521;border-radius:4cqw}
.dw-variant img{width:100%;height:100%;object-fit:cover;filter:hue-rotate(var(--shoe,0deg))}
.dw-variant>div>b{font-size:5.6cqw}
.dw-variant output{font-weight:550}
.dw-colors{justify-content:start;gap:2cqw}
.dw-colors button{border-radius:50%;width:8cqw;background:#ee3348;border:.8cqw solid #fff1df}
.dw-colors button:nth-child(2){background:#3688ec}
.dw-colors button:nth-child(3){background:#98be44}
.dw-colors button[aria-pressed=true]{outline:.55cqw solid currentColor}
.dp-split .d-inside{background:repeating-linear-gradient(35deg,#c4fea9,#b8fca2 2cqw,#c4fea9 4cqw)}
.dw-split{--panel:#153b34;--pen:#f3ffec;--choice:#bfff7d;--step:#335b45;--mark:#142d23}
.dw-split label{display:flex;align-items:center;gap:1.6cqw}
.dw-split input[type=number]{background:#ffffff1d;border-radius:1.3cqw;width:20cqw;padding:2cqw}
.dw-split output{color:#bdff85;font-size:6.6cqw;letter-spacing:-.035em}
.dw-split .dw-choices{margin:4cqw 0}
.dp-voucher .d-inside{background:#ff704c}
.dw-voucher{width:84cqw;--panel:#fff0ca;--pen:#8b191b;rotate:-5deg;padding:5cqw;mask:radial-gradient(circle at 34% 0,transparent 2cqw,#fff 2.2cqw),radial-gradient(circle at 34% 100%,transparent 2cqw,#fff 2.2cqw);mask-composite:intersect}
.dw-voucher .dw-stub{flex:none;font:600 10cqw/.99 'Outfit Variable',sans-serif;letter-spacing:-.08em;width:24cqw;border-right:.5cqw dashed #b0282954;padding:4cqw 0}
.dw-stub small{display:block;font-size:3.5cqw;letter-spacing:.1em;margin-top:1.6cqw}
.dw-voucher>div>div{display:flex;margin:3cqw 0;background:#fff9;border-radius:2cqw;overflow:hidden}
.dw-voucher input{min-width:0;width:100%;padding:1cqw 2cqw;font-family:monospace}
.dw-voucher button{background:#a72220;color:#fff;min-width:10cqw;min-height:10cqw;font-size:5cqw}
.dw-voucher.claimed{--pen:#116d49}
.dp-budget .d-inside{background:#cfe4ff}
.dw-budget{--pen:#163dab;--accent:#3b55ff}
.dw-hist{display:flex;align-items:end;gap:1cqw;height:16cqw;margin:2cqw auto 0}
.dw-hist i{height:100%;flex:1;border-radius:1.2cqw 1.2cqw .3cqw .3cqw;background:#405bfa}
.dw-budget input{display:block}
.dw-budget small{display:block;margin-top:1cqw}
.dp-matrix .d-inside{background:linear-gradient(143deg,#313138,#0f1013)}
.dw-matrix{--panel:#24232d;--pen:white;border:.25cqw solid #ffffff2d;--choice:#fafaff;--mark:#18212b}
.dw-matrix .dw-choices{margin-top:0}
.dw-compare .dw-row{border-top:.3cqw solid #ffffff20;padding:2cqw 1cqw}
.dw-compare output{color:#cbbaff}
.dp-crop .d-inside{background:#161419}
.dw-crop{--panel:#27252c;--pen:#fff;width:92cqw;--accent:#ffab75;--choice:#ffab75;--mark:#19151f}
.dw-crop img{width:36cqw;display:block;aspect-ratio:1;object-fit:cover;border-radius:2cqw}
.dw-crop>div:first-child{flex:none;position:relative}
.dw-crop>div:first-child:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent 33%,#fff7 33% 34%,transparent 34% 66%,#fff7 66% 67%,transparent 67%),linear-gradient(transparent 33%,#fff7 33% 34%,transparent 34% 66%,#fff7 66% 67%,transparent 67%);pointer-events:none}
.dw-crop input{margin-block:2cqw!important}
.dw-crop .dw-choices{margin:1cqw 0 2cqw;font-size:3.2cqw}
.dw-crop>div>button{width:100%;color:#ffccae;background:#ffffff0e}
.dp-read .d-inside{background:linear-gradient(137deg,#a988fe,#6e48e2)}
.dw-read{--panel:#28134e;--pen:white}
.dw-read>b{display:grid;place-items:center;flex:none;background:#fff2ac;color:#28134e;border-radius:3.2cqw;font:500 16cqw/1 'Outfit Variable',sans-serif;letter-spacing:-.09em;width:33cqw;height:36cqw;padding-right:2cqw}
.dw-read output{font-size:6.8cqw;display:block;margin:1.4cqw 0}
.dw-read input[type=color]{width:48%;padding:0;height:9cqw;background:none}
.dw-read small{color:#9feeda;display:block;margin-top:1cqw}
.dp-tags .d-inside{background:linear-gradient(115deg,#f7b8cf,#fdbe74)}
.dw-tags.dw{width:86cqw;--panel:#fff7f3}
.dw-tags .dw-tags{display:flex;gap:1cqw;flex-wrap:wrap;margin:2cqw 0}
.dw-tags .dw-tags button{max-width:24cqw;background:#ffdb86;padding:.8cqw 2cqw;border-radius:8cqw;font-size:3.2cqw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dw-tags .dw-tags button:nth-child(2n){background:#eca9c7}
.dw-tags .dw-tags button:nth-child(3n){background:#b9ecc7}
.dw-tags .dw-row{border:.4cqw solid #4430444d;border-radius:3cqw;padding:1cqw 1cqw 1cqw 2cqw}
.dw-tags input{min-width:0}
.dw-tags .dw-row button{background:#251d2d;color:white;width:9cqw;font-size:5cqw}
.dw-tags output{position:absolute;right:5cqw;top:4cqw;font-size:3.5cqw}
.dp-consent .d-inside{background:#2e594c}
.dw-consent{--panel:#f9f9ec;--pen:#174039;padding-block:3cqw}
.dw-consent label{flex-direction:row-reverse;justify-content:space-between;font-size:3.8cqw;min-height:7.3cqw}
.dw-consent .dw-row{margin-bottom:2cqw}
.dw-consent output{font-size:3.1cqw}
.dw-consent button{width:100%;background:#204b40;color:white;margin-top:2cqw;border-radius:6cqw}
.dp-crumb .d-inside{background:radial-gradient(ellipse at 10% 0,#aee3ff,#545bed)}
.dw-crumb{--panel:#f5faffeb;--pen:#102750;width:85cqw}
.dw-crumb nav{display:flex;align-items:center;gap:1.8cqw;border-bottom:.4cqw solid #2f506524;padding-bottom:1cqw}
.dw-crumb nav i{opacity:.35}
.dw-crumb .dw-row button{flex:1;margin-top:4cqw}
.dw-crumb b{display:block;width:16cqw;height:11cqw;margin:2cqw auto;background:linear-gradient(130deg,#8bfaff,#2d9fff);border-radius:1.5cqw;box-shadow:inset 0 .6cqw #b0f5ff,0 1.2cqw #2874d5;position:relative}
.dw-crumb b:before{content:"";position:absolute;inset:-2cqw 43% 93% 0;background:#2279d9;border-radius:1cqw 2cqw 0 0}
.dw-crumb button:nth-child(2) b{filter:hue-rotate(60deg)}
.dw-crumb button:nth-child(3) b{filter:hue-rotate(160deg)}
.dp-sort .d-inside{background:linear-gradient(145deg,#624ac6,#12142a)}
.dw-sort{--panel:#171635;--pen:white}
.dw-sort table{width:100%;border-collapse:collapse}
.dw-sort th,.dw-sort td{padding:1cqw;text-align:left}
.dw-sort th{font-size:3.35cqw;color:#b0acde}
.dw-sort th[aria-sort]{color:white}
.dw-sort tr+tr,.dw-sort tbody{border-top:.32cqw solid #fff2}
.dw-sort td{height:9cqw}
.dw-sort td i,.dw-ring i{display:inline-block;width:3cqw;height:3cqw;border-radius:50%;margin-right:2cqw}
.dp-poll .d-inside{background:radial-gradient(ellipse at 20% 0,#ffe792,#f49ab7)}
.dw-poll{--panel:#fff8ec;--pen:#46233d}
.dw-poll button{width:100%;display:flex;align-items:center;justify-content:space-between;background:linear-gradient(to right,var(--vote,#ffb7cf) var(--share),#5124320a var(--share));padding:2cqw 3cqw;margin-top:2cqw;min-height:9cqw}
.dw-poll button:nth-child(3){--vote:#c4acf8}
.dw-poll button:nth-child(4){--vote:#fdcc83}
.dw-poll button[aria-pressed=true]{outline:.52cqw solid}
.dw-poll output{font-size:3.3cqw}
.dp-ring .d-inside{background:radial-gradient(ellipse at 23% 90%,#313363,#14142a 85%)}
.dw-ring{--panel:transparent;--pen:white;width:90cqw;box-shadow:none;padding:0;gap:8cqw}
.dw-donut{display:grid;place-items:center;border-radius:50%;width:43cqw;aspect-ratio:1;background:conic-gradient(#7dfed9 52%,#17152a 52% 53%,#b48bfe 53% 83%,#17152a 83% 84%,#ffb755 84% 99%,#17152a 99%);box-shadow:0 1.7cqw 0 #585682,0 3cqw 6cqw #050d4055}
.dw-donut output{border-radius:50%;display:grid;place-items:center;background:#1e1f3c;box-shadow:inset 0 1.8cqw #0003;aspect-ratio:1;width:28cqw;font-size:8cqw;letter-spacing:-.06em;font-weight:600;color:#99ffdf}
.dw-ring b{display:block;font-size:5cqw;margin:0 0 1.5cqw 2cqw}
.dw-ring button{width:100%;display:block;margin-top:1cqw;padding-left:2cqw;text-align:left}
.dw-ring button[aria-pressed=true]{background:#ffffff1c}
.dw-ring i{background:#7dfed9}
.dw-ring button:nth-of-type(2) i{background:#b48bfe}
.dw-ring button:nth-of-type(3) i{background:#ffb755}
.dp-keys .d-inside{background:linear-gradient(120deg,#9cefe6,#73b7fb)}
.dw-keys{--panel:#26314a;--pen:white;width:64cqw;padding:2.7cqw 3cqw;box-shadow:0 2.2cqw #131b31,0 4cqw 7cqw #13529655}
.dw-keys output{display:block;background:#d8fda7;text-align:right;line-height:1.25;font-size:6cqw;font-family:monospace;color:#1c2c21;padding:1cqw 2cqw;border-radius:1.4cqw}
.dw-keys>div{display:grid;grid-template-columns:repeat(5,1fr);gap:1.4cqw;margin-top:2cqw}
.dw-keys button{min-height:6.6cqw;background:#505f7b;box-shadow:inset 0 -.7cqw #0003;color:white}
.dw-keys button:is(:nth-child(4),:nth-child(9),:nth-child(10),:nth-child(14)){background:#a4adff;color:#131f35}
.dw-keys button:nth-child(5){background:#ff9189;color:#231007}
.dw-keys button:nth-child(15){grid-column:5;grid-row:3/5;background:#ffe878;color:#141317}
.dw-keys button:nth-child(16),.dw-keys button:nth-child(17){grid-column:span 2}
.dp-page .d-inside{background:#bcdecb}
.dw-page{--panel:#fbf2de;--pen:#2d3930;--choice:#ad4826}
.dw-shelf{display:flex;gap:2cqw;margin:2.5cqw 0}
.dw-shelf div{flex:1;background:#b6dca9;padding:2cqw;border-radius:1.1cqw;box-shadow:inset 1.1cqw 0 #0001;font:600 3.1cqw Georgia,serif}
.dw-shelf div:nth-child(2){background:#ffaf87}
.dw-shelf div:nth-child(3){background:#b6c8fd}
.dw-shelf b{display:block;font-size:7.5cqw;letter-spacing:-.06em;margin-bottom:2cqw}
.dw-page .dw-choices{margin:0}
.dw-crop textarea{display:block;max-width:100%;height:9cqw;resize:none;font:500 3cqw/1.3 monospace}
.dw button:active{opacity:.82}
@container(max-width:430px){
 .dw-keys{width:75cqw}
 .dw-keys button{min-height:7.4cqw}
 .dw-seats{width:82cqw}
 .dw-seats button{min-height:8.8cqw}
 .dw-recipe label,.dw-consent label{min-height:7.5cqw}
 .dw input:not([type=range],[type=checkbox],[type=color]){font-size:max(16px,3.8cqw)}
}
`
