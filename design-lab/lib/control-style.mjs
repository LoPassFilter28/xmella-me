export const controlCSS = `
.dp .sky{width:100%;height:100%;display:block}
.dp-atlas .d-inside{background:radial-gradient(ellipse at 50% 110%,#16346f,#05091b 55%)}
.dp-veil .d-inside{background:radial-gradient(ellipse at 50% 110%,#141638,#0b0d20 55%)}
.dp-warp .d-inside{background:radial-gradient(ellipse at center,#000 0%,#210d40 37%,#21083e 56%,#0b0618)}
.dp-sonar .d-inside{background:linear-gradient(168deg,#132a39,#011118)}
.dp-relief .d-inside{background:radial-gradient(ellipse at center,#bb572b,#4f171c 70%)}
.dp-current .d-inside{background:radial-gradient(ellipse at bottom left,#511339,#140c25 63%)}
.dp-ion .d-inside{background:radial-gradient(ellipse at 50% 80%,#322263,#09051b 60%)}
.dp-prismatoid .d-inside{background:radial-gradient(ellipse at top right,#bdfaff,#ac84f5 50%,#4838b4)}
.dp-tilt .d-inside{background:radial-gradient(ellipse at top left,#4d4373,#15162f);perspective:130cqw}
.dp .pass{width:63%;aspect-ratio:1.69;text-align:left;color:#211536;padding:4cqw;border-radius:4.4cqw;display:flex;flex-direction:column;justify-content:space-between;background:radial-gradient(ellipse at calc(40% + var(--x,0)*100%) calc(40% + var(--y,0)*100%),#fff9,transparent 45%),linear-gradient(127deg,#ffa7ec,#9a96fb 27%,#90fffe 45%,#ffffa3 60%,#ffacbe 74%,#ba78ff 90%);transform:rotateY(calc(var(--x,0)*33deg)) rotateX(calc(var(--y,0)*-35deg)) rotateZ(-7deg);box-shadow:inset 0 .3cqw .65cqw #fffe,inset 0 -.65cqw 1.3cqw #8c37b4a1,0 3cqw 7cqw #02011c91}
.pass:after{content:"";position:absolute;inset:0;background:repeating-radial-gradient(circle at 85% 44%,transparent 0 1cqw,#fff7 1.04cqw 1.19cqw);mask-image:linear-gradient(90deg,transparent 32%,black);pointer-events:none;border-radius:inherit}
.pass span{display:flex;justify-content:space-between;align-items:center;line-height:1}
.pass b,.pass small{font-size:2.4cqw;letter-spacing:.12em}
.pass strong{font-size:6cqw;letter-spacing:-.05em}
.dp-gauge .d-inside{background:radial-gradient(ellipse at center,#003f64,#050d22)}
.meter{width:46%;display:grid;place-items:center;gap:3cqw}
.meter>div{width:34cqw;aspect-ratio:1;display:grid;place-items:center;position:relative;border:.46cqw solid #bbfaffaa;border-radius:50%;box-shadow:inset 0 0 5cqw #52e3ff99,0 0 6cqw #0094f955;overflow:hidden}
.meter b{font-size:8cqw;text-shadow:0 .4cqw .8cqw #002c5e66;position:relative}
.meter i{position:absolute;inset:auto 0 0;background:linear-gradient(#69f8fb,#2071ff);height:var(--water,62%);transition:height .18s}
.meter i:before{content:"";position:absolute;top:-2cqw;left:-10%;width:120%;height:5cqw;border-radius:50%;background:#c2fffacc;box-shadow:0 0 2cqw #8efcff;animation:g-wave 2.2s ease-in-out infinite alternate}
@keyframes g-wave{from{rotate:-8deg}to{rotate:8deg}}
.dp .meter input{width:100%;accent-color:#95fcff}
.dp-spring .d-inside{background:linear-gradient(150deg,#bbe2fe,#fff0cf)}
.dp-spring .d-inside:has([aria-checked=true]){background:linear-gradient(140deg,#413b7b,#090f26)}
.dp-spring button{width:59%;height:28cqw;overflow:hidden;position:relative;background:linear-gradient(#3c9cde,#b7ecff);border-radius:22cqw;box-shadow:0 1cqw #fffc,inset 0 2cqw 3.8cqw #0f476b66}
.dp-spring i,.dp-spring b{position:absolute;transition:.65s cubic-bezier(.26,.85,.24,1.2)}
.dp-spring i{width:22cqw;height:22cqw;top:3cqw;left:3cqw;background:radial-gradient(at 35% 22%,#fff7c5,#ffce44 49%,#fb9128);border-radius:50%;box-shadow:inset 0 .7cqw 1.4cqw #fffa,0 2cqw 2.5cqw #40337266,0 0 0 3cqw #fff2,0 0 0 7cqw #fff2;z-index:1}
.dp-spring b{width:20cqw;height:20cqw;bottom:-6cqw;right:-1cqw;background:white;border-radius:50%;box-shadow:-11cqw 4cqw white,-20cqw 5cqw white,-3cqw -5cqw #ffffff55,-17cqw -1cqw #ffffff55}
.dp-spring button[aria-checked=true]{background:radial-gradient(.5cqw .5cqw,#fff,transparent) 0 0 / 8cqw 9cqw,#272459;box-shadow:0 1cqw #ffffff40,inset 0 2cqw 3.8cqw #0004}
.dp-spring [aria-checked=true] i{left:34cqw;background:radial-gradient(circle at 28% 36%,#a8a5c5 9%,transparent 11%),radial-gradient(circle at 70% 61%,#cac6e2 14%,transparent 16%),linear-gradient(#fafaff,#bfbcd9)}
.dp-spring [aria-checked=true] b{translate:0 30cqw}
.hot,.hot img,.g-drawer{width:100%;height:100%;position:relative}
.hot img{object-fit:cover}
.hot button{--a:25%;--b:56%;position:absolute;left:var(--a);top:var(--b);border-radius:50%;background:#14121a9e;color:white;backdrop-filter:blur(10px);width:7cqw;height:7cqw;box-shadow:0 0 0 1.5cqw #ffffff50;border:.4cqw solid white}
.hot button:nth-of-type(2){--a:48%;--b:12%}.hot button:nth-of-type(3){--a:71%;--b:54%}
.hot button[aria-pressed=true]{background:#592fe6}
.hot output{position:absolute;bottom:5%;left:50%;translate:-50%;display:block;padding:.6em 1em;border-radius:2em;font-size:3.8cqw;background:#15151af0;white-space:nowrap}
.dp-palette .d-inside{background:linear-gradient(120deg,#4a38fa,#fc51ac,#ffa65b)}
.g-ramp{text-align:center;width:85%}
.g-ramp>div{padding:2.6cqw;border-radius:5cqw;display:flex;gap:2cqw;background:#fff9;box-shadow:0 1cqw 4cqw #23073744}
.g-ramp label{position:relative;flex:1;font-size:3cqw;height:20cqw;border-radius:3cqw;overflow:hidden}
.g-ramp input{position:absolute;width:100%;height:100%;inset:0;opacity:0}
.g-ramp label:focus-within{outline:.5cqw solid #fff}
.g-ramp span{position:absolute;bottom:0;left:0;width:100%;background:#0004;padding:.4em;pointer-events:none}
.g-ramp button{font-size:3.7cqw;margin-top:3cqw;border-radius:2em;background:#1c103dc4;padding:1.8cqw 4cqw}
.dp-spot .d-inside{background:radial-gradient(ellipse at bottom,#9056db,#211438)}
.g-search,.g-mail,.g-files,.g-note,.g-estimate{width:68%;font-size:4cqw;padding:3cqw;color:white;background:#1b142be6;border:.16cqw solid #fff3;box-shadow:0 2cqw 7cqw #11052436;border-radius:4cqw}
.g-search label{display:block;margin-bottom:1.4cqw;padding:1.4cqw 2.3cqw 2.3cqw;border-bottom:.2cqw solid #ffffff29}
.g-search input{width:82%;color:white;cursor:text}.g-search input::placeholder{color:#eee9ff}
.g-search button{display:block;width:100%;text-align:left;font-size:3.65cqw;padding:1.7cqw 2.1cqw;border-radius:1.6cqw}
.g-search button[aria-pressed=true]{background:#9864fc88}
.dp-rank .d-inside{background:radial-gradient(ellipse at top,#693776,#2c1040)}
.g-rank{text-align:center}
.g-rank button{font-size:14cqw;line-height:1;color:#ffffff28;transition:.3s}
.g-rank button[aria-pressed=true]{background:linear-gradient(#fff9d9,#ffd146 35%,#ff890b 83%);color:transparent;background-clip:text;filter:drop-shadow(0 .65cqw #c45208) drop-shadow(0 1cqw 2cqw #ffb50062)}
.g-rank button:hover{translate:0 -2cqw;rotate:12deg;scale:1.24}
.g-rank output{display:block;font-size:4cqw;margin-top:3cqw;letter-spacing:.15em}
.dp-drop .d-inside{background:linear-gradient(140deg,#b1f2ed,#a59afa)}
.g-drop{position:relative;width:70%;height:78%;display:grid;place-items:center;text-align:center;align-content:center;gap:1cqw;padding:3cqw;background:#ffffff9e;color:#24155f;box-shadow:0 1cqw 5cqw #301e8a22;border-radius:5cqw;outline:.3cqw dashed #544cc680;outline-offset:-2cqw}
.g-drop:focus-within{outline-style:solid}
.g-drop img{width:22cqw;height:17cqw;object-fit:cover;border-radius:2cqw}
.g-drop span{font-size:8cqw;background:#6347f0;color:white;padding:0 3cqw;border-radius:3cqw;box-shadow:0 .7cqw #411dba}
.g-drop small{font-size:3cqw;opacity:.68}
.g-drop output{font-size:3.85cqw;display:block;max-width:51cqw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.g-drop input,.g-digits input{cursor:pointer;position:absolute;inset:0;width:100%;height:100%;opacity:0}
.dp-digits .d-inside{background:#101c36}
.g-digits{position:relative;text-align:center}
.g-digits b,.g-digits output{font-size:4cqw;font-weight:500}
.g-digits>div{display:flex;gap:2cqw;margin:3cqw auto}
.g-digits i{display:grid;place-items:center;width:14cqw;height:17cqw;background:#233658;font:600 7cqw monospace;border-radius:3cqw;box-shadow:inset 0 .3cqw #fff2}
.g-digits i:not(:empty){background:#96edcb;color:#0d3a34}
.g-digits:focus-within i{outline:.38cqw solid #fff9}
.g-files{color:#322442;background:#fff9f0;min-height:38cqw;font-size:3.5cqw}
.g-files details{padding-left:2.8cqw;border-left:.3cqw solid #9769b63b;margin-left:2.4cqw}
.g-files summary,.g-files span{padding-block:.6cqw;cursor:pointer;display:list-item}
.g-files span{display:block;margin-left:3cqw;color:#6f526e}
.dp-branch .d-inside{background:linear-gradient(125deg,#ff9e98,#faeac0)}
.dp-inbox .d-inside{background:linear-gradient(135deg,#4b558e,#242349)}
.g-mail{background:#f8f8ff;color:#302f55}
.g-mail h3{font-size:4cqw;margin:0 0 1cqw;font-weight:500}
.g-mail output{float:right;color:#6936df}
.g-mail>div{display:flex;align-items:center;gap:2cqw;border-top:.2cqw solid #10103417;padding-block:1.25cqw}
.g-mail i{font-size:3cqw;display:grid;place-items:center;border-radius:50%;background:#ac93ff;width:6cqw;height:6cqw;font-style:normal}
.g-mail>div:nth-child(3) i{background:#ffac81}.g-mail>div:nth-child(4) i{background:#3bdbc9}
.g-mail button{margin-left:auto;font-size:3.5cqw;border-radius:1em;padding:.2em .55em;background:#130e3e0d}
.dp-timer .d-inside{background:radial-gradient(ellipse at 15% 25%,#29265d,#07071b)}
.g-clock{position:relative}
.g-clock button:first-child{width:42cqw;aspect-ratio:1;box-shadow:0 0 5cqw #4bb7fe4d;display:grid;place-content:center;text-align:center;border-radius:50%;background:radial-gradient(circle,#14132c 62%,transparent 63%),conic-gradient(#6bfff0,#7371ff var(--arc,360deg),#26214d 0)}
.g-clock b{font:600 6cqw monospace}.g-clock small{font-size:3.6cqw;color:#9ca9ff;margin-top:1cqw}
.g-clock button+button{position:absolute;left:116%;top:40%;font-size:7cqw}
.dp-writer .d-inside{background:linear-gradient(120deg,#ffbc79,#ff6868)}
.g-note{background:#fff9d8;color:#412014;transform:rotate(-5deg);padding:4cqw}
.g-note textarea{width:100%;resize:none;background:none;color:inherit;display:block;font:450 4.3cqw/1.4 'Outfit Variable',sans-serif;height:22cqw;padding:0;border:0}
.g-note output{font-size:3.5cqw;display:block;text-align:right}
.dp-menu .d-inside{background:radial-gradient(ellipse at 10% 10%,#5d32d4,#150944)}
.g-wheel{position:relative;width:46cqw;height:46cqw}
.g-wheel button{width:12cqw;height:12cqw;border-radius:50%;background:linear-gradient(125deg,#baffff,#27a8ff 70%);color:#102d56;position:absolute;top:17cqw;left:17cqw;box-shadow:inset 0 .4cqw .7cqw #fff9,0 .65cqw #195bc2,0 1cqw 2cqw #0004;font-size:6cqw;translate:calc(19cqw * sin(var(--i)*72deg)) calc(-19cqw * cos(var(--i)*72deg));transition:.42s cubic-bezier(.19,1.45,.34,1);filter:hue-rotate(calc(var(--i)*63deg))}
.g-wheel button:disabled{opacity:0;translate:0 0}
.g-wheel .hub{background:#fff;color:#52229c;translate:none;font-size:7cqw}
.g-wheel output{position:absolute;bottom:0;width:100%;text-align:center}
.dp-calc .d-inside{background:linear-gradient(120deg,#d3ff86,#57d58b)}
.g-estimate{background:#14291e;width:61%;font-size:3.6cqw;padding:4cqw}
.g-estimate b{display:block;font-size:8cqw;color:#c4ff71}
.g-estimate label{display:block;margin-top:1.6cqw}
.g-estimate input[type=range]{width:100%;margin-top:1cqw;display:block}
.g-estimate input{accent-color:#bfff6e}
.g-estimate output{float:right}
.g-drawer{background:radial-gradient(ellipse at 67% 30%,#ffa646,transparent 56%),linear-gradient(142deg,#ff997d,#fe0095);display:grid;place-items:center;overflow:hidden}
.g-drawer>span{font-size:18cqw;font-weight:800;letter-spacing:-.06em;transition:.5s}
.g-drawer:has([aria-expanded=true])>span{translate:25cqw;scale:.46}
.g-drawer>button{font-size:5cqw;position:absolute;left:6cqw;top:5cqw;color:#221130;z-index:2}
.g-drawer nav{position:absolute;inset:0 auto 0 0;width:51%;background:#fff3d0;color:#221130;display:flex;flex-direction:column;align-items:start;justify-content:center;gap:2cqw;padding:9cqw 6cqw 0;transition:.52s cubic-bezier(.18,.92,.28,1)}
.g-drawer button[aria-expanded=false]+nav{translate:-100%}
.g-drawer nav button:hover{translate:2cqw}
`
