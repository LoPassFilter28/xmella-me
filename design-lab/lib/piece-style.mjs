export const pieceCSS = `
.dp{overflow:hidden;width:100%}
.d-inside{width:100%;height:58cqw;display:flex;align-items:center;justify-content:center;font-size:4.7cqw;position:relative;background:radial-gradient(ellipse at 60% 20%,#b368fd35,transparent 80%);isolation:isolate;filter:hue-rotate(var(--hue))}
.dp button{font-weight:500;transition:.32s cubic-bezier(.2,.8,.3,1.4);line-height:1.2}
.dp button:hover{scale:1.06}
.d-pills{display:flex;gap:.3em;padding:.38em;background:#ffffff20;border:.15cqw solid #ffffff58;box-shadow:0 3cqw 7cqw #0002,inset 0 1px #fff4;border-radius:5em;align-items:center}
.d-pills button{font-size:3.9cqw;padding:.65em 1.18em;border-radius:4em}
.d-pills button[aria-pressed=true]{background:var(--tint);color:var(--on-tint);box-shadow:0 .3em 1em #1c072a24}
.dp-stellar .d-inside,.dp-ribbons .d-inside{background:radial-gradient(ellipse at 50% 50%,#512392,#1e1335 52%,#100e22)}
.dp-stellar button{position:relative;isolation:isolate;padding:3.4cqw 8cqw;border-radius:9cqw;box-shadow:inset 0 0 5cqw #a164fc,0 0 1.8cqw white,0 0 10cqw #a24aff;font-weight:600}
.dp-stellar button:before{content:"";position:absolute;inset:-.4cqw;border-radius:inherit;padding:.54cqw;background:conic-gradient(from var(--dv-a),white 0 11%,#8464ff 27%,white 60%,#9448ff 80%,white);mask:linear-gradient(black 0 0) content-box,linear-gradient(black 0 0);mask-composite:exclude;animation:d-rotate var(--tempo) linear infinite}
@property --dv-a {syntax:"<angle>";inherits:false;initial-value:0deg}
@keyframes d-rotate{to{--dv-a:360deg}}
.dp-echo .d-inside{background:linear-gradient(135deg,#ffc385,#f55a5d);color:#341523}
.dp-echo .d-inside>div{display:grid;transform:rotate(-9deg) translateY(-8%);font-weight:930;letter-spacing:-.09em;line-height:1;max-width:94%;text-align:center}
.dp-echo span{grid-area:1/1;translate:0 calc(var(--n)*.08em*var(--spread));animation:d-echo var(--tempo) ease-in-out infinite alternate}
.dp-echo span[aria-hidden=true]{color:transparent;-webkit-text-stroke:.32cqw #351626}
@keyframes d-echo{to{translate:0 calc(var(--n)*.025em)}}
.dp-candy .d-inside{background:radial-gradient(ellipse at 60% 30%,#41275e,#211831)}
.dp-candy button{width:29%;animation:d-float var(--tempo) ease-in-out infinite alternate;filter:drop-shadow(0 3cqw 3cqw #14042880)}
.dp-candy button:nth-child(1){transform:rotate(-16deg) translateY(6%)}
.dp-candy button:nth-child(2){transform:rotate(11deg) scale(1.22);animation-delay:-1.5s}
.dp-candy button:nth-child(3){transform:rotate(14deg);animation-delay:-.6s}
.dp-candy svg,.dp-dock svg{width:100%;display:block}
.dp-candy button:hover{scale:1.22}
@keyframes d-float{to{translate:0 -2cqw}}
.dp-dock .d-inside{background:radial-gradient(ellipse at 67% 77%,#ffbc75,transparent 53%),linear-gradient(130deg,#4836af,#b07cf3,#e982af)}
.dp-dock .d-pills{border-radius:7cqw;gap:2.5cqw;padding:2.5cqw}
.dp-dock button{width:13cqw;padding:2.65cqw;border-radius:3.6cqw;background:linear-gradient(#ff8ba4,#fb2259);box-shadow:0 1cqw 3cqw #32084342,inset 0 1px 2px #fffc}
.dp-dock button:nth-child(2){background:linear-gradient(#92e5ff,#335aea)}
.dp-dock button:nth-child(3){background:linear-gradient(#555467,#131221)}
.dp-dock button:nth-child(4){background:linear-gradient(#ffc163,#ff5129)}
.dp-dock button[aria-pressed=true],.dp-dock button:hover{translate:0 -4cqw;scale:1.17}
.dp-ribbons canvas{width:100%;height:100%}
.dp-orbital .d-inside{background:radial-gradient(circle,#285984,#041521 66%)}
.dp-orbital i{position:absolute;left:29%;top:23%;width:42%;height:54%;border:.42cqw solid #ffd392;border-radius:50%;rotate:calc(var(--i)*11deg);transform:rotateX(65deg);box-shadow:0 0 1.4cqw #ffa785;animation:d-orbit calc(var(--tempo)*2) linear infinite alternate}
@keyframes d-orbit{to{transform:rotateY(66deg) rotateX(18deg)}}
.dp-compare img,.dp-reveal img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.dp-compare img:first-child{filter:grayscale(1) brightness(.66)}
.dp-compare img:nth-child(2){clip-path:inset(0 0 0 var(--split,46%))}
.dp-compare input{position:absolute;width:100%;height:100%;margin:0;appearance:none;cursor:ew-resize}
.dp-compare input::-webkit-slider-thumb{appearance:none;width:6cqw;height:6cqw;border-radius:50%;background:white;box-shadow:0 0 0 1cqw #fff7}
.dp-compare .d-inside:after{content:"";position:absolute;inset:0 auto 0 var(--split,46%);width:.7cqw;background:white;pointer-events:none}
.dp-chart .d-inside,.dp-faq .d-inside{background:#dfdafa;color:#2d2451}
.dp-chart .d-inside>div,.dp-faq .d-inside>div,.dp-slots .d-inside>div{background:white;color:#25163b;width:76%;padding:4cqw;border-radius:4cqw;box-shadow:0 4cqw 7cqw #29104b23}
.dp-chart .d-pills{float:right;font-size:3cqw;background:#efedfa;box-shadow:none}
.dp-chart button{font-size:2.8cqw;padding:.4em .85em}
.dp-chart .d-bars{margin:5cqw auto 0}
.dp-chart i{background:#7742fc}
.dp-choice .d-inside{background:linear-gradient(120deg,#142d28,#174f51)}
.dp-choice .d-pills{border-radius:3cqw}
.dp-choice button{border-radius:2cqw;padding:2cqw 3.6cqw}
.dp-choice button[aria-pressed=true]{background:#bafcca;color:#0a3514}
.dp-stack .d-inside{background:#e1ecea}
.dp-stack button{position:relative;width:47%;height:69%}
.dp-stack img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:1.2cqw solid white;border-radius:2cqw;box-shadow:0 2cqw 5cqw #0004;transform:rotate(-15deg)}
.dp-stack img:nth-child(2){transform:rotate(14deg)}
.dp-stack img:last-child{transform:rotate(-3deg)}
.dp-like .d-inside{background:radial-gradient(ellipse at top,#ffc0cf,#ea6593)}
.dp-like button,.dp-toast button{padding:2cqw 7cqw;background:white;color:#aaa;box-shadow:0 2cqw #eaa0b6,0 5cqw 7cqw #8a174950,inset 0 -1cqw 2cqw #ffdae8;border-radius:9cqw;font-size:10cqw;display:flex;align-items:center;gap:2cqw}
.dp-like b{font-size:6cqw}
.dp-like button[aria-pressed=true]{color:#fa1459}
.dp-magnet .d-inside{background:#e3ff68;color:#131515}
.dp-magnet button{width:34cqw;height:34cqw;border-radius:50%;background:#16181c;color:white;transform:rotate(-11deg)}
.dp-decoder .d-inside{background:repeating-linear-gradient(#0000 0 3px,#82f59a12 3px 4px),radial-gradient(ellipse,#16451d,#06100a)}
.dp-decoder button,.dp-copy button{font:7cqw monospace;color:#bafda7;text-transform:uppercase;text-shadow:0 0 2cqw #a7fda9}
.dp-steps .d-inside{background:linear-gradient(115deg,#c4cffc,#9688f7)}
.dp-steps button{background:#ffffff50;font-size:5cqw;width:13cqw;height:13cqw;padding:0;color:#24136a}
.dp-steps button[aria-pressed=true]{background:#441fcf;color:white}
.dp-quantity .d-inside{background:#ffc58b;color:#47220f;font-size:8cqw}
.dp-quantity .d-pills{padding:.8cqw;gap:5cqw}
.dp-quantity button{font-size:8cqw;width:15cqw;height:15cqw;padding:0;background:#fff3d8}
.dp-slots .d-inside{background:linear-gradient(#9ee9ee,#8fbbe2)}
.dp-slots .d-pills{box-shadow:none;padding:0;margin-top:3cqw}
.dp-slots button{font-size:3.6cqw;background:#dff6ff}
.dp-slots button[aria-pressed=true]{background:#105ea7;color:white}
.dp-vinyl .d-inside{background:linear-gradient(130deg,#fe7358,#f42851)}
.dp-vinyl button{height:44cqw;width:44cqw;border-radius:50%;background:radial-gradient(circle,#19161b 3%,#ffeaa2 4% 19%,#f45533 20% 23%,transparent 24%),repeating-radial-gradient(circle,#0000 0 .56cqw,#0006 .62cqw 1cqw),repeating-conic-gradient(#090909,#494450,#08080a 25%);box-shadow:0 3cqw 6cqw #67152988}
.dp-vinyl button[aria-pressed=true]{animation:d-spin var(--tempo) linear infinite}
@keyframes d-spin{to{rotate:360deg}}
.dp-pulse .d-inside{background:#031c22}
.dp-pulse .d-inside>div{display:flex;align-items:center;height:80%;gap:2cqw}
.dp-pulse i{display:block;width:2cqw;border-radius:2cqw;height:calc((sin(var(--i)*.6) + 1)*22% + 18%);background:linear-gradient(#75ffbc,#428aff);animation:d-pulse var(--tempo) calc(var(--i)*-.18s) infinite alternate ease-in-out}
@keyframes d-pulse{to{height:14%}}
.dp-faq details{padding:1.8cqw;font-size:3cqw}
.dp-faq summary{font-size:4cqw;font-weight:540;cursor:pointer}
.dp-reveal .d-inside{background:#30170d}
.dp-reveal button{position:absolute;inset:0;width:100%;height:100%;clip-path:ellipse(22% 43%);transition:clip-path .7s}
.dp-reveal button:hover,.dp-reveal button[aria-pressed=true]{clip-path:ellipse(75% 80%)}
.dp-segments .d-inside{background:linear-gradient(55deg,#3d2b84,#8842b0)}
.dp-copy .d-inside{background:#171921}
.dp-copy button{border:.3cqw solid #83efaf70;padding:3cqw;font-size:5cqw;text-transform:none;border-radius:2cqw}
.dp-form .d-inside{background:#3548ee}
.dp-form form{background:white;color:black;display:flex;border-radius:12cqw;padding:1.5cqw}
.dp-form input{width:46cqw;padding-left:3cqw}
.dp-form button{background:#bde646;padding:2cqw 4cqw;border-radius:10cqw;font-size:4cqw}
.dp-toast .d-inside{background:#cad7bc}
.dp-toast button{box-shadow:0 2cqw 5cqw #23371a38;font-size:5cqw;background:#152317;color:#e0ffaf;border-radius:3cqw;padding:4cqw}
.dp-type .d-inside{padding:6%;text-align:center;background:var(--paper)}
.dp-type .d-inside:after{content:"Aa 01";position:absolute;bottom:6%;font:500 3cqw 'Outfit Variable';letter-spacing:.15em;opacity:.6}
.d-still *,.d-still *:before,.d-still *:after{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){:is(.ds,.dp) *,:is(.ds,.dp) *:before,:is(.ds,.dp) *:after{animation:none!important;transition:none!important}}
`
