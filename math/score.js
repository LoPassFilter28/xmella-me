// Transcribed from the full-mix scheduler W5 at 291df0a. A bar contains
// 16 sixteenths. The grid represents attacks, not echoes or sustained tails.
export const chapters=[
  {
    label:"Sets", title:"Power Set Dub", subject:"Set theory", color:"#ffb27b", second:"#59e6db",
    formula:"|𝒫(B)| = 2⁴ = 16", cue:"Listen for two short chords between the kick drums in each bar.",
    intro:"Hold F in the bass. Each of the four notes above it can be present or absent. Those four choices give sixteen possible voicings.",
    heading:"What stays the same when the chord changes?",
    text:"Take B = {A♭, C, E♭, G}. Its power set contains every subset, including the empty set. Each note doubles the number of choices, so four notes give 2 × 2 × 2 × 2 = 16 subsets. The empty subset leaves F alone.",
    music:"The recording uses the full five-note voicing. It plays Fm9 twice, then B♭m9 and Cm9. Each bar raises the filter cutoff by 180 Hz. Listen for the second Fm9 getting brighter before the root moves.",
    trial:"Choose upper notes to build a subset. The recording stays intact.",
    choices:["A♭","C","E♭","G"], initial:15,
    solve:mask=>{
      const notes=["A♭","C","E♭","G"].filter((_,i)=>mask&(1<<i))
      return "F"+(notes.length?" + "+notes.join(" + "):" alone")+"  ·  "+notes.length+" of 4 upper notes"
    },
    rows:["Fm9","Fm9","B♭m9","Cm9"],hits:()=>[3,11],part:"Chord attacks"
  },
  {
    label:"Sequences",title:"Fibonacci Echo",subject:"Indexed sequences",color:"#73d8ff",second:"#ffb55d",
    formula:"aₙ₊₈ = aₙ", cue:"Follow the low notes for two bars, then listen for the same eight notes again.",
    intro:"A short sequence can fill a much longer piece. Here the bass returns to its first note after eight attacks, while the echoes run on a different clock.",
    heading:"Where does the pattern begin again?",
    text:"Index the bass notes from zero. The lookup a(n) = A[n mod 8] repeats F, F, A♭, B♭, C, F, C, B♭. Dividing the attack number by eight leaves a remainder between zero and seven. That remainder selects the next note.",
    music:"The chapter title evokes Fibonacci’s rule, where two terms sum to the next. The recorded line uses a fixed cycle. Listen above it for two delay times. At 120 BPM, a dotted eighth lasts 375 ms and a quarter lasts 500 ms. Three quarters span the same time as four dotted eighths.",
    trial:"Pick an attack number to reduce it modulo eight.",choices:["0","4","8","10","15"],initial:2,
    solve:i=>{const n=[0,4,8,10,15][i];return n+" mod 8 = "+n%8+"  ·  "+["F","F","A♭","B♭","C","F","C","B♭"][n%8]},
    part:"Bass attacks",rows:["F F A♭ B♭","C F C B♭","F F A♭ B♭","C F C B♭"],hits:()=>[2,7,10,14]
  },
  {
    label:"Logic",title:"Truth Table",subject:"Propositional logic",color:"#c69fff",second:"#67e9dc",
    formula:"even(p) ∧ ⌊p/2⌋ ∈ {2,3,6}",cue:"Count two closely spaced chords and a third one after a gap.",
    intro:"A gate asks two questions about each sixteenth. Is its index even? Does its pair belong to the selected set? Both answers must be yes for a chord to sound.",
    heading:"Which steps make both tests true?",
    text:"Number the sixteenths 0 through 15 and group them into pairs. Floor division by two gives each step its pair number. The pair test accepts 4, 5, 6, 7, 12 and 13. The even test keeps only the first step of each accepted pair.",
    music:"That intersection gives the three chord attacks at 4, 6 and 12. At 125 ms per sixteenth, the first gap lasts 250 ms and the next lasts 750 ms. The delayed repeats make the silent steps less obvious.",
    trial:"Test a sixteenth against both conditions.",choices:["2","4","5","6","12","13"],initial:1,
    solve:i=>{const n=[2,4,5,6,12,13][i],a=n%2===0,b=[2,3,6].includes(n>>1);return (a?"True":"False")+" ∧ "+(b?"True":"False")+"  →  "+(a&&b?"chord":"rest")},
    part:"Chord gate",rows:Array(4).fill("4 · 6 · 12"),hits:()=>[4,6,12]
  },
  {
    label:"Graphs",title:"Six Vertices",subject:"Graph theory",color:"#65efbe",second:"#ffd484",
    formula:"|E(K₆)| = 6 × 5 / 2 = 15",cue:"Hear the six-note pad underneath the brighter, moving lead.",
    intro:"Imagine each note in the sustained chord as a vertex. A line between two vertices represents an interval. Six notes give fifteen distinct pairs.",
    heading:"How many connections can six notes make?",
    text:"In a complete graph each vertex connects to every other vertex. Each of six vertices has five neighbors. Counting from both ends counts each edge twice, so there are 30 ÷ 2 = 15 edges. The sculpture draws this graph.",
    music:"The pad holds F, A♭, C, E♭, G and B♭. A separate melodic walk uses degree values 2, 3, 3, 4, 2, 4, 3, 2. The filter starts at 480 + 260d Hz for degree d. Listen for the brighter G at degree four.",
    trial:"Choose the number of vertices in a complete graph.",choices:["2","3","4","5","6"],initial:4,
    solve:i=>{const n=i+2;return n+" × "+(n-1)+" ÷ 2 = "+n*(n-1)/2+" edges"},
    part:"Lead attacks",rows:["2 3 3 4","2 4 3 2","2 3 3 4","2 4 3 2"],hits:()=>[1,5,9,13]
  },
  {
    label:"Permutations",title:"Rhodes in Six",subject:"Combinatorics",color:"#ff93a5",second:"#ffc470",
    formula:"3! = 3 × 2 × 1 = 6",cue:"Follow the electric piano as the same three pitches change order.",
    intro:"Three choices for the first note leave two for the second and one for the last. Six melodies can share exactly the same three pitches.",
    heading:"Why does changing the order change the sound?",
    text:"A set ignores order. A permutation records it. The piano’s source list groups the six arrangements of F, A♭ and C into eighteen entries. Picking a different first note changes where the phrase leans, even when all three pitches remain available.",
    music:"Listen for attacks every third sixteenth. Six attacks fit at positions 0, 3, 6, 9, 12 and 15. The next bar starts five entries further into the list, so its first note repeats the previous bar’s last note.",
    trial:"Choose the first note to see its two possible endings.",choices:["F","A♭","C"],initial:0,
    solve:i=>{const notes=["F","A♭","C"],[a,b]=notes.filter((_,j)=>i!==j);return notes[i]+" "+a+" "+b+"   /   "+notes[i]+" "+b+" "+a},
    part:"Piano attacks",rows:["Index 0","Index 5","Index 10","Index 15"],hits:()=>[0,3,6,9,12,15]
  },
  {
    label:"Functions",title:"Mirror Shift",subject:"Functions",color:"#ffdb75",second:"#83b5fe",
    formula:"f(x) = (x + 10) mod 26",cue:"Listen for two three-note piano phrases that share their first two pitches.",
    intro:"Give each letter a number, starting with A at zero. Shift each number by ten, wrapping at 26. Then map those numbers onto a shorter scale.",
    heading:"Can you recover the input from a pitch?",
    text:"The shift sends C, A, T to M, K, D. Subtracting ten modulo 26 recovers the original letters. That makes the shift a bijection. The next function takes the remainder modulo ten to select a pitch, so different letters can now meet on one note.",
    music:"The first phrase uses indices 2, 0, 9 in the F Dorian pitch list. The second uses 2, 0, 3. Only the last note changes, falling ten semitones from A♭4 to B♭3. After two bars the piano moves from left to right.",
    trial:"Trace a letter through the two functions.",choices:["C","A","T"],initial:2,
    solve:i=>["C (2) → M (12) → 2 → A♭","A (0) → K (10) → 0 → F","T (19) → D (3) → 3 → B♭"][i],
    part:"Piano attacks",rows:["C A T","M K D","C A T","M K D"],hits:()=>[0,6,12]
  },
  {
    label:"Boolean",title:"Binary Finale",subject:"Boolean algebra",color:"#52ead4",second:"#ef95fa",
    formula:"D5E8₁₆ = 1101 0101 1110 1000₂",cue:"Hear four quick chord stabs, then a longer space before the next group.",
    intro:"Each hexadecimal digit expands to four bits. Read the sixteen bits from left to right and keep only the ones at odd positions. The result is a rhythm.",
    heading:"What survives a bit mask?",
    text:"Start at position zero. A 1 in the word D5E8 permits a chord. A second mask, 0101 0101 0101 0101, permits only odd positions. Bitwise AND keeps positions where both masks have a 1.",
    music:"The resulting word is 0101 0101 0000 0000. Chords land at 1, 3, 5 and 7 with 24 ms of swing. Halfway through the final bar the drums and lead drop out, leaving room for the echo.",
    trial:"Select a digit to inspect four bits of the gate.",choices:["D","5","E","8"],initial:0,
    solve:i=>{const n=parseInt("D5E8"[i],16),bits=v=>v.toString(2).padStart(4,"0");return bits(n)+" ∧ 0101 = "+bits(n&5)},
    part:"Chord gate",rows:Array(4).fill("1 3 5 7"),hits:()=>[1,3,5,7]
  }
]
export const partAt=t=>Math.min(6,Math.floor(t/8))
export const clock=t=>Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0")
