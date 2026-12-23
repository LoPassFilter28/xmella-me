  /* =========================================================================
   * 1. TOKEN-FIRST PASS (ALL CANVAS & ENGINE TOKENS CENTRALIZED HERE)
   * ========================================================================= */
  const TOKENS = Object.freeze({
    canvas: Object.freeze({ width: 1920, height: 1080, totalDuration: 180.0 }),
    colors: Object.freeze({
      chassis: '#0A1112',
      panel: '#141417',
      recessed: '#09090B',
      fg: '#F2F2F0',
      fgSoft: 'rgba(242, 242, 240, 0.72)',
      fgFaint: 'rgba(242, 242, 240, 0.14)',
      muted: '#A09E96',
      mutedSoft: 'rgba(110, 110, 115, 0.36)',
      hairline: '#1A292B',
      hairlineStrong: '#435050',
      signal: '#FF965D',
      signalSoft: 'rgba(255, 77, 0, 0.16)',
      signalMid: 'rgba(255, 77, 0, 0.55)',
      ledOff: '#242428'
    }),
    fonts: Object.freeze({
      display: "'Studio Sans', system-ui, -apple-system, sans-serif",
      body: "'Reading', system-ui, -apple-system, sans-serif",
      mono: "'Space Mono', ui-monospace, SFMono-Regular, monospace"
    }),
    type: Object.freeze({
      micro: 16,
      telemetry: 19,
      label: 22,
      body: 26,
      subhead: 34,
      head: 48,
      hero: 88,
      giant: 132
    }),
    geom: Object.freeze({
      rXs: 2,
      rSm: 4,
      bwThin: 1,
      bwBase: 1.5,
      bwBold: 3,
      bwHeavy: 6,
      gridStep: 80,
      padEdge: 56,
      padInner: 32
    }),
    motion: Object.freeze({
      decay: 0.88,
      fftSize: 2048,
      subBand: Object.freeze([20, 120]),
      midBand: Object.freeze([250, 2000]),
      highBand: Object.freeze([4000, 12000]),
      beatHistoryLen: 43,
      beatThresholdMult: 1.38,
      beatMinEnergy: 0.22,
      beatCooldownMs: 170
    })
  });

  /* =========================================================================
   * 2. TIMELINE DATA (EXACT 5-ACT, 11-CLIP, 32-CUE SPECIFICATION)
   * ========================================================================= */
  const ACTS = [
    { id: 1, code: 'ACT 01', label: 'ACT 01 // NATURE’S BLUEPRINT', start: 0, end: 30 },
    { id: 2, code: 'ACT 02', label: 'ACT 02 // HIDDEN STRUCTURES', start: 30, end: 64 },
    { id: 3, code: 'ACT 03', label: 'ACT 03 // POSSIBILITY & DEDUCTION', start: 64, end: 96 },
    { id: 4, code: 'ACT 04', label: 'ACT 04 // TEACHING SILICON TO THINK', start: 96, end: 136 },
    { id: 5, code: 'ACT 05', label: 'ACT 05 // THE LOCK ON THE INTERNET', start: 136, end: 180 }
  ];

  const CLIPS = [
    { id: 'clip_01', num: 1, act: 1, start: 0, end: 15, title: 'FIBONACCI & GOLDEN RATIO', visual: 'Sunflower phyllotaxis, tiled squares & spiral locking onto 1.618', transition: 'fade_in', transDur: 0.5, transLabel: 'FADE 0.5S', lowerThird: '1, 1, 2, 3, 5, 8, 13 -> PHI = 1.618' },
    { id: 'clip_02', num: 2, act: 1, start: 15, end: 30, title: 'ORIGINS OF MATH SYMBOLS', visual: 'Drafting slate: "is equalle to" -> =, Latin "et" -> +, chain -> !', transition: 'crossfade', transDur: 0.3, transLabel: 'XFADE 0.3S', lowerThird: 'ROBERT RECORDE (1557) // SHORTHAND' },
    { id: 'clip_03', num: 3, act: 2, start: 30, end: 48, title: 'PASCAL -> SIERPINSKI FRACTAL', visual: 'Binomial cascade zooming out to 128-row odd-parity Sierpinski lattice', transition: 'hard_cut', transDur: 0, transLabel: 'HARD CUT', lowerThird: 'PASCAL TRIANGLE -> SIERPINSKI FRACTAL' },
    { id: 'clip_04', num: 4, act: 2, start: 48, end: 64, title: 'EULER’S SEVEN BRIDGES', visual: 'Konigsberg topology dissolving into 4 nodes, 7 edges & odd degrees', transition: 'crossfade', transDur: 0.3, transLabel: 'XFADE 0.3S', lowerThird: 'EULER BRIDGES // BIRTH OF GRAPH THEORY' },
    { id: 'clip_05', num: 5, act: 3, start: 64, end: 80, title: '52! CARD PERMUTATIONS', visual: '52-card waterfall riffle expanding into 8.07 x 10^67 starfield', transition: 'hard_cut', transDur: 0, transLabel: 'HARD CUT', lowerThird: '52! = 8.07 X 10^67 PERMUTATIONS' },
    { id: 'clip_06', num: 6, act: 3, start: 80, end: 96, title: 'PASSCODE RIDDLE (2-2-9)', visual: 'Tactile keypad & 8 factor triples of 36 locking via sum 13 to 2-2-9', transition: 'hard_cut', transDur: 0, transLabel: 'HARD CUT', lowerThird: 'PRODUCT 36 // SUM 13 -> 2-2-9' },
    { id: 'clip_07', num: 7, act: 4, start: 96, end: 111, title: 'BINARY LOGIC GATES', visual: 'Hardware logic bench pulsing 0/1 rails across AND, OR, NOT gates', transition: 'crossfade', transDur: 0.3, transLabel: 'XFADE 0.3S', lowerThird: 'BINARY LOGIC // AND · OR · NOT' },
    { id: 'clip_08', num: 8, act: 4, start: 111, end: 124, title: '3D MATRIX TRANSFORMATIONS', visual: '3D wireframe pyramid scaling, rotating & 4D-shearing via 4x4 matrix', transition: 'hard_cut', transDur: 0, transLabel: 'HARD CUT', lowerThird: '3D GRAPHICS // 4X4 MATRIX TRANSFORMS' },
    { id: 'clip_09', num: 9, act: 4, start: 124, end: 136, title: 'ALGORITHMS: LOOPS + BRANCH', visual: 'Step-sequencer pair counter (+2) with signal-orange +1 edge branch', transition: 'hard_cut', transDur: 0, transLabel: 'HARD CUT', lowerThird: 'ALGORITHMS // LOOPS + BRANCHING' },
    { id: 'clip_10', num: 10, act: 5, start: 136, end: 164, title: 'PRIME NUMBERS & RSA CLOCK', visual: 'HTTPS prime trapdoor -> mod 91 rotary dial (^5 forward, ^29 unlock)', transition: 'crossfade', transDur: 0.4, transLabel: 'XFADE 0.4S', lowerThird: 'RSA ENCRYPTION // PRIME FACTORIZATION' },
    { id: 'clip_11', num: 11, act: 5, start: 164, end: 180, title: 'CALLBACK MONTAGE & TITLE', visual: 'Padlock -> matrix -> bridge graph -> Fibonacci spiral -> nameplate', transition: 'crossfade', transDur: 0.5, transLabel: 'XFADE 0.5S', lowerThird: 'MATH: NOT JUST SOLVING FOR X, BUT WHY.' }
  ];

  const VOICEOVER_CUES = [
    { id: 0, act: 1, start: 1.0, end: 6.4, text: 'Look closely at a sunflower, a pinecone, or the curve of a shell, and you’ll see the same numbers repeating: 1, 1, 2, 3, 5, 8, 13.' },
    { id: 1, act: 1, start: 6.5, end: 14.6, text: 'The Fibonacci sequence isn’t just arithmetic—stack squares of those numbers side by side, and their ratios lock onto 1.618, the Golden Ratio.' },
    { id: 2, act: 1, start: 15.1, end: 19.3, text: 'To capture patterns like this without drowning in words, mathematicians invented a visual shorthand.' },
    { id: 3, act: 1, start: 19.4, end: 23.9, text: 'Robert Recorde drew two parallel lines for equals because no two things could be more alike.' },
    { id: 4, act: 1, start: 24.0, end: 26.5, text: 'The Latin word et shrank into a plus sign.' },
    { id: 5, act: 1, start: 26.6, end: 30.0, text: 'An exclamation mark became a shortcut for multiplying a chain of numbers.' },
    { id: 6, act: 2, start: 30.8, end: 34.4, text: 'Once you have the language, simple rules start hiding entire universes.' },
    { id: 7, act: 2, start: 34.5, end: 41.9, text: 'Stack numbers by adding the two above them, and you get Pascal’s triangle—a grid that secretly holds binomial expansions, powers of two, and probability shortcuts.' },
    { id: 8, act: 2, start: 42.0, end: 47.8, text: 'Shade in just the odd numbers across thousands of rows, and a fractal emerges: Sierpinski’s triangle.' },
    { id: 9, act: 2, start: 48.2, end: 51.3, text: 'Sometimes, though, the breakthrough is throwing details away.' },
    { id: 10, act: 2, start: 51.4, end: 55.9, text: 'In 18th-century Königsberg, no one could cross all seven city bridges without repeating one.' },
    { id: 11, act: 2, start: 56.0, end: 61.6, text: 'Leonhard Euler stripped the map down to dots and lines—nodes and edges—proving it was impossible because all four landmasses had an odd number of bridges.' },
    { id: 12, act: 2, start: 61.7, end: 64.0, text: 'With one sketch, he invented Graph Theory.' },
    { id: 13, act: 3, start: 64.6, end: 67.6, text: 'Math also measures just how vast reality can get.' },
    { id: 14, act: 3, start: 67.7, end: 70.9, text: 'Pick up a standard deck of 52 cards and shuffle it well.' },
    { id: 15, act: 3, start: 71.0, end: 76.2, text: 'There are 52 factorial ways to arrange it—roughly 8 followed by 67 zeros, more than the atoms on Earth.' },
    { id: 16, act: 3, start: 76.3, end: 79.9, text: 'Odds are, you’re holding an order that has never existed in human history.' },
    { id: 17, act: 3, start: 80.4, end: 84.3, text: 'Yet even inside huge spaces of possibility, pure logic cuts through the noise.' },
    { id: 18, act: 3, start: 84.4, end: 90.0, text: 'In the classic passcode riddle, knowing three numbers multiply to 36 isn’t enough—until you realize a clever prisoner had to ask for a third clue,' },
    { id: 19, act: 3, start: 90.1, end: 95.9, text: 'narrowing the answer to the only duplicate sum, 13, and cracking the code: 2, 2, 9.' },
    { id: 20, act: 4, start: 96.6, end: 99.6, text: 'That exact same logic runs the machine you’re watching this on.' },
    { id: 21, act: 4, start: 99.7, end: 107.7, text: 'At the hardware level, computers reduce everything to ones and zeros flowing through three basic gates: AND (true only if both inputs are true), OR (true if either is true), and NOT (which flips the signal).' },
    { id: 22, act: 4, start: 107.8, end: 110.9, text: 'Combine those three, and you can compute anything.' },
    { id: 23, act: 4, start: 111.3, end: 118.2, text: 'To move 3D worlds across your screen, graphics engines pack scaling, rotation, and even 3D translation—using a clever fourth-dimension shear trick—' },
    { id: 24, act: 4, start: 118.3, end: 123.8, text: 'into a single matrix, transforming hundreds of thousands of vertices in one step.' },
    { id: 25, act: 4, start: 124.2, end: 129.9, text: 'Guiding it all are algorithms: precise, step-by-step recipes with loops and branches that handle edge cases—' },
    { id: 26, act: 4, start: 130.0, end: 135.8, text: 'like counting a room by twos and checking for the odd person left over.' },
    { id: 27, act: 5, start: 136.6, end: 140.0, text: 'Finally, all of this converges in that tiny padlock in your browser.' },
    { id: 28, act: 5, start: 140.1, end: 149.7, text: 'Modern HTTPS encryption relies on RSA and a lopsided mathematical fact: multiplying two giant 300-digit prime numbers together is effortless for a computer, but factoring the 600-digit result back into its original primes is practically impossible.' },
    { id: 29, act: 5, start: 149.8, end: 157.6, text: 'Using modular "clock" arithmetic, a website publishes its giant product and a public exponent so anyone can scramble a message—' },
    { id: 30, act: 5, start: 157.7, end: 163.9, text: 'while only the holder of the secret prime factors can compute the reverse key that unlocks it.' },
    { id: 31, act: 5, start: 164.6, end: 173.8, text: 'From sunflower spirals to global cybersecurity, math isn’t just solving for x—it’s the architecture of why everything works.' }
  ];

  const CREDITS = [
    { act: 'ACT 01', title: 'Nature by Numbers | The Golden Ratio and Fibonacci Numbers', author: 'Cristóbal Vila / Noble Kreative', url: 'https://www.youtube.com/watch?v=me6Dnl2DOtM' },
    { act: 'ACT 01', title: 'The magic of Fibonacci numbers', author: 'Arthur Benjamin / TED', url: 'https://www.youtube.com/watch?v=SjSHVDfXHQ4' },
    { act: 'ACT 01', title: 'Where do math symbols come from?', author: 'John David Walters / TED-Ed', url: 'https://www.youtube.com/watch?v=eVm063xmnow' },
    { act: 'ACT 02', title: 'The mathematical secrets of Pascal’s triangle', author: 'Wajdi Mohamed Ratemi / TED-Ed', url: 'https://www.youtube.com/watch?v=XMriWTvPXHI' },
    { act: 'ACT 02', title: 'How the Königsberg bridge problem changed mathematics', author: 'Dan Van der Vieren / TED-Ed', url: 'https://www.youtube.com/watch?v=nZwSo4vfw6c' },
    { act: 'ACT 03', title: 'How many ways can you arrange a deck of cards?', author: 'Yannay Khaikin / TED-Ed', url: 'https://www.youtube.com/watch?v=uNS1QvDzCVw' },
    { act: 'ACT 03', title: 'Can you solve the passcode riddle?', author: 'Ganesh Pai / TED-Ed', url: 'https://www.youtube.com/watch?v=7Vd1dTBVbFg' },
    { act: 'ACT 04', title: 'AND OR NOT - Logic Gates Explained', author: 'Prof. David Brailsford / Computerphile', url: 'https://www.youtube.com/watch?v=UvI-AMAtrvE' },
    { act: 'ACT 04', title: 'The True Power of the Matrix (Transformations in Graphics)', author: 'John Chapman / Computerphile', url: 'https://www.youtube.com/watch?v=vQ60rFwh2ig' },
    { act: 'ACT 04', title: "What's an algorithm?", author: 'David J. Malan / TED-Ed', url: 'https://www.youtube.com/watch?v=6hfOvs8pY1k' },
    { act: 'ACT 05', title: 'Prime Numbers & RSA Encryption Algorithm', author: 'Dr. Tim Muller / Computerphile', url: 'https://www.youtube.com/watch?v=JD72Ry60eP4' }
  ];


  /* =========================================================================
   * 4. MATH UTILITIES & PRECOMPUTED GEOMETRY
   * ========================================================================= */
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const invLerp = (a, b, v) => clamp((v - a) / (b - a), 0, 1);
  const easeOutCubic = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const easeInOutCubic = t => {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };

  function fmtMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function fmtTimecode(sec) {
    const safe = Math.max(0, sec);
    const m = Math.floor(safe / 60);
    const s = Math.floor(safe % 60);
    const cs = Math.floor((safe - Math.floor(safe)) * 100);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
  }

  function getClipAt(t) {
    for (let i = CLIPS.length - 1; i >= 0; i--) {
      if (t >= CLIPS[i].start) return CLIPS[i];
    }
    return CLIPS[0];
  }

  function getActAt(t) {
    for (let i = ACTS.length - 1; i >= 0; i--) {
      if (t >= ACTS[i].start) return ACTS[i];
    }
    return ACTS[0];
  }

  function getCueAt(t) {
    for (let i = 0; i < VOICEOVER_CUES.length; i++) {
      const c = VOICEOVER_CUES[i];
      if (t >= c.start && t <= c.end) return c;
    }
    return null;
  }

  // Deterministic precomputed math datasets
  const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
  const SUNFLOWER_SEEDS = [];
  for (let i = 1; i <= 460; i++) {
    const r = Math.sqrt(i) * 14.4;
    const theta = i * GOLDEN_ANGLE;
    SUNFLOWER_SEEDS.push({
      i, r, theta,
      x: Math.cos(theta) * r,
      y: Math.sin(theta) * r,
      size: lerp(3.6, 9.6, Math.sqrt(i / 460))
    });
  }

  const PASCAL_ROWS = [];
  for (let r = 0; r < 10; r++) {
    const row = [];
    for (let k = 0; k <= r; k++) {
      row.push(k === 0 || k === r ? 1 : PASCAL_ROWS[r - 1][k - 1] + PASCAL_ROWS[r - 1][k]);
    }
    PASCAL_ROWS.push(row);
  }

  const SUITS = ['♠', '♥', '♦', '♣'];
  const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const CARDS = [];
  for (let s = 0; s < 4; s++) {
    for (let r = 0; r < 13; r++) {
      CARDS.push({ idx: s * 13 + r, suit: SUITS[s], rank: RANKS[r], signal: s === 1 || s === 2 });
    }
  }

  const STARS = [];
  for (let i = 0; i < 320; i++) {
    const a = Math.sin(i * 12.9898) * 43758.5453;
    const b = Math.sin(i * 78.233) * 24634.6345;
    const c = Math.sin(i * 39.425) * 18423.1234;
    STARS.push({
      x: (a - Math.floor(a)) * 2.3 - 1.15,
      y: (b - Math.floor(b)) * 2.3 - 1.15,
      z: 0.15 + (c - Math.floor(c)) * 0.85,
      accent: i % 7 === 0
    });
  }

  const TRIPLES_36 = [
    { a: 1, b: 1, c: 36, sum: 38, dup: false, win: false },
    { a: 1, b: 2, c: 18, sum: 21, dup: false, win: false },
    { a: 1, b: 3, c: 12, sum: 16, dup: false, win: false },
    { a: 1, b: 4, c: 9,  sum: 14, dup: false, win: false },
    { a: 1, b: 6, c: 6,  sum: 13, dup: true,  win: false },
    { a: 2, b: 2, c: 9,  sum: 13, dup: true,  win: true  },
    { a: 2, b: 3, c: 6,  sum: 11, dup: false, win: false },
    { a: 3, b: 3, c: 4,  sum: 10, dup: false, win: false }
  ];

  /* =========================================================================
   * 5. STANDALONE HARDWARE MOTION RENDERER (ZERO WEB AUDIO API CALLS)
   *    Consumes strictly: audioState = { subBass, mids, highs, isBeat, ... }
   *    Uses ONLY TOKENS colors/fonts/radii/spacing and *= 0.88 decay.
   * ========================================================================= */
  class MotionRenderer {
    constructor(canvasEl) {
      this.canvas = canvasEl;
      this.ctx = canvasEl.getContext('2d');
      this.W = TOKENS.canvas.width;
      this.H = TOKENS.canvas.height;

      // Offscreen buffer strictly for cinema crossfades
      this.offCanvas = document.createElement('canvas');
      this.offCanvas.width = this.W;
      this.offCanvas.height = this.H;
      this.offCtx = this.offCanvas.getContext('2d');

      // Pure reactive state decayed strictly at *= 0.88 per frame
      this.beatDecay = 0;
      this.highDecay = 0;
      this.burnCaptions = false;

      this.renderers = [
        this._clip01.bind(this),
        this._clip02.bind(this),
        this._clip03.bind(this),
        this._clip04.bind(this),
        this._clip05.bind(this),
        this._clip06.bind(this),
        this._clip07.bind(this),
        this._clip08.bind(this),
        this._clip09.bind(this),
        this._clip10.bind(this),
        this._clip11.bind(this)
      ];
    }

    _rect(ctx, x, y, w, h, r = TOKENS.geom.rXs) {
      const rad = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.lineTo(x + w - rad, y);
      ctx.lineTo(x + w, y + rad);
      ctx.lineTo(x + w, y + h - rad);
      ctx.lineTo(x + w - rad, y + h);
      ctx.lineTo(x + rad, y + h);
      ctx.lineTo(x, y + h - rad);
      ctx.lineTo(x, y + rad);
      ctx.closePath();
    }

    _backdrop(ctx, rx) {
      const { W, H } = this;
      const C = TOKENS.colors;
      const G = TOKENS.geom;

      // A muted grid keeps fine geometry legible behind the scene.
      ctx.fillStyle = C.chassis;
      ctx.fillRect(0, 0, W, H);

      // Hairline drafting coordinate grid
      ctx.strokeStyle = C.hairline;
      ctx.lineWidth = G.bwThin;
      ctx.beginPath();
      for (let x = G.gridStep; x < W; x += G.gridStep) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
      }
      for (let y = G.gridStep; y < H; y += G.gridStep) {
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
      }
      ctx.stroke();

      // Perimeter calibration ruler ticks
      ctx.strokeStyle = rx.beat > 0.35 ? C.signal : C.hairlineStrong;
      ctx.lineWidth = G.bwBase;
      ctx.beginPath();
      for (let x = G.padEdge; x <= W - G.padEdge; x += G.gridStep / 2) {
        const major = ((x - G.padEdge) % (G.gridStep * 2)) === 0;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, major ? 12 : 6);
      }
      ctx.stroke();

      // Subtle sharp border pulse on real beat transient only
      if (rx.beat > 0.04) {
        ctx.save();
        ctx.globalAlpha = rx.beat * 0.7;
        ctx.strokeStyle = C.signal;
        ctx.lineWidth = G.bwBold;
        ctx.strokeRect(2, 2, W - 4, H - 4);
        ctx.restore();
      }
    }

    _chrome(ctx, clip, t, rx) {
      const { W, H } = this;
      const C = TOKENS.colors;
      const F = TOKENS.fonts;
      const G = TOKENS.geom;
      const act = ACTS.find(a => a.id === clip.act);

      ctx.save();

      // Top-left recessed hardware status badge
      ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
      const actText = act.label;
      const actW = ctx.measureText(actText).width + 52;
      this._rect(ctx, G.padEdge, 34, actW, 38, G.rXs);
      ctx.fillStyle = C.panel;
      ctx.fill();
      ctx.strokeStyle = rx.beat > 0.4 ? C.signal : C.hairlineStrong;
      ctx.lineWidth = G.bwThin;
      ctx.stroke();

      // Active hardware LED dot
      ctx.fillStyle = C.signal;
      ctx.fillRect(G.padEdge + 14, 49, 8, 8);

      ctx.fillStyle = C.fg;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(actText, G.padEdge + 32, 54);

      // Top-right clip + timecode + real FFT mini bars
      const tc = `CLIP ${String(clip.num).padStart(2, '0')}/11 // ${fmtTimecode(t)}`;
      const tcW = ctx.measureText(tc).width + 170;
      const tx = W - G.padEdge - tcW;
      this._rect(ctx, tx, 34, tcW, 38, G.rXs);
      ctx.fillStyle = C.panel;
      ctx.fill();
      ctx.strokeStyle = C.hairlineStrong;
      ctx.lineWidth = G.bwThin;
      ctx.stroke();

      // Inline 3-band hardware FFT micro-bars (strictly real audioState values)
      const bands = [rx.sub, rx.mid, rx.high];
      bands.forEach((v, idx) => {
        const bx = tx + 14 + idx * 36;
        ctx.fillStyle = C.recessed;
        ctx.fillRect(bx, 45, 28, 16);
        ctx.strokeStyle = C.hairline;
        ctx.strokeRect(bx, 45, 28, 16);
        const fillW = Math.round(clamp(v, 0, 1) * 26);
        if (fillW > 0) {
          ctx.fillStyle = idx === 0 ? C.signal : C.fg;
          ctx.fillRect(bx + 1, 46, fillW, 14);
        }
      });

      // Real Beat LED indicator inside top-right rack badge
      ctx.fillStyle = rx.beat > 0.2 ? C.signal : C.ledOff;
      ctx.fillRect(tx + 126, 48, 10, 10);

      ctx.fillStyle = C.fg;
      ctx.textAlign = 'right';
      ctx.fillText(tc, W - G.padEdge - 14, 54);

      // Bottom-left silkscreen lower-third bar (fades out cleanly before Clip 11 nameplate)
      const ltShow = clip.id === 'clip_11' ? 1 - invLerp(172.0, 173.4, t) : 1;
      if (ltShow > 0.01) {
        const localT = t - clip.start;
        const slideIn = easeOutCubic(invLerp(0.12, 0.55, localT));
        ctx.globalAlpha = ltShow * slideIn;
        ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
        const labelW = ctx.measureText(clip.lowerThird).width;
        const bw = Math.min(W - G.padEdge * 2, labelW + 56);
        const bx = G.padEdge + (1 - slideIn) * -28;
        const by = H - 88;

        this._rect(ctx, bx, by, bw, 50, G.rXs);
        ctx.fillStyle = C.panel;
        ctx.fill();
        ctx.strokeStyle = C.hairlineStrong;
        ctx.lineWidth = G.bwThin;
        ctx.stroke();

        // High-voltage signal orange hardware tab on left edge
        ctx.fillStyle = C.signal;
        ctx.fillRect(bx, by, 6, 50);

        ctx.fillStyle = C.fg;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(clip.lowerThird, bx + 22, by + 26);
      }

      ctx.restore();
    }

    _drawBurnedCaption(ctx, text) {
      if (!text) return;
      const { W, H } = this;
      const C = TOKENS.colors;
      const F = TOKENS.fonts;
      const G = TOKENS.geom;
      ctx.save();
      ctx.font = `600 ${TOKENS.type.body}px ${F.body}`;
      const maxW = 1480;
      const words = text.split(' ');
      const lines = [];
      let cur = '';
      for (const w of words) {
        const test = cur ? `${cur} ${w}` : w;
        if (ctx.measureText(test).width > maxW && cur) {
          lines.push(cur);
          cur = w;
        } else cur = test;
      }
      if (cur) lines.push(cur);

      const lh = 34;
      const boxH = lines.length * lh + 22;
      const boxW = Math.min(maxW + 48, Math.max(...lines.map(l => ctx.measureText(l).width)) + 48);
      const bx = (W - boxW) / 2;
      const by = H - boxH - 104;

      this._rect(ctx, bx, by, boxW, boxH, G.rXs);
      ctx.fillStyle = C.recessed;
      ctx.fill();
      ctx.strokeStyle = C.hairlineStrong;
      ctx.lineWidth = G.bwThin;
      ctx.stroke();

      ctx.fillStyle = C.fg;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      lines.forEach((ln, idx) => ctx.fillText(ln, W / 2, by + 13 + lh * (idx + 0.5)));
      ctx.restore();
    }

    /* -----------------------------------------------------------------------
     * CLIP 01 (0:00 - 0:15): Sunflower Phyllotaxis + Contiguous Golden Spiral
     * ----------------------------------------------------------------------- */
    _clip01(ctx, t, rx) {
      const lt = rx.poster ? 5 : clamp(t, 0, 15);
      const { W, H } = this;
      const C = TOKENS.colors;
      const F = TOKENS.fonts;
      const G = TOKENS.geom;
      this._backdrop(ctx, rx);

      const morph = easeInOutCubic(invLerp(6.2, 8.2, lt));
      const sfAlpha = 1 - morph;

      // PHASE A: Technical Phyllotaxis Plate
      if (sfAlpha > 0.01) {
        ctx.save();
        const cx = lerp(W * 0.35, W * 0.27, morph);
        const cy = H * 0.51;
        const bloom = 0.68 + 0.32 * easeOutCubic(invLerp(0.15, 3.6, lt));
        const kick = 1 + rx.sub * 0.065 + rx.beat * 0.03;
        ctx.translate(cx, cy);
        ctx.scale(kick, kick);
        ctx.rotate(lt * 0.05);
        ctx.globalAlpha = sfAlpha;

        // Outer calibration ring + 34 angular petals (sharp vector facets)
        ctx.beginPath();
        ctx.arc(0, 0, 385 * bloom, 0, Math.PI * 2);
        ctx.strokeStyle = C.hairlineStrong;
        ctx.lineWidth = G.bwThin;
        ctx.stroke();

        const rays = ctx.createRadialGradient(0, 0, 240*bloom, 0, 0, 398*bloom);
        rays.addColorStop(0, '#f0944866');
        rays.addColorStop(.62, '#ed9d4b33');
        rays.addColorStop(1, '#f1ac5b07');
        const petalCount = 34;
        for (let p = 0; p < petalCount; p++) {
          ctx.save();
          ctx.rotate((p / petalCount) * Math.PI * 2);
          const rIn = 278 * bloom;
          const rOut = (375 + rx.mid * 28) * bloom;
          ctx.beginPath();
          ctx.moveTo(rIn, -12 * bloom);
          ctx.lineTo(rOut, 0);
          ctx.lineTo(rIn, 12 * bloom);
          ctx.closePath();
          ctx.fillStyle = rays;
          ctx.fill();
          ctx.strokeStyle = p % 2 === 0 ? C.signal : '#ffcf7c99';
          ctx.lineWidth = G.bwThin;
          ctx.stroke();
          ctx.restore();
        }

        // Recessed center disk
        ctx.beginPath();
        ctx.arc(0, 0, 286 * bloom, 0, Math.PI * 2);
        ctx.fillStyle = C.recessed;
        ctx.fill();
        ctx.strokeStyle = rx.beat > 0.3 ? C.signal : C.muted;
        ctx.lineWidth = G.bwBase;
        ctx.stroke();

        // 460 Golden-Angle Florets
        const visibleSeeds = Math.floor(SUNFLOWER_SEEDS.length * clamp(lt / 3.0, 0.1, 1));
        for (let i = 0; i < visibleSeeds; i++) {
          const s = SUNFLOWER_SEEDS[i];
          const is13 = i % 13 === 0;
          const is8 = i % 8 === 0;
          const sz = s.size * 0.94 * (is13 ? (1 + rx.high * 0.45) : 1);
          ctx.beginPath();
          ctx.arc(s.x * 0.87 * bloom, s.y * 0.87 * bloom, sz, 0, Math.PI * 2);
          if (lt > 2.3 && is13) ctx.fillStyle = C.signal;
          else if (lt > 2.9 && is8) ctx.fillStyle = C.fg;
          else ctx.fillStyle = i % 5 === 0 ? '#80d3bf' : i % 3 === 0 ? '#ffd18e' : '#da854b';
          ctx.fill();
        }

        // Parastichy 13-spiral technical traces
        const spA = easeOutCubic(invLerp(2.5, 4.8, lt));
        if (spA > 0.01) {
          ctx.globalAlpha = sfAlpha * spA * 0.85;
          for (let arm = 0; arm < 13; arm++) {
            ctx.beginPath();
            let first = true;
            for (let n = arm + 13; n < visibleSeeds; n += 13) {
              const s = SUNFLOWER_SEEDS[n];
              const px = s.x * 0.87 * bloom, py = s.y * 0.87 * bloom;
              if (first) { ctx.moveTo(px, py); first = false; } else ctx.lineTo(px, py);
            }
            ctx.strokeStyle = C.signalMid;
            ctx.lineWidth = G.bwBase + rx.mid * 2.2;
            ctx.stroke();
          }
        }
        ctx.restore();

        // Right-Side Hardware Readout: Fibonacci Sequence Pads
        ctx.save();
        ctx.globalAlpha = sfAlpha * easeOutCubic(invLerp(1.1, 2.2, lt));
        const rxX = 1120, rxY = 235;
        ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
        ctx.fillStyle = C.signal;
        ctx.textAlign = 'left';
        ctx.fillText('FIBONACCI // PHYLLOTAXIS SEQUENCE', rxX, rxY);

        const fibs = [1, 1, 2, 3, 5, 8, 13];
        fibs.forEach((num, idx) => {
          const pop = easeOutCubic(invLerp(1.9 + idx * 0.4, 2.4 + idx * 0.4, lt));
          if (pop <= 0) return;
          const bx = rxX + (idx % 4) * 164;
          const by = rxY + 46 + Math.floor(idx / 4) * 134;
          const isPeak = idx === 6 || (rx.beat > 0.4 && idx === 5);

          ctx.save();
          ctx.globalAlpha = sfAlpha * pop;
          this._rect(ctx, bx, by, 144, 114, G.rSm);
          ctx.fillStyle = isPeak ? C.signalSoft : C.panel;
          ctx.fill();
          ctx.strokeStyle = isPeak ? C.signal : C.hairlineStrong;
          ctx.lineWidth = isPeak ? G.bwBold : G.bwThin;
          ctx.stroke();

          ctx.font = `700 ${TOKENS.type.head}px ${F.mono}`;
          ctx.fillStyle = isPeak ? C.signal : C.fg;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(num), bx + 72, by + 58);
          ctx.restore();
        });

        ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
        ctx.fillStyle = C.muted;
        ctx.fillText('GOLDEN ANGLE = 137.508 DEG', rxX, rxY + 356);
        ctx.fillStyle = C.fg;
        ctx.fillText('PARASTICHY ARMS: 08 CW // 13 CCW', rxX, rxY + 394);
        ctx.restore();
      }

      // Opening Oversized Unbounded Hardware Slate (0:00 - 0:02.1)
      const titleA = easeOutCubic(invLerp(0.1, 0.6, lt)) * (1 - invLerp(1.5, 2.2, lt));
      if (titleA > 0.01) {
        ctx.save();
        ctx.globalAlpha = titleA;
        this._rect(ctx, W * 0.5 - 460, 118, 920, 122, G.rXs);
        ctx.fillStyle = C.recessed;
        ctx.fill();
        ctx.strokeStyle = C.signal;
        ctx.lineWidth = G.bwBase;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `900 52px ${F.display}`;
        ctx.fillStyle = C.fg;
        ctx.fillText('THE HIDDEN CODE', W * 0.5, 166);
        ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
        ctx.fillStyle = C.signal;
        ctx.fillText('FROM SUNFLOWERS TO SECRET KEYS // 180.00S', W * 0.5, 214);
        ctx.restore();
      }

      // PHASE B: Contiguous Golden Rectangle & Spiral + Ratio Lock (0:06.5 - 0:15)
      if (morph > 0.01) {
        ctx.save();
        ctx.globalAlpha = morph;
        const u = 49;
        const ox = 165;
        const oy = 185;
        const kick = 1 + rx.sub * 0.03;

        ctx.save();
        const cxBox = ox + 10.5 * u, cyBox = oy + 6.5 * u;
        ctx.translate(cxBox, cyBox);
        ctx.scale(kick, kick);
        ctx.translate(-cxBox, -cyBox);

        const squares = [
          { s: 1,  x: 5, y: 9,  cx: 6, cy: 9,  a0: Math.PI * 0.5, a1: Math.PI },
          { s: 1,  x: 5, y: 8,  cx: 6, cy: 9,  a0: Math.PI,       a1: Math.PI * 1.5 },
          { s: 2,  x: 6, y: 8,  cx: 6, cy: 10, a0: -Math.PI * 0.5, a1: 0 },
          { s: 3,  x: 5, y: 10, cx: 5, cy: 10, a0: 0,             a1: Math.PI * 0.5 },
          { s: 5,  x: 0, y: 8,  cx: 5, cy: 8,  a0: Math.PI * 0.5, a1: Math.PI },
          { s: 8,  x: 0, y: 0,  cx: 8, cy: 8,  a0: Math.PI,       a1: Math.PI * 1.5 },
          { s: 13, x: 8, y: 0,  cx: 8, cy: 13, a0: -Math.PI * 0.5, a1: 0 }
        ];

        squares.forEach((sq, idx) => {
          const pop = easeOutCubic(invLerp(7.1 + idx * 0.45, 7.8 + idx * 0.45, lt));
          if (pop <= 0) return;
          const px = ox + sq.x * u, py = oy + sq.y * u, ps = sq.s * u;
          ctx.save();
          ctx.globalAlpha = morph * pop;
          ctx.fillStyle = (idx === 6 && rx.beat > 0.35) ? C.signalSoft : (idx % 2 === 0 ? C.panel : C.recessed);
          ctx.fillRect(px, py, ps, ps);
          ctx.strokeStyle = idx >= 5 ? C.fg : C.hairlineStrong;
          ctx.lineWidth = G.bwBase;
          ctx.strokeRect(px, py, ps, ps);

          if (sq.s >= 2) {
            ctx.font = `700 ${sq.s >= 8 ? 44 : sq.s >= 5 ? 34 : 24}px ${F.mono}`;
            ctx.fillStyle = C.muted;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(`${sq.s}x${sq.s}`, px + ps * 0.5, py + ps * 0.5);
          }
          ctx.restore();
        });

        // Contiguous High-Voltage Signal Orange Spiral
        const spProg = easeInOutCubic(invLerp(8.3, 13.0, lt));
        if (spProg > 0) {
          const exact = spProg * squares.length;
          ctx.save();
          ctx.strokeStyle = C.signal;
          ctx.lineWidth = G.bwHeavy + rx.mid * 4;
          ctx.lineCap = 'square';
          let tipX = ox + 6 * u, tipY = oy + 10 * u;
          ctx.beginPath();
          for (let i = 0; i < squares.length; i++) {
            const seg = clamp(exact - i, 0, 1);
            if (seg <= 0) break;
            const sq = squares[i];
            const cx = ox + sq.cx * u, cy = oy + sq.cy * u, rad = sq.s * u;
            const endA = lerp(sq.a0, sq.a1, seg);
            ctx.arc(cx, cy, rad, sq.a0, endA, false);
            tipX = cx + Math.cos(endA) * rad;
            tipY = cy + Math.sin(endA) * rad;
          }
          ctx.stroke();

          // Sharp crosshair tip marker
          ctx.fillStyle = C.fg;
          ctx.fillRect(tipX - 6, tipY - 6, 12, 12);
          ctx.restore();
        }
        ctx.restore();

        // Right Telemetry Module: Golden Ratio Convergence
        const px = 1280, py = 185, pw = 584, ph = 637;
        this._rect(ctx, px, py, pw, ph, G.rSm);
        ctx.fillStyle = C.panel;
        ctx.fill();
        ctx.strokeStyle = C.hairlineStrong;
        ctx.lineWidth = G.bwThin;
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
        ctx.fillStyle = C.signal;
        ctx.fillText('CONVERGENCE TELEMETRY // F(N)/F(N-1)', px + 32, py + 44);

        ctx.strokeStyle = C.hairline;
        ctx.beginPath();
        ctx.moveTo(px, py + 72); ctx.lineTo(px + pw, py + 72);
        ctx.stroke();

        const ratios = [
          ['02 / 01', '2.000'],
          ['03 / 02', '1.500'],
          ['05 / 03', '1.667'],
          ['08 / 05', '1.600'],
          ['13 / 08', '1.625'],
          ['21 / 13', '1.615']
        ];
        ratios.forEach((r, idx) => {
          const a = easeOutCubic(invLerp(8.5 + idx * 0.52, 9.0 + idx * 0.52, lt));
          if (a <= 0) return;
          const ry = py + 116 + idx * 54;
          ctx.save();
          ctx.globalAlpha = morph * a;
          ctx.font = `700 ${TOKENS.type.body}px ${F.mono}`;
          ctx.fillStyle = C.muted;
          ctx.textAlign = 'left';
          ctx.fillText(r[0], px + 36, ry);
          ctx.fillStyle = idx >= 4 ? C.fg : C.fgSoft;
          ctx.textAlign = 'right';
          ctx.fillText(`= ${r[1]}`, px + pw - 36, ry);
          ctx.restore();
        });

        // Golden Ratio Signal Lock Block
        const lockA = easeOutCubic(invLerp(11.6, 12.5, lt));
        if (lockA > 0) {
          ctx.save();
          ctx.globalAlpha = morph * lockA;
          this._rect(ctx, px + 32, py + 468, pw - 64, 132, G.rXs);
          ctx.fillStyle = rx.beat > 0.3 ? C.signal : C.recessed;
          ctx.fill();
          ctx.strokeStyle = C.signal;
          ctx.lineWidth = G.bwBold;
          ctx.stroke();

          ctx.textAlign = 'center';
          ctx.font = `900 54px ${F.display}`;
          ctx.fillStyle = rx.beat > 0.3 ? C.chassis : C.signal;
          ctx.fillText('PHI = 1.618', px + pw * 0.5, py + 522);
          ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
          ctx.fillStyle = rx.beat > 0.3 ? C.chassis : C.fg;
          ctx.fillText('LOCKED // THE GOLDEN RATIO', px + pw * 0.5, py + 572);
          ctx.restore();
        }
        ctx.restore();
      }

      this._chrome(ctx, CLIPS[0], t, rx);
    }

    /* -----------------------------------------------------------------------
     * CLIP 02 (0:15 - 0:30): Blueprint Shorthand (=, +, !)
     * ----------------------------------------------------------------------- */
    _clip02(ctx, t, rx) {
      const lt = clamp(t - 15, 0, 15);
      const { W, H } = this;
      const C = TOKENS.colors;
      const F = TOKENS.fonts;
      const G = TOKENS.geom;
      this._backdrop(ctx, rx);

      // Technical drafting axis crosshair
      ctx.strokeStyle = C.hairlineStrong;
      ctx.lineWidth = G.bwThin;
      ctx.beginPath();
      ctx.moveTo(G.padEdge, H * 0.5); ctx.lineTo(W - G.padEdge, H * 0.5);
      ctx.stroke();

      // 3 Tightly-Aligned Hardware Rack Modules (1px hairline dividers, NO floating SaaS cards)
      const rx0 = G.padEdge, ry0 = 152, rw = W - G.padEdge * 2, rh = 720;
      const colW = rw / 3;
      this._rect(ctx, rx0, ry0, rw, rh, G.rSm);
      ctx.fillStyle = C.panel;
      ctx.fill();
      ctx.strokeStyle = C.hairlineStrong;
      ctx.lineWidth = G.bwThin;
      ctx.stroke();

      // Internal vertical hairline dividers
      ctx.beginPath();
      ctx.moveTo(rx0 + colW, ry0); ctx.lineTo(rx0 + colW, ry0 + rh);
      ctx.moveTo(rx0 + colW * 2, ry0); ctx.lineTo(rx0 + colW * 2, ry0 + rh);
      ctx.stroke();

      const modules = [
        { idx: 0, tag: '01 // EQUALS [1557]', sub: 'ROBERT RECORDE', morphStart: 4.5, morphEnd: 6.4 },
        { idx: 1, tag: '02 // ADDITION [LATIN]', sub: 'CURSIVE “ET” -> +', morphStart: 9.0, morphEnd: 10.6 },
        { idx: 2, tag: '03 // FACTORIAL [1808]', sub: 'CHRISTIAN KRAMP', morphStart: 12.0, morphEnd: 13.6 }
      ];

      modules.forEach((m, i) => {
        const x = rx0 + i * colW;
        const cx = x + colW * 0.5;
        const cy = ry0 + rh * 0.5;
        const mp = easeInOutCubic(invLerp(m.morphStart, m.morphEnd, lt));
        const active = (i === 0 && lt < 8.4) || (i === 1 && lt >= 8.4 && lt < 11.4) || (i === 2 && lt >= 11.4);

        if (active) {
          ctx.fillStyle = C.recessed;
          ctx.fillRect(x + 1, ry0 + 1, colW - 2, rh - 2);
          ctx.fillStyle = C.signal;
          ctx.fillRect(x + 1, ry0 + 1, colW - 2, 4);
        }

        // Module header & status LED
        ctx.fillStyle = active ? C.signal : C.ledOff;
        ctx.fillRect(x + 28, ry0 + 34, 10, 10);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
        ctx.fillStyle = active ? C.fg : C.muted;
        ctx.fillText(m.tag, x + 48, ry0 + 40);

        // Symbol transformation with real subBass stroke punch
        const strokePunch = 20 + rx.sub * 10 + (active ? rx.beat * 6 : 0);
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (i === 0) {
          ctx.save();
          ctx.globalAlpha = 1 - mp;
          ctx.font = `600 40px ${F.body}`;
          ctx.fillStyle = C.fgSoft;
          ctx.fillText('“is equalle to”', cx, cy - 12);
          ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
          ctx.fillStyle = C.muted;
          ctx.fillText('THE WHETSTONE OF WITTE', cx, cy + 44);
          ctx.restore();

          if (mp > 0.02) {
            const barW = lerp(0, 230, mp);
            ctx.strokeStyle = active ? C.signal : C.fg;
            ctx.lineWidth = strokePunch;
            ctx.lineCap = 'butt';
            ctx.beginPath();
            ctx.moveTo(cx - barW / 2, cy - 36); ctx.lineTo(cx + barW / 2, cy - 36);
            ctx.moveTo(cx - barW / 2, cy + 36); ctx.lineTo(cx + barW / 2, cy + 36);
            ctx.stroke();
          }
        } else if (i === 1) {
          ctx.save();
          ctx.globalAlpha = 1 - mp;
          ctx.font = `900 ${TOKENS.type.giant}px ${F.display}`;
          ctx.fillStyle = C.fgSoft;
          ctx.fillText('et', cx, cy);
          ctx.restore();

          if (mp > 0.02) {
            const arm = lerp(24, 110, mp);
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(lerp(0.28, 0, mp));
            ctx.strokeStyle = active ? C.signal : C.fg;
            ctx.lineWidth = strokePunch;
            ctx.beginPath();
            ctx.moveTo(-arm, 0); ctx.lineTo(arm, 0);
            ctx.moveTo(0, -arm); ctx.lineTo(0, arm);
            ctx.stroke();
            ctx.restore();
          }
        } else {
          const chain = ['6', 'x', '5', 'x', '4', 'x', '3', 'x', '2', 'x', '1'];
          if (mp < 0.92) {
            ctx.save();
            ctx.globalAlpha = 1 - mp;
            ctx.font = `700 36px ${F.mono}`;
            ctx.fillStyle = C.fg;
            const spacing = lerp(42, 4, mp);
            chain.forEach((ch, ci) => ctx.fillText(ch, cx + (ci - 5) * spacing, cy));
            ctx.restore();
          }
          if (mp > 0.25) {
            const s = easeOutCubic(invLerp(0.25, 1, mp)) * (1 + rx.sub * 0.08);
            ctx.save();
            ctx.translate(cx, cy);
            ctx.scale(s, s);
            ctx.font = `900 156px ${F.display}`;
            ctx.fillStyle = active ? C.signal : C.fg;
            ctx.fillText('6!', 0, 8);
            ctx.restore();
          }
        }
        ctx.restore();

        // Bottom caption strip inside module
        ctx.strokeStyle = C.hairline;
        ctx.beginPath();
        ctx.moveTo(x, ry0 + rh - 76); ctx.lineTo(x + colW, ry0 + rh - 76);
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
        ctx.fillStyle = active ? C.fg : C.muted;
        ctx.fillText(m.sub, cx, ry0 + rh - 38);
      });

      this._chrome(ctx, CLIPS[1], t, rx);
    }

    /* -----------------------------------------------------------------------
     * CLIP 03 (0:30 - 0:48): Pascal's Triangle -> 128-Row Sierpinski Lattice
     * ----------------------------------------------------------------------- */
    _clip03(ctx, t, rx) {
      const lt = clamp(t - 30, 0, 18);
      const { W, H } = this;
      const C = TOKENS.colors;
      const F = TOKENS.fonts;
      const G = TOKENS.geom;
      this._backdrop(ctx, rx);

      const zoomPhase = easeInOutCubic(invLerp(10.8, 16.5, lt));
      const detailAlpha = 1 - easeInOutCubic(invLerp(10.8, 12.8, lt));

      // PHASE A: Pascal's Triangle Matrix
      if (detailAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = detailAlpha;
        const startX = W * 0.45, startY = 174, dx = 112, dy = 86;
        const pow2Alpha = easeOutCubic(invLerp(5.8, 7.2, lt));
        const maxRowF = clamp((lt - 0.5) * 1.35, 0, 8);
        const oddGlow = easeOutCubic(invLerp(8.8, 10.6, lt));

        for (let r = 0; r < 8; r++) {
          const rowPop = easeOutCubic(clamp(maxRowF - r, 0, 1));
          if (rowPop <= 0) continue;
          const y = startY + r * dy;

          for (let k = 0; k <= r; k++) {
            const x = startX + (k - r / 2) * dx;
            const val = PASCAL_ROWS[r][k];
            const isOdd = (val & 1) === 1;

            if (r > 0 && k > 0 && k < r) {
              const p1x = startX + (k - 1 - (r - 1) / 2) * dx;
              const p2x = startX + (k - (r - 1) / 2) * dx;
              const py = startY + (r - 1) * dy;
              ctx.beginPath();
              ctx.moveTo(p1x, py + 24); ctx.lineTo(x, y - 24);
              ctx.moveTo(p2x, py + 24); ctx.lineTo(x, y - 24);
              ctx.strokeStyle = C.hairlineStrong;
              ctx.lineWidth = G.bwThin;
              ctx.stroke();
            }

            ctx.save();
            ctx.translate(x, y);
            const sc = rowPop * (isOdd && oddGlow > 0.2 ? (1 + rx.sub * 0.07) : 1);
            ctx.scale(sc, sc);
            this._rect(ctx, -40, -27, 80, 54, G.rXs);

            if (oddGlow > 0.05 && isOdd) {
              ctx.fillStyle = C.signalSoft;
              ctx.strokeStyle = C.signal;
              ctx.lineWidth = G.bwBold;
            } else if (r === 4 && lt > 4.6 && lt < 8.6) {
              ctx.fillStyle = C.signalSoft;
              ctx.strokeStyle = C.signal;
              ctx.lineWidth = G.bwBase;
            } else {
              ctx.fillStyle = C.panel;
              ctx.strokeStyle = C.hairlineStrong;
              ctx.lineWidth = G.bwThin;
            }
            ctx.fill();
            ctx.stroke();

            ctx.font = `700 ${TOKENS.type.body}px ${F.mono}`;
            ctx.fillStyle = (oddGlow > 0.3 && !isOdd) ? C.muted : C.fg;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(val), 0, 1);
            ctx.restore();
          }

          if (pow2Alpha > 0.01) {
            ctx.save();
            ctx.globalAlpha = detailAlpha * pow2Alpha * rowPop;
            ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
            ctx.fillStyle = r === 4 ? C.signal : C.fgSoft;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(`SUM = 2^${r} = ${1 << r}`, 1440, y);
            ctx.restore();
          }
        }

        // Left Open-Space Binomial Expansion Plate (Zero Overlap!)
        const binA = easeOutCubic(invLerp(4.6, 5.5, lt)) * (1 - invLerp(8.8, 9.8, lt));
        if (binA > 0.01) {
          ctx.save();
          ctx.globalAlpha = detailAlpha * binA;
          this._rect(ctx, G.padEdge, 174, 520, 128, G.rXs);
          ctx.fillStyle = C.panel;
          ctx.fill();
          ctx.strokeStyle = C.signal;
          ctx.lineWidth = G.bwBase;
          ctx.stroke();
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
          ctx.fillStyle = C.signal;
          ctx.fillText('BINOMIAL EXPANSION // ROW 04', G.padEdge + 24, 208);
          ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
          ctx.fillStyle = C.fg;
          ctx.fillText('(a+b)^4 = 1a^4 + 4a^3b + 6a^2b^2', G.padEdge + 24, 246);
          ctx.fillText('          + 4ab^3 + 1b^4', G.padEdge + 24, 278);
          ctx.restore();
        }
        ctx.restore();
      }

      // PHASE B: 128-Row Sierpinski Triangle Fractal
      if (zoomPhase > 0.01) {
        ctx.save();
        ctx.globalAlpha = easeOutCubic(invLerp(11.0, 12.6, lt));
        const rows = Math.round(lerp(16, 128, easeOutCubic(zoomPhase)));
        const triH = 696;
        const topY = 124;
        const cellH = triH / rows;
        const cellW = cellH * 1.15;
        const centerX = W * 0.5;
        const kick = 1 + rx.sub * 0.045 + rx.beat * 0.02;

        ctx.save();
        ctx.translate(centerX, topY + triH * 0.52);
        ctx.scale(kick, kick);
        ctx.translate(-centerX, -(topY + triH * 0.52));

        // Calibration outer triangle
        const halfBase = rows * cellW * 0.52;
        ctx.beginPath();
        ctx.moveTo(centerX, topY - 12);
        ctx.lineTo(centerX - halfBase, topY + triH + 10);
        ctx.lineTo(centerX + halfBase, topY + triH + 10);
        ctx.closePath();
        ctx.strokeStyle = rx.beat > 0.3 ? C.signal : C.hairlineStrong;
        ctx.lineWidth = G.bwBase;
        ctx.stroke();

        // Lucas's Theorem: C(r, k) odd iff (k & r) === k
        for (let r = 0; r < rows; r++) {
          const y = topY + r * cellH;
          const rowLeft = centerX - (r * cellW) * 0.5;
          const bandHit = (r % 16 === 0 && rx.high > 0.25) || (r % 32 === 0);
          for (let k = 0; k <= r; k++) {
            if ((k & r) === k) {
              const x = rowLeft + k * cellW;
              ctx.fillStyle = bandHit ? C.signal : C.fg;
              ctx.fillRect(x - cellW * 0.44, y, Math.max(2, cellW * 0.88), Math.max(2, cellH * 0.88));
            }
          }
        }
        ctx.restore();

        // Side Hardware Telemetry Card
        const badgeA = easeOutCubic(invLerp(13.0, 14.4, lt));
        if (badgeA > 0) {
          ctx.globalAlpha = badgeA;
          this._rect(ctx, 1345, 200, 515, 168, G.rXs);
          ctx.fillStyle = C.panel;
          ctx.fill();
          ctx.strokeStyle = C.hairlineStrong;
          ctx.lineWidth = G.bwThin;
          ctx.stroke();
          ctx.fillStyle = C.signal;
          ctx.fillRect(1345, 200, 6, 168);

          ctx.textAlign = 'left';
          ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
          ctx.fillStyle = C.signal;
          ctx.fillText('ODD PARITY LATTICE // MOD 2', 1375, 242);
          ctx.font = `900 ${TOKENS.type.subhead}px ${F.display}`;
          ctx.fillStyle = C.fg;
          ctx.fillText('SIERPINSKI', 1375, 294);
          ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
          ctx.fillStyle = C.muted;
          ctx.fillText(`DEPTH: ${String(rows).padStart(3, '0')} ROWS // (K & N) == K`, 1375, 340);
        }
        ctx.restore();
      }

      this._chrome(ctx, CLIPS[2], t, rx);
    }

    /* -----------------------------------------------------------------------
     * CLIP 04 (0:48 - 1:04): Konigsberg Map -> Euler's 4-Node, 7-Edge Graph
     * ----------------------------------------------------------------------- */
    _clip04(ctx, t, rx) {
      const lt = clamp(t - 48, 0, 16);
      const C = TOKENS.colors;
      const F = TOKENS.fonts;
      const G = TOKENS.geom;
      this._backdrop(ctx, rx);

      const dissolve = easeInOutCubic(invLerp(5.8, 9.2, lt));
      const mapAlpha = 1 - dissolve * 0.88;

      const nodes = {
        N: { x: 840,  y: 210, deg: 3 },
        C: { x: 760,  y: 485, deg: 5 },
        S: { x: 840,  y: 758, deg: 3 },
        E: { x: 1290, y: 485, deg: 3 }
      };

      // PHASE A: Matte Topographic Plate of Konigsberg
      ctx.save();
      ctx.globalAlpha = mapAlpha;
      this._rect(ctx, 160, 124, 1600, 816, G.rXs);
      ctx.fillStyle = C.panel;
      ctx.fill();
      ctx.strokeStyle = C.hairlineStrong;
      ctx.lineWidth = G.bwThin;
      ctx.stroke();

      // Recessed Pregel River channels (monochrome dark channel + crisp outline)
      ctx.strokeStyle = C.recessed;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 104;
      ctx.beginPath();
      ctx.moveTo(160, 480);
      ctx.bezierCurveTo(400, 320, 740, 310, 1030, 415);
      ctx.bezierCurveTo(1240, 340, 1520, 300, 1760, 360);
      ctx.moveTo(160, 595);
      ctx.bezierCurveTo(400, 755, 740, 765, 1030, 655);
      ctx.bezierCurveTo(1240, 730, 1520, 770, 1760, 700);
      ctx.moveTo(1030, 415); ctx.lineTo(1030, 655);
      ctx.stroke();

      ctx.strokeStyle = C.hairlineStrong;
      ctx.lineWidth = 2;
      ctx.setLineDash([12, 16]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
      ctx.fillStyle = C.fg;
      ctx.textAlign = 'left';
      ctx.fillText('KONIGSBERG, PRUSSIA // 1736', 200, 172);
      ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
      ctx.fillStyle = C.muted;
      ctx.fillText('PREGEL RIVER // 07 BRIDGES // 04 LANDMASSES', 200, 204);
      ctx.restore();

      const edges = [
        { from: 'N', to: 'C', cx: 650, cy: 385 },
        { from: 'N', to: 'C', cx: 910, cy: 375 },
        { from: 'S', to: 'C', cx: 650, cy: 685 },
        { from: 'S', to: 'C', cx: 910, cy: 695 },
        { from: 'N', to: 'E', cx: 1140, cy: 315 },
        { from: 'S', to: 'E', cx: 1140, cy: 755 },
        { from: 'C', to: 'E', cx: 1030, cy: 535 }
      ];

      edges.forEach(e => {
        const a = nodes[e.from], b = nodes[e.to];
        if (mapAlpha > 0.08) {
          const mx = 0.25 * a.x + 0.5 * e.cx + 0.25 * b.x;
          const my = 0.25 * a.y + 0.5 * e.cy + 0.25 * b.y;
          const ang = Math.atan2(b.y - a.y, b.x - a.x);
          ctx.save();
          ctx.globalAlpha = mapAlpha;
          ctx.translate(mx, my);
          ctx.rotate(ang);
          this._rect(ctx, -44, -13, 88, 26, G.rXs);
          ctx.fillStyle = C.signal;
          ctx.fill();
          ctx.restore();
        }
        if (dissolve > 0.05) {
          ctx.save();
          ctx.globalAlpha = dissolve;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.quadraticCurveTo(e.cx, e.cy, b.x, b.y);
          ctx.strokeStyle = C.fg;
          ctx.lineWidth = 4 + rx.mid * 4;
          ctx.stroke();
          ctx.restore();
        }
      });

      // 4 Graph Nodes + Real Beat-Reactive Odd-Degree Signal Rings
      const oddPhase = easeOutCubic(invLerp(9.6, 11.4, lt));
      Object.entries(nodes).forEach(([key, nd]) => {
        if (dissolve <= 0.02) return;
        ctx.save();
        ctx.globalAlpha = dissolve;

        if (oddPhase > 0.01) {
          const ringR = 54 + rx.sub * 26 + rx.beat * 18;
          ctx.beginPath();
          ctx.arc(nd.x, nd.y, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = C.signal;
          ctx.lineWidth = G.bwBold;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(nd.x, nd.y, 44, 0, Math.PI * 2);
        ctx.fillStyle = (oddPhase > 0.3 && rx.beat > 0.4) ? C.signal : C.recessed;
        ctx.fill();
        ctx.strokeStyle = oddPhase > 0.3 ? C.signal : C.fg;
        ctx.lineWidth = G.bwBold;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `900 38px ${F.display}`;
        ctx.fillStyle = (oddPhase > 0.3 && rx.beat > 0.4) ? C.chassis : (oddPhase > 0.3 ? C.signal : C.fg);
        ctx.fillText(oddPhase > 0.25 ? String(nd.deg) : key, nd.x, nd.y + 2);

        if (oddPhase > 0.2) {
          ctx.font = `700 ${TOKENS.type.micro}px ${F.mono}`;
          ctx.fillStyle = C.signal;
          ctx.fillText('ODD', nd.x, nd.y + 72);
        }
        ctx.restore();
      });

      // Right Euler Proof Module
      const cardA = easeOutCubic(invLerp(9.2, 10.6, lt));
      if (cardA > 0.01) {
        ctx.save();
        ctx.globalAlpha = cardA;
        this._rect(ctx, 1410, 215, 454, 326, G.rXs);
        ctx.fillStyle = C.panel;
        ctx.fill();
        ctx.strokeStyle = C.signal;
        ctx.lineWidth = G.bwBase;
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
        ctx.fillStyle = C.signal;
        ctx.fillText('LEONHARD EULER // 1736', 1442, 260);
        ctx.font = `900 30px ${F.display}`;
        ctx.fillStyle = C.fg;
        ctx.fillText('4 NODES · 7 EDGES', 1442, 312);
        ctx.font = `700 ${TOKENS.type.body}px ${F.mono}`;
        ctx.fillStyle = C.signal;
        ctx.fillText('DEGREES: 3, 3, 3, 5', 1442, 366);
        ctx.font = `600 ${TOKENS.type.label}px ${F.body}`;
        ctx.fillStyle = C.muted;
        ctx.fillText('Eulerian path requires <= 2 odd nodes.', 1442, 424);
        ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
        ctx.fillStyle = C.signal;
        ctx.fillText('[X] IMPOSSIBLE ROUTE', 1442, 496);
        ctx.restore();
      }

      this._chrome(ctx, CLIPS[3], t, rx);
    }

    /* -----------------------------------------------------------------------
     * CLIP 05 (1:04 - 1:20): 52! Card Permutations & Monochrome Starfield
     * ----------------------------------------------------------------------- */
    _clip05(ctx, t, rx) {
      const lt = clamp(t - 64, 0, 16);
      const { W, H } = this;
      const C = TOKENS.colors;
      const F = TOKENS.fonts;
      const G = TOKENS.geom;
      this._backdrop(ctx, rx);

      const starPhase = easeInOutCubic(invLerp(5.8, 9.2, lt));

      // Monochrome Starfield (speed driven strictly by timeline + real subBass)
      ctx.save();
      ctx.globalAlpha = clamp(0.2 + starPhase * 0.8, 0, 1);
      for (let i = 0; i < STARS.length; i++) {
        const s = STARS[i];
        const z = ((s.z - lt * (0.04 + starPhase * 0.14) - rx.sub * 0.03) % 1 + 1) % 1;
        const depth = Math.max(0.05, z);
        const sx = W * 0.5 + (s.x / depth) * 460;
        const sy = H * 0.48 + (s.y / depth) * 320;
        if (sx < 0 || sx > W || sy < 0 || sy > H) continue;
        const sz = lerp(5, 1.2, depth) * (s.accent ? (1 + rx.high * 0.8) : 1);
        ctx.fillStyle = s.accent ? C.signal : C.fg;
        ctx.fillRect(sx - sz / 2, sy - sz / 2, sz, sz);
      }
      ctx.restore();

      // PHASE A: 52-Card Architectural Riffle Waterfall
      const cardAlpha = 1 - easeInOutCubic(invLerp(6.8, 9.6, lt));
      if (cardAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = cardAlpha;
        for (let i = 0; i < CARDS.length; i++) {
          const card = CARDS[i];
          const frac = i / 51;
          const leftHalf = i % 2 === 0;
          const explode = easeInOutCubic(invLerp(5.5, 9.2, lt));
          let cx = lerp(230, W - 230, frac);
          let cy = H * 0.5 + Math.sin(frac * Math.PI * 2 - lt * 1.1) * (170 + rx.mid * 55);
          let ang = (frac - 0.5) * 0.85;

          if (explode > 0) {
            const dirA = (i / 52) * Math.PI * 2;
            cx += Math.cos(dirA) * explode * 660;
            cy += Math.sin(dirA) * explode * 400;
            ang += explode * (leftHalf ? 1.7 : -1.7);
          }

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(ang);
          const sc = (1 - explode * 0.45) * (1 + rx.sub * 0.05);
          ctx.scale(sc, sc);

          this._rect(ctx, -46, -68, 92, 136, G.rXs);
          ctx.fillStyle = C.fg;
          ctx.fill();
          ctx.strokeStyle = card.signal ? C.signal : C.chassis;
          ctx.lineWidth = G.bwBase;
          ctx.stroke();

          ctx.fillStyle = card.signal ? C.signal : C.chassis;
          ctx.font = `700 20px ${F.mono}`;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText(card.rank, -38, -60);
          ctx.font = `700 42px ${F.body}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(card.suit, 0, 8);
          ctx.restore();
        }
        ctx.restore();
      }

      // PHASE B: Oversized Unbounded 52! Telemetry
      const numA = easeOutCubic(invLerp(6.4, 8.2, lt));
      if (numA > 0.01) {
        ctx.save();
        ctx.globalAlpha = numA;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const kScale = 1 + rx.sub * 0.05 + rx.beat * 0.03;
        ctx.save();
        ctx.translate(W * 0.5, 315);
        ctx.scale(kScale, kScale);
        ctx.font = `900 ${TOKENS.type.hero}px ${F.display}`;
        ctx.fillStyle = rx.beat > 0.4 ? C.signal : C.fg;
        ctx.fillText('52! = 8.07 × 10^67', 0, 0);
        ctx.restore();

        const exactDigits = '80,658,175,170,943,878,571,660,636,856,403,766,975,289,505,440,883,277,824,000,000,000,000';
        const showChars = Math.floor(exactDigits.length * clamp(invLerp(7.2, 11.2, lt), 0, 1));
        const shown = exactDigits.slice(0, showChars);

        this._rect(ctx, 180, 415, W - 360, 128, G.rXs);
        ctx.fillStyle = C.panel;
        ctx.fill();
        ctx.strokeStyle = C.hairlineStrong;
        ctx.lineWidth = G.bwThin;
        ctx.stroke();

        ctx.font = `700 ${TOKENS.type.body}px ${F.mono}`;
        ctx.fillStyle = C.fg;
        ctx.fillText(shown.slice(0, 47), W * 0.5, 458);
        if (shown.length > 47) ctx.fillText(shown.slice(47), W * 0.5, 502);

        // Two-column hairline scale comparison
        const cmpA = easeOutCubic(invLerp(9.5, 11.2, lt));
        if (cmpA > 0) {
          ctx.globalAlpha = numA * cmpA;
          this._rect(ctx, 180, 590, W - 360, 198, G.rXs);
          ctx.fillStyle = C.panel;
          ctx.fill();
          ctx.strokeStyle = C.hairlineStrong;
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(W * 0.5, 590); ctx.lineTo(W * 0.5, 788);
          ctx.stroke();

          ctx.textAlign = 'left';
          ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
          ctx.fillStyle = C.muted;
          ctx.fillText('ATOMS ON PLANET EARTH', 224, 636);
          ctx.font = `900 46px ${F.display}`;
          ctx.fillStyle = C.fg;
          ctx.fillText('~ 1.3 × 10^50', 224, 702);
          ctx.font = `600 ${TOKENS.type.telemetry}px ${F.mono}`;
          ctx.fillStyle = C.muted;
          ctx.fillText('BASELINE PLANETARY MATTER', 224, 754);

          ctx.fillStyle = C.signal;
          ctx.fillRect(W * 0.5, 590, 5, 198);
          ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
          ctx.fillText('52-CARD SHUFFLE SPACE', W * 0.5 + 44, 636);
          ctx.font = `900 46px ${F.display}`;
          ctx.fillStyle = C.signal;
          ctx.fillText('~ 8.07 × 10^67', W * 0.5 + 44, 702);
          ctx.font = `600 ${TOKENS.type.telemetry}px ${F.mono}`;
          ctx.fillStyle = C.fgSoft;
          ctx.fillText('600 QUADRILLION X GREATER THAN EARTH ATOMS', W * 0.5 + 44, 754);
        }
        ctx.restore();
      }

      this._chrome(ctx, CLIPS[4], t, rx);
    }

    /* -----------------------------------------------------------------------
     * CLIP 06 (1:20 - 1:36): Tactile Hardware Keypad & 36 Factor Triples -> 2-2-9
     * ----------------------------------------------------------------------- */
    _clip06(ctx, t, rx) {
      const lt = clamp(t - 80, 0, 16);
      const C = TOKENS.colors;
      const F = TOKENS.fonts;
      const G = TOKENS.geom;
      this._backdrop(ctx, rx);

      const unlocked = lt >= 14.1;
      const kx = 120, ky = 166, kw = 610, kh = 720;
      this._rect(ctx, kx, ky, kw, kh, G.rSm);
      ctx.fillStyle = C.panel;
      ctx.fill();
      ctx.strokeStyle = unlocked ? C.signal : C.hairlineStrong;
      ctx.lineWidth = unlocked ? G.bwBold : G.bwThin;
      ctx.stroke();

      // 3-Digit Segmented Display
      const digits = [lt >= 12.8 ? '2' : '-', lt >= 13.4 ? '2' : '-', lt >= 14.0 ? '9' : '-'];
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = unlocked ? C.signal : C.ledOff;
      ctx.fillRect(kx + 36, ky + 36, 10, 10);
      ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
      ctx.fillStyle = unlocked ? C.signal : C.muted;
      ctx.fillText(unlocked ? 'STATUS // ACCESS GRANTED [2-2-9]' : 'SECURITY MATRIX // ENTER 3-DIGIT KEY', kx + 58, ky + 42);

      digits.forEach((d, idx) => {
        const dx = kx + 58 + idx * 174;
        const dy = ky + 76;
        this._rect(ctx, dx, dy, 146, 128, G.rXs);
        ctx.fillStyle = C.recessed;
        ctx.fill();
        ctx.strokeStyle = d !== '-' ? C.signal : C.hairlineStrong;
        ctx.lineWidth = d !== '-' ? G.bwBold : G.bwThin;
        ctx.stroke();
        ctx.font = `900 72px ${F.display}`;
        ctx.fillStyle = d !== '-' ? C.signal : C.muted;
        ctx.textAlign = 'center';
        ctx.fillText(d, dx + 73, dy + 68);
      });

      // 3x3 Tactile Hardware Switch Pad (1..9)
      const activeKey = (lt >= 12.7 && lt < 13.3) ? 2 : (lt >= 13.3 && lt < 13.9) ? 2 : (lt >= 13.9 && lt < 14.6) ? 9 : -1;
      for (let n = 1; n <= 9; n++) {
        const col = (n - 1) % 3, row = Math.floor((n - 1) / 3);
        const bx = kx + 86 + col * 154, by = ky + 244 + row * 140;
        const lit = n === activeKey || (unlocked && (n === 2 || n === 9));

        this._rect(ctx, bx, by, 130, 118, G.rXs);
        ctx.fillStyle = lit ? C.signal : C.recessed;
        ctx.fill();
        ctx.strokeStyle = lit ? C.signal : C.hairlineStrong;
        ctx.lineWidth = G.bwBase;
        ctx.stroke();

        // Corner LED notch on each hardware key
        ctx.fillStyle = lit ? C.chassis : (rx.beat > 0.45 && n === 5 ? C.signal : C.ledOff);
        ctx.fillRect(bx + 10, by + 10, 8, 8);

        ctx.font = `700 44px ${F.mono}`;
        ctx.fillStyle = lit ? C.chassis : C.fg;
        ctx.textAlign = 'center';
        ctx.fillText(String(n), bx + 65, by + 64);
      }

      // RIGHT PANEL: Factor Deduction Table
      const rxX = 790, ryY = 166, rw = 1010, rh = 720;
      this._rect(ctx, rxX, ryY, rw, rh, G.rSm);
      ctx.fillStyle = C.panel;
      ctx.fill();
      ctx.strokeStyle = C.hairlineStrong;
      ctx.lineWidth = G.bwThin;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
      ctx.fillStyle = C.fg;
      ctx.fillText('CLUE 01 // A × B × C = 36', rxX + 36, ryY + 46);

      const clue2 = easeOutCubic(invLerp(8.8, 10.2, lt));
      const clue3 = easeOutCubic(invLerp(11.6, 12.8, lt));

      if (clue2 > 0.01) {
        ctx.save();
        ctx.globalAlpha = clue2;
        this._rect(ctx, rxX + 490, ryY + 22, 484, 46, G.rXs);
        ctx.fillStyle = C.signalSoft;
        ctx.fill();
        ctx.strokeStyle = C.signal;
        ctx.lineWidth = G.bwBase;
        ctx.stroke();
        ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
        ctx.fillStyle = C.signal;
        ctx.textAlign = 'center';
        ctx.fillText('CLUE 02 // DUPLICATE SUM = 13', rxX + 732, ryY + 46);
        ctx.restore();
      }

      TRIPLES_36.forEach((tr, idx) => {
        const pop = easeOutCubic(invLerp(1.6 + idx * 0.45, 2.2 + idx * 0.45, lt));
        if (pop <= 0) return;
        const rowY = ryY + 102 + idx * 72;
        const dim = (!tr.dup ? clue2 * 0.78 : 0) || ((tr.dup && !tr.win) ? clue3 * 0.78 : 0);

        ctx.save();
        ctx.globalAlpha = pop * (1 - dim);
        this._rect(ctx, rxX + 36, rowY, rw - 72, 58, G.rXs);
        const isWin = tr.win && clue3 > 0.25;
        const isDup = tr.dup && clue2 > 0.25;
        ctx.fillStyle = isWin ? C.signalSoft : C.recessed;
        ctx.fill();
        ctx.strokeStyle = isWin ? C.signal : isDup ? C.fg : C.hairline;
        ctx.lineWidth = isWin ? G.bwBold : G.bwThin;
        ctx.stroke();

        ctx.font = `700 28px ${F.mono}`;
        ctx.fillStyle = isWin ? C.signal : C.fg;
        ctx.textAlign = 'left';
        ctx.fillText(`[ ${tr.a}, ${tr.b}, ${tr.c} ]`, rxX + 64, rowY + 30);

        ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
        ctx.fillStyle = C.muted;
        ctx.fillText(`${tr.a} × ${tr.b} × ${tr.c} = 36`, rxX + 330, rowY + 30);

        ctx.textAlign = 'right';
        ctx.fillStyle = isDup ? C.signal : C.fgSoft;
        ctx.fillText(`SUM = ${String(tr.sum).padStart(2, '0')}`, rxX + rw - 190, rowY + 30);

        if (isWin) {
          ctx.fillStyle = C.signal;
          ctx.fillText('[LOCKED]', rxX + rw - 52, rowY + 30);
        } else if (tr.dup && !tr.win && clue3 > 0.35) {
          ctx.fillStyle = C.muted;
          ctx.fillText('TIED MAX', rxX + rw - 52, rowY + 30);
        } else if (isDup) {
          ctx.fillStyle = C.fg;
          ctx.fillText('MATCH 13', rxX + rw - 52, rowY + 30);
        }
        ctx.restore();
      });

      this._chrome(ctx, CLIPS[5], t, rx);
    }

    /* -----------------------------------------------------------------------
     * CLIP 07 (1:36 - 1:51): Hardware Logic Bench — AND / OR / NOT
     * ----------------------------------------------------------------------- */
    _clip07(ctx, t, rx) {
      const lt = clamp(t - 96, 0, 15);
      const { W } = this;
      const C = TOKENS.colors;
      const F = TOKENS.fonts;
      const G = TOKENS.geom;
      this._backdrop(ctx, rx);

      const cycle = Math.floor(lt / 1.15) % 4;
      const pairs = [[0, 0], [1, 0], [0, 1], [1, 1]];
      const [inA, inB] = pairs[cycle];
      const notIn = Math.floor(lt / 1.2) % 2;
      const pulseT = (lt % 1.15) / 1.15;
      const activeGate = lt < 5.6 ? 0 : lt < 9.0 ? 1 : lt < 11.8 ? 2 : 3;

      // Single unified hardware bench split by 1px vertical hairlines
      const bx0 = G.padEdge, by0 = 148, bw = W - G.padEdge * 2, bh = 668;
      const colW = bw / 3;
      this._rect(ctx, bx0, by0, bw, bh, G.rSm);
      ctx.fillStyle = C.panel;
      ctx.fill();
      ctx.strokeStyle = C.hairlineStrong;
      ctx.lineWidth = G.bwThin;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(bx0 + colW, by0); ctx.lineTo(bx0 + colW, by0 + bh);
      ctx.moveTo(bx0 + colW * 2, by0); ctx.lineTo(bx0 + colW * 2, by0 + bh);
      ctx.stroke();

      const gates = [
        { name: 'AND', sub: 'HIGH ONLY IF BOTH = 1', a: inA, b: inB, out: inA & inB, truth: ['0 · 0 -> 0', '1 · 0 -> 0', '0 · 1 -> 0', '1 · 1 -> 1'] },
        { name: 'OR',  sub: 'HIGH IF EITHER = 1',    a: inA, b: inB, out: inA | inB, truth: ['0 + 0 -> 0', '1 + 0 -> 1', '0 + 1 -> 1', '1 + 1 -> 1'] },
        { name: 'NOT', sub: 'INVERTS INPUT SIGNAL',  a: notIn, b: null, out: notIn ^ 1, truth: ['! 0 -> 1', '! 1 -> 0'] }
      ];

      gates.forEach((g, idx) => {
        const x = bx0 + idx * colW;
        const cx = x + colW * 0.5;
        const lit = activeGate === idx || activeGate === 3;

        ctx.save();
        ctx.globalAlpha = lit ? 1 : 0.42;
        if (lit) {
          ctx.fillStyle = C.recessed;
          ctx.fillRect(x + 1, by0 + 1, colW - 2, bh - 2);
          ctx.fillStyle = g.out ? C.signal : C.fg;
          ctx.fillRect(x + 1, by0 + 1, colW - 2, 4);
        }

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `900 36px ${F.display}`;
        ctx.fillStyle = C.fg;
        ctx.fillText(`${g.name} GATE`, cx, by0 + 54);
        ctx.font = `700 ${TOKENS.type.micro}px ${F.mono}`;
        ctx.fillStyle = C.muted;
        ctx.fillText(g.sub, cx, by0 + 92);

        const gy = by0 + 266;
        const drawWire = (x1, y1, x2, y2, val) => {
          ctx.beginPath();
          ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
          ctx.strokeStyle = val ? C.signal : C.hairlineStrong;
          ctx.lineWidth = val ? (5 + rx.sub * 4) : 3;
          ctx.stroke();

          const px = lerp(x1, x2, pulseT), py = lerp(y1, y2, pulseT);
          ctx.fillStyle = val ? C.fg : C.muted;
          ctx.fillRect(px - 5, py - 5, 10, 10);
        };

        if (g.name === 'AND') {
          drawWire(x + 56, gy - 36, cx - 58, gy - 36, g.a);
          drawWire(x + 56, gy + 36, cx - 58, gy + 36, g.b);
          drawWire(cx + 68, gy, x + colW - 56, gy, g.out);
          ctx.beginPath();
          ctx.moveTo(cx - 58, gy - 66); ctx.lineTo(cx + 2, gy - 66);
          ctx.arc(cx + 2, gy, 66, -Math.PI * 0.5, Math.PI * 0.5);
          ctx.lineTo(cx - 58, gy + 66); ctx.closePath();
          ctx.fillStyle = g.out ? C.signalSoft : C.panel;
          ctx.fill();
          ctx.strokeStyle = g.out ? C.signal : C.fg;
          ctx.lineWidth = G.bwBold;
          ctx.stroke();
        } else if (g.name === 'OR') {
          drawWire(x + 56, gy - 36, cx - 48, gy - 36, g.a);
          drawWire(x + 56, gy + 36, cx - 48, gy + 36, g.b);
          drawWire(cx + 74, gy, x + colW - 56, gy, g.out);
          ctx.beginPath();
          ctx.moveTo(cx - 66, gy - 66);
          ctx.quadraticCurveTo(cx + 14, gy - 66, cx + 74, gy);
          ctx.quadraticCurveTo(cx + 14, gy + 66, cx - 66, gy + 66);
          ctx.quadraticCurveTo(cx - 26, gy, cx - 66, gy - 66);
          ctx.closePath();
          ctx.fillStyle = g.out ? C.signalSoft : C.panel;
          ctx.fill();
          ctx.strokeStyle = g.out ? C.signal : C.fg;
          ctx.lineWidth = G.bwBold;
          ctx.stroke();
        } else {
          drawWire(x + 56, gy, cx - 60, gy, g.a);
          drawWire(cx + 72, gy, x + colW - 56, gy, g.out);
          ctx.beginPath();
          ctx.moveTo(cx - 60, gy - 62); ctx.lineTo(cx + 50, gy); ctx.lineTo(cx - 60, gy + 62);
          ctx.closePath();
          ctx.fillStyle = g.out ? C.signalSoft : C.panel;
          ctx.fill();
          ctx.strokeStyle = g.out ? C.signal : C.fg;
          ctx.lineWidth = G.bwBold;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(cx + 62, gy, 12, 0, Math.PI * 2);
          ctx.fillStyle = C.recessed; ctx.fill(); ctx.stroke();
        }

        // Sharp square bit jacks
        const drawBit = (bx, by, bit) => {
          this._rect(ctx, bx - 22, by - 22, 44, 44, G.rXs);
          ctx.fillStyle = bit ? C.signal : C.panel;
          ctx.fill();
          ctx.strokeStyle = bit ? C.signal : C.hairlineStrong;
          ctx.lineWidth = G.bwBase;
          ctx.stroke();
          ctx.font = `700 24px ${F.mono}`;
          ctx.fillStyle = bit ? C.chassis : C.muted;
          ctx.fillText(String(bit), bx, by + 1);
        };
        if (g.b !== null) {
          drawBit(x + 56, gy - 36, g.a);
          drawBit(x + 56, gy + 36, g.b);
        } else {
          drawBit(x + 56, gy, g.a);
        }
        drawBit(x + colW - 56, gy, g.out);

        // Live Truth Table
        const ty = by0 + 404;
        g.truth.forEach((rowStr, ri) => {
          const isRow = g.b !== null ? (ri === cycle) : (ri === notIn);
          this._rect(ctx, x + 56, ty + ri * 50, colW - 112, 40, G.rXs);
          ctx.fillStyle = isRow ? C.signalSoft : C.panel;
          ctx.fill();
          ctx.strokeStyle = isRow ? C.signal : C.hairline;
          ctx.lineWidth = G.bwThin;
          ctx.stroke();
          ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
          ctx.fillStyle = isRow ? C.fg : C.muted;
          ctx.fillText(rowStr, cx, ty + ri * 50 + 21);
        });
        ctx.restore();
      });

      const uniA = easeOutCubic(invLerp(11.6, 12.6, lt));
      if (uniA > 0.01) {
        ctx.save();
        ctx.globalAlpha = uniA;
        this._rect(ctx, W * 0.5 - 410, 848, 820, 56, G.rXs);
        ctx.fillStyle = C.signalSoft;
        ctx.fill();
        ctx.strokeStyle = C.signal;
        ctx.lineWidth = G.bwBase;
        ctx.stroke();
        ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
        ctx.fillStyle = C.fg;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AND + OR + NOT = UNIVERSAL COMPUTATION', W * 0.5, 877);
        ctx.restore();
      }

      this._chrome(ctx, CLIPS[6], t, rx);
    }

    /* -----------------------------------------------------------------------
     * CLIP 08 (1:51 - 2:04): 3D Wireframe Pyramid & Live 4x4 Matrix
     * ----------------------------------------------------------------------- */
    _clip08(ctx, t, rx) {
      const lt = clamp(t - 111, 0, 13);
      const C = TOKENS.colors;
      const F = TOKENS.fonts;
      const G = TOKENS.geom;
      this._backdrop(ctx, rx);

      const scaleBase = lt < 3.6 ? (1 + 0.34 * Math.sin(invLerp(0.3, 3.5, lt) * Math.PI * 2)) : 1.05;
      const scaleAmt = scaleBase * (1 + rx.sub * 0.10);
      const rotY = lt < 3.4 ? 0.45 : 0.45 + easeInOutCubic(invLerp(3.4, 12.5, lt)) * Math.PI * 2.4;
      const rotX = 0.32 + 0.2 * Math.sin(lt * 0.7);
      const tx = lt > 7.2 ? Math.sin(invLerp(7.2, 12.6, lt) * Math.PI * 1.5) * 1.3 : 0;
      const ty = lt > 7.2 ? Math.cos(invLerp(7.2, 12.6, lt) * Math.PI * 1.2) * 0.4 - 0.12 : 0;
      const activePhase = lt < 3.6 ? 'SCALE' : lt < 7.3 ? 'ROTATE' : 'TRANSLATE [4D SHEAR]';

      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const cx = Math.cos(rotX), sx = Math.sin(rotX);
      const M = [
        [cy * scaleAmt,       0,               sy * scaleAmt,       tx],
        [sx * sy * scaleAmt,  cx * scaleAmt,  -sx * cy * scaleAmt,  ty],
        [-cx * sy * scaleAmt, sx * scaleAmt,   cx * cy * scaleAmt,  0],
        [0,                   0,               0,                   1]
      ];

      const project = ([x, y, z]) => {
        const x1 = M[0][0] * x + M[0][1] * y + M[0][2] * z + M[0][3];
        const y1 = M[1][0] * x + M[1][1] * y + M[1][2] * z + M[1][3];
        const z1 = M[2][0] * x + M[2][1] * y + M[2][2] * z + M[2][3];
        const p = 720 / Math.max(1.2, 5.4 - z1);
        return { sx: 550 + x1 * p, sy: 515 - y1 * p };
      };

      // Left Wireframe Viewport
      ctx.strokeStyle = C.hairlineStrong;
      ctx.lineWidth = G.bwThin;
      for (let g = -3; g <= 3; g++) {
        ctx.beginPath(); ctx.moveTo(550 + g * 125, 760); ctx.lineTo(550 + g * 68, 330); ctx.stroke();
      }
      for (let r = 0; r <= 5; r++) {
        const yy = lerp(760, 330, r / 5), hw = lerp(375, 204, r / 5);
        ctx.beginPath(); ctx.moveTo(550 - hw, yy); ctx.lineTo(550 + hw, yy); ctx.stroke();
      }

      const verts = [
        [0, 1.45, 0], [-1.1, -0.85, -1.1], [1.1, -0.85, -1.1],
        [1.1, -0.85, 1.1], [-1.1, -0.85, 1.1], [0, -1.35, 0]
      ];
      const proj = verts.map(project);
      const faces = [[0,1,2],[0,2,3],[0,3,4],[0,4,1],[5,1,2],[5,2,3],[5,3,4],[5,4,1]];

      faces.forEach((f, fi) => {
        ctx.beginPath();
        ctx.moveTo(proj[f[0]].sx, proj[f[0]].sy);
        ctx.lineTo(proj[f[1]].sx, proj[f[1]].sy);
        ctx.lineTo(proj[f[2]].sx, proj[f[2]].sy);
        ctx.closePath();
        ctx.fillStyle = fi < 4 ? C.fgFaint : C.signalSoft;
        ctx.fill();
        ctx.strokeStyle = fi < 4 ? C.fg : C.signal;
        ctx.lineWidth = G.bwBase + rx.mid * 2.5;
        ctx.stroke();
      });

      proj.forEach((p, idx) => {
        const sz = idx === 0 ? 12 : 8;
        ctx.fillStyle = idx === 0 || rx.high > 0.3 ? C.signal : C.fg;
        ctx.fillRect(p.sx - sz / 2, p.sy - sz / 2, sz, sz);
      });

      if (lt > 7.2) {
        ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
        ctx.fillStyle = C.signal;
        ctx.textAlign = 'center';
        ctx.fillText(`HOMOGENEOUS SLICE W=1 // D=(${tx.toFixed(2)}, ${ty.toFixed(2)}, 0.00)`, 550, 822);
      }

      // Right 4x4 Transformation Matrix Rack Module
      const mx = 1030, my = 180, mw = 834, mh = 664;
      this._rect(ctx, mx, my, mw, mh, G.rSm);
      ctx.fillStyle = C.panel;
      ctx.fill();
      ctx.strokeStyle = rx.beat > 0.35 ? C.signal : C.hairlineStrong;
      ctx.lineWidth = G.bwThin;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
      ctx.fillStyle = C.signal;
      ctx.fillText(`ACTIVE TRANSFORM // ${activePhase}`, mx + 36, my + 48);

      const gx = mx + 54, gy = my + 108, cellW = 132, cellH = 90;
      ctx.strokeStyle = rx.beat > 0.35 ? C.signal : C.fg;
      ctx.lineWidth = G.bwBold;
      ctx.beginPath();
      ctx.moveTo(gx - 6, gy - 6); ctx.lineTo(gx - 20, gy - 6); ctx.lineTo(gx - 20, gy + 4 * cellH + 6); ctx.lineTo(gx - 6, gy + 4 * cellH + 6);
      ctx.moveTo(gx + 4 * cellW + 6, gy - 6); ctx.lineTo(gx + 4 * cellW + 20, gy - 6); ctx.lineTo(gx + 4 * cellW + 20, gy + 4 * cellH + 6); ctx.lineTo(gx + 4 * cellW + 6, gy + 4 * cellH + 6);
      ctx.stroke();

      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const cxCell = gx + c * cellW + 5, cyCell = gy + r * cellH + 5;
          const isHot = (activePhase === 'SCALE' && r === c && r < 3) ||
                        (activePhase === 'ROTATE' && r < 3 && c < 3) ||
                        (activePhase.startsWith('TRANSLATE') && c === 3 && r < 3);

          this._rect(ctx, cxCell, cyCell, cellW - 10, cellH - 10, G.rXs);
          ctx.fillStyle = isHot ? C.signalSoft : C.recessed;
          ctx.fill();
          ctx.strokeStyle = isHot ? C.signal : C.hairline;
          ctx.lineWidth = isHot ? G.bwBase : G.bwThin;
          ctx.stroke();

          ctx.font = `700 ${TOKENS.type.body}px ${F.mono}`;
          ctx.fillStyle = isHot ? C.signal : C.fg;
          ctx.textAlign = 'center';
          ctx.fillText(M[r][c].toFixed(2), cxCell + (cellW - 10) / 2, cyCell + (cellH - 10) / 2);
        }
      }

      const vx = gx + 4 * cellW + 58;
      ctx.font = `700 28px ${F.mono}`;
      ctx.fillStyle = C.muted;
      ctx.textAlign = 'center';
      ctx.fillText('×', vx - 18, gy + 2 * cellH);

      ['X', 'Y', 'Z', '1'].forEach((vl, ri) => {
        this._rect(ctx, vx + 14, gy + ri * cellH + 5, 86, cellH - 10, G.rXs);
        ctx.fillStyle = ri === 3 ? C.signalSoft : C.recessed;
        ctx.fill();
        ctx.strokeStyle = ri === 3 ? C.signal : C.hairlineStrong;
        ctx.lineWidth = G.bwBase;
        ctx.stroke();
        ctx.fillStyle = ri === 3 ? C.signal : C.fg;
        ctx.fillText(vl, vx + 57, gy + ri * cellH + cellH / 2);
      });

      const vertCount = Math.floor(lerp(12000, 480000, clamp(lt / 12, 0, 1))).toLocaleString();
      ctx.textAlign = 'left';
      ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
      ctx.fillStyle = C.fgSoft;
      ctx.fillText(`GPU BATCH // ${vertCount} VERTICES IN 1 MATRIX MULTIPLY`, mx + 36, my + mh - 52);

      this._chrome(ctx, CLIPS[7], t, rx);
    }

    /* -----------------------------------------------------------------------
     * CLIP 09 (2:04 - 2:16): Step-Sequencer Algorithm (Loops + Branching)
     * ----------------------------------------------------------------------- */
    _clip09(ctx, t, rx) {
      const lt = clamp(t - 124, 0, 12);
      const C = TOKENS.colors;
      const F = TOKENS.fonts;
      const G = TOKENS.geom;
      this._backdrop(ctx, rx);

      const pairsDone = clamp(Math.floor((lt - 1.4) / 1.2), 0, 5);
      const activePair = lt >= 1.4 && lt < 7.6 ? clamp(Math.floor((lt - 1.4) / 1.2), 0, 4) : -1;
      const edgeBranch = lt >= 8.1;
      const totalCount = pairsDone * 2 + (edgeBranch ? 1 : 0);

      // Left Step-Sequencer Pad Bank
      const rxX = 80, ryY = 166, rw = 1090, rh = 650;
      this._rect(ctx, rxX, ryY, rw, rh, G.rSm);
      ctx.fillStyle = C.panel;
      ctx.fill();
      ctx.strokeStyle = C.hairlineStrong;
      ctx.lineWidth = G.bwThin;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
      ctx.fillStyle = C.muted;
      ctx.fillText('STEP COUNTER // PAIR SCAN (+2) + EDGE BRANCH (+1)', rxX + 36, ryY + 46);

      this._rect(ctx, rxX + rw - 270, ryY + 20, 236, 52, G.rXs);
      ctx.fillStyle = edgeBranch ? C.signal : C.recessed;
      ctx.fill();
      ctx.strokeStyle = edgeBranch ? C.signal : C.hairlineStrong;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.font = `900 28px ${F.display}`;
      ctx.fillStyle = edgeBranch ? C.chassis : C.fg;
      ctx.fillText(`CNT: ${String(totalCount).padStart(2, '0')}`, rxX + rw - 152, ryY + 47);

      const pos = [];
      for (let i = 0; i < 11; i++) {
        const row = i < 6 ? 0 : 1, col = row === 0 ? i : i - 6;
        const pairGap = Math.floor(col / 2) * 44;
        pos.push({ x: rxX + 126 + col * 140 + pairGap, y: ryY + (row === 0 ? 255 : 500) });
      }

      // Pair Brackets (+2)
      for (let p = 0; p < 5; p++) {
        const a = pos[p * 2], b = pos[p * 2 + 1];
        if (p >= pairsDone && p !== activePair) continue;
        const cur = p === activePair;
        this._rect(ctx, a.x - 54, a.y - 84, (b.x - a.x) + 108, 178, G.rXs);
        ctx.fillStyle = cur ? C.fgFaint : C.recessed;
        ctx.fill();
        ctx.strokeStyle = cur ? C.fg : C.hairlineStrong;
        ctx.lineWidth = cur ? G.bwBold : G.bwThin;
        ctx.stroke();
        ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
        ctx.fillStyle = C.fg;
        ctx.fillText('+2', (a.x + b.x) / 2, a.y - 102);
      }

      // Signal Orange Edge-Case (+1)
      if (edgeBranch) {
        const lone = pos[10];
        const kick = 1 + rx.sub * 0.08 + rx.beat * 0.05;
        ctx.save();
        ctx.translate(lone.x, lone.y);
        ctx.scale(kick, kick);
        this._rect(ctx, -64, -84, 128, 178, G.rXs);
        ctx.fillStyle = C.signalSoft;
        ctx.fill();
        ctx.strokeStyle = C.signal;
        ctx.lineWidth = G.bwBold;
        ctx.stroke();
        ctx.font = `900 28px ${F.display}`;
        ctx.fillStyle = C.signal;
        ctx.fillText('+1', 0, -104);
        ctx.restore();
      }

      // Minimalist Hardware Step Icons
      pos.forEach((p, idx) => {
        const isLone = idx === 10;
        const litFg = !isLone && idx < pairsDone * 2;
        const litSig = isLone && edgeBranch;
        ctx.fillStyle = litSig ? C.signal : litFg ? C.fg : C.hairlineStrong;
        ctx.beginPath(); ctx.arc(p.x, p.y - 36, 20, 0, Math.PI * 2); ctx.fill();
        this._rect(ctx, p.x - 30, p.y - 8, 60, 58, G.rSm);
        ctx.fill();
      });

      // Right Pseudocode Logic Rack
      const fx = 1214, fy = 166, fw = 626, fh = 650;
      this._rect(ctx, fx, fy, fw, fh, G.rSm);
      ctx.fillStyle = C.panel;
      ctx.fill();
      ctx.strokeStyle = C.hairlineStrong;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
      ctx.fillStyle = C.signal;
      ctx.fillText('CONTROL FLOW // PSEUDOCODE', fx + 34, fy + 46);

      const lines = [
        { code: 'COUNT = 0', on: lt < 1.4, sig: false },
        { code: 'FOR EACH PAIR IN ROOM:', on: activePair >= 0, sig: false },
        { code: '  COUNT = COUNT + 2', on: activePair >= 0, sig: false },
        { code: 'IF 1 PERSON LEFT OVER:', on: edgeBranch, sig: true },
        { code: '  COUNT = COUNT + 1', on: edgeBranch, sig: true },
        { code: 'RETURN COUNT  // 11', on: lt >= 10.0, sig: true }
      ];
      lines.forEach((ln, idx) => {
        const ly = fy + 104 + idx * 80;
        this._rect(ctx, fx + 30, ly, fw - 60, 62, G.rXs);
        ctx.fillStyle = ln.on ? (ln.sig ? C.signalSoft : C.fgFaint) : C.recessed;
        ctx.fill();
        ctx.strokeStyle = ln.on ? (ln.sig ? C.signal : C.fg) : C.hairline;
        ctx.lineWidth = ln.on ? G.bwBase : G.bwThin;
        ctx.stroke();
        ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
        ctx.fillStyle = ln.on ? (ln.sig ? C.signal : C.fg) : C.muted;
        ctx.fillText(ln.code, fx + 52, ly + 32);
      });

      this._chrome(ctx, CLIPS[8], t, rx);
    }

    /* -----------------------------------------------------------------------
     * CLIP 10 (2:16 - 2:44): Prime Trapdoor + Mod 91 Rotary Encoder Dial
     * ----------------------------------------------------------------------- */
    _clip10(ctx, t, rx) {
      const lt = clamp(t - 136, 0, 28);
      const C = TOKENS.colors;
      const F = TOKENS.fonts;
      const G = TOKENS.geom;
      this._backdrop(ctx, rx);

      const clockPhase = easeInOutCubic(invLerp(9.8, 12.2, lt));
      const p1A = 1 - clockPhase;

      // PHASE 1: HTTPS Prime Asymmetry Plate
      if (p1A > 0.01) {
        ctx.save();
        ctx.globalAlpha = p1A;
        this._rect(ctx, 260, 168, 1400, 94, G.rXs);
        ctx.fillStyle = C.panel;
        ctx.fill();
        ctx.strokeStyle = C.signal;
        ctx.lineWidth = G.bwBase;
        ctx.stroke();

        // Hardware Padlock Icon
        ctx.fillStyle = C.signal;
        this._rect(ctx, 304, 208, 34, 28, G.rXs); ctx.fill();
        ctx.beginPath(); ctx.arc(321, 206, 11, Math.PI, 0);
        ctx.strokeStyle = C.signal; ctx.lineWidth = 4; ctx.stroke();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.font = `700 30px ${F.mono}`;
        ctx.fillStyle = C.signal;
        ctx.fillText('HTTPS://', 360, 216);
        ctx.fillStyle = C.fg;
        ctx.fillText('SECURE.HOST // TLS + RSA-2048', 524, 216);

        // Two Prime Boxes + Trapdoor Flow
        const cy0 = 330;
        this._rect(ctx, 110, cy0, 560, 452, G.rXs);
        ctx.fillStyle = C.panel; ctx.fill();
        ctx.strokeStyle = C.hairlineStrong; ctx.lineWidth = G.bwThin; ctx.stroke();

        ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
        ctx.fillStyle = C.signal;
        ctx.fillText('SECRET 300-DIGIT PRIMES [P, Q]', 144, cy0 + 48);
        ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
        ctx.fillStyle = C.fg;
        ctx.fillText('P = 91847291048573920184...', 144, cy0 + 148);
        ctx.fillText('    64829104758291038471...', 144, cy0 + 186);
        ctx.fillStyle = C.fgSoft;
        ctx.fillText('Q = 73918475029184736291...', 144, cy0 + 276);
        ctx.fillText('    38475619203847561923...', 144, cy0 + 314);
        ctx.font = `700 ${TOKENS.type.micro}px ${F.mono}`;
        ctx.fillStyle = C.muted;
        ctx.fillText('STORED PRIVATELY ON SERVER', 144, cy0 + 402);

        // Forward Arrow (Easy Multiply)
        ctx.strokeStyle = C.fg;
        ctx.lineWidth = G.bwHeavy;
        ctx.beginPath();
        ctx.moveTo(710, cy0 + 150); ctx.lineTo(1200, cy0 + 150);
        ctx.lineTo(1172, cy0 + 128); ctx.moveTo(1200, cy0 + 150); ctx.lineTo(1172, cy0 + 172);
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
        ctx.fillStyle = C.fg;
        ctx.fillText('MULTIPLY (P × Q)', 955, cy0 + 108);
        ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
        ctx.fillStyle = C.muted;
        ctx.fillText('EFFORTLESS // ~0.001 MS', 955, cy0 + 194);

        // Reverse Arrow (Blocked Factoring)
        ctx.strokeStyle = C.signal;
        ctx.lineWidth = G.bwHeavy;
        ctx.setLineDash([12, 12]);
        ctx.beginPath(); ctx.moveTo(1200, cy0 + 330); ctx.lineTo(725, cy0 + 330); ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(748, cy0 + 292); ctx.lineTo(748, cy0 + 368); ctx.stroke();
        ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
        ctx.fillStyle = C.signal;
        ctx.fillText('<- FACTOR BACK INTO P, Q', 960, cy0 + 290);
        ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
        ctx.fillText('[BLOCKED] PRACTICALLY IMPOSSIBLE', 960, cy0 + 376);

        // Right Public Product N
        this._rect(ctx, 1250, cy0, 560, 452, G.rXs);
        ctx.fillStyle = C.panel; ctx.fill();
        ctx.strokeStyle = C.hairlineStrong; ctx.lineWidth = G.bwThin; ctx.stroke();
        ctx.textAlign = 'left';
        ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
        ctx.fillStyle = C.fg;
        ctx.fillText('600-DIGIT PUBLIC MODULUS [N]', 1284, cy0 + 48);
        ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
        const linesN = [
          'N = 6789214058371928475610',
          '    9283746510293847561928',
          '    4756192038475610293847',
          '    5619203847561928374651',
          '    ... (600 DIGITS TOTAL)'
        ];
        linesN.forEach((l, i) => ctx.fillText(l, 1284, cy0 + 138 + i * 42));
        ctx.font = `700 ${TOKENS.type.micro}px ${F.mono}`;
        ctx.fillStyle = C.muted;
        ctx.fillText('BROADCAST PUBLICLY VIA TLS CERT', 1284, cy0 + 402);
        ctx.restore();
      }

      // PHASE 2: Precision Rotary Modular Clock (mod 91 = 7 × 13) + Prime Gears
      if (clockPhase > 0.01) {
        ctx.save();
        ctx.globalAlpha = clockPhase;

        const cx = 740, cy = 515, R = 320;
        const encProg = easeInOutCubic(invLerp(13.2, 18.2, lt));
        const gearPop = easeOutCubic(invLerp(19.0, 20.5, lt));
        const decProg = easeInOutCubic(invLerp(21.2, 25.4, lt));
        const unlocked = decProg >= 0.96;

        // Interlocking Matte Hardware Prime Gears (cleanly spaced left of clock)
        if (gearPop > 0.01) {
          const drawGear = (gx, gy, rOuter, teeth, rot, label, accent) => {
            ctx.save();
            ctx.translate(gx, gy);
            ctx.scale(gearPop * (1 + rx.sub * 0.05), gearPop * (1 + rx.sub * 0.05));
            ctx.rotate(rot);
            ctx.beginPath();
            for (let i = 0; i < teeth * 2; i++) {
              const a = (i / (teeth * 2)) * Math.PI * 2;
              const rr = i % 2 === 0 ? rOuter : rOuter - 18;
              if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
              else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
            }
            ctx.closePath();
            ctx.fillStyle = C.panel;
            ctx.fill();
            ctx.strokeStyle = accent ? C.signal : C.fg;
            ctx.lineWidth = G.bwBase;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(0, 0, rOuter * 0.44, 0, Math.PI * 2);
            ctx.fillStyle = C.recessed; ctx.fill(); ctx.stroke();

            ctx.rotate(-rot);
            ctx.font = `700 28px ${F.mono}`;
            ctx.fillStyle = accent ? C.signal : C.fg;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(label, 0, 2);
            ctx.restore();
          };
          const spin = lt * 0.65 + decProg * 4.5 + rx.mid * 0.3;
          drawGear(184, 392, 98, 7, spin, 'P=7', true);
          drawGear(214, 608, 128, 13, -spin * (7 / 13) + 0.28, 'Q=13', false);
        }

        // Main Rotary Encoder Ring (91 discrete ticks)
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.fillStyle = C.recessed;
        ctx.fill();
        ctx.strokeStyle = unlocked ? C.signal : C.hairlineStrong;
        ctx.lineWidth = G.bwBold;
        ctx.stroke();

        for (let i = 0; i < 91; i++) {
          const ang = -Math.PI * 0.5 + (i / 91) * Math.PI * 2;
          const major = i === 0 || i === 2 || i === 32 || i % 10 === 0;
          const r1 = R - (major ? 22 : 10), r2 = R - 2;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
          ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
          ctx.strokeStyle = (i === 2 || i === 32) ? C.signal : major ? C.fg : C.hairlineStrong;
          ctx.lineWidth = (i === 2 || i === 32) ? 4 : G.bwBase;
          ctx.stroke();

          if (i === 0 || i === 30 || i === 60) {
            ctx.font = `700 ${TOKENS.type.micro}px ${F.mono}`;
            ctx.fillStyle = C.muted;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(i).padStart(2, '0'), cx + Math.cos(ang) * (R - 42), cy + Math.sin(ang) * (R - 42));
          }
        }

        const clockAng = val => -Math.PI * 0.5 + ((val % 91) / 91) * Math.PI * 2;

        if (encProg > 0) {
          const targetAng = decProg > 0
            ? -Math.PI * 0.5 + ((32 + decProg * (91 * 2 + 61)) / 91) * Math.PI * 2
            : lerp(clockAng(2), clockAng(32), encProg);

          ctx.beginPath();
          if (decProg <= 0) ctx.arc(cx, cy, R - 58, clockAng(2), targetAng, false);
          else ctx.arc(cx, cy, R - 76, clockAng(32), clockAng(32) + decProg * (Math.PI * 2 * (61 / 91)), false);
          ctx.strokeStyle = decProg > 0 ? C.signal : C.fg;
          ctx.lineWidth = 8 + rx.sub * 6;
          ctx.stroke();

          const hx = cx + Math.cos(targetAng) * (R - 34);
          const hy = cy + Math.sin(targetAng) * (R - 34);
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(hx, hy);
          ctx.strokeStyle = C.signal; ctx.lineWidth = 4; ctx.stroke();
          ctx.fillStyle = C.signal; ctx.fillRect(hx - 8, hy - 8, 16, 16);
        }

        const drawNode = (val, label, hot) => {
          const a = clockAng(val);
          ctx.fillStyle = hot ? C.signal : C.fg;
          ctx.fillRect(cx + Math.cos(a) * R - 6, cy + Math.sin(a) * R - 6, 12, 12);
          ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(label, cx + Math.cos(a) * (R + 36) + (val === 32 ? 26 : 0), cy + Math.sin(a) * (R + 36));
        };
        drawNode(2, 'M=2', true);
        if (encProg > 0.7) drawNode(32, 'C=32', false);

        // Center Padlock Core
        ctx.save();
        ctx.translate(cx, cy);
        ctx.beginPath(); ctx.arc(0, 0, 86, 0, Math.PI * 2);
        ctx.fillStyle = C.panel; ctx.fill();
        ctx.strokeStyle = unlocked ? C.signal : C.hairlineStrong; ctx.lineWidth = G.bwBold; ctx.stroke();
        const lift = unlocked ? 14 : 0;
        ctx.beginPath(); ctx.arc(0, -14 - lift, 22, Math.PI, 0);
        ctx.strokeStyle = unlocked ? C.signal : C.fg; ctx.lineWidth = 6; ctx.stroke();
        this._rect(ctx, -32, -12, 64, 48, G.rXs);
        ctx.fillStyle = unlocked ? C.signal : C.fg; ctx.fill();
        ctx.font = `700 18px ${F.mono}`;
        ctx.fillStyle = C.chassis;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('MOD 91', 0, 14);
        ctx.restore();

        // Right-Side RSA Live Equation Rack
        const ex = 1170, ey = 180, ew = 694, eh = 668;
        this._rect(ctx, ex, ey, ew, eh, G.rSm);
        ctx.fillStyle = C.panel; ctx.fill();
        ctx.strokeStyle = unlocked ? C.signal : C.hairlineStrong; ctx.lineWidth = G.bwThin; ctx.stroke();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
        ctx.fillStyle = C.signal;
        ctx.fillText('RSA MODULAR CLOCK TELEMETRY', ex + 36, ey + 48);

        const steps = [
          { y: ey + 96,  on: encProg > 0 && decProg <= 0, k: '01 // PUBLIC KEY (N=91, E=5)', eq: '2^5 MOD 91 = 32', sub: 'ANYONE CAN SCRAMBLE MESSAGE' },
          { y: ey + 286, on: gearPop > 0.2 && !unlocked,  k: '02 // SECRET PRIMES (P=7, Q=13)', eq: 'PHI(91) = 72 -> D = 29', sub: '5 × 29 = 145 = 1 (MOD 72)' },
          { y: ey + 476, on: unlocked,                    k: '03 // PRIVATE REVERSE KEY (D=29)', eq: '32^29 MOD 91 = 2 [OK]', sub: 'ORIGINAL MESSAGE UNLOCKED' }
        ];
        steps.forEach(st => {
          this._rect(ctx, ex + 32, st.y, ew - 64, 162, G.rXs);
          ctx.fillStyle = st.on ? C.signalSoft : C.recessed;
          ctx.fill();
          ctx.strokeStyle = st.on ? C.signal : C.hairline;
          ctx.lineWidth = st.on ? G.bwBold : G.bwThin;
          ctx.stroke();

          ctx.font = `700 ${TOKENS.type.micro}px ${F.mono}`;
          ctx.fillStyle = st.on ? C.signal : C.muted;
          ctx.fillText(st.k, ex + 56, st.y + 38);
          ctx.font = `700 32px ${F.mono}`;
          ctx.fillStyle = st.on ? C.fg : C.fgSoft;
          ctx.fillText(st.eq, ex + 56, st.y + 88);
          ctx.font = `700 ${TOKENS.type.micro}px ${F.mono}`;
          ctx.fillStyle = C.muted;
          ctx.fillText(st.sub, ex + 56, st.y + 132);
        });
        ctx.restore();
      }

      this._chrome(ctx, CLIPS[9], t, rx);
    }

    /* -----------------------------------------------------------------------
     * CLIP 11 (2:44 - 3:00): Rapid Callback Montage & Unbounded Nameplate
     * ----------------------------------------------------------------------- */
    _clip11(ctx, t, rx) {
      const lt = clamp(t - 164, 0, 16);
      const { W, H } = this;
      const C = TOKENS.colors;
      const F = TOKENS.fonts;
      const G = TOKENS.geom;
      this._backdrop(ctx, rx);

      if (lt < 9.2) {
        const fade = 1 - invLerp(8.2, 9.2, lt);
        ctx.save();
        ctx.globalAlpha = fade;
        const stage = Math.min(3, Math.floor(lt / 2.2));
        const stL = (lt % 2.2) / 2.2;
        const cx = W * 0.5, cy = H * 0.48;
        const kick = 1 + rx.sub * 0.08 + rx.beat * 0.04;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(kick, kick);

        const ringR = lerp(225, 305, easeOutCubic(stL));
        ctx.beginPath(); ctx.arc(0, 0, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = rx.beat > 0.3 ? C.signal : C.hairlineStrong;
        ctx.lineWidth = G.bwBase; ctx.stroke();

        if (stage === 0) {
          ctx.strokeStyle = C.signal; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.arc(0, 0, 210, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(0, -34, 52, Math.PI, 0); ctx.lineWidth = 12; ctx.stroke();
          this._rect(ctx, -74, -30, 148, 118, G.rSm); ctx.fillStyle = C.signal; ctx.fill();
        } else if (stage === 1) {
          const ang = stL * Math.PI * 1.4;
          const pts = [[0,-165],[155*Math.cos(ang),78],[-155*Math.cos(ang),78],[135*Math.sin(ang),118],[-135*Math.sin(ang),118]];
          ctx.strokeStyle = C.fg; ctx.lineWidth = 4;
          [[0,1],[0,2],[0,3],[0,4],[1,3],[3,2],[2,4],[4,1]].forEach(([a,b]) => {
            ctx.beginPath(); ctx.moveTo(pts[a][0], pts[a][1]); ctx.lineTo(pts[b][0], pts[b][1]); ctx.stroke();
          });
        } else if (stage === 2) {
          const gp = [[0,-160],[-160,10],[0,170],[190,10]];
          ctx.strokeStyle = C.fg; ctx.lineWidth = 5;
          [[0,1],[0,1],[1,2],[1,2],[0,3],[2,3],[1,3]].forEach(([a,b], ei) => {
            const bend = (ei === 0 || ei === 2) ? -54 : (ei === 1 || ei === 3) ? 54 : 0;
            ctx.beginPath(); ctx.moveTo(gp[a][0], gp[a][1]);
            ctx.quadraticCurveTo((gp[a][0]+gp[b][0])/2+bend, (gp[a][1]+gp[b][1])/2, gp[b][0], gp[b][1]);
            ctx.stroke();
          });
          gp.forEach(([px, py]) => {
            ctx.beginPath(); ctx.arc(px, py, 26, 0, Math.PI * 2);
            ctx.fillStyle = C.recessed; ctx.fill();
            ctx.strokeStyle = C.signal; ctx.lineWidth = 5; ctx.stroke();
          });
        } else {
          ctx.rotate(stL * 0.5);
          for (let i = 0; i < 210; i++) {
            const s = SUNFLOWER_SEEDS[i];
            ctx.fillStyle = i % 13 === 0 ? C.signal : C.fg;
            ctx.fillRect(s.x * 0.88 - 3, s.y * 0.88 - 3, 6, 6);
          }
        }
        ctx.restore();

        const labels = [
          '05 // CYBERSECURITY · RSA PRIMES',
          '04 // SILICON LOGIC · 4X4 MATRICES',
          '02 // HIDDEN STRUCTURES · GRAPH THEORY',
          '01 // NATURE’S BLUEPRINT · PHI = 1.618'
        ];
        ctx.font = `700 ${TOKENS.type.label}px ${F.mono}`;
        ctx.fillStyle = C.signal;
        ctx.textAlign = 'center';
        ctx.fillText(labels[stage], cx, cy + 335);
        ctx.restore();
      }

      // GRAND FINALE HARDWARE NAMEPLATE (lt 8.6..16.0)
      const finA = easeOutCubic(invLerp(8.6, 10.2, lt));
      if (finA > 0.01) {
        ctx.save();
        ctx.globalAlpha = finA;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Matte hairline framing box
        this._rect(ctx, 180, 224, W - 360, 616, G.rSm);
        ctx.fillStyle = C.panel; ctx.fill();
        ctx.strokeStyle = rx.beat > 0.35 ? C.signal : C.hairlineStrong;
        ctx.lineWidth = G.bwBase; ctx.stroke();

        ctx.fillStyle = C.signal;
        ctx.fillRect(180, 224, W - 360, 5);

        ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
        ctx.fillStyle = C.signal;
        ctx.fillText('11 CONCEPTS // 05 ACTS // 01 ARCHITECTURE', W * 0.5, 310);

        const titleScale = 1 + rx.sub * 0.035;
        ctx.save();
        ctx.translate(W * 0.5, 434);
        ctx.scale(titleScale, titleScale);
        ctx.font = `900 94px ${F.display}`;
        ctx.fillStyle = C.fg;
        ctx.fillText('THE HIDDEN CODE', 0, 0);
        ctx.restore();

        ctx.font = `700 32px ${F.mono}`;
        ctx.fillStyle = C.signal;
        ctx.fillText('FROM SUNFLOWERS TO SECRET KEYS', W * 0.5, 524);

        const ruleW = 720 * easeOutCubic(invLerp(9.6, 11.4, lt));
        ctx.strokeStyle = C.hairlineStrong;
        ctx.lineWidth = G.bwBase;
        ctx.beginPath();
        ctx.moveTo(W * 0.5 - ruleW / 2, 588); ctx.lineTo(W * 0.5 + ruleW / 2, 588);
        ctx.stroke();

        const qA = easeOutCubic(invLerp(10.2, 11.6, lt));
        ctx.globalAlpha = finA * qA;
        ctx.font = `600 36px ${F.body}`;
        ctx.fillStyle = C.fg;
        ctx.fillText('“Math: Not just solving for x, but figuring out why.”', W * 0.5, 666);

        ctx.font = `700 ${TOKENS.type.telemetry}px ${F.mono}`;
        ctx.fillStyle = C.muted;
        ctx.fillText('FIBONACCI · SHORTHAND · PASCAL · EULER · 52! · LOGIC · GATES · MATRICES · ALGORITHMS · RSA', W * 0.5, 764);
        ctx.restore();
      }

      this._chrome(ctx, CLIPS[10], t, rx);

      const endFade = invLerp(178.4, 180.0, t);
      if (endFade > 0) {
        ctx.save();
        ctx.globalAlpha = endFade * 0.82;
        ctx.fillStyle = C.chassis;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }
    }

    /**
     * Pure frame render entry point: consumes ONLY timelineT + audioState.
     */
    render(timelineT, audioState, poster = false) {
      const { ctx, offCtx, W, H } = this;

      // Exact *= 0.88 exponential decay for beat hit & high-frequency accent
      this.beatDecay = audioState.isBeat ? 1.0 : (this.beatDecay > 0.002 ? this.beatDecay * TOKENS.motion.decay : 0);
      this.highDecay = audioState.highs > this.highDecay ? audioState.highs : (this.highDecay > 0.002 ? this.highDecay * TOKENS.motion.decay : 0);

      const rx = {
        sub: clamp(audioState.subBass || 0, 0, 1),
        mid: clamp(audioState.mids || 0, 0, 1),
        high: this.highDecay,
        beat: this.beatDecay,
        poster
      };

      const clip = getClipAt(timelineT);
      const idx = clip.num - 1;
      const localT = timelineT - clip.start;

      this.renderers[idx](ctx, timelineT, rx);

      if (!poster && clip.transition === 'fade_in' && localT < clip.transDur) {
        ctx.save();
        ctx.globalAlpha = 1 - easeOutCubic(localT / clip.transDur);
        ctx.fillStyle = TOKENS.colors.chassis;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      } else if (clip.transition === 'crossfade' && idx > 0 && localT < clip.transDur) {
        const prevClip = CLIPS[idx - 1];
        this.renderers[idx - 1](offCtx, prevClip.end - 0.001, rx);
        ctx.save();
        ctx.globalAlpha = 1 - easeInOutCubic(localT / clip.transDur);
        ctx.drawImage(this.offCanvas, 0, 0);
        ctx.restore();
      }

      if (this.burnCaptions) {
        const cue = getCueAt(timelineT);
        if (cue) this._drawBurnedCaption(ctx, cue.text);
      }
    }
  }
export {MotionRenderer, CLIPS, CREDITS, VOICEOVER_CUES, getClipAt, getCueAt}
