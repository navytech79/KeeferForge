/* KeeferForge. Copyright 2026, all rights reserved. Third-party credits are in NOTICE.md. */
{
/* =====================================================================
   SECTION 1 - EXERCISE LIBRARY
   Each move holds its instructions, its dose, who it suits, and two body
   poses (a = start, b = finish) that the figure animates between.
   Pose vectors are [x, y] points on a 240-wide canvas; y grows DOWNWARD.
     n = base of neck, h = hip, o = head offset measured from the neck
     H = [near hand, far hand], F = [near foot, far foot]
     c = how far the spine bows (+ rounds up/back, - sags down/forward)
   Elbows and knees are not stored: Section 2 works them out.
   ===================================================================== */
const G = 163;                                           // y of the floor line
// Standing pose, side view; every argument overrides part of it
const stand = (o = {}) => ({n:[110,43], h:[110,93], o:[1,-19], H:[[116,90],[106,90]], F:[[112,G],[108,G]], c:0, ...o});
// Hands-and-knees pose
const four = (o = {}) => ({n:[150,115], h:[100,125], o:[17,-7], H:[[152,G],[148,G]], F:[[64,160],[66,160]], c:0, ...o});
// Lying on the back with knees bent
const back = (o = {}) => ({n:[66,155], h:[116,156], o:[-19,-1], H:[[112,160],[110,160]], F:[[152,G],[148,G]], c:0, ...o});
// Standing pose seen from the front (left and right mirrored)
const front = (o = {}) => ({n:[120,43], h:[120,93], o:[0,-19], H:[[146,88],[94,88]], F:[[130,G],[110,G]], c:0, ...o});

/* type: mob = loosen up, str = strengthen, sta = stretch, car = raise heart rate
   reg:  body regions it helps        lvl: 1 gentle, 2 moderate
   not:  sore areas that rule it out  eq:  equipment needed
   dose: r = repetitions or s = seconds held; side = do both sides
   v: view options (f = front view, wall/chair/dumbbell/band props, box = zoom)
   These 29 were hand-picked for posture and home use. About 1,800 more come
   from core.json and written.json, loaded in Section 10. */
const EX = [
 {id:'chin',name:'Chin tuck',type:'str',reg:['neck'],dose:{r:10},cue:['Sit or stand tall, looking straight ahead.','Glide your chin straight back, as if making a double chin.','Hold 3 seconds, then let go. Don’t tip your head down.'],a:stand({o:[11,-17]}),b:stand({o:[0,-19]}),v:{box:'60 -6 100 100'}},
 {id:'squeeze',name:'Shoulder blade squeeze',type:'str',reg:['upper'],dose:{r:12},cue:['Bend your elbows and keep them by your sides.','Draw your shoulder blades back and down together.','Hold 3 seconds. Keep your shoulders away from your ears.'],a:stand({H:[[138,64],[134,64]]}),b:stand({H:[[112,70],[108,70]]}),v:{box:'50 -10 120 120'}},
 {id:'angel',name:'Wall angel',type:'str',reg:['upper','chest'],not:['shoulder'],dose:{r:8},cue:['Stand with your back and head against a wall, feet a little forward.','Raise your arms into a goalpost shape.','Slide them up as far as is comfortable, then back down slowly.'],a:front({H:[[158,28],[82,28]]}),b:front({H:[[148,0],[92,0]]}),v:{f:1,panel:1}},
 {id:'door',name:'Doorway chest stretch',type:'sta',reg:['chest','upper'],not:['shoulder'],dose:{s:25},cue:['Rest your forearms on either side of a door frame.','Step one foot through and lean forward gently.','Feel it across your chest. Breathe slowly.'],a:stand({n:[106,44],h:[106,94],H:[[124,20],[122,20]],F:[[132,G],[88,G]]}),b:stand({n:[120,46],h:[114,95],H:[[124,20],[122,20]],F:[[138,G],[88,G]]}),v:{post:127}},
 {id:'traps',name:'Neck side stretch',type:'sta',reg:['neck'],dose:{s:20,side:1},cue:['Sit or stand tall with relaxed shoulders.','Let one ear drop towards that shoulder.','No pulling. Stop well short of pain.'],a:front(),b:front({o:[12,-14]}),v:{f:1,box:'70 -8 100 100'}},
 {id:'thor',name:'Upper back extension in a chair',type:'mob',reg:['upper'],dose:{r:8},cue:['Sit back in a sturdy chair and support your head with your hands.','Lean your upper back gently over the chair back.','Move from the upper back, not the lower back.'],a:stand({n:[108,77],h:[104,126],H:[[108,60],[106,60]],F:[[142,G],[138,G]],o:[2,-19]}),b:stand({n:[97,79],h:[104,126],H:[[92,63],[90,63]],F:[[142,G],[138,G]],o:[-6,-18],c:-5}),v:{chair:1,arm:-1}},
 {id:'cat',name:'Cat and cow',type:'mob',reg:['low','upper'],not:['wrist'],dose:{r:8},cue:['Start on hands and knees.','Slowly round your back up towards the ceiling.','Then let it sink the other way, within comfort.'],a:four({c:-8,o:[17,-12]}),b:four({c:16,o:[14,10]})},
 {id:'tilt',name:'Pelvic tilt',type:'mob',reg:['low','core'],dose:{r:10},cue:['Lie on your back with your knees bent.','Tighten your stomach and flatten your low back to the floor.','Hold 3 seconds and release.'],a:back({c:9}),b:back({c:0})},
 {id:'knee',name:'Single knee to chest',type:'sta',reg:['low','hips'],dose:{s:20,side:1},cue:['Lie on your back with your knees bent.','Bring one knee towards your chest and hold behind the thigh.','Keep the other foot down and breathe.'],a:back(),b:back({F:[[122,131],[148,G]],H:[[94,140],[110,160]]})},
 {id:'child',name:'Child’s pose',type:'sta',reg:['low','upper'],not:['knee'],dose:{s:30},cue:['From hands and knees, sit your hips back towards your heels.','Reach your arms forward and rest your forehead down.','Put a pillow under your hips if that is easier.'],a:four(),b:four({n:[132,146],h:[84,130],o:[18,6],H:[[178,G],[175,G]],F:[[56,160],[58,160]],c:5})},
 {id:'bird',name:'Bird dog',type:'str',reg:['core','low','upper'],not:['wrist'],dose:{r:6,side:1},cue:['Start on hands and knees with a flat back.','Reach one arm forward and the opposite leg back.','Hold 3 seconds without letting your back sag or twist.'],a:four(),b:four({H:[[198,107],[148,G]],F:[[64,160],[30,120]]})},
 {id:'bug',name:'Dead bug',type:'str',reg:['core','low'],dose:{r:6,side:1},cue:['Lie on your back, arms up, knees over hips.','Lower one arm and the opposite leg.','Keep your low back gently pressed down. Go less far if it lifts.'],a:back({H:[[68,107],[64,107]],F:[[151,121],[148,121]]}),b:back({H:[[68,107],[20,142]],F:[[186,146],[148,121]]})},
 {id:'bridge',name:'Glute bridge',type:'str',reg:['hips','low','core'],dose:{r:10},cue:['Lie on your back, knees bent, feet flat.','Squeeze your buttocks and lift your hips.','Stop when shoulders, hips and knees line up. Lower slowly.'],a:back(),b:back({h:[110,132]})},
 {id:'cobra',name:'Face-down shoulder lift',type:'str',reg:['upper','low'],dose:{r:8},cue:['Lie face down, arms by your sides, forehead near the floor.','Draw your shoulder blades back and lift your chest slightly.','Keep looking down. A small lift is enough.'],a:{n:[150,156],h:[100,157],o:[19,0],H:[[104,160],[102,160]],F:[[28,160],[30,160]],c:0},b:{n:[148,142],h:[100,157],o:[18,-4],H:[[102,140],[100,140]],F:[[28,160],[30,160]],c:-4}},
 {id:'hipflex',name:'Kneeling hip stretch',type:'sta',reg:['hips','low'],not:['knee'],dose:{s:25,side:1},cue:['Kneel on one knee with the other foot in front.','Tuck your tailbone under, then shift forward slightly.','Feel it at the front of the back hip.'],a:stand({n:[110,77],h:[110,127],F:[[146,G],[70,160]],H:[[134,116],[110,122]]}),b:stand({n:[121,79],h:[121,129],F:[[146,G],[70,160]],H:[[138,118],[120,124]]})},
 {id:'ham',name:'Lying hamstring stretch',type:'sta',reg:['legs','low'],dose:{s:25,side:1},cue:['Lie on your back with one knee bent.','Raise the other leg, holding behind the thigh.','Straighten it only until you feel a mild pull.'],a:back({F:[[150,120],[148,G]],H:[[106,132],[110,160]]}),b:back({F:[[124,86],[148,G]],H:[[108,130],[110,160]]})},
 {id:'wallpush',name:'Wall push-up',type:'str',reg:['chest','upper'],dose:{r:10},cue:['Place your hands on a wall at chest height and step back.','Bend your elbows and bring your chest towards the wall.','Keep your body in one straight line.'],a:stand({n:[140,50],h:[121,98],o:[3,-19],H:[[180,60],[180,62]],F:[[97,G],[94,G]]}),b:stand({n:[157,57],h:[132,101],o:[7,-18],H:[[180,60],[180,62]],F:[[97,G],[94,G]]}),v:{wall:184}},
 {id:'push',name:'Push-up',type:'str',reg:['chest','core'],lvl:2,not:['wrist','shoulder','low'],dose:{r:8},cue:['Hands under shoulders, body in one line.','Lower with control, elbows about 45° from your sides.','Drop to your knees if your back sags.'],a:{n:[160,116],h:[112,133],o:[18,-7],H:[[164,G],[160,G]],F:[[44,160],[46,160]],c:0},b:{n:[162,147],h:[112,152],o:[19,-3],H:[[164,G],[160,G]],F:[[44,160],[46,160]],c:0}},
 {id:'plank',name:'Forearm plank',type:'str',reg:['core'],lvl:2,not:['shoulder'],dose:{s:20},cue:['Elbows under your shoulders, forearms on the floor.','Brace your stomach and squeeze your buttocks.','Keep breathing. Knees down is a good easier version.'],a:{n:[160,138],h:[112,147],o:[18,-5],H:[[184,162],[181,162]],F:[[44,160],[46,160]],c:0},b:{n:[160,138],h:[112,145],o:[18,-4],H:[[184,162],[181,162]],F:[[44,160],[46,160]],c:2}},
 {id:'sit',name:'Sit to stand',type:'str',reg:['legs','hips'],dose:{r:10},cue:['Sit near the front of a sturdy chair, feet under your knees.','Lean forward a little and stand up.','Sit back down slowly, without dropping.'],a:stand({n:[116,78],h:[104,126],o:[6,-18],H:[[150,84],[148,84]],F:[[134,G],[130,G]]}),b:stand({n:[130,43],h:[130,93],H:[[140,88],[128,90]],F:[[134,G],[130,G]]}),v:{chair:1}},
 {id:'squat',name:'Bodyweight squat',type:'str',reg:['legs','hips'],lvl:2,not:['knee'],dose:{r:10},cue:['Feet about shoulder width apart.','Sit your hips back and down, chest lifted.','Go only as low as you can control.'],a:stand({H:[[150,50],[148,50]]}),b:stand({n:[116,82],h:[86,122],o:[8,-17],H:[[162,82],[160,82]]})},
 {id:'lunge',name:'Reverse lunge',type:'str',reg:['legs','hips'],lvl:2,not:['knee'],dose:{r:8,side:1},cue:['Stand tall, holding a wall if you need balance.','Step one foot back and lower straight down.','Push through the front heel to return.'],a:stand(),b:stand({n:[106,72],h:[106,122],H:[[126,112],[100,118]],F:[[134,G],[62,158]]})},
 {id:'hinge',name:'Dumbbell hip hinge',type:'str',reg:['hips','low','legs'],lvl:2,eq:'dumbbells',not:['low'],dose:{r:10},cue:['Hold the weights in front of your thighs.','Push your hips back with a flat back and soft knees.','Stop at mid-shin, then stand tall.'],a:stand({H:[[122,90],[119,90]]}),b:stand({n:[132,70],h:[90,96],o:[17,-8],H:[[128,118],[125,118]]}),v:{db:1}},
 {id:'row',name:'Dumbbell row',type:'str',reg:['upper'],lvl:2,eq:'dumbbells',not:['low'],dose:{r:10,side:1},cue:['Hinge forward with one hand braced on a chair or bench.','Pull the weight towards your hip.','Lower it slowly. Keep your back still.'],a:stand({n:[134,74],h:[90,96],o:[17,-7],H:[[134,122],[166,106]]}),b:stand({n:[134,74],h:[90,96],o:[17,-7],H:[[118,100],[166,106]]}),v:{db1:1,bench:1}},
 {id:'press',name:'Dumbbell overhead press',type:'str',reg:['upper'],lvl:2,eq:'dumbbells',not:['shoulder','low','neck'],dose:{r:8},cue:['Hold the weights at shoulder height.','Press up without arching your back.','Lower slowly to your shoulders.'],a:front({H:[[152,34],[88,34]]}),b:front({H:[[138,-2],[102,-2]]}),v:{f:1,db:1}},
 {id:'bandrow',name:'Band row',type:'str',reg:['upper'],eq:'bands',dose:{r:12},cue:['Anchor the band securely at chest height and stand tall.','Pull your elbows back and squeeze your shoulder blades.','Return slowly. Check the band for tears first.'],a:stand({n:[90,43],h:[90,93],H:[[136,56],[134,56]],F:[[96,G],[84,G]]}),b:stand({n:[90,43],h:[90,93],H:[[104,64],[102,64]],F:[[96,G],[84,G]]}),v:{wall:204,band:[204,56]}},
 {id:'apart',name:'Band pull-apart',type:'str',reg:['upper','chest'],eq:'bands',not:['shoulder'],dose:{r:12},cue:['Hold the band in front of your chest, arms nearly straight.','Pull your hands apart, squeezing your shoulder blades.','Control it on the way back.'],a:front({H:[[132,62],[108,62]]}),b:front({H:[[178,50],[62,50]]}),v:{f:1,band:'hands'}},
 {id:'march',name:'Marching on the spot',type:'car',reg:['legs','core'],dose:{s:45,side:0},cue:['Stand tall, stomach gently braced.','Lift one knee, then the other, swinging your arms.','You should still be able to talk.'],a:stand({F:[[112,G],[112,128]],H:[[132,72],[92,82]]}),b:stand({F:[[116,128],[108,G]],H:[[92,82],[132,72]]})},
 {id:'jack',name:'Step jack',type:'car',reg:['legs'],not:['shoulder'],dose:{s:40},cue:['Step one foot out as you raise both arms.','Step back in and lower them. Switch sides.','No jumping needed.'],a:front(),b:front({H:[[156,4],[84,4]],F:[[146,G],[110,G]]}),v:{f:1}}
];
const X = {};                                            // every move, looked up by its id

// Extra facts for the hand-picked moves:
// id: [animation tile (or null), main muscles, helper muscles, plan slot]
const FACTS = {chin:[398,['neck'],[]], squeeze:[null,['upper-back'],['traps','rear-delts']], angel:[1128,['rotator-cuff','upper-back'],['rear-delts','traps']], door:[427,['chest'],['front-delts']], traps:[770,['neck'],['traps']],
 thor:[null,['upper-back'],['chest']], cat:[394,['lower-back','upper-back'],['abs','neck']], tilt:[1085,['abs','lower-back'],['glutes']], knee:[null,['lower-back','glutes'],['hamstrings']], child:[397,['lats','lower-back'],['glutes','upper-back']],
 bird:[254,['abs','lower-back'],['glutes'],'core'], bug:[416,['abs'],['hip-flexors','obliques'],'core'], bridge:[661,['glutes'],['hamstrings'],'hinge'], cobra:[null,['lower-back','upper-back'],['rear-delts'],'pull'], hipflex:[755,['hip-flexors'],['quads']], ham:[781,['hamstrings'],['calves']],
 wallpush:[1124,['chest'],['front-delts','triceps'],'push'], push:[888,['chest'],['front-delts','triceps'],'push'], plank:[869,['abs'],['glutes','obliques','serratus'],'core'], sit:[979,['quads','glutes'],['abs'],'squat'], squat:[259,['quads','glutes'],['adductors'],'squat'], lunge:[898,['quads','glutes'],['adductors','hamstrings'],'squat'],
 hinge:[528,['hamstrings','glutes'],['forearms','lower-back'],'hinge'], row:[571,['lats','upper-back'],['biceps','forearms','rear-delts'],'pull'], press:[543,['front-delts','side-delts'],['traps','triceps'],'shoulders'], bandrow:[67,['lats','upper-back'],['biceps','rear-delts'],'pull'], apart:[59,['rear-delts'],['traps'],'shoulders'],
 march:[null,['hip-flexors'],['quads','abs']], jack:[null,['calves','side-delts'],['abductors']]};
const GROUP = {neck:'Neck', upper:'Back', chest:'Chest', low:'Back', core:'Core', hips:'Glutes and hips', legs:'Legs'};
const LOADS = ['dumbbells','barbell','cable','machine','kettlebell'];   // equipment you add weight to
const NOVID = new Set(['bug','bridge','push','row','hinge']);           // hand-picked moves that have a filmed clip

// Give a hand-picked move the same fields the library moves have
const adopt = e => { const [g, on, also, slot] = FACTS[e.id];
  X[e.id] = {...e, eq:e.eq ? [e.eq] : [], lvl:e.lvl || 1, not:e.not || [], g, th:g, on, also, slot, vid:NOVID.has(e.id) ? e.id : '', mus:e.type === 'car' ? 'Cardio' : GROUP[e.reg[0]], pt:1, scr:1, comp:1, load:+(e.eq === 'dumbbells'), steps:e.cue, find:''}; };
// Fill in what a library record leaves out, including a sensible starting amount
const admit = (e, written) => { const hold = e.timed || e.type === 'sta';
  const dose = e.type === 'car' ? {s:written ? 300 : 60} : hold ? {s:30, side:e.side} : {r:e.load ? 10 : 12, side:e.side};
  X[e.id] = {not:[], tips:[], also:[], on:[], reg:[], vid:'', ...e, dose, cue:e.cue || e.steps, written}; };
// Searchable text for one move, worked out once
const indexAll = () => { for (const e of Object.values(X)) e.find = [e.name, ...(e.aka || []), e.mus, ...e.on, ...e.also, ...e.eq, ...(e.need || [])].join(' ').toLowerCase().replace(/-/g, ' '); };

/* =====================================================================
   SECTION 2 - THE MOVING FIGURE
   Blends the two poses, solves elbows and knees, and returns SVG shapes.
   ===================================================================== */
// Blend two numbers or two (nested) vectors: t=0 gives a, t=1 gives b
const mix = (a, b, t) => Array.isArray(a) ? a.map((v, i) => mix(v, b[i], t)) : a + (b - a) * t;

// Two-bone solver: from joint p to target q with bone lengths l1 and l2,
// find the middle joint. s = +1 or -1 picks which way it bends.
const limb = (p, q, l1, l2, s) => {
  const dx = q[0] - p[0], dy = q[1] - p[1];              // vector from joint to target
  const d = Math.max(Math.abs(l1 - l2) + .1, Math.min(Math.hypot(dx, dy), l1 + l2 - .1)); // reachable distance
  const base = Math.atan2(dy, dx);                       // direction of that vector
  const bend = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)); // law of cosines
  const mid = [p[0] + l1 * Math.cos(base + s * bend), p[1] + l1 * Math.sin(base + s * bend)]; // elbow or knee
  return [p, mid, [p[0] + d * Math.cos(base), p[1] + d * Math.sin(base)]];                    // joint, middle, end
};
// Turn a list of points into a rounded SVG line
const line = (pts, w, col) => `<polyline points="${pts.map(p => p.map(n => n.toFixed(1)).join()).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// Draw one body at blend position t (0..1)
const body = (e, t) => {
  const v = e.v || {}, P = {};                           // view options, blended pose
  for (const k of ['n','h','o','H','F','c']) P[k] = mix(e.a[k], e.b[k], t);
  const sh = v.f ? 14 : 0, hp = v.f ? 8 : 0;             // shoulder and hip half-width (front view only)
  const [n, h] = [P.n, P.h];
  // Bend directions: front view mirrors left and right, side view matches both limbs
  const eb = i => v.f ? (i ? -1 : 1) : (v.arm || 1), kb = i => v.f ? (i ? 1 : -1) : -1;
  const arm = i => limb([n[0] + (i ? -sh : sh), n[1] + (v.f ? 4 : 3)], P.H[i], 25, 24, eb(i));
  const leg = i => limb([h[0] + (i ? -hp : hp), h[1]], P.F[i], v.f ? 35.2 : 36, v.f ? 35.2 : 36, kb(i));
  const arms = [arm(0), arm(1)], legs = [leg(0), leg(1)];
  // Unit vector across the spine, used to bow the torso by c
  const L = Math.hypot(h[0] - n[0], h[1] - n[1]) || 1, nx = (h[1] - n[1]) / L, ny = -(h[0] - n[0]) / L;
  const flip = ny > 0 ? -1 : 1;                          // keep "+c" pointing up for lying and kneeling poses
  const m = [(n[0] + h[0]) / 2 + nx * P.c * 2 * flip, (n[1] + h[1]) / 2 + ny * P.c * 2 * flip];
  const far = 'var(--f2)', near = 'var(--f1)', head = [n[0] + P.o[0], n[1] + P.o[1]];
  let s = '';
  if (v.band) s += v.band === 'hands' ? line([arms[0][2], arms[1][2]], 4, '#d33f22') : line([arms[0][2], v.band], 4, '#d33f22'); // stretchy band
  s += line(legs[1], 11, v.f ? near : far) + line(arms[1], 9, v.f ? near : far);   // far limbs go behind
  s += v.f ? `<path d="M${n[0]-14} ${n[1]+4}L${n[0]+14} ${n[1]+4}L${h[0]+8} ${h[1]}L${h[0]-8} ${h[1]}Z" fill="${near}" stroke="${near}" stroke-width="10" stroke-linejoin="round"/>`
           : `<path d="M${n}Q${m} ${h}" fill="none" stroke="${near}" stroke-width="18" stroke-linecap="round"/>`; // torso
  s += line([n, head], 8, near) + `<circle cx="${head[0]}" cy="${head[1]}" r="12" fill="${near}"/>`;             // neck and head
  s += line(legs[0], 11, near) + line(arms[0], 9, v.f ? near : 'var(--f3)');         // near limbs in front
  // Dumbbells: a short bar with thick ends in one or both hands
  const bell = p => line([[p[0]-9,p[1]],[p[0]+9,p[1]]], 4, 'var(--fb)') + line([[p[0]-9,p[1]-4],[p[0]-9,p[1]+4]], 6, '#d33f22') + line([[p[0]+9,p[1]-4],[p[0]+9,p[1]+4]], 6, '#d33f22');
  if (v.db) s += bell(arms[0][2]) + bell(arms[1][2]);
  if (v.db1) s += bell(arms[0][2]);
  return s;
};
// Fixed scenery: floor, wall, door frame, chair, bench
const scene = e => { const v = e.v || {}, c = 'var(--pr)';
  return (v.panel ? `<rect x="50" y="-20" width="140" height="190" fill="#fff" opacity=".35"/>` : '')
   + line([[8,170],[232,170]], 3, c) + (v.wall ? line([[v.wall+4,-14],[v.wall+4,170]], 6, c) : '') + (v.post ? line([[v.post+4,-14],[v.post+4,170]], 5, c) : '')
   + (v.chair ? line([[78,82],[82,136],[122,136]], 6, c) + line([[84,138],[80,168]], 5, c) + line([[120,138],[122,168]], 5, c) : '')
   + (v.bench ? line([[150,112],[196,112]], 7, c) + line([[156,114],[156,168]], 5, c) + line([[190,114],[190,168]], 5, c) : ''); };
// A figure: live ones animate; still ones show the start pose faintly behind the finish
const fig = (id, live) => { const e = X[id], low = Math.min(e.a.n[1], e.b.n[1]) > 105;   // floor moves get a closer crop
  return `<svg class="fig${low ? ' low' : ''}" viewBox="${e.v?.box || (low ? '4 66 232 112' : '0 -22 240 200')}" role="img" aria-label="${esc(e.name)} demonstration" ${live ? `data-live="${id}"` : ''}>${scene(e)}<g>${live ? body(e, 0) : `<g opacity=".25">${body(e, 0)}</g>${body(e, 1)}`}</g></svg>`; };

/* ----- Muscle diagram -----
   For each muscle: its plain name, then which shapes to colour on the
   front and back of the body drawing. '+hip' is a shape added here. */
const MUSCLE = {chest:['Chest',['chest'],[]], serratus:['Side ribs (serratus)',['obliques'],[]], 'front-delts':['Front shoulders',['deltoids'],[]], 'side-delts':['Side shoulders',['deltoids'],['deltoids']], 'rear-delts':['Rear shoulders',[],['deltoids']], shoulders:['Shoulders',['deltoids'],['deltoids']], 'rotator-cuff':['Rotator cuff',[],['deltoids']],
 lats:['Lats (sides of back)',[],['upper-back']], 'upper-back':['Upper and mid back',[],['upper-back']], traps:['Trapezius',['trapezius'],['trapezius']], 'lower-back':['Lower back',[],['lower-back']], biceps:['Biceps',['biceps'],[]], triceps:['Triceps',['triceps'],['triceps']], forearms:['Forearms',['forearm'],['forearm']],
 abs:['Abs',['abs'],[]], obliques:['Obliques (side abs)',['obliques'],[]], 'hip-flexors':['Hip flexors',['+hip'],[]], glutes:['Glutes',[],['gluteal']], abductors:['Outer hips',[],['gluteal']], adductors:['Inner thighs',['adductors'],['adductors']], quads:['Quads (front thighs)',['quadriceps'],[]], hamstrings:['Hamstrings',[],['hamstring']], calves:['Calves',['calves'],['calves']], shins:['Shins',['tibialis'],[]], neck:['Neck',['neck'],['neck']]};
let BODY = null;                                         // the drawing's outlines, from body.json
const label = m => MUSCLE[m]?.[0] || m;
// Draw both sides of the body: "on" muscles in red, "also" muscles in amber
const bodyMap = (on, also) => { if (!BODY) return '';
  const w = prof()?.body === 'w', view = {m:['0 90 724 1290','724 90 724 1290'], w:['-50 -40 734 1538','756 0 774 1448']}[w ? 'w' : 'm'];
  const side = i => {                                    // i = 0 front, 1 back
    const main = new Set(on.flatMap(m => MUSCLE[m]?.[1 + i] || [])), help = new Set(also.flatMap(m => MUSCLE[m]?.[1 + i] || []));
    const cls = k => main.has(k) ? 'm1' : help.has(k) ? 'm2' : '';                  // main wins if a shape is both
    return `<svg viewBox="${view[i]}" aria-hidden="true">${BODY[(w ? 'w' : 'm') + 'fb'[i]].map(([k, d]) => `<path d="${d}" class="${cls(k)}"/>`).join('')}${i ? '' : [[-1, 296], [1, 424]].map(([d, x]) => `<ellipse cx="${w ? x - 43 : x}" cy="${w ? 690 : 700}" rx="21" ry="50" transform="rotate(${d * -18} ${w ? x - 43 : x} 700)" class="${cls('+hip')}"/>`).join('')}</svg>`; };
  return `<div class="map" role="img" aria-label="Main muscles: ${on.map(label).join(', ')}. Also working: ${also.map(label).join(', ') || 'none'}.">${side(0)}${side(1)}</div><div class="row small soft" style="justify-content:space-around;max-width:360px;margin:auto"><span>Front</span><span>Back</span></div>`; };
const muscleKey = (on, also) => `<ul class="key">${on.length ? `<li><i class="m1"></i><span><b>Main:</b> ${on.map(label).join(', ')}</span></li>` : ''}${also.length ? `<li><i class="m2"></i><span><b>Also working:</b> ${also.map(label).join(', ')}</span></li>` : ''}</ul>`;
// Muscles for a whole session: main anywhere is main; the rest are helpers
const sessionMap = ms => { const on = [...new Set(ms.flatMap(m => X[m.id].on))], also = [...new Set(ms.flatMap(m => X[m.id].also))].filter(m => !on.includes(m)); return bodyMap(on, also) + muscleKey(on, also); };

/* ----- Thumbnails and animations -----
   Each g/N.mp4 holds 8 animations in a grid 2 across and 4 down, and each
   g/tN.jpg holds 144 thumbnails, 12 by 12. Tile number t finds its place. */
const thumb = e => { if (e.th == null) return e.a ? fig(e.id) : `<span class="word">${esc(e.mus)}</span>`;
  const i = e.th % 144;                                  // place within its sheet
  return `<span class="th" style="background-image:url(g/t${Math.floor(e.th / 144)}.jpg);background-position:${(i % 12) / 11 * 100}% ${Math.floor(i / 12) / 11 * 100}%"></span>`; };
const anim = e => { const t = e.g, c = t % 2, w = Math.floor(t % 8 / 2);   // column and row in the grid
  return `<div class="tile"><video data-id="${esc(e.id)}" src="g/${Math.floor(t / 8)}.mp4" style="left:${-c * 100}%;top:${-w * 100}%" autoplay muted loop playsinline aria-label="${esc(e.name)} animation"></video></div>`; };

// Large demonstration: filmed video first, then animation, then the simple figure
let asFig = false;                                       // true once the person prefers the animation
const demo = id => { const e = X[id], alt = e.g != null ? anim(e) : e.a ? fig(id, 1) : '';
  if (!e.vid) return alt || `<p class="small">Written guide only. There’s no free demonstration for this one yet.</p>`;
  const btn = alt && `<button class="txt" data-act="swap">${asFig ? 'Show video' : 'Show animation'}</button>`;
  return (asFig && alt ? alt                             // muted + playsinline are what let phones autoplay it
    : `<video class="clip" data-id="${esc(id)}" src="video/${esc(e.vid)}.mp4" autoplay muted loop playsinline controls preload="auto" aria-label="${esc(e.name)} video"></video>`) + btn; };
// If a clip can't load (no signal, say), fall back to the simple figure or a note
document.addEventListener('error', ev => { const v = ev.target; if (v.tagName !== 'VIDEO') return; const e = X[v.dataset.id];
  (v.closest('.tile') || v).outerHTML = e?.a ? fig(e.id, 1) : '<p class="small">The demonstration couldn’t load. Check your signal and reopen this move.</p>'; }, true);

const still = matchMedia('(prefers-reduced-motion:reduce)').matches;   // respect the phone's motion setting
if (still) new MutationObserver(() => document.querySelectorAll('.tile video[autoplay],.clip[autoplay]').forEach(v => { v.removeAttribute('autoplay'); v.pause(); v.controls = true; })).observe(document.documentElement, {childList:true, subtree:true});
const tick = ms => {
  const p = (ms % 4200) / 4200;                          // position in a 4.2 s cycle
  const raw = p < .35 ? p / .35 : p < .55 ? 1 : p < .9 ? 1 - (p - .55) / .35 : 0; // go, hold, return, rest
  const t = raw * raw * (3 - 2 * raw);                   // smooth the start and stop
  document.querySelectorAll('svg[data-live]').forEach(s => { s.lastElementChild.innerHTML = body(X[s.dataset.live], t); });
  requestAnimationFrame(tick);
};

/* =====================================================================
   SECTION 3 - SMALL HELPERS (dates, safe text, page lookups)
   ===================================================================== */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); // typed text can never become code
const dayOf = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; // local date
const toDate = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const shift = (k, n) => { const d = toDate(k); d.setDate(d.getDate() + n); return dayOf(d); };        // move n days
const monday = k => shift(k, -((toDate(k).getDay() + 6) % 7));                                        // first day of that week
const nice = k => k === dayOf() ? 'Today' : k === shift(dayOf(), -1) ? 'Yesterday' : toDate(k).toLocaleDateString(undefined, {weekday:'short', month:'short', day:'numeric'});
const newId = k => k + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);              // unique record id

/* =====================================================================
   SECTION 4 - SAVING
   Everything is kept in this browser's own storage on this device. "items"
   maps a record's id to the record. Section 9 copies them to Google Sheets.
   ===================================================================== */
let items = {}, ready = false;
const KEY = 'keeferforge-v1';
try { items = JSON.parse(localStorage.getItem(KEY))?.items || {}; } catch {}         // what was saved last time
const note = t => { $('#note').textContent = t; };
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({items})); note(''); return true; } catch { note('This couldn’t be saved. Your browser’s storage may be full or blocked, so download a backup from Account.'); return false; } };
// Save (or, with null, delete) one record
const put = (id, val) => { const old = items[id]; if (val) items[id] = val; else delete items[id]; keep(); changed(id, val, old); };
const connect = async () => { ready = true; render();
  try { await navigator.storage?.persist?.(); } catch {} };                          // ask the browser not to clear our data
// If the app is open in two tabs, pick up what the other one saved
addEventListener('storage', e => { if (e.key !== KEY || !e.newValue) return; try { items = JSON.parse(e.newValue).items || {}; } catch { return; } if (!W && !draft) render(); });

/* ----- Backup files -----
   Checks every record before accepting it: known kinds, safe ids, a real
   date, and numbers where numbers belong. Anything else is left out. */
const KIND = ['p','w','f','h','c','t','q','b','m'];
const clean = data => { const out = {}, n = v => v === '' || v == null ? v : Number.isFinite(+v) ? +v : '';
  for (const [id, v] of Object.entries(data && typeof data === 'object' ? data : {})) {
    if (!/^[\w-]{1,90}$/.test(id) || !v || typeof v !== 'object' || !KIND.includes(v.k) || (v.day && !/^\d{4}-\d\d-\d\d$/.test(v.day)) || (v.who && !/^[\w-]{1,60}$/.test(v.who))) continue;
    const x = {...v};
    for (const k of ['at','mins','before','after','cal','pro','carb','fat','fib','sat','na','q','i','n','days','lvl']) if (k in x) x[k] = n(x[k]);
    if (x.k === 'b' && !/^\d{8,14}$/.test(x.code)) continue;                       // a saved product needs its barcode
    // Saved meals and recipes: a name, at least one food, and sensible numbers
    if (x.k === 'm') { const pos = v => +v > 0 && Number.isFinite(+v) ? +v : 1, str = (v, l) => String(v ?? '').slice(0, l);
      x.items = (Array.isArray(x.items) ? x.items : []).filter(t => t && typeof t === 'object' && t.name).slice(0, 80).map(t => ({name:str(t.name, 120), q:pos(t.q), u:str(t.u, 80), ...(t.f && /^[\w.-]{1,100}$/.test(t.f) ? {f:String(t.f), i:+t.i || 0} : {}), ...Object.fromEntries(NUT.map(([k]) => [k, n(t[k]) ?? '']))}));
      if (!x.name || !x.items.length) continue; Object.assign(x, {name:str(x.name, 80), meal:str(x.meal, 40), type:x.type === 'recipe' ? 'recipe' : 'meal', servings:pos(x.servings), grams:+x.grams > 0 ? +x.grams : ''}); }
    if (x.k === 'w') { x.moves = (x.moves || []).filter(m => /^[\w-]+$/.test(m)); x.sets = (x.sets || []).map(t => ({id:String(t.id), w:n(t.w), r:n(t.r)})); x.unit = x.unit === 'kg' ? 'kg' : 'lb'; }
    if (x.k === 'c') x.moves = (x.moves || []).filter(m => /^[\w-]+$/.test(m.id)).map(m => ({...m, sets:n(m.sets) || 1, side:n(m.side), ...(m.s ? {s:n(m.s)} : {r:n(m.r) || 10})}));
    if (x.k === 'p') Object.assign(x, {areas:(x.areas || []).filter(a => AREAS[a]), eq:(x.eq || []).filter(q => EQUIP[q]), skip:(x.skip || []).filter(m => /^[\w-]+$/.test(m)), focus:FOCUS[x.focus] ? x.focus : 'strength', lvl:[1, 2, 3].includes(x.lvl) ? x.lvl : 1, text:String(x.text || '')});
    out[id] = x; }
  return out; };
const restore = text => { let got; try { got = clean(JSON.parse(text)); } catch { return 'That doesn’t look like a KeeferForge backup.'; }
  const n = Object.keys(got).length; if (!n) return 'No records found in that backup.';
  items = {...items, ...got}; for (const id in got) changed(id, got[id]); return keep() ? `Restored ${n} ${n === 1 ? 'record' : 'records'}.` : 'Your browser wouldn’t save the backup.'; };

/* Several people can share one device. "who" is the active person ('' is the
   first one); their records carry who, and their profile has its own id. */
let who = '';
try { who = localStorage.getItem('keeferforge-who') || ''; } catch {}
const mine = id => who ? id + '-' + who : id;            // id for one-per-person records
const people = () => Object.entries(items).filter(([, v]) => v.k === 'q').map(([id, v]) => ({id, ...v})).sort((a, b) => a.at - b.at);
const nameOf = id => id ? items[id]?.name || 'Someone' : items.profile?.name || 'Me';
const save = (id, val) => put(id, who ? {...val, who} : val);
// Read helpers: every record of one kind for the active person, newest first
const all = k => Object.entries(items).filter(([, v]) => v.k === k && (v.who || '') === who).map(([id, v]) => ({id, ...v})).sort((a, b) => b.at - a.at);

/* =====================================================================
   SECTION 5 - UNDERSTANDING THE DOCTOR'S NOTE AND BUILDING SESSIONS
   Plain keyword rules, so it is free, private and predictable.
   ===================================================================== */
const AREAS = {posture:'Posture', neck:'Neck', upper:'Upper back', low:'Lower back', hips:'Hips', knee:'Knee', shoulder:'Shoulder', wrist:'Wrist'};
const WORDS = {posture:/postur|slouch|hunch|rounded|kypho|tech neck|sitting/i, neck:/neck|cervical|forward head/i, upper:/upper back|mid.?back|thoracic|between.*shoulder/i, low:/low(er)?.?back|lumbar|sciatic|(?<!upper |upper-|mid |mid-)\bback\b/i, hips:/\bhips?\b|glute/i, knee:/knee/i, shoulder:/shoulder (pain|injur|hurt|impinge)|rotator/i, wrist:/wrist|carpal/i};
const readNote = t => Object.keys(WORDS).filter(k => WORDS[k].test(t));
// Which body regions each concern should train
const HELPS = {posture:['neck','upper','chest','core'], neck:['neck','upper'], upper:['upper','chest'], low:['low','core','hips'], hips:['hips'], knee:['hips'], shoulder:['upper'], wrist:[]};
const FOCUS = {posture:'Posture and back', strength:'Full-body strength', cardio:'Heart and energy', flex:'Flexibility'};
const FLAGS = ['Chest pain, fainting or unusual breathlessness','Numbness around your genitals, buttocks or inner thighs','New trouble controlling or starting to pee or poop','Weakness, numbness or tingling in both legs','Back pain after a serious fall or accident','Fever, feeling very unwell, or unexplained weight loss','Sudden severe pain, or pain that is quickly getting worse'];
const blank = {k:'p', text:'', areas:[], focus:'strength', mins:20, days:4, lvl:1, eq:[], skip:[], unit:'lb', body:'m'};
const prof = () => items[mine('profile')];
const EQUIP = {bands:'Resistance bands', dumbbells:'Dumbbells', bench:'Bench', kettlebell:'Kettlebell', barbell:'Barbell and plates', pullup:'Pull-up or dip bar', cable:'Cable machine', machine:'Weight machines', cardio:'Cardio machines', ball:'Exercise or medicine ball', roller:'Foam roller', straps:'Rings or suspension straps', other:'Other gear', tonal:'Tonal'};
const GYM = Object.keys(EQUIP).filter(k => k !== 'tonal');                // what "Full gym" ticks

/* ----- Tonal -----
   Works out how a move is done on Tonal, or '' if it isn't a fit:
     'cable'   = an ordinary cable move
     'bar'     = a barbell move done with the Smart Bar
     'handles' = a dumbbell move done with the Smart Handles
   Bar and handle moves are listed by name, because jumping, throwing and
   Olympic lifts are not suitable on cables. */
const TBAR = new Set('back-squat front-squat bench-press close-grip-bench-press wide-grip-bench-press reverse-grip-bench-press floor-press bent-over-row reverse-grip-bent-over-row curl close-grip-curl reverse-curl deadlift romanian-deadlift stiff-leg-deadlift sumo-deadlift glute-bridge hip-thrust overhead-press upright-row lying-triceps-extension split-squat'.split(' ').map(x => 'o-barbell-' + x));
const THAND = new Set('goblet-squat curl alternating-curl hammer-curl single-arm-curl single-arm-hammer-curl shoulder-press alternating-shoulder-press single-arm-shoulder-press neutral-grip-shoulder-press bench-press neutral-grip-bench-press single-arm-bench-press fly floor-press bent-over-row reverse-grip-bent-over-row rear-delt-row reverse-fly lateral-raise single-arm-lateral-raise front-raise triceps-kickback overhead-triceps-extension stiff-leg-deadlift deadlift sumo-squat split-squat bulgarian-split-squat reverse-lunge pullover upright-row'.split(' ').map(x => 'o-dumbbell-' + x).concat('hinge', 'row', 'press'));
const adjustable = e => (e.need || []).includes('adjustable-bench') || /incline|decline/i.test(e.name);   // needs a bench that tilts
const tonal = e => TBAR.has(e.id) ? 'bar' : THAND.has(e.id) ? 'handles'
  : e.eq.includes('cable') && e.eq.every(q => q === 'cable' || q === 'bench') && !adjustable(e) && !/preacher|ball|nordic|bosu/i.test(e.id + e.name) ? 'cable' : '';
const THOW = {cable:'a cable move', bar:'with the Smart Bar in place of the barbell', handles:'with the Smart Handles in place of dumbbells'};
const onlyTonal = p => p.only === 'tonal' && p.eq.includes('tonal');      // "Tonal only" is switched on
// Does this person have what the move needs?
const hasFor = (e, p) => { const flat = p.gear?.bench?.kind === 'flat' && adjustable(e);
  const viaTonal = p.eq.includes('tonal') && tonal(e) && (!e.eq.includes('bench') || p.eq.includes('bench'));
  if (onlyTonal(p)) return !!viaTonal || !e.eq.length;                     // Tonal plus floor and warm-up moves
  return viaTonal || (!flat && e.eq.every(q => p.eq.includes(q))); };

/* ----- The weights someone owns -----
   p.gear holds, for each kind: min, max and step, or list (exact weights). */
// Which equipment supplies the weight for a move
const loadKind = (e, p) => tonal(e) && (onlyTonal(p) || (p.eq.includes('tonal') && !e.eq.every(q => p.eq.includes(q)))) ? 'tonal' : e.eq.find(q => LOADS.includes(q));
const parseList = t => [...new Set(String(t || '').split(/[^\d.]+/).map(Number).filter(n => n > 0))].sort((a, b) => a - b);   // "5, 10, 15" to numbers
// Every weight available for a move, lightest first; null when no limit was given
const weights = (e, p) => { const k = loadKind(e, p), g = p.gear?.[k] || {}, kg = p.unit === 'kg';
  let min = +g.min || 0, max = +g.max || 0, step = +g.step || (kg ? 2.5 : 5);
  if (k === 'tonal') { const one = tonal(e) === 'handles' || /single.arm|one.arm/i.test(e.name), lb = (g.model === '2' ? 125 : 100) * (one ? 1 : 2); min = kg ? 2.5 : 5; max = kg ? Math.floor(lb / 2.2046) : lb; step = kg ? .5 : 1; }   // limit is per arm, doubled for two
  const list = k === 'tonal' ? [] : parseList(g.list); if (list.length) return list;
  if (!max) return null;
  const out = []; for (let i = 0, w = min || step; w <= max + .001 && i < 600; i++, w = (min || step) + step * (i)) out.push(Math.round(w * 100) / 100);
  if (out.at(-1) < max) out.push(max);                   // the top weight counts even if the steps skip it
  return out; };
// The next weight up (d = 1) or down (d = -1) from w
const nextWeight = (w, d, e, p) => { const all = weights(e, p), step = +p.gear?.[loadKind(e, p)]?.step || (p.unit === 'kg' ? 2.5 : 5);
  if (!all) return Math.max(0, (+w || 0) + d * step);
  return d > 0 ? all.find(x => x > (+w || 0)) ?? all.at(-1) : [...all].reverse().find(x => x < (+w || Infinity)) ?? all[0]; };
// The closest weight that is owned and no heavier than w
const fit = (w, e, p) => { const all = weights(e, p); return !all || w === '' || w == null ? w : [...all].reverse().find(x => x <= +w) ?? all[0]; };

// Sore areas of this person's that a move can aggravate
const clash = (e, p) => (e.not || []).filter(a => p.areas.includes(a));
// Is this move suitable for this person's automatic plans?
const okFor = (e, p, easy) => !clash(e, p).length && e.lvl <= (easy ? 1 : p.lvl) && hasFor(e, p) && !p.skip.includes(e.id);
// Rest after a set: longer after weights
const restOf = id => X[id].load ? 60 : 15;
// Seconds one move takes, counting both sides and a rest after each set
const secs = m => m.sets * ((m.s || m.r * 4) * (m.side ? 2 : 1) + restOf(m.id));
const known = ms => ms.filter(m => X[m.id]);             // drop moves this copy of the library lacks

// Did pain climb by 2 or more in the last session / last two sessions?
const rises = () => all('w').filter(w => w.after != null).slice(0, 2).map(w => w.after - w.before >= 2);

/* Posture sessions at Moderate and Advanced: weighted moves for each job, best
   choices first. Good posture needs a strong upper back, hips and trunk, so
   these lean on rows and pulls, with squats, hinges, presses and carries. */
const PSTR = {pull:['o-dumbbell-incline-row','o-cable-seated-row','row','o-lat-pulldown','o-machine-seated-row','o-neutral-grip-lat-pulldown','o-cable-standing-row','o-dumbbell-lying-rear-delt-row','o-cable-straight-arm-pulldown','o-kettlebell-single-arm-row','bandrow','o-band-seated-row','o-inverted-row','cobra'],
 rear:['o-dumbbell-incline-reverse-fly','o-cable-face-pull','o-reverse-pec-deck-fly','v-cable-external-rotation','o-dumbbell-scaption-raise','v-bench-supported-dumbbell-external-rotation','o-dumbbell-lateral-raise','apart','o-band-external-rotation','squeeze'],
 squat:['o-dumbbell-goblet-squat','o-kettlebell-goblet-squat','o-dumbbell-split-squat','o-dumbbell-reverse-lunge','o-barbell-back-squat','o-band-squat','squat','sit'],
 hinge:['hinge','o-dumbbell-glute-bridge','o-barbell-romanian-deadlift','o-kettlebell-deadlift','o-cable-pull-through','o-dumbbell-hip-thrust','bridge'],
 push:['o-dumbbell-bench-press','o-cable-standing-chest-press','o-dumbbell-floor-press','o-machine-chest-press','o-barbell-bench-press','push','wallpush'],
 core:['o-cable-pallof-press','o-dumbbell-suitcase-carry','plank','o-kettlebell-farmers-walk','o-band-pallof-press','bug','o-dumbbell-farmers-walk','bird']};
// Hand corrections to the sore-area checks: a braced row and a floor bridge are
// easy on the lower back; an unsupported kettlebell row is not
const RECHECK = {row:[], 'o-dumbbell-glute-bridge':[], 'o-kettlebell-single-arm-row':['low']};
const hasLoad = p => p.eq.some(q => LOADS.includes(q) || q === 'tonal');   // owns something with weight

// Build session number n for profile p
const build = (p, n) => {
  const easy = !!rises()[0];                             // last session hurt: go gentler
  const step = Math.min(3, Math.floor(all('w').filter(w => w.moves?.length).length / 6)); // progress every 6 sessions, up to 3 times
  const want = new Set(p.areas.flatMap(a => HELPS[a]));  // regions to favour
  if (p.focus === 'posture') HELPS.posture.forEach(r => want.add(r));
  const score = e => e.reg.filter(r => want.has(r)).length;
  // Automatic plans use moves checked against sore areas. With no sore areas, and past
  // the gentle level, they also draw on the standard moves in the big library.
  const pickable = Object.values(X).filter(e => !e.written && (e.scr || (e.base && !p.areas.some(a => a !== 'posture') && p.lvl > 1)) && (p.focus !== 'posture' || e.pt) && okFor(e, p, easy));
  // Rank a type of move by fit; the best two stay put and the others rotate each session
  const pool = types => { const l = pickable.filter(e => types.includes(e.type) && (p.focus !== 'posture' || score(e))).sort((a, b) => (onlyTonal(p) ? !!tonal(b) - !!tonal(a) : 0) || score(b) - score(a));
    const top = l.slice(0, 2), rest = l.slice(2), k = rest.length ? (n * 2) % rest.length : 0; return [...top, ...rest.slice(k), ...rest.slice(0, k)]; };
  // Once someone does every rep with their heaviest weight, ask for more reps instead (up to 20)
  const topped = e => { const h = e.load && lifts(e.id)[0], all = h && weights(e, p); if (!all) return 0; const low = Math.min(...h.sets.map(x => +x.r || 0)); return h.sets.every(x => +x.w >= all.at(-1)) && low >= e.dose.r ? Math.min(20, low + 2) : 0; };
  // Set the amount: progress adds a little, an easy day takes some off
  const dose = (e, sets) => ({id:e.id, sets, side:e.dose.side || 0, ...(e.dose.s ? {s:Math.round((e.dose.s + (e.type === 'sta' ? 0 : step * 5)) * (easy ? .7 : 1))} 
    : {r:Math.round(Math.max(topped(e), e.dose.r + (e.load ? 0 : step * 2)) * (easy ? .6 : 1))})});
  // Balanced list for strength: one move per slot, legs to calves. Workouts A and B
  // alternate, and the choice refreshes every 8 sessions so progress is easy to follow.
  const balanced = () => { const got = new Set(), turn = (n % 2) + 2 * Math.floor(n / 8);
    const slots = ['squat','push','pull','hinge','shoulders','core','arms','calves']; if (want.has('upper')) slots.unshift('pull');   // extra pulling helps rounded shoulders
    return slots.flatMap(s => { const l = pickable.filter(e => e.slot === s && e.type === 'str' && !got.has(e.id)).sort((a, b) => b.load - a.load || (b.scr || 0) - (a.scr || 0) || b.comp - a.comp || a.name.localeCompare(b.name));
      const near = l.slice(0, 8), e = near[turn % (near.length || 1)]; if (e) got.add(e.id); return e || []; }); };
  // Weighted posture session: a slot at a time, choosing weights over bands over bodyweight.
  // Sessions A and B alternate and refresh every 8, so there is time to progress.
  const strong = p.focus === 'posture' && p.lvl > 1 && !easy;
  const upright = () => { const got = new Set(), turn = (n % 2) + 2 * Math.floor(n / 8);
    return ['pull','squat','rear','hinge','push','core','pull','rear','squat'].flatMap(k => { const l = PSTR[k].map(i => X[i]).filter(e => e && !got.has(e.id) && okFor(e, p));
      const best = k === 'core' ? l : [l.filter(e => e.load || (onlyTonal(p) && tonal(e))), l.filter(e => e.eq.includes('bands')), l].find(x => x.length) || [];
      const near = best.slice(0, 4), e = near[turn % (near.length || 1)]; if (e) got.add(e.id); return e || []; }); };
  const long = strong ? (p.mins >= 45 ? 2 : 1) : p.mins >= 15 ? 2 : 1;                     // longer sessions warm up and stretch more
  const start = pool(p.focus === 'cardio' ? ['car'] : ['mob']).slice(0, long).map(e => dose(e, 1));
  if (strong) { const wake = [['chin','angel','squeeze'][n % 3], 'chin'].map(i => X[i]).find(e => okFor(e, p)); if (wake) start.push(dose(wake, 1)); }   // one light move to switch the posture muscles on
  const end = pool(['sta']).slice(0, long).map(e => dose(e, 1));
  const used = new Set([...start, ...end].map(m => m.id)), mid = [];
  let left = p.mins * (easy ? 40 : 60) - [...start, ...end].reduce((t, m) => t + secs(m), 0);   // seconds still to fill
  const q = {posture:() => strong ? upright() : pool(['str']), strength:balanced, cardio:() => [...pool(['car']).slice(0, 4), ...balanced()], flex:() => pool(['mob','sta'])}[p.focus]().filter(e => !used.has(e.id));
  for (const e of q) { const m = dose(e, p.focus === 'flex' ? 1 : (e.load && p.mins > 20) || (strong && p.lvl > 2) ? 3 : 2); if (secs(m) <= left + 30) { mid.push(m); left -= secs(m); } }
  for (const m of mid) if (!easy && m.sets < 4 && left >= secs(m) / m.sets) { left -= secs(m) / m.sets; m.sets++; }             // spare time: one more set
  return [...start, ...mid, ...end];
};
// Ready-made short sessions that need no setup
const QUICK = {'Desk break':['chin','squeeze','traps','thor'], 'Ease a stiff lower back':['tilt','knee','cat','child'], 'Wake up and move':['march','cat','sit','door']};
const quick = ids => { const p = prof() || blank; return ids.filter(i => X[i] && !clash(X[i], p).length).map(i => ({id:i, sets:1, side:X[i].dose.side || 0, ...(X[i].dose.s ? {s:X[i].dose.s} : {r:X[i].dose.r})})); };
// Longer ready-made workouts; each can be started or copied and changed
const TONAL = {'Tonal full body':['o-barbell-deadlift','o-cable-standing-chest-press','o-lat-pulldown','o-dumbbell-goblet-squat','o-cable-lateral-raise','o-cable-pallof-press'], 'Tonal upper body':['o-cable-standing-chest-press','o-cable-seated-row','o-cable-shoulder-press','o-lat-pulldown','o-cable-curl','o-cable-rope-triceps-pushdown'], 'Tonal lower body':['o-dumbbell-goblet-squat','o-barbell-romanian-deadlift','o-dumbbell-split-squat','o-cable-pull-through','o-cable-standing-calf-raise'], 'Tonal posture and back':['o-cable-face-pull','o-cable-seated-row','o-cable-straight-arm-pulldown','o-cable-pallof-press','chin','bird']};
const STARTERS = {'No-equipment strength':['squat','push','lunge','bridge','plank','o-side-plank-dip'], 'Dumbbell full body':['o-dumbbell-goblet-squat','o-dumbbell-bench-press','row','hinge','o-dumbbell-lateral-raise','bug'], 'Gym push day':['o-barbell-bench-press','o-dumbbell-incline-bench-press','o-dumbbell-seated-shoulder-press','o-cable-lateral-raise','v-cable-tricep-extension-with-v-bar'], 'Gym pull day':['o-lat-pulldown','o-cable-seated-row','o-dumbbell-incline-row','o-cable-face-pull','v-standing-hammer-curl'], 'Gym leg day':['o-barbell-back-squat','o-leg-press','hinge','o-seated-leg-curl','o-machine-standing-calf-raise'], 'Mobility reset':['cat','o-quadruped-thoracic-rotation','v-90-90-hip-crossover','v-fire-hydrant-circles','hipflex','o-thoracic-open-book']};
const fresh = (id, sets) => ({id, sets, side:X[id].dose.side || 0, ...(X[id].dose.s ? {s:X[id].dose.s} : {r:X[id].dose.r})});   // a move at its starting amount
// Ready-made workouts to offer: Tonal ones if they have it, and only those when Tonal only is on
const offered = p => ({...(p.eq.includes('tonal') ? TONAL : {}), ...(onlyTonal(p) ? {} : STARTERS)});
const preset = k => TONAL[k] || STARTERS[k];
const starter = ids => ids.filter(i => X[i] && !clash(X[i], prof()).length).map(i => fresh(i, X[i].type === 'str' ? 3 : 1));
// Weight history for one move: newest session first, each with its sets
const lifts = id => all('w').flatMap(w => { const sets = (w.sets || []).filter(s => s.id === id); return sets.length ? [{day:w.day, unit:w.unit, sets}] : []; });
/* ----- Weight records -----
   A record is the heaviest weight lifted for at least one rep. It needs an earlier
   session to beat, so a first try sets the mark instead. Machines that help lift you are
   left out, because there a heavier setting is easier. */
const inUnit = (w, from, to) => (from || 'lb') === to ? +w : to === 'kg' ? w / 2.2046 : w * 2.2046;
const heaviest = (id, unit) => Math.max(0, ...lifts(id).flatMap(h => h.sets.map(x => +x.w > 0 && +x.r > 0 ? inUnit(x.w, h.unit, unit) : 0)));
// Records in the workout under way: one per move, as {id, w, was, i}, where i is the step that set it
const records = () => { const unit = prof()?.unit || 'lb', out = {};
  for (const x of W?.sets || []) { if (!(+x.w > 0 && +x.r > 0) || /assist/i.test(X[x.id].name)) continue;
    const was = heaviest(x.id, unit), top = out[x.id]?.w || was; if (was && +x.w > top + .05) out[x.id] = {id:x.id, w:+x.w, was, i:x.i}; }        // .05 forgives rounding between lb and kg
  return Object.values(out); };
const recordSay = x => { const u = prof()?.unit || 'lb'; return `${x.w} ${u}, up from ${Math.round(x.was * 10) / 10} ${u}`; };
const setText = (h) => h.sets.map(s => `${s.w ? s.w + ' ' + (h.unit || 'lb') + ' × ' : ''}${s.r}`).join(', ');
const minutes = ms => Math.max(1, Math.round(ms.reduce((t, m) => t + secs(m), 0) / 60));
const amount = m => `${m.sets > 1 ? m.sets + ' × ' : ''}${m.s ? m.s + ' seconds' : m.r + ' reps'}${m.side ? ' each side' : ''}`;
const video = e => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(e.name.replace('’', '') + ' exercise how to proper form');

/* =====================================================================
   SECTION 6 - SCREENS
   Each function returns the HTML for one tab. Buttons carry data-act,
   which Section 8 looks up to decide what to do.
   ===================================================================== */
let tab = 'Today', draft = null, open = null, foodDay = dayOf(), edit = null, W = null;
let fq = '', food1 = null, own = false, nd = null;         // food search text, food being added, typing it in, suggested amounts being edited
let cw = null, pick = false, lim = 30;                   // workout being built, choosing moves for it, rows shown
let find = {q:'', mus:'', eq:'', kind:''};               // library search
const TABS = ['Today','Plan','Moves','Food','Progress'];
const moveRow = m => `<li><button class="mini" data-act="open" data-v="${m.id}" aria-label="Show ${esc(X[m.id].name)}">${thumb(X[m.id])}</button><div class="grow"><h3>${esc(X[m.id].name)}</h3><span class="soft">${amount(m)}${loadKind(X[m.id], prof() || blank) === 'tonal' ? {cable:', Tonal', bar:', Tonal Smart Bar', handles:', Tonal Smart Handles'}[tonal(X[m.id])] : ''}</span></div></li>`;
const chip = (act, v, label, on) => `<button type="button" data-act="${act}" data-v="${esc(v)}" aria-pressed="${!!on}">${esc(label)}</button>`;
const weekDone = () => all('w').filter(w => w.day >= monday(dayOf())).length;
const nextNo = () => all('w').filter(w => w.plan).length; // how many planned sessions are finished

/* One collapsible section: its heading always shows the current choice.
   draft.openS lists the keys of the sections that are open. */
let accOpen = [], mf = null;                             // sections open on the account screen; edited copy of body details
const isOpen = k => (draft ? draft.openS || [] : accOpen).includes(k);
const sec = (k, title, sum, body, cls = '') => `<div class="sec ${cls}"><button type="button" class="sechead" id="sec-${k}" data-act="sec" data-v="${k}" aria-expanded="${isOpen(k)}"><span class="grow"><b>${title}</b><span class="soft" id="sum-${k}">${sum}</span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></button>${isOpen(k) ? `<div class="secbody">${body()}</div>` : ''}</div>`;
// Short range of the weights entered for one kind, such as "5 to 25 lb, 9 weights"
const rangeOf = (d, k) => { const l = weights({id:'', name:'', eq:[k]}, {...d, eq:[k], only:''}); return l ? `${l[0]} to ${l.at(-1)} ${d.unit === 'kg' ? 'kg' : 'lb'}, ${l.length} ${l.length === 1 ? 'weight' : 'weights'}` : 'No limit set'; };
const gearSum = d => d.eq.length ? d.eq.map(k => EQUIP[k] + (LOADS.includes(k) && weights({id:'', name:'', eq:[k]}, {...d, eq:[k], only:''}) ? ` (${rangeOf(d, k).split(',')[0]})` : '')).join(', ') : 'None added yet';
const whySum = d => d.areas.length ? 'Planning around: ' + d.areas.map(a => AREAS[a].toLowerCase()).join(', ') : 'Nothing noted';
const LEVELS = {1:['Gentle','Mostly bodyweight, light and easy on joints'], 2:['Moderate','Uses your weights, 2 to 3 sets'], 3:['Advanced','Uses your weights, 3 or more sets, harder moves']};
const gearBody = d => `<div class="chips">${chip('gym', '', 'Full gym', GYM.every(k => d.eq.includes(k)))}${Object.entries(EQUIP).map(([k, l]) => chip('eq', k, l, d.eq.includes(k))).join('')}</div><p class="soft">Tick what you have. Tap an item below to set its exact weights.</p>${gearForm(d)}
 <h3>Weights in</h3><div class="chips">${chip('unit', 'lb', 'Pounds', d.unit !== 'kg')}${chip('unit', 'kg', 'Kilograms', d.unit === 'kg')}</div>`;
const setup = () => { const d = draft, own = who || people().length ? ' for ' + esc(nameOf(who)) : '';
 if (d.view === 'gear') return `<section class="hero"><h1>My equipment${own}</h1><p>Your plans and suggested weights use this list.</p></section><div class="pad" style="padding-top:12px">${gearBody(d)}<button class="go" data-act="saveplan">Save equipment</button><button class="txt" data-act="cancel">Cancel</button></div>`;
 // Which sections this view shows; first-time setup shows them all
 const views = {plan:['goal','lvl','time','skip'], why:['why','safe']}, on = k => !d.view || views[d.view].includes(k), part = (k, ...a) => on(k) ? sec(k, ...a) : '';
 return `<section class="hero"><h1>${d.view === 'why' ? 'Pain and doctor’s advice' : prof() ? 'Adjust plan' : 'Set up a plan'}${own}</h1><p>${prof() ? '' : 'KeeferForge builds workouts around your goals and equipment, and tracks your exercise and food. '}Tap a section to open or close it.</p></section><div class="pad">
 ${GOOGLE.client && !d.view && !prof() && !who && !trip ? `<div style="padding-top:14px">${sec('a-google', 'Save to Google', linked() || signedIn() ? gSum() : 'Used KeeferForge before? Sign in to get your plan back', gBox)}</div>` : ''}
 ${d.view ? '' : `<button class="txt" style="margin:8px 0 0 -8px" data-act="secall">${SECS.every(isOpen) ? 'Close all' : 'Open all'}</button>`}
 ${part('why', 'Pain or doctor’s advice', whySum(d), () => `<label for="say">What’s bothering you? (optional)</label><textarea id="say" data-in="say" placeholder="My doctor says my posture is what’s bothering my back">${esc(d.text)}</textarea>${d.text ? '' : '<button class="txt" data-act="example">Use that example</button>'}<h3>I’ll plan around</h3><p class="soft">Picked from your words. Tap to change.</p><div class="chips" id="areas">${areaChips()}</div>`)}
 ${part('goal', 'Main goal', FOCUS[d.focus], () => `<div class="chips" id="goals">${goalChips()}</div>`)}
 ${part('lvl', 'Level', `${LEVELS[d.lvl][0]}: ${LEVELS[d.lvl][1].toLowerCase()}`, () => `<div class="chips">${Object.entries(LEVELS).map(([k, l]) => chip('lvl', k, l[0], d.lvl === +k)).join('')}</div>`)}
 ${part('gear', 'My equipment', esc(gearSum(d)), () => gearBody(d))}
 ${part('time', 'Time and days', `${d.mins} minutes, ${d.days} days a week`, () => `<h3 style="margin-top:0">Time per session</h3><div class="chips">${[10,15,20,30,45,60].map(n => chip('mins', n, n + ' min', d.mins === n)).join('')}</div><h3>Days a week</h3><div class="chips">${[2,3,4,5,6].map(n => chip('days', n, n, d.days === n)).join('')}</div>`)}
 ${part('look', 'Body diagram', d.body === 'w' ? 'Female' : 'Male', () => `<div class="chips">${chip('body', 'm', 'Male', d.body !== 'w')}${chip('body', 'w', 'Female', d.body === 'w')}</div>`)}
 ${d.skip.length ? part('skip', 'Moves you’ve hidden', `${d.skip.length} hidden`, () => `<div class="chips">${d.skip.map(i => chip('unhide', i, 'Bring back ' + (X[i]?.name || 'a move').toLowerCase())).join('')}</div>`) : ''}
 ${part('safe', 'Safety check', safeSum(d), () => `<p>Tick any that apply to you now.</p>${FLAGS.map((f, i) => `<label class="check"><input type="checkbox" id="flag${i}" data-in="flag" ${d.flags?.includes(i) ? 'checked' : ''}>${f}</label>`).join('')}`)}
 <div id="flagbox">${flagBox()}</div><button class="go" style="margin-top:20px" id="makeplan" data-act="saveplan" ${d.flags?.length ? 'disabled' : ''}>${prof() ? 'Save changes' : 'Build my plan'}</button><p class="small soft" style="margin-top:20px"><a href="privacy.html">Privacy policy</a> &nbsp; <a href="terms.html">Terms of service</a></p>
 ${prof() || who ? '<button class="txt" data-act="cancel">Cancel</button>' : ''}<p class="soft small">This is general exercise guidance, not a diagnosis or a replacement for physical therapy. If your doctor gave you limits or specific exercises, follow those first.</p></div>`; };
const SECS = ['why','goal','lvl','gear','time','look','safe'];                // sections "Open all" affects
const safeSum = d => d.flags?.length ? `${d.flags.length} ticked. Get checked first.` : 'Tick anything that applies to you';
// Boxes for the exact weights of each ticked item
const gearForm = d => { const u = d.unit === 'kg' ? 'kg' : 'lb', steps = u === 'kg' ? [1, 2, 2.5, 4, 5, 10] : [1, 2.5, 5, 10, 15, 20];
  const names = {dumbbells:['Dumbbells','weight of one dumbbell','Lightest','Heaviest'], kettlebell:['Kettlebells','weight of one','Lightest','Heaviest'], barbell:['Barbell','total weight, bar included','Empty bar','Most you can load'], cable:['Cable machine','','Lightest','Heaviest'], machine:['Weight machines','','Lightest','Heaviest']};
  const one = k => { const [n, sub, lo, hi] = names[k], g = d.gear?.[k] || {}, at = +g.step || (u === 'kg' ? 2.5 : 5);
    const box = (f, l, ph) => `<div><label for="g-${k}-${f}">${l} (${u})</label><input id="g-${k}-${f}" type="number" inputmode="decimal" min="0" max="2000" step="any" enterkeyhint="done" data-in="gear" data-i="${k}" data-f="${f}" value="${esc(g[f])}" placeholder="${ph}"></div>`;
    return sec('g-' + k, n, rangeOf(d, k), () => `${sub ? `<p class="soft small" style="margin-top:0">Enter the ${sub}.</p>` : ''}<div class="two">${box('min', lo, k === 'barbell' ? (u === 'kg' ? 20 : 45) : 5)}${box('max', hi, k === 'dumbbells' ? 25 : k === 'kettlebell' ? 35 : 150)}</div>
    <label for="g-${k}-step">Goes up by</label><select id="g-${k}-step" data-in="gear" data-i="${k}" data-f="step">${[...new Set([...steps, at])].sort((a, b) => a - b).map(x => `<option value="${x}" ${x === at ? 'selected' : ''}>${x} ${u}</option>`).join('')}</select>
    <label for="g-${k}-list" style="margin-top:10px">Or list the exact weights</label><input id="g-${k}-list" enterkeyhint="done" data-in="gear" data-i="${k}" data-f="list" maxlength="300" value="${esc(g.list)}" placeholder="5, 8, 12, 20, 25" autocomplete="off"><p class="small soft" style="margin-bottom:0" id="g-${k}-say">${gearSay(d, k)}</p>`, 'gear'); };
  return LOADS.filter(k => d.eq.includes(k)).map(one).join('')
    + (d.eq.includes('bench') ? sec('g-bench', 'Bench', d.gear?.bench?.kind === 'flat' ? 'Flat only' : 'Adjustable', () => `<div class="chips" style="margin:0">${chip('benchkind', 'flat', 'Flat only', d.gear?.bench?.kind === 'flat')}${chip('benchkind', '', 'Adjustable', d.gear?.bench?.kind !== 'flat')}</div>`, 'gear') : '')
    + (d.eq.includes('tonal') ? sec('g-tonal', 'Tonal', d.gear?.tonal?.model === '2' ? 'Tonal 2, up to 250 lb' : 'Tonal 1, up to 200 lb', () => `<div class="chips" style="margin:0 0 8px">${chip('model', '1', 'Tonal 1 (200 lb)', d.gear?.tonal?.model !== '2')}${chip('model', '2', 'Tonal 2 (250 lb)', d.gear?.tonal?.model === '2')}</div><p class="small soft" style="margin:0">If you have the Tonal bench, tick Bench above and choose Flat only.</p>`, 'gear') : ''); };
// Read back what was entered, so a slip is easy to spot
const gearSay = (d, k) => { const l = weights({id:'', name:'', eq:[k]}, {...d, eq:[k], only:''}), u = d.unit === 'kg' ? 'kg' : 'lb';
  return !l ? 'Leave blank for no limit.' : `You have: ${l.length > 12 ? l.slice(0, 5).join(', ') + ' … ' + l.slice(-2).join(', ') : l.join(', ')} ${u}.`; };
const goalChips = () => Object.entries(FOCUS).map(([k, l]) => chip('focus', k, l, draft.focus === k)).join('');
const areaChips = () => Object.entries(AREAS).map(([k, l]) => chip('area', k, l, draft.areas.includes(k))).join('');
const flagBox = () => draft.flags?.length ? `<div class="warn"><h3>Get checked before exercising</h3><p>${draft.flags.some(i => i < 5) ? 'This can be an emergency. Call 911 or go to an emergency room now.' : 'Contact your doctor or urgent care today. If you feel seriously ill or the pain is unbearable, call 911.'}</p></div>` : '';

// Switch between everything they own and Tonal alone
const tonalSwitch = p => p.eq.includes('tonal') ? `<h2>Train with</h2><div class="chips">${chip('only', '', 'Everything I have', !onlyTonal(p))}${chip('only', 'tonal', 'Tonal only', onlyTonal(p))}</div>` : '';
const today = () => { const p = prof(), ms = build(p, nextNo()), done = all('w').some(w => w.day === dayOf()), up = rises(), wk = weekDone();
 const lead = ms.find(m => X[m.id].load) || ms.find(m => X[m.id].type === 'str') || ms[0];
 return `<section class="hero">${people().length ? `<p style="margin:0 0 6px">For ${esc(nameOf(who))}</p>` : ''}<h1>${done ? 'Done for today' : FOCUS[p.focus]}</h1><p>${ms.length ? `${ms.length} moves, about ${minutes(ms)} minutes${ms.some(m => X[m.id].load) ? `, ${ms.filter(m => X[m.id].load).length} with weights` : ''}` : 'No moves fit these settings'}. ${wk} of ${p.days} sessions this week.</p>${lead ? (X[lead.id].g != null ? anim(X[lead.id]) : demo(lead.id)) : ''}
 <button class="go" style="margin-top:12px" data-act="startplan" ${ms.length ? '' : 'disabled'}>${done ? 'Do the next one' : 'Start workout'}</button></section><div class="pad">
 ${gdCard()}
 ${up[0] ? `<div class="warn"><h3>Taking it easier</h3><p>Your pain went up last time, so this session is shorter and uses only gentle moves.${up[1] ? ' That’s two sessions in a row. Pause and check with your doctor or a physical therapist before carrying on.' : ''}</p></div>` : ''}
 ${p.lvl > 1 && ['posture','strength'].includes(p.focus) && !hasLoad(p) ? `<div class="warn" style="border-color:var(--line)"><h3 style="color:inherit">Want weights in this plan?</h3><p>${LEVELS[p.lvl][0]} plans use weights, but none are on your equipment list yet, so these are mostly bodyweight.</p><button data-act="mygear">Add my equipment</button></div>` : ''}
 ${tonalSwitch(p)}<h2>In this session</h2><ul class="list">${ms.map(moveRow).join('')}</ul>
 ${ms.length ? `<h2>Muscles worked</h2>${sessionMap(ms)}` : ''}
 <div class="row" style="margin-top:20px"><button data-act="mygear">My equipment</button><button data-act="adjust">Adjust plan</button>${ms.length ? '<button data-act="sharetoday">Share this workout</button>' : ''}</div>
 <h2>Quick sessions</h2><ul class="list">${Object.entries(QUICK).map(([n, ids]) => `<li><div class="grow"><h3>${n}</h3><span class="soft">About ${minutes(quick(ids))} minutes</span></div><button data-act="quick" data-v="${n}">Start</button></li>`).join('')}</ul></div>`; };

// Saved workouts; with Tonal only on, just the ones Tonal (and the floor) can cover
const mineNow = p => all('c').filter(c => !onlyTonal(p) || known(c.moves).every(m => hasFor(X[m.id], p)));
const plan = () => { if (cw) return builder(); if (sh) return sharedView(); if (sp) return sendPlan(); const p = prof(), n = nextNo();
 return `<section class="hero"><h1>Your plan</h1><p>${FOCUS[p.focus]}, ${p.days} days a week, ${p.mins} minutes.</p>${p.areas.length ? `<p>Planned around: ${p.areas.map(a => AREAS[a].toLowerCase()).join(', ')}.</p>` : ''}<div class="row" style="margin-top:12px"><button data-act="mygear">My equipment</button><button data-act="adjust">Adjust plan</button><button data-act="shareplan">Share plan</button></div></section><div class="pad">
 ${tonalSwitch(p)}<h2>Switch focus</h2><div class="chips">${Object.entries(FOCUS).map(([k, l]) => chip('switch', k, l, p.focus === k)).join('')}</div>
 <h2>My workouts</h2>${mineNow(p).length ? `<ul class="list">${mineNow(p).map(c => `<li><div class="grow"><h3>${esc(c.name)}</h3><span class="soft">${known(c.moves).length} moves, about ${minutes(known(c.moves))} min</span><div class="row" style="gap:4px"><button class="txt" data-act="editcw" data-v="${c.id}">Edit</button><button class="txt" data-act="sharecw" data-v="${c.id}">Share</button><button class="txt" data-act="del" data-v="${c.id}">Delete</button></div></div><button data-act="startcw" data-v="${c.id}">Start</button></li>`).join('')}</ul>` : `<p>${all('c').length ? 'None of your workouts are Tonal only.' : 'Build your own from any move in the library.'}</p>`}<div class="row" style="margin-top:12px"><button data-act="newcw">New workout</button><button data-act="linkbox" aria-expanded="${lk}">Add from a link</button></div>${linkBox()}
 <h2>Ready-made workouts</h2><ul class="list">${Object.entries(offered(p)).map(([k, ids]) => { const ms = starter(ids), out = ids.length - ms.length; return `<li><div class="grow"><h3>${k}</h3><span class="soft">${ms.length} moves, about ${minutes(ms)} min${out ? `. ${out} left out for your sore areas` : ''}</span><div><button class="txt" style="margin-left:-8px" data-act="copystart" data-v="${k}">Copy and change</button></div></div><button data-act="startst" data-v="${k}" ${ms.length ? '' : 'disabled'}>Start</button></li>`; }).join('')}</ul>
 <h2>Coming up</h2>${[...Array(Math.min(p.days, 4)).keys()].map(i => { const ms = build(p, n + i); return `<div style="padding:12px 0;border-bottom:1px solid var(--line)"><h3>Session ${n + i + 1}, about ${minutes(ms)} min</h3><p class="soft" style="margin-bottom:0">${ms.map(m => esc(X[m.id].name)).join(', ')}</p></div>`; }).join('')}
 <h2>How it adapts</h2><p>Every six sessions you get slightly more reps or time, up to three times. With weights, it shows what you lifted last time so you can judge when to add a little. If pain rises by 2 points or more during a session, the next one gets easier.</p>
</div>`; };

// Workout builder: name, moves, and the amount for each
const builder = () => `<section class="hero"><h1>${cw.id ? 'Edit workout' : 'New workout'}</h1><p>${cw.moves.length ? `${cw.moves.length} ${cw.moves.length === 1 ? 'move' : 'moves'}, about ${minutes(cw.moves)} minutes` : 'Add moves from the library.'}</p></section><div class="pad">
 <label for="cwname" style="margin-top:18px">Name</label><input id="cwname" data-in="cwname" maxlength="60" value="${esc(cw.name)}" placeholder="My workout">
 ${cw.moves.map((m, i) => { const e = X[m.id], bad = clash(e, prof()); return `<div class="edit"><div class="row" style="flex-wrap:nowrap"><button class="mini" data-act="peek" data-v="${m.id}" aria-label="Show ${esc(e.name)}">${thumb(e)}</button><h3 class="grow">${esc(e.name)}</h3></div>
 ${bad.length ? `<p class="small" style="color:var(--hot)">Can aggravate: ${bad.map(a => AREAS[a].toLowerCase()).join(', ')}.</p>` : ''}
 <div class="two"><div><label for="cs${i}">Sets</label><input id="cs${i}" type="number" inputmode="numeric" min="1" max="10" enterkeyhint="done" data-in="cw" data-i="${i}" data-f="sets" value="${m.sets}"></div><div><label for="cr${i}">${m.s ? 'Seconds' : 'Reps'}${m.side ? ' each side' : ''}</label><input id="cr${i}" type="number" inputmode="numeric" min="1" max="3600" enterkeyhint="done" data-in="cw" data-i="${i}" data-f="${m.s ? 's' : 'r'}" value="${m.s || m.r}"></div></div>
 <div class="row" style="gap:4px"><button class="txt" data-act="cwup" data-v="${i}" ${i ? '' : 'disabled'}>Move up</button><button class="txt" data-act="cwdown" data-v="${i}" ${i < cw.moves.length - 1 ? '' : 'disabled'}>Move down</button><button class="txt" data-act="cwout" data-v="${i}">Remove</button></div></div>`; }).join('')}
 <button data-act="pick" style="margin:16px 0;width:100%">Add moves</button>${cw.moves.length ? `<h2>Muscles worked</h2>${sessionMap(cw.moves)}` : ''}
 <button class="go" data-act="savecw" ${cw.moves.length ? '' : 'disabled'}>Save workout</button><button class="txt" data-act="dropcw">Cancel</button></div>`;

/* The library. Only the results list redraws while someone types. */
const KINDS = {vid:'With video', demo:'Animation or video', str:'Strength', mob:'Loosen up', sta:'Stretch', car:'Cardio', saved:'Done before'};
const search = () => { const p = prof() || blank, words = find.q.toLowerCase().replace(/-/g, ' ').split(/\s+/).filter(Boolean), did = find.kind === 'saved' && new Set(all('w').flatMap(w => w.moves || []));
  return Object.values(X).filter(e => words.every(w => e.find.includes(w) || (w.endsWith('s') && e.find.includes(w.slice(0, -1)))) && (!find.mus || e.mus === find.mus)
    && (!find.eq || (find.eq === 'none' ? !e.eq.length : find.eq === 'mine' ? hasFor(e, p) : find.eq === 'tonal' ? tonal(e) : e.eq.includes(find.eq)))
    && (!find.kind || (find.kind === 'vid' ? e.vid : find.kind === 'demo' ? !e.written : did ? did.has(e.id) : e.type === find.kind)))
    .map(e => [(words[0] && e.name.toLowerCase().startsWith(words[0]) ? 0 : 1.5) + (e.a ? 0 : e.vid ? 1 : e.written ? 8 : 2), e])      // best matches and best demonstrations first
    .sort((a, b) => a[0] - b[0] || a[1].name.localeCompare(b[1].name)).map(x => x[1]); };
const results = () => { const l = search();
  return `<p class="soft" role="status">${l.length.toLocaleString()} ${l.length === 1 ? 'move' : 'moves'}</p><ul class="list">${l.slice(0, lim).map(e => { const inn = pick && cw.moves.some(m => m.id === e.id);
    return `<li><button class="mini" data-act="open" data-v="${esc(e.id)}" aria-label="Show ${esc(e.name)}">${thumb(e)}</button><div class="grow"><h3>${esc(e.name)}</h3><span class="soft small">${esc([e.on.slice(0, 2).map(m => label(m).replace(/ \(.*/, '')).join(', ') || e.mus, find.eq === 'tonal' ? {cable:'Tonal cable', bar:'Tonal Smart Bar', handles:'Tonal Smart Handles'}[tonal(e)] : e.eq.map(q => EQUIP[q]).join(', ') || 'No equipment', e.vid && 'video'].filter(Boolean).join(' · '))}</span></div>${pick ? `<button data-act="add" data-v="${esc(e.id)}">${inn ? 'Added' : 'Add'}</button>` : ''}</li>`; }).join('')}</ul>
  ${l.length > lim ? '<button data-act="more" style="width:100%;margin-top:14px">Show more</button>' : l.length ? '' : '<p>Nothing matches. Try fewer words or clear a filter.</p>'}`; };
const picker = (id, name, opts) => `<select id="${id}" data-in="find" data-f="${id.slice(1)}" aria-label="${name}"><option value="">${name}</option>${opts.map(([v, l]) => `<option value="${v}" ${find[id.slice(1)] === v ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
const moves = () => { const bar = pick ? `<div class="pickbar"><span class="grow">${esc(cw.name || 'New workout')}: ${cw.moves.length} ${cw.moves.length === 1 ? 'move' : 'moves'}</span><button data-act="endpick">Done</button></div>` : '';
 if (open && X[open]) return bar + detail(X[open]);
 return `${bar}<section class="hero"><h1>${Object.keys(X).length.toLocaleString()} moves</h1><label for="fq" style="margin-top:12px">Search by name, muscle or equipment</label><input id="fq" type="search" data-in="find" data-f="q" value="${esc(find.q)}" placeholder="kettlebell, glutes, hamstring stretch" autocomplete="off"></section><div class="pad">
 <div class="two" style="margin-top:14px">${picker('fmus', 'Any muscle', ['Chest','Back','Shoulders','Arms','Core','Legs','Glutes and hips','Neck','Cardio'].map(x => [x, x]))}${picker('feq', 'Any equipment', [['mine','What I have'],['tonal','Tonal'],['none','No equipment'],...Object.entries(EQUIP).filter(x => x[0] !== 'tonal')])}</div><div style="margin-top:12px">${picker('fkind', 'All types', Object.entries(KINDS))}</div>${pick || !prof() ? '' : '<button class="txt" style="margin-left:-8px" data-act="mygear">Update my equipment</button>'}
 <div id="res">${results()}</div></div>`; };
const detail = e => { const p = prof() || blank, bad = clash(e, p), h = lifts(e.id), top = Math.max(0, ...h.flatMap(x => x.sets.map(s => +s.w || 0)));
 return `<section class="hero"><button class="txt" data-act="close" style="margin-left:-8px">Back</button><h1>${esc(e.name)}</h1>${demo(e.id)}</section><div class="pad">
 ${bad.length ? `<div class="warn"><h3>Go carefully</h3><p>This can aggravate your ${bad.map(a => AREAS[a].toLowerCase()).join(' and ')}. Automatic plans leave it out.</p></div>` : e.written && p.areas.length ? '<p class="small soft" style="margin-top:16px">This one hasn’t been checked against your sore areas. Ask your doctor or therapist if you’re unsure.</p>' : ''}
 ${pick ? `<button class="go" style="margin-top:16px" data-act="add" data-v="${esc(e.id)}">${cw.moves.some(m => m.id === e.id) ? 'Added. Add again' : 'Add to workout'}</button>` : ''}
 <h2>Muscles used</h2>${bodyMap(e.on, e.also)}${muscleKey(e.on, e.also)}
 <h2>How to do it</h2><ol style="padding-left:22px">${e.steps.map(c => `<li style="margin-bottom:8px">${esc(c)}</li>`).join('')}</ol>
 ${e.tips?.length ? `<h2>Tips</h2><ul style="padding-left:22px">${e.tips.map(c => `<li style="margin-bottom:8px">${esc(c)}</li>`).join('')}</ul>` : ''}
 <p>Start with ${amount(fresh(e.id, 1))}. Needs: ${esc((e.need || []).map(x => x.replace(/-/g, ' ')).join(', ') || e.eq.map(q => EQUIP[q].toLowerCase()).join(', ') || 'no equipment')}.</p>${tonal(e) ? `<p><b>On Tonal:</b> ${tonal(e) === 'cable' ? 'works as a cable move' : 'do it ' + THOW[tonal(e)]}.${tonal(e) === 'cable' ? '' : ' The demonstration shows free weights, so follow Tonal’s own setup for the arms.'}</p>` : ''}
 ${h.length ? `<h2>Your history</h2>${top ? `<p>Heaviest so far: ${top} ${esc(h[0].unit)}</p>` : ''}${h.slice(0, 6).map(x => `<div class="hist"><span>${nice(x.day)}</span><span>${esc(setText(x))}</span></div>`).join('')}` : ''}
 <p style="margin-top:20px"><a href="${esc(video(e))}" target="_blank" rel="noopener">Find more videos on YouTube</a></p>
 <div class="row">${pick ? '' : `<button data-act="addto" data-v="${esc(e.id)}">Add to a workout</button>`}${e.written ? '' : p.skip.includes(e.id) ? `<button data-act="show" data-v="${esc(e.id)}">Put back in my plans</button>` : `<button data-act="hide" data-v="${esc(e.id)}">Leave out of my plans</button>`}</div></div>`; };

/* ----- Nutrition numbers -----
   Fields kept for every food. Order matches foods.json from column 3 on. */
const NUT = [['cal','Calories',''],['pro','Protein','g'],['carb','Carbs','g'],['fat','Fat','g'],['fib','Fiber','g'],['sat','Saturated fat','g'],['na','Sodium','mg']];
// FDA Daily Values, the reference behind the % column on food labels
const LABEL = {cal:2000, pro:50, carb:275, fat:78, fib:28, sat:20, na:2300};
const ACTIVE = {1.2:['Mostly sitting','Little planned exercise'], 1.375:['Lightly active','Exercise 1 to 3 days a week'], 1.55:['Active','Exercise 3 to 5 days a week'], 1.725:['Very active','Hard exercise 6 or 7 days a week']};
const AIMS = {keep:'Stay about the same', build:'Build muscle', lose:'Lose weight gradually'};
const num = n => Math.round(n).toLocaleString();

/* ----- Training days and rest days -----
   In order: a day the person marked by hand, then a workout logged that day,
   then (for today and later) the weekdays they usually train. */
const dayKind = day => { const mark = items[mine('t-' + day)]?.v; if (mark) return {v:mark, why:'You set this'};
  if (all('w').some(w => w.day === day && (w.moves?.length ? w.mins >= 10 : w.tr))) return {v:'train', why:'Workout logged'};
  if (day >= dayOf() && (prof()?.tdays || []).includes(toDate(day).getDay())) return {v:'train', why:'You usually train today'};
  return {v:'rest', why:day >= dayOf() ? 'Switches when you log a workout' : 'No workout logged'}; };
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
// Body details. Older versions kept them with the food estimate, so look there too
const bodyInfo = () => { const p = prof() || {}, n = p.nut || {}; return p.me || {age:n.age, sex:n.sex, h:n.h, w:n.w}; };
// Amounts for one day, using rest-day numbers when the person has them
const forDay = day => targets(prof()?.nut, dayKind(day).v === 'rest');

/* Suggested daily amounts for a person. Returns the numbers plus "from"
   (where they come from) and "why" (a reason an estimate isn't shown). */
const targets = (nut, resting) => { const t = {...bodyInfo(), ...Object.fromEntries(Object.entries(nut || {}).filter(([k]) => !['age','sex','h','w'].includes(k)))}, base = {...LABEL, from:'Food label values, based on 2,000 calories'};
  if (t.mode === 'own') { const o = Object.fromEntries(Object.entries((resting && t.two && t.rest) || t.own || {}).filter(([k, v]) => +v > 0 && !(k === 'cal' && +v < 1200)).map(([k, v]) => [k, +v])); return {...base, ...o, from:'Your own numbers' + (Object.keys(o).length < NUT.length ? ', with food label values for the rest' : '')}; }
  if (t.mode !== 'me') return base;
  if (t.special) return {...base, why:'Your needs are best set by your doctor or a registered dietitian. Enter their amounts under My own numbers. Until then, these are the standard food label values.'};
  if (+t.age && +t.age < 18) return {...base, why:'These estimates are for adults. If you’re under 18, ask your doctor or a dietitian what suits you.'};
  const age = +t.age, h = +t.h, w = +t.w;                // years, centimetres, kilograms
  if (!(age >= 18 && age <= 100 && h >= 120 && h <= 230 && w >= 35 && w <= 300 && t.sex)) return {...base, why:'Add your age, sex, height and weight under Account, then About you, to see an estimate.'};
  // Mifflin-St Jeor: energy used at rest, then scaled by how active the day is
  const rest = +t.bmr >= 800 && +t.bmr <= 4000 ? +t.bmr : 10 * w + 6.25 * h - 5 * age + (t.sex === 'm' ? 5 : -161), burn = rest * (+t.act || 1.375), bmi = w / (h / 100) ** 2;
  const small = t.aim === 'lose' && bmi < 20;            // no weight-loss amount for someone already light
  let cal = burn * (t.aim === 'build' ? 1.1 : 1);
  if (t.aim === 'lose' && !small) cal = Math.max(burn - Math.min(500, burn * .15), rest, t.sex === 'm' ? 1500 : 1200);  // gentle cut, never below resting needs
  if (resting && t.two) cal = Math.max(cal * .9, rest, t.sex === 'm' ? 1500 : 1200);   // rest days: 10% less, taken from carbs because protein and fat are worked out first
  cal = Math.round(cal / 50) * 50;
  // Protein: 1.2 to 1.6 g per kg. Weight is capped at a BMI of 30 so the figure stays realistic
  const kg = Math.min(w, 30 * (h / 100) ** 2), low = Math.round(kg * 1.2), high = Math.round(kg * 1.6), pro = Math.round(kg * ({build:1.6, lose:1.4}[t.aim] || 1.2));
  const fat = Math.round(cal * .3 / 9), carb = Math.max(130, Math.round((cal - pro * 4 - fat * 9) / 4));   // 30% of calories from fat, the rest from carbs
  return {cal, pro, low, high, carb, fat, fib:Math.round(cal / 1000 * 14), sat:Math.floor(cal * .1 / 9), na:2300, rest, burn, from:'Estimated for you',
    ...(small ? {tip:'Your weight is already at the lower end for your height, so this shows amounts for staying the same.'} : {})}; };

/* ----- The food list: USDA foods, amounts per 100 g ----- */
let FOODS = null, asked = false;
const getFoods = async () => { if (asked) return; asked = true; const l = await load('foods.json'); if (!l) asked = false;
  FOODS = l && l.map(f => ({id:f[0], name:f[1], rank:f[2], per:f.slice(3, 10), size:f[10], text:(f[1] + ' ' + f[11]).toLowerCase()})); if (tab === 'Food') { shown = shown || 'x'; const y = scrollY; render(); scrollTo(0, y); } };
// Foods from the person's own library. Amounts are per serving, so one serving is stored as "100 g"
// Scanned products are kept per serving too, and can also be logged by weight if the label gives one
const products = () => all('b').map(v => { const w = weight(v.size); return {id:'b-' + v.code, name:v.name, brand:v.brand || '', lib:true, rank:3, per:NUT.map(([k]) => v[k] === '' || v[k] == null ? null : +v[k]), size:[[v.size, 100], ...(w ? [[w[1], 100 / w[0]]] : [])], text:(v.name + ' ' + (v.brand || '')).toLowerCase()}; });
const libFoods = () => [...recipeFoods(), ...products(), ...(who ? [] : g.lib || []).map(f => ({...f, lib:true, rank:3, size:[[f.size, 100]], text:(f.name + ' ' + f.brand).toLowerCase()}))];
const foodBy = id => /^(lib|b|r)-/.test(id) ? libFoods().find(f => f.id === id) : FOODS?.find(f => f.id === id);
// Best matches first: common foods, then names that start with the word, then shorter names
const seek = q => { const words = q.toLowerCase().split(/[\s,]+/).filter(Boolean).map(w => w.length > 3 ? w.replace(/(?<!s)s$/, '') : w); if (!words.length || !FOODS) return [];
  return [...libFoods(), ...FOODS].flatMap(f => { let pts = (2 - f.rank) * 5 + f.name.length / 20;
    if (/uncooked|unprepared|dry,? mix|dehydrated|condensed/i.test(f.name) || (/\braw\b/i.test(f.name) && /beef|chicken|pork|turkey|fish|lamb|egg|shrimp|bacon/i.test(f.name))) pts += 2.5;   // people usually eat it cooked
    for (const w of words) { const at = f.text.indexOf(w); if (at < 0) return []; if (at && /[a-z]/.test(f.text[at - 1])) pts += 6; }   // found mid-word: likely a poor match
    if (!f.text.startsWith(words[0])) pts += 4; return [[pts, f]]; }).sort((a, b) => a[0] - b[0]).slice(0, 20).map(x => x[1]); };
const sizes = f => f.lib ? f.size : [...f.size, ['100 g', 100], ['gram', 1], ['ounce', 28.35]];   // serving choices with their weight in grams
// Nutrition for q servings of size i; '' where USDA has no figure
const worth = (f, q, i) => { const g = (+q || 0) * (sizes(f)[i] || sizes(f)[0])[1]; return Object.fromEntries(NUT.map(([k], n) => [k, f.per[n] == null ? '' : k === 'cal' || k === 'na' ? Math.round(f.per[n] * g / 100) : Math.round(f.per[n] * g / 10) / 10])); };
const facts = v => `<div class="facts">${NUT.slice(0, 4).map(([k, l, u]) => `<div><b>${v[k] === '' || v[k] == null ? '–' : num(v[k])}${u && v[k] !== '' ? ' ' + u : ''}</b><span>${l}</span></div>`).join('')}</div>`;
const mealPick = m => `<label for="fmeal">Meal</label><select id="fmeal">${[...new Set([...meals(), ...(m ? [m] : [])])].map(x => `<option ${(m || guess()) === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>`;
const noteBox = n => `<label for="fnote" style="margin-top:12px">Note (optional)</label><input id="fnote" maxlength="300" value="${esc(n)}" autocomplete="off">`;
const foodHits = () => { if (!fq.trim()) return ''; if (!FOODS) return `<p class="soft">${asked ? 'Loading foods…' : 'The food list couldn’t load. You can still type a food in yourself.'}</p>`;
  const l = seek(fq); return l.length ? `<ul class="list">${l.map(f => `<li><div class="grow"><h3>${esc(f.name)}</h3><span class="soft small">${f.recipe ? 'My recipe. ' : f.lib ? 'My library. ' : ''}${esc(sizes(f)[0][0])}: ${num(worth(f, 1, 0).cal)} cal, ${num(worth(f, 1, 0).pro)} g protein</span></div><button data-act="pickfood" data-v="${f.id}">Choose</button></li>`).join('')}</ul>` : '<p>No match. Try a simpler word, or type it in yourself.</p>'; };

// One line of the daily totals: what was eaten, the suggested amount, and a bar
const nutRow = ([k, l, u], sum, t) => { const cap = k === 'sat' || k === 'na', pct = t[k] ? sum[k] / t[k] * 100 : 0;
  return `<div class="nut"><div class="row"><b>${l}</b><span>${num(sum[k])} ${u} <span class="soft">${cap ? 'of ' + num(t[k]) + ' ' + u + ' at most' : 'of ' + (k === 'pro' && t.low ? `${num(t.low)} to ${num(t.high)}` : num(t[k])) + ' ' + u}, ${Math.round(pct)}%</span></span></div><div class="track"><i class="${cap && pct > 100 ? 'over' : ''}" style="width:${Math.min(100, pct)}%"></i></div></div>`; };
const total = L => Object.fromEntries(NUT.map(([k]) => [k, L.reduce((n, f) => n + (+f[k] || 0), 0)]));

// Everything for adding a food: scan, search, type it in, or pick a recent one. e is the entry being edited, if any.
// The recipe editor uses it too, and then foods go into the recipe instead of the day
const addBlock = e => { const f1 = food1 && foodBy(food1.id), recent = [...new Map(all('f').reverse().map(f => [f.name.toLowerCase(), f])).values()].reverse().slice(0, 8);   // last 8 different foods
 return prod ? prodForm() : f1 ? `<div class="pickfood"><h3>${esc(f1.name)}</h3>${/^b-/.test(f1.id) ? `<button class="txt" style="margin-left:-8px" data-act="fixprod">Fix label numbers</button>` : ''}<div class="two" style="margin-top:12px"><div><label for="pfq">How many</label><input id="pfq" type="number" inputmode="decimal" min="0" max="5000" step="any" enterkeyhint="done" data-in="pf" data-f="q" value="${esc(food1.q)}"></div><div><label for="pfi">Serving</label><select id="pfi" data-in="pf" data-f="i">${sizes(f1).map(([l, g], i) => `<option value="${i}" ${i === +food1.i ? 'selected' : ''}>${esc(l)}${f1.lib || / g$|gram|ounce/.test(l) ? '' : ` (${num(g)} g)`}</option>`).join('')}</select></div></div><div id="pfacts">${facts(worth(f1, food1.q, food1.i))}</div>${mk ? '' : mealPick(e?.meal) + noteBox(e?.note)}<button class="go" style="margin-top:14px" data-act="savefood">${e ? 'Save' : 'Add to ' + (mk ? mk.type : nice(foodDay).toLowerCase())}</button><button class="txt" data-act="stopedit">Cancel</button></div>`
 : own || (e && !e.f) ? `<form data-form="food"><div><label for="fname">What did you have?</label><input id="fname" required maxlength="120" value="${esc(e?.name)}" autocomplete="off"></div><div><label for="famt">Portion (optional)</label><input id="famt" maxlength="80" value="${esc(e?.amt)}" placeholder="1 cup" autocomplete="off"></div>${mk ? '' : `<div>${mealPick(e?.meal)}</div>`}<p class="soft small">Copy these from the label for the amount you ${mk?.type === 'recipe' ? 'put in' : 'ate'}. Leave blank anything you don’t know.</p>
 <div class="two">${NUT.map(([k, l, u]) => `<div><label for="f-${k}">${l}${u ? ` (${u})` : ''}</label><input id="f-${k}" type="number" min="0" max="20000" step="any" inputmode="decimal" value="${esc(e?.[k])}"></div>`).join('')}</div>${mk ? '' : noteBox(e?.note)}<button class="go">${e ? 'Save' : 'Add'}</button><button type="button" class="txt" data-act="stopedit">Cancel</button></form>`
 : `<button class="go" style="margin-bottom:18px" data-act="scan">Scan barcode</button><label for="fq2">Search foods</label><input id="fq2" type="search" data-in="fq" value="${esc(fq)}" placeholder="chicken breast, banana, oatmeal" autocomplete="off"><div id="fhits">${foodHits()}</div><button class="txt" style="margin-left:-8px" data-act="ownfood">Type it in from a label instead</button>
 ${recent.length ? `<p class="soft" style="margin-top:12px">Add again:</p><div class="chips">${recent.map(f => `<button data-act="again" data-v="${f.id}">${esc(f.name)}</button>`).join('')}</div>` : ''}`; };

const food = () => { if (nd) return goals(); getFoods(); if (mk) return maker(); const L = all('f').filter(f => f.day === foodDay).sort((a, b) => a.at - b.at), water = items[mine('h-' + foodDay)]?.n || 0, e = edit && items[edit], sum = total(L), kind = dayKind(foodDay), t = targets(prof()?.nut, kind.v === 'rest'), two = prof()?.nut?.mode && prof().nut.two;
 const kcal = {pro:sum.pro * 4, carb:sum.carb * 4, fat:sum.fat * 9}, all3 = kcal.pro + kcal.carb + kcal.fat, gaps = L.filter(f => ['cal','pro','carb','fat'].some(k => f[k] === '' || f[k] == null)).length;
 const week = [...Array(7).keys()].map(i => all('f').filter(f => f.day === shift(foodDay, -i))).filter(d => d.length);       // the last 7 days that have entries
 return `<section class="hero"><div class="row" style="flex-wrap:nowrap"><button class="txt" data-act="day" data-v="-1" aria-label="Previous day">Earlier</button><h1 class="grow" style="text-align:center">${nice(foodDay)}</h1><button class="txt" data-act="day" data-v="1" ${foodDay >= dayOf() ? 'disabled' : ''} aria-label="Next day">Later</button></div>
 <p style="margin:16px 0 8px"><span class="big">${num(sum.cal)}</span> of about ${num(t.cal)} calories</p><div class="track"><i style="width:${Math.min(100, sum.cal / t.cal * 100)}%"></i></div>${two ? `<div class="row" style="margin-top:14px" role="group" aria-label="Kind of day"><button data-act="daykind" data-v="train" aria-pressed="${kind.v === 'train'}">Training day</button><button data-act="daykind" data-v="rest" aria-pressed="${kind.v === 'rest'}">Rest day</button><span class="small">${kind.why}</span></div>` : ''}</section><div class="pad">
 <div style="padding-top:14px">${NUT.slice(1).map(n => nutRow(n, sum, t)).join('')}</div>
 ${all3 ? `<p class="small">Calories so far come from ${Math.round(kcal.pro / all3 * 100)}% protein, ${Math.round(kcal.carb / all3 * 100)}% carbs and ${Math.round(kcal.fat / all3 * 100)}% fat.</p>` : ''}
 ${gaps ? `<p class="small soft">${gaps} ${gaps === 1 ? 'entry is' : 'entries are'} missing some amounts, so your real totals may be higher.</p>` : ''}
 <p class="small soft" style="margin-bottom:4px">Suggested amounts: ${t.from.toLowerCase()}.</p><button data-act="goals">Change suggested amounts</button>
 ${undo ? `<div class="won" id="undo" role="status" style="margin-top:18px;display:flex;align-items:center;justify-content:space-between"><span>${esc(undo.say)}</span><button class="txt" style="color:inherit" data-act="undomeal">Undo</button></div>` : ''}${!e && saved().length ? mealList() : ''}<h2 id="addfood">${e ? 'Edit food' : 'Add food'}</h2>
 ${addBlock(e)}
 ${e || saved().length ? '' : mealList()}
 <h2>Eaten</h2>${L.length ? [...new Set([...meals(), ...L.map(f => f.meal)])].map(m => { const M = L.filter(f => f.meal === m); return M.length ? `<div class="row" style="justify-content:space-between;margin-top:18px"><h3>${esc(m)}</h3><span class="soft">${num(total(M).cal)} cal</span></div><button class="txt" style="margin-left:-8px" data-act="keepmeal" data-v="${esc(m)}">Save as a meal</button><ul class="list">${M.map(f => `<li style="flex-wrap:wrap"><div style="flex:1 1 200px"><b>${esc(f.name)}</b>${f.amt ? `<br><span class="soft small">${esc(f.amt)}</span>` : ''}<br><span class="soft small">${esc([f.cal !== '' && f.cal != null && num(f.cal) + ' cal', ...[['pro','protein'],['carb','carbs'],['fat','fat']].map(([k, l]) => f[k] !== '' && f[k] != null && num(f[k]) + ' g ' + l)].filter(Boolean).join(', '))}</span>${f.note ? `<br><span class="small">${esc(f.note)}</span>` : ''}</div><button class="txt" data-act="editfood" data-v="${f.id}">Edit</button><button class="txt" data-act="del" data-v="${f.id}">Delete</button></li>`).join('')}</ul>` : ''; }).join('') : '<p class="soft">Nothing logged for this day yet.</p>'}
 <h2>Water</h2><div class="row"><div class="grow"><span class="big">${water}</span> ${water === 1 ? 'cup' : 'cups'} <span class="soft small">(8 fl oz each)</span></div><button data-act="water" data-v="-1" aria-label="Remove a cup" ${water ? '' : 'disabled'}>−</button><button data-act="water" data-v="1" aria-label="Add a cup">+</button></div>
 ${week.length > 1 ? `<h2>Daily average</h2><p class="soft small">Over the ${week.length} days with entries in this week.</p>${NUT.map(([k, l, u]) => `<div class="hist"><span>${l}</span><b>${num(week.reduce((n, d) => n + total(d)[k], 0) / week.length)} ${u}</b></div>`).join('')}` : ''}</div>`; };

/* =====================================================================
   SECTION 6B - SAVED MEALS AND RECIPES
   Both are records of kind 'm' holding a list of foods:
     meal    logs every food in it as its own entry
     recipe  is cooked in a batch, and logs as one entry by the serving
   A food in the list is {name, q, u, f, i, cal...}: q amounts of unit u,
   with nutrition numbers for all q together. f and i remember which
   library food and serving size it came from.
   ===================================================================== */
let mk = null;                                           // the meal or recipe open in the editor
let ea = null;                                           // a meal being logged with changed amounts: {id, qs:[...]}
let undo = null;                                         // the entries just added, so one tap can take them back: {ids, say}
let lk = false, allm = false;                            // "add from a link" box open; whole list showing
// Write an amount the way a person would: "2 cups", "1.5 × 1 cup (158 g)"
const amtOf = (q, l) => /^(gram|ounce|ml|serving)$/.test(l) ? `${q} ${l}${q === 1 || l === 'ml' ? '' : 's'}` : q === 1 ? l : `${q} × ${l}`;
const saved = () => all('m');
const nums = v => Object.fromEntries(NUT.map(([k]) => [k, v[k] ?? '']));                    // just the nutrition numbers
// The same food in a different amount. Calories and sodium are whole numbers, the rest keep one decimal
const rescale = (t, q) => ({...t, q, ...Object.fromEntries(NUT.map(([k]) => [k, t[k] === '' || t[k] == null ? '' : +(t[k] * q / t.q).toFixed(k === 'cal' || k === 'na' ? 0 : 1)]))});
// Turn a logged food into a list item. If its serving size can't be found, its written amount becomes the unit
const itemOf = f => { const from = f.f && +f.q > 0 && foodBy(f.f), u = from && sizes(from)[f.i]?.[0]; return {name:f.name, q:u ? +f.q : 1, u:u || f.amt || '', ...(u ? {f:f.f, i:+f.i} : {}), ...nums(f)}; };
// One serving of a recipe. null where none of its foods list that number
const perServing = m => { const sum = total(m.items), s = +m.servings || 1; return Object.fromEntries(NUT.map(([k]) => [k, m.items.some(t => t[k] !== '' && t[k] != null) ? sum[k] / s : null])); };
// Recipes as foods for the search list: by the serving, and by weight if the cooked weight is known
const recipeFoods = () => saved().filter(m => m.type === 'recipe').map(m => { const p = perServing(m); return {id:'r-' + m.id, name:m.name, brand:'', lib:true, recipe:true, rank:3, per:NUT.map(([k]) => p[k]), size:[['serving', 100], ...(+m.grams > 0 ? [['gram', 100 * (+m.servings || 1) / m.grams]] : [])], text:m.name.toLowerCase() + ' recipe'}; });

/* ----- The list on the Food tab ----- */
const mealSay = m => { const s = m.type === 'recipe' ? perServing(m) : total(m.items); return `${m.type === 'recipe' ? 'Recipe, per serving' : `${m.items.length} ${m.items.length === 1 ? 'food' : 'foods'}${m.meal ? ', ' + m.meal : ''}`}: ${num(s.cal || 0)} cal, ${num(s.pro || 0)} g protein`; };
const mealList = () => { const used = {}; for (const f of all('f')) if (f.m && !used[f.m]) used[f.m] = f.at;            // when each was last logged; most recent first
  const L = saved().sort((a, b) => (used[b.id] || 0) - (used[a.id] || 0) || a.name.localeCompare(b.name)), few = allm ? L : L.slice(0, 4);
  return `<h2>Saved meals and recipes</h2>${L.length ? `<ul class="list">${few.map(m => `<li style="flex-wrap:wrap"><div style="flex:1 1 180px"><h3>${esc(m.name)}</h3><span class="soft small">${esc(mealSay(m))}</span></div><button data-act="addmeal" data-v="${m.id}" aria-label="Add ${esc(m.name)}">Add</button>
    <div style="flex-basis:100%;margin:-6px 0 0 -8px">${m.type === 'meal' ? `<button class="txt" data-act="eachamt" data-v="${m.id}">Change amounts</button>` : ''}<button class="txt" data-act="editmeal" data-v="${m.id}">Edit</button><button class="txt" data-act="sharemeal" data-v="${m.id}">Share</button></div>${ea?.id === m.id ? eachForm(m) : ''}</li>`).join('')}</ul>${L.length > few.length ? `<button class="txt" style="margin-left:-8px" data-act="allmeals">Show all ${L.length}</button>` : ''}`
    : '<p class="soft">Eat the same things often? Log them once, then tap “Save as a meal” beside that meal under Eaten. For food you cook in batches, make a recipe.</p>'}
  <div class="row" style="margin-top:12px"><button data-act="newrecipe">Make a recipe</button><button data-act="linkbox" aria-expanded="${lk}">Add from a link</button></div>
  ${linkBox()}`; };
// Changing amounts for one day only; the saved meal stays as it is
const eachForm = m => `<div class="gear" style="padding:14px;flex-basis:100%;box-sizing:border-box">${m.items.map((t, i) => `<div style="margin-bottom:12px"><label for="ea${i}">${esc(t.name)} <span class="soft small">${esc(t.u)}</span></label><input id="ea${i}" type="number" inputmode="decimal" min="0" max="5000" step="any" enterkeyhint="done" data-in="ea" data-i="${i}" value="${esc(ea.qs[i])}"></div>`).join('')}<p class="soft small">For this time only. Use 0 to leave something out.</p><button class="go" data-act="addeach">Add to ${esc(nice(foodDay).toLowerCase())}</button><button class="txt" data-act="eachamt" data-v="">Cancel</button></div>`;
const logMeal = (m, qs) => { const ids = [], meal = m.meal || guess(); m.items.forEach((t, i) => { const q = qs ? +qs[i] : +t.q; if (!(q > 0)) return; const x = rescale(t, q), id = newId('f') + i; ids.push(id);
    save(id, {k:'f', day:foodDay, at:Date.now() + i, name:t.name, meal, note:'', amt:t.u ? amtOf(q, t.u) : q === 1 ? '' : `${q} ×`, ...(t.f ? {f:t.f, q, i:t.i} : {}), ...nums(x), m:m.id}); });
  undo = ids.length ? {ids, say:`Added ${ids.length} ${ids.length === 1 ? 'food' : 'foods'} to ${meal}.`} : null; ea = null; };

/* ----- The editor, for both kinds ----- */
const mkTotal = () => { const L = mk.items.map((t, i) => +mk.qs[i] > 0 ? rescale(t, +mk.qs[i]) : t), rec = mk.type === 'recipe', s = rec ? perServing({...mk, items:L}) : total(L), gap = L.filter(t => t.cal === '' || t.cal == null).length;
  return `<h3>${rec ? 'One serving' : 'Whole meal'}</h3>${facts(Object.fromEntries(NUT.map(([k]) => [k, s[k] == null ? '' : Math.round(s[k] * 10) / 10])))}${rec && +mk.grams > 0 ? `<p class="soft small">About ${num(mk.grams / (+mk.servings || 1))} g each.</p>` : ''}${gap ? `<p class="soft small">${gap} ${gap === 1 ? 'food has' : 'foods have'} no calories listed, so the real total may be higher.</p>` : ''}`; };
const maker = () => { const rec = mk.type === 'recipe', box = (f, l, v, more) => `<div><label for="mk-${f}">${l}</label><input id="mk-${f}" data-in="mk" data-f="${f}" enterkeyhint="done" autocomplete="off" value="${esc(v)}" ${more}></div>`;
  return `<section class="hero"><h1>${mk.got ? 'Shared with you' : `${mk.id ? 'Edit' : 'New'} ${rec ? 'recipe' : 'meal'}`}</h1><p>${mk.got ? 'Check it over, then save it to your own list.' : rec ? 'Add everything that goes in the pot, then log it by the serving.' : 'Everything here is logged together with one tap.'}</p></section><div class="pad"><div style="padding-top:18px" class="chips" role="group" aria-label="Kind">${chip('mktype', 'meal', 'Meal', !rec)}${chip('mktype', 'recipe', 'Recipe', rec)}</div>
  ${box('name', 'Name', mk.name, `maxlength="80" placeholder="${rec ? 'Turkey chili' : 'Usual breakfast'}"`)}
  <div class="two" style="margin-top:12px">${rec ? box('servings', 'Servings it makes', mk.servings, 'type="number" inputmode="decimal" min="0.1" max="500" step="any"') + box('grams', 'Cooked weight in grams (optional)', mk.grams, 'type="number" inputmode="decimal" min="0" max="100000" step="any"')
    : `<div><label for="mk-meal">Log it under</label><select id="mk-meal" data-in="mk" data-f="meal">${[...new Set([...meals(), ...(mk.meal ? [mk.meal] : [])])].map(x => `<option ${x === mk.meal ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></div>`}</div>
  <h2>${rec ? 'Ingredients' : 'Foods'}</h2>${mk.items.length ? `<ul class="list">${mk.items.map((t, i) => `<li style="flex-wrap:wrap"><div style="flex:1 1 170px"><b>${esc(t.name)}</b><br><span class="soft small">${esc(t.u === 'gram' || t.u === 'ounce' || t.u === 'serving' ? t.u + 's' : t.u || 'portion')}, <span id="mkc${i}">${t.cal === '' || t.cal == null ? 'no' : num(rescale(t, +mk.qs[i] || t.q).cal)}</span> cal</span></div><input id="mkq${i}" aria-label="How many: ${esc(t.name)}" style="width:92px" type="number" inputmode="decimal" min="0" max="5000" step="any" enterkeyhint="done" data-in="mk" data-f="q" data-i="${i}" value="${esc(mk.qs[i])}"><button class="txt" data-act="mkdrop" data-v="${i}" aria-label="Remove ${esc(t.name)}">Remove</button></li>`).join('')}</ul>` : '<p class="soft">Nothing yet. Add the first one below.</p>'}
  ${mk.items.length ? `<div id="mktot" style="margin-top:18px">${mkTotal()}</div>` : ''}${mk.msg ? `<p class="warn" role="status">${esc(mk.msg)}</p>` : ''}
  <div class="row" style="margin-top:14px"><button class="go" data-act="savemk">${mk.got ? 'Save to mine' : 'Save'}</button></div><button class="txt" style="margin-left:-8px" data-act="stopmk">Cancel</button>${mk.id ? '<button class="txt" data-act="delmk">Delete</button>' : ''}
  <h2>Add ${rec ? 'an ingredient' : 'a food'}</h2>${addBlock(null)}</div>`; };
// Open the editor. qs holds what's typed in each amount box, so numbers always scale from the saved amount
const openMk = m => { mk = {type:'meal', name:'', meal:guess(), servings:rec1(m), grams:'', items:[], ...m}; mk.qs = mk.items.map(t => t.q); edit = null; food1 = null; own = false; prod = null; ea = null; undo = null; fq = ''; shown = ''; tab = 'Food'; };
const rec1 = m => m?.type === 'recipe' ? 4 : 1;                                                            // a new recipe starts at 4 servings
const mkAdd = t => { mk.items.push(t); mk.qs.push(t.q); mk.msg = ''; food1 = null; own = false; fq = ''; keepY(); $('#mktot')?.scrollIntoView({block:'center'}); };

/* ----- Sharing -----
   The whole recipe travels inside the link, after the #, so nothing is uploaded.
   Library ids are left out, because they only mean something on the sender's phone. */
// Turn a list into text that's safe in a web address, and back
const toCode = list => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(list)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromCode = code => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
const pack = m => toCode([m.type === 'recipe' ? 1 : 0, m.name, +m.servings || 1, m.grams || '', m.meal || '', m.items.map(t => [t.name, t.q, t.u, ...NUT.map(([k]) => t[k] ?? '')])]);
const unpack = text => { try { const code = String(text).match(/#meal=([\w-]+)/)?.[1]; if (!code || code.length > 40000) return null;
    const [rec, name, servings, grams, meal, L] = fromCode(code);
    return clean({x:{k:'m', type:rec ? 'recipe' : 'meal', name, servings, grams, meal, items:L.map(([name, q, u, ...v]) => ({name, q, u, ...Object.fromEntries(NUT.map(([k], i) => [k, v[i]]))}))}}).x || null; } catch { return null; } };     // same checks as a backup file
// A shared link opened this page: show what's in it, and tidy the address
const fromLink = () => { const [, kind] = location.hash.match(/^#(meal|workout|plan)=/) || []; if (!kind) return; const ok = openLink(location.hash); history.replaceState(null, '', location.pathname);
  if (!ok) return note('That shared link looks incomplete. Ask for it again.'); if (prof()) gd = null; render(); const place = kind === 'meal' ? 'Food' : 'Plan', what = kind === 'meal' ? 'recipe' : kind;
  if (!prof()) note(`Someone shared a ${what} with you. If KeeferForge is already on your Home Screen, copy the link and use ${place}, then “Add from a link” there. If you’re new, follow the guide and the ${what} will be waiting under ${place}.`); };

// ----- Suggested amounts: where they come from, and the details behind an estimate -----
const goalSum = () => nd.two && nd.mode ? `<h3>Training days</h3>${goalList(false)}<h3 style="margin-top:20px">Rest days</h3>${goalList(true)}` : goalList(false);
const goalList = resting => { const t = targets(nd, resting); return `${t.why ? `<p>${t.why}</p>` : ''}${t.tip ? `<p>${t.tip}</p>` : ''}${NUT.map(([k, l, u]) => `<div class="hist"><span>${l}${k === 'sat' || k === 'na' ? ', at most' : ''}</span><b>${k === 'pro' && t.low ? `${t.low} to ${t.high}` : num(t[k])} ${u}</b></div>`).join('')}`; };
const goals = () => { // One set of boxes; pre is 'o' for training days (or every day) and 'r' for rest days
 const boxes = (pre, from) => `<div class="two">${NUT.map(([k, l, u]) => `<div><label for="${pre}-${k}">${l}${u ? ` (${u})` : ''}</label><input id="${pre}-${k}" type="number" inputmode="decimal" min="0" max="20000" step="any" enterkeyhint="done" data-in="nd" data-f="${pre}-${k}" value="${esc(from?.[k])}"></div>`).join('')}</div>`;
 return `<section class="hero"><h1>Suggested amounts</h1><p>General guides for a typical day, not rules.</p></section><div class="pad"><h2>Use</h2><div class="chips">${chip('nmode', '', 'Food label values', !nd.mode)}${chip('nmode', 'me', 'Estimate for me', nd.mode === 'me')}${chip('nmode', 'own', 'My own numbers', nd.mode === 'own')}</div>
 ${nd.mode === 'me' ? `<p>Uses your details from Account. <button class="txt" data-act="aboutme">Change my details</button></p>
 <h2>Usual activity</h2><div class="chips">${Object.entries(ACTIVE).sort((a, b) => a[0] - b[0]).map(([k, [l]]) => chip('nset', 'act:' + k, l, +(nd.act || 1.375) === +k)).join('')}</div><p class="soft small">${ACTIVE[nd.act || 1.375][1]}.</p>
 <h2>Aim</h2><div class="chips">${Object.entries(AIMS).map(([k, l]) => chip('nset', 'aim:' + k, l, (nd.aim || 'keep') === k)).join('')}</div>
 <label class="check"><input type="checkbox" id="n-special" enterkeyhint="done" data-in="nd" data-f="n-special" ${nd.special ? 'checked' : ''}>I’m pregnant or breastfeeding, or have diabetes, kidney disease, a past or current eating disorder, or a diet set by a clinician</label>` : ''}
 ${nd.mode === 'own' ? `<p>Good for amounts from your doctor or dietitian. Blank boxes use the food label value.</p>${nd.two ? '<h3 style="margin:16px 0 8px">Training days</h3>' : ''}${boxes('o', nd.own)}${nd.two ? `<h3 style="margin:24px 0 8px">Rest days</h3>${boxes('r', nd.rest)}` : ''}<p class="soft small">This app doesn’t set calories under 1,200 a day. Eating that little needs a doctor’s supervision.</p>` : ''}
 ${nd.mode ? `<label class="check"><input type="checkbox" id="n-two" enterkeyhint="done" data-in="nd" data-f="n-two" ${nd.two ? 'checked' : ''}>Use different amounts on rest days${nd.mode === 'me' ? ' (10% fewer calories, from carbs)' : ''}</label>` : ''}
 <h2>Each day</h2><div id="nsum">${goalSum()}</div><button class="go" style="margin-top:20px" data-act="savegoals">Save</button><button class="txt" data-act="closegoals">Cancel</button>
 <details><summary style="padding:14px 0;font-weight:600;cursor:pointer">Where these numbers come from</summary><p class="small"><b>Food label values</b> are the <a href="https://www.fda.gov/food/nutrition-facts-label/daily-value-nutrition-and-supplement-facts-labels" target="_blank" rel="noopener">FDA Daily Values</a>.</p><p class="small"><b>Estimated calories</b> use the Mifflin-St Jeor equation times an activity level. Real needs can differ by a few hundred calories. Building muscle adds 10%. Gradual weight loss takes off up to 15%, no more than 500 calories, and never goes below what your body uses at rest.</p><p class="small"><b>Protein</b> is 1.2 to 1.6 g per kg of body weight, from the <a href="https://www.aafp.org/pubs/afp/issues/2026/0700/practice-guidelines-dietary-guidelines.html" target="_blank" rel="noopener">2025–2030 Dietary Guidelines</a>. <b>Fat</b> is set at 30% of calories and <b>carbs</b> fill the rest. <b>Fiber</b> is 14 g per 1,000 calories. <b>Saturated fat</b> stays under 10% of calories.</p></details></div>`; };
/* ----- Meals: each person's own list, in the order of their day ----- */
/* Light or dark, saved on this device only: 'light', 'dark', or '' to match the phone */
const LOOK = 'keeferforge-look', LOOKS = {'':'Match my phone', light:'Light', dark:'Dark'};
const look = () => { try { const t = localStorage.getItem(LOOK); return LOOKS[t] ? t : ''; } catch { return ''; } };
const nightly = matchMedia('(prefers-color-scheme: dark)');
// Switch the page's colors, and the strip around the clock at the top of the phone to match
const wear = () => { const t = look(); if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme;
  $('meta[name=theme-color]').content = (t ? t === 'dark' : nightly.matches) ? '#2a1f33' : '#ffc53a'; };
nightly.addEventListener('change', () => wear());

const MEALS = ['Breakfast','Lunch','Dinner','Snack','Workout'];
// "Workout" joins lists saved before it existed; once someone saves their own list (mw), it's left exactly as they wrote it
const meals = () => { const p = prof(), l = p?.meals; return !l?.length ? MEALS : p.mw || l.includes('Workout') ? l : [...l, 'Workout']; };
// Best guess for a new entry: the meal just logged, or else one that suits the time of day
const guess = () => { const last = all('f')[0], l = meals(), h = new Date().getHours(); if (last && Date.now() - last.at < 5400000 && l.includes(last.meal)) return last.meal;
  const want = h < 11 ? /breakfast/i : h < 14 ? /lunch/i : h < 17 ? /snack/i : h < 22 ? /dinner|supper/i : /evening|snack/i; return l.find(m => want.test(m)) || l[0]; };

// Heaviest weight for each move, most recent moves first, up to 10
const best = () => [...new Set(all('w').flatMap(w => (w.sets || []).filter(s => +s.w && X[s.id]).map(s => s.id)))].slice(0, 10).map(id => { const h = lifts(id); return [id, Math.max(...h.flatMap(x => x.sets.map(s => +s.w || 0))), h[0].unit]; });
/* =====================================================================
   ACCOUNT - everything about the person rather than one workout or meal
   ===================================================================== */
const accountRow = (act, title, sum) => `<div class="sec"><button type="button" class="sechead" data-act="${act}"><span class="grow"><b>${title}</b><span class="soft">${sum}</span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>`;
const kgs = () => prof()?.unit === 'kg';
const showW = w => w ? Math.round((kgs() ? w : w * 2.2046) * 10) / 10 : '';                 // stored in kg, shown in the person's units
const meSum = m => [m.age && m.age + ' years', m.h && (kgs() ? Math.round(m.h) + ' cm' : `${Math.floor(Math.round(m.h / 2.54) / 12)} ft ${Math.round(m.h / 2.54) % 12} in`), m.w && showW(m.w) + (kgs() ? ' kg' : ' lb')].filter(Boolean).join(', ') || 'Not filled in yet';
// Body details form; mf is the copy being edited, so nothing changes until Save
const meForm = () => { mf = mf || {...bodyInfo(), name:nameOf(who) === 'Me' ? '' : nameOf(who)}; const inch = mf.h ? Math.round(mf.h / 2.54) : 0, u = kgs() ? 'kg' : 'lb';
  const box = (id, l, v, max) => `<div><label for="m-${id}">${l}</label><input id="m-${id}" type="number" inputmode="decimal" min="0" max="${max}" step="any" enterkeyhint="done" data-in="me" data-f="${id}" value="${esc(v)}"></div>`;
  return `<label for="m-name">Name</label><input id="m-name" maxlength="40" enterkeyhint="done" data-in="me" data-f="name" value="${esc(mf.name)}" autocomplete="off"><div class="two" style="margin-top:12px">${box('age', 'Age', mf.age, 120)}${box('w', `Weight (${u})`, showW(mf.w), 700)}${kgs() ? box('cm', 'Height (cm)', mf.h ? Math.round(mf.h) : '', 250) : box('ft', 'Height, feet', inch ? Math.floor(inch / 12) : '', 8) + box('in', 'Inches', inch ? inch % 12 : '', 11)}</div>
  <h3>Sex used in calorie formulas</h3><div class="chips">${chip('mesex', 'f', 'Female', mf.sex === 'f')}${chip('mesex', 'm', 'Male', mf.sex === 'm')}</div>
  <h3 style="margin-top:0">From a body scan (optional)</h3><div class="two" style="margin:10px 0">${box('ffm', `Fat-free mass (${u})`, showW(mf.ffm), 500)}${box('bmr', 'Resting calories (BMR)', mf.bmr, 4000)}</div><p class="soft small">If you add a measured BMR, food estimates use it in place of the formula.</p><button class="go" data-act="saveme">Save my details</button>`; };
const account = () => { const p = prof(), t = p.nut?.mode, td = p.tdays || [];
 return `<section class="hero"><h1>${esc(nameOf(who) === 'Me' ? 'Your account' : nameOf(who))}</h1><p>Your details and preferences, all in one place.</p></section><div class="pad">
 ${accountRow('guide', 'Getting started guide', gdSum())}
 ${sec('a-me', 'About you', esc(meSum(bodyInfo())), meForm)}
 ${GOOGLE.client ? sec('a-google', 'Google Sheets', gSum(), gBox) : ''}
 ${accountRow('mywhy', 'Pain and doctor’s advice', whySum(p))}
 ${accountRow('mygear', 'My equipment', esc(gearSum(p)))}
 ${accountRow('mygoals', 'Suggested food amounts', t === 'own' ? 'My own numbers' : t === 'me' ? 'Estimated for you' : 'Food label values')}
 ${sec('a-days', 'Usual training days', td.length ? td.slice().sort((a, b) => a - b).map(d => DAYS[d]).join(', ') : 'None picked', () => `<p>On these days, food amounts start on your training numbers. A logged workout always counts, whatever the day.</p><div class="chips">${DAYS.map((d, i) => chip('tday', i, d, td.includes(i))).join('')}</div>`)}
 ${sec('a-meals', 'Meal names', esc(meals().join(', ')), () => `<label for="mealtxt">One per line, in the order of your day</label><textarea id="mealtxt" style="min-height:220px">${esc(meals().join('\n'))}</textarea><button class="go" style="margin-top:12px" data-act="savemeals">Save meal names</button>`)}
 ${sec('a-look', 'Light or dark', LOOKS[look()], () => `<div class="chips">${Object.entries(LOOKS).map(([k, l]) => chip('look', k, l, look() === k)).join('')}</div><p class="soft small">This applies to this phone only.</p>`)}
 ${sec('a-units', 'Units and body diagram', `${kgs() ? 'Kilograms' : 'Pounds'}, ${p.body === 'w' ? 'female' : 'male'} figure`, () => `<div class="chips">${chip('accunit', 'lb', 'Pounds', !kgs())}${chip('accunit', 'kg', 'Kilograms', kgs())}</div><div class="chips">${chip('accbody', 'm', 'Male figure', p.body !== 'w')}${chip('accbody', 'w', 'Female figure', p.body === 'w')}</div>`)}
 ${sec('a-people', 'Who’s exercising', esc([nameOf(''), ...people().map(q => q.name)].join(', ')), () => `<p>Each person gets their own plan, food log and progress on this device.</p><div class="chips">${chip('person', '', nameOf(''), !who)}${people().map(q => chip('person', q.id, q.name, who === q.id)).join('')}</div>
 <form data-form="person"><label for="pname">Add a person</label><input id="pname" required maxlength="40" autocomplete="off" placeholder="Name"><button>Add</button></form>${who ? `<button class="txt" data-act="delperson">Remove ${esc(nameOf(who))} and all their data</button>` : ''}`)}
 ${sec('a-data', 'Backup', 'Save a copy, or bring one in', () => `<p>${linked() ? 'Your data is in your Google Sheets, with a copy on this device.' : 'Your data is saved in this browser on this device only.'} Download a backup now and then, especially before changing phones or clearing your browser.</p><div class="row"><button data-act="download">Download backup</button><button data-act="copy">Copy backup</button></div><h3>Bring in a backup</h3><p class="soft">Adds to what’s here. Matching records are replaced by the backup’s copy.</p><label for="bfile">Choose a backup file</label><input type="file" id="bfile" accept=".json,application/json,text/plain"><label for="btext" style="margin-top:12px">Or paste a copied backup</label><textarea id="btext" spellcheck="false"></textarea><button class="go" style="margin-top:12px" data-act="restore">Restore</button><p id="bsay" role="status"></p>`)}
 ${sec('a-credits', 'Credits', 'Where the exercises and food data come from', () => `<p class="small">Animations, muscle data and most instructions: <a href="https://github.com/laurentwu/open-exercises-dataset" target="_blank" rel="noopener">Open Exercises Dataset</a> by Laurent Wu, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, resized and combined. Videos: <a href="https://github.com/namnq/workout-free-videos" target="_blank" rel="noopener">Workout Free Videos</a>, CC0. Food data: U.S. Department of Agriculture, <a href="https://fdc.nal.usda.gov/" target="_blank" rel="noopener">FoodData Central</a>, Standard Reference 28. Scanned products: <a href="https://world.openfoodfacts.org" target="_blank" rel="noopener">Open Food Facts</a>, <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">Open Database License</a>. Barcode reading on iPhone: <a href="https://github.com/Sec-ant/barcode-detector" target="_blank" rel="noopener">barcode-detector</a> (MIT) and <a href="https://github.com/zxing-cpp/zxing-cpp" target="_blank" rel="noopener">ZXing-C++</a> (Apache 2.0). Written guides: <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noopener">Free Exercise DB</a>, public domain. Body diagram: <a href="https://github.com/HichamELBSI/react-native-body-highlighter" target="_blank" rel="noopener">react-native-body-highlighter</a>, copyright 2022 ELABBASSI Hicham, MIT License. Permission is granted free of charge to use, copy, modify and distribute it, provided this notice is included. It is provided “as is”, without warranty of any kind.</p><p class="small">KeeferForge’s own code and design © 2026, all rights reserved.</p>`)}
 <p class="small soft" style="margin-top:20px"><a href="privacy.html">Privacy policy</a> &nbsp; <a href="terms.html">Terms of service</a></p></div>`; };
const progress = () => { const w = all('w'), wk = monday(dayOf());
 const weeks = [...Array(8).keys()].map(i => { const s = shift(wk, (i - 7) * 7); return {s, n:w.filter(x => x.day >= s && x.day < shift(s, 7)).length}; }); // sessions in each of 8 weeks
 const top = Math.max(1, ...weeks.map(x => x.n)), pain = w.filter(x => x.after != null).slice(0, 10).reverse();   // last 10 with pain scores
 return `<section class="hero"><h1>${w.length ? `${w.length} ${w.length === 1 ? 'session' : 'sessions'} done` : 'Your progress starts here'}</h1><p>${w.length ? 'Every one counts.' : 'Finish a workout or log an activity and it will show up below.'}</p></section><div class="pad">
 <div class="trio"><div><div class="big">${weekDone()}</div>this week</div><div><div class="big">${w.reduce((t, x) => t + (x.mins || 0), 0)}</div>total minutes</div><div><div class="big">${new Set(w.map(x => x.day)).size}</div>active days</div></div>
 ${w.length ? `<h2>Sessions each week</h2><div class="bars" role="img" aria-label="Sessions per week: ${weeks.map(x => x.n).join(', ')}">${weeks.map(x => `<div><i style="height:${x.n / top * 100}%"></i></div>`).join('')}</div><div class="lab">${weeks.map(x => `<span>${x.n}</span>`).join('')}</div><p class="soft small">Eight weeks, this week on the right.</p>` : ''}
 ${best().length ? `<h2>Heaviest lifts</h2>${best().map(([id, w, u]) => `<div class="hist"><span>${esc(X[id].name)}</span><b>${w} ${esc(u)}</b></div>`).join('')}` : ''}
 ${pain.length ? `<h2>Pain before and after</h2><div class="bars" role="img" aria-label="${pain.map(x => `${x.before} before, ${x.after} after`).join('; ')}">${pain.map(x => `<div><i style="height:${x.before * 10}%"></i><i class="a" style="height:${x.after * 10}%"></i></div>`).join('')}</div><div class="lab">${pain.map(x => `<span>${x.before}→${x.after}</span>`).join('')}</div><p class="soft small">0 is none, 10 is the worst. Before on the left of each pair, after on the right.</p>` : ''}
 <h2>Log another activity</h2><form data-form="act"><div class="two"><div><label for="aname">Activity</label><input id="aname" required maxlength="60" placeholder="Walk" autocomplete="off"></div><div><label for="amin">Minutes</label><input id="amin" type="number" min="1" max="600" required inputmode="numeric"></div></div><label class="check"><input type="checkbox" id="atr">This was a training session (uses training-day food amounts)</label><button class="go">Log it</button></form>
 ${w.length ? `<h2>History</h2><ul class="list">${w.slice(0, 40).map(x => `<li><div class="grow"><h3>${esc(x.name)}</h3><span class="soft">${nice(x.day)}, ${esc(x.mins)} min${x.note ? '. ' + esc(x.note) : ''}</span></div><button class="txt" data-act="del" data-v="${x.id}">Delete</button></li>`).join('')}</ul>` : ''}</div>`; };

/* Draw the current tab. Values typed but not submitted are carried across. */
let shown = '';
/* =====================================================================
   SECTION 6D - SHARING WORKOUTS AND PLANS
   Like recipes, everything travels inside the link after the #:
     #workout=  one workout: its name, moves, sets and reps
     #plan=     goal, level, days and time, plus a list of workouts
   Sore areas, doctor's notes, body details and weights lifted are never
   put in a link, because those belong to the person sharing.
   ===================================================================== */
let sh = null;                                           // what someone shared with us: {kind, name, set, works:[{name, moves, on}], use, safe}
let sp = null;                                           // the "share my plan" screen: {next:true, ids:{<workout id>:true}}
// A move as a short list: [id, sets, reps or 0, seconds or 0, both sides]. And back again, with sensible limits
const slim = ms => ms.map(m => [m.id, m.sets, m.s ? 0 : m.r, m.s || 0, m.side ? 1 : 0]);
const within = (v, lo, hi, other) => Number.isFinite(+v) && +v >= lo ? Math.min(hi, Math.round(+v)) : other;
const grow = L => (Array.isArray(L) ? L : []).slice(0, 60).filter(m => Array.isArray(m) && typeof m[0] === 'string' && Object.hasOwn(X, m[0])).map(([id, sets, r, s, side]) => ({id, sets:within(sets, 1, 10, 1), side:side ? 1 : 0, ...(+s > 0 ? {s:within(s, 1, 3600, 30)} : {r:within(r, 1, 3600, 10)})}));
const workOf = w => Array.isArray(w) ? {name:String(w[0] || 'Shared workout').slice(0, 60), moves:grow(w[1]), on:true} : null;
// Read a workout or plan link. null if it isn't one, or nothing in it can be used
const unwork = text => { try { const [, kind, code] = String(text).match(/#(workout|plan)=([\w-]+)/) || []; if (!code || code.length > 60000) return null; const d = fromCode(code);
    if (kind === 'workout') { const w = workOf(d); return w?.moves.length ? {kind, name:w.name, works:[w], safe:true} : null; }
    const [focus, days, mins, lvl, L] = d, works = (Array.isArray(L) ? L : []).slice(0, 30).map(workOf).filter(w => w?.moves.length);
    return Object.hasOwn(FOCUS, focus) ? {kind, name:'Shared plan', set:{focus, days:within(days, 2, 6, 3), mins:within(mins, 10, 60, 20), lvl:LEVELS[lvl] ? +lvl : 1}, works, use:false, safe:true} : null; } catch { return null; } };
// Hand a link to the phone's share sheet, or copy it where there isn't one
const sendLink = async (title, hash) => { const url = location.origin + location.pathname + hash;
  try { if (navigator.share) await navigator.share({title, text:`${title}, from KeeferForge`, url}); else { await navigator.clipboard.writeText(url); note('Link copied. Paste it into a message.'); } } catch (e) { if (e.name !== 'AbortError') note('Couldn’t share the link. Try again.'); } };
// Open any kind of shared link. Returns false if it isn't one of ours
const openLink = text => { note(''); const m = unpack(text); if (m) { const {k, at, ...rest} = m; openMk({...rest, got:true}); return true; }
  const w = unwork(text); if (!w) return false; sh = w; sp = null; cw = null; pick = false; open = null; tab = 'Plan'; shown = ''; return true; };
const linkBox = () => lk ? '<form data-form="link" style="margin-top:12px"><label for="mlink">Paste the link someone shared</label><input id="mlink" required autocomplete="off"><button>Open</button></form>' : '';
const tickBox = (f, on, text, i = '') => `<label class="check"><input type="checkbox" id="sh-${f}${i}" data-in="sh" data-f="${f}" data-i="${i}" ${on ? 'checked' : ''}><span>${text}</span></label>`;

/* ----- Sending a plan: choose what goes in it ----- */
const nextUp = () => { const p = prof(), n = nextNo(); return [...Array(Math.min(p.days, 4)).keys()].map(i => ({name:`${FOCUS[p.focus]} ${i + 1}`, moves:build(p, n + i)})).filter(w => w.moves.length); };
const sendPlan = () => { const p = prof(), mineToo = all('c').filter(c => known(c.moves).length);
  return `<section class="hero"><h1>Share my plan</h1><p>${FOCUS[p.focus]}, ${LEVELS[p.lvl][0].toLowerCase()}, ${p.days} days a week, ${p.mins} minutes.</p></section><div class="pad"><h2>Include</h2><p class="soft">Your goal, level, days and session length always go along.</p>
  ${tickBox('next', sp.next, `<b>My next ${nextUp().length} sessions</b>, so they get the same moves, sets and reps`)}${mineToo.map(c => tickBox('id', sp.ids[c.id], `${esc(c.name)} <span class="soft">(${known(c.moves).length} moves)</span>`, c.id)).join('')}
  <p class="soft" style="margin-top:14px">Your pain and doctor’s notes, body details, equipment and weights aren’t shared.</p><button class="go" data-act="sendplan">Share link</button><button class="txt" data-act="shcancel">Cancel</button></div>`; };

/* ----- Receiving: look it over before anything is saved ----- */
// What to warn about for one move: sore areas it can aggravate, and equipment this person hasn't listed
const worry = (id, p) => { const e = X[id], bad = clash(e, p); return [bad.length ? `Can aggravate: ${bad.map(a => AREAS[a].toLowerCase()).join(', ')}` : '', hasFor(e, p) ? '' : `Needs ${e.eq.filter(q => !p.eq.includes(q)).map(q => EQUIP[q].toLowerCase()).join(', ') || 'different equipment'}`].filter(Boolean); };
const kept = (w, p) => sh.safe ? w.moves.filter(m => !clash(X[m.id], p).length) : w.moves;                                     // moves left after dropping ones that can aggravate
const sharedView = () => { const p = prof(), one = sh.kind === 'workout', sore = sh.works.some(w => w.moves.some(m => clash(X[m.id], p).length)), s = sh.set;
  const rows = w => `<ul class="list">${w.moves.map(m => { const bad = worry(m.id, p), out = sh.safe && clash(X[m.id], p).length; return moveRow(m).replace('</span></div></li>', `</span>${out ? '<br><span class="small" style="color:var(--hot)">Left out. ' : bad.length ? '<br><span class="small" style="color:var(--hot)">' : ''}${bad.length ? esc(bad.join('. ')) + '.</span>' : ''}</div></li>`); }).join('')}</ul>`;
  const n = sh.works.filter(w => w.on && kept(w, p).length).length, say = [n ? `Save ${one ? 'to my workouts' : `${n} ${n === 1 ? 'workout' : 'workouts'}`}` : '', sh.use ? 'change my plan' : ''].filter(Boolean).join(' and ');
  return `<section class="hero"><h1>${esc(sh.name)}</h1><p>Shared with you. ${one ? `${kept(sh.works[0], p).length} moves, about ${minutes(kept(sh.works[0], p))} minutes.` : 'Choose what to keep.'}</p></section><div class="pad" style="padding-top:8px">
  ${sore ? `<div class="warn" style="margin-top:14px"><p>Some moves here can aggravate your sore areas.</p>${tickBox('safe', sh.safe, 'Leave those moves out')}</div>` : ''}
  ${s ? `<h2>Plan settings</h2><p><b>Theirs:</b> ${FOCUS[s.focus]}, ${LEVELS[s.lvl][0].toLowerCase()}, ${s.days} days a week, ${s.mins} minutes.<br><b>Yours now:</b> ${FOCUS[p.focus]}, ${LEVELS[p.lvl][0].toLowerCase()}, ${p.days} days a week, ${p.mins} minutes.</p>${tickBox('use', sh.use, 'Use their settings for my plan')}${s.lvl > p.lvl ? `<p class="soft small">Their level is harder than yours. You can change it any time under Adjust plan.</p>` : ''}<p class="soft small">Your sore areas and equipment stay as they are, and your plan is still built around them.</p>` : ''}
  ${one ? `<h2>Moves</h2>${rows(sh.works[0])}` : sh.works.length ? `<h2>Workouts</h2>${sh.works.map((w, i) => `<div class="gear" style="padding:14px">${tickBox('on', w.on, `<b>${esc(w.name)}</b><br><span class="soft">${kept(w, p).length} moves, about ${minutes(kept(w, p))} min</span>`, i)}<details><summary>See the moves</summary>${rows(w)}</details></div>`).join('')}` : ''}
  <button class="go" style="margin-top:18px" data-act="shsave" ${say ? '' : 'disabled'}>${say ? say[0].toUpperCase() + say.slice(1) : 'Nothing chosen'}</button>${one ? `<button style="width:100%;margin-top:10px" data-act="shstart" ${n ? '' : 'disabled'}>Start it now</button>` : ''}<button class="txt" data-act="shcancel">${one ? 'Cancel' : 'Not now'}</button></div>`; };
// Save a workout, adding a number if that name is already used
const keepWork = (w, i) => { const have = new Set(all('c').map(c => c.name)); let name = w.name, n = 2; while (have.has(name)) name = `${w.name} (${n++})`; save(newId('c') + i, {k:'c', at:Date.now() - i, name, moves:kept(w, prof())}); };

/* =====================================================================
   SECTION 6C - GETTING STARTED GUIDE
   A checklist that opens for new people and stays in Account. Steps tick
   themselves off by looking at what's really been done on this phone.
     gd   = page showing: null (closed), 0 (the checklist), 1 and up (a step)
     trip = the step someone left to go and do something, so they can come back
   ===================================================================== */
let gd = null, trip = null, install = null;              // install = Android's own "add to Home Screen" prompt, if it offers one
let gm = {}; const GDKEY = 'keeferforge-guide';          // small marks kept on this phone: home (step done), tips (read), hide (card dismissed)
try { gm = JSON.parse(localStorage.getItem(GDKEY)) || {}; } catch {}
const keepGm = o => { gm = {...gm, ...o}; try { localStorage.setItem(GDKEY, JSON.stringify(gm)); } catch {} };
const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1), isDroid = /Android/.test(navigator.userAgent);      // newer iPads call themselves Macs
const onHome = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;                        // opened from the Home Screen icon
addEventListener('beforeinstallprompt', e => { e.preventDefault(); install = e; if (gd === 1) keepY(); });
addEventListener('appinstalled', () => { install = null; keepGm({home:1}); if (gd != null) keepY(); });
const ol = l => `<ol class="how">${l.filter(Boolean).map(x => `<li>${x}</li>`).join('')}</ol>`, go = (v, label, main) => `<button class="${main ? 'go' : ''}" data-act="gdgo" data-v="${v}">${label}</button>`;

/* Each step: its title, a one-line reason, whether it's done, and the directions */
const APPLE = () => ol(['Make sure you’re in <b>Safari</b>. If you opened this from a message or another app, open the same link in Safari first.', 'Tap the <b>Share</b> button, the square with an arrow pointing up. If you don’t see it, tap <b>⋯</b> first.', 'Scroll down and tap <b>Add to Home Screen</b>, then <b>Add</b>.', '<b>Close Safari and open KeeferForge from its new icon.</b> Carry on with this guide there.']) + '<p class="soft">The icon can keep its own separate records, so set everything up there rather than in Safari.</p>';
const DROID = () => (install ? '<button class="go" data-act="gdinstall">Add to Home Screen</button><p class="soft" style="margin-top:12px">Or do it yourself:</p>' : '') + ol(['Make sure you’re in <b>Chrome</b>. If you opened this from a message or another app, open the same link in Chrome first.', 'Tap <b>⋮</b> at the top right.', 'Tap <b>Add to Home screen</b>, then <b>Install</b> if it’s offered.', 'From now on, open KeeferForge from its new icon.']);
const STEPS = [
 {t:'Put it on your Home Screen', why:'Opens like any other app', done:() => onHome() || !!gm.home, body:() => onHome() ? '<p>You’re using it from your Home Screen, so this one’s done.</p>'
   : (isApple ? APPLE() : isDroid ? DROID() : `<h3>iPhone</h3>${APPLE()}<h3>Android</h3>${DROID()}<p class="soft">On a computer, a bookmark works fine.</p>`) + (gm.home ? '' : `<button data-act="gdhome">${isApple ? 'Use it in Safari instead' : 'I’ve done this'}</button>`)},
 {t:'Connect Google', why:'Keeps your records safe in your own Google Drive', done:() => !!(g.food && g.work), body:() => `${ol(['Tap <b>Sign in with Google</b> below and choose your own account.', 'Google may show a web address instead of the name KeeferForge. That’s expected. If there’s a box about Google Drive files, tick it.', 'Used KeeferForge before? Your sheets should be found and your plan brought back.', 'New here? Tap <b>Make one for me</b> under <b>Food</b>, wait for it to finish, then do the same under <b>Workouts</b>.'])}
   <p class="soft">Only pick <b>Choose one I have</b> if you already keep a food log with a tab called Daily Log. Most people should make new ones.</p><div style="margin:18px 0">${gBox(true)}</div>
   <details><summary>If something goes wrong</summary><ul class="how"><li><b>Nothing opens:</b> your browser may be blocking the pop-up. Allow pop-ups for this site and tap again.</li><li><b>Google says access is blocked:</b> you may be inside another app’s browser. Open the link in Safari or Chrome.</li><li><b>Google says it hasn’t checked this app:</b> continue only if you trust the person who sent you here. The option may be under Advanced.</li><li><b>Your sheets are missing:</b> check that you chose the same Google account as before.</li></ul></details>
   <p class="soft">KeeferForge can only open sheets it made or that you pick.${g.food && g.work ? '' : ' You can skip this and connect later, but until then your records are only on this phone.'}</p>`},
 {t:'Build your workout plan', why:'Fits your goals, equipment and any sore spots', done:() => !!prof(), body:() => prof() ? `<p>Your plan is <b>${FOCUS[prof().focus]}</b>, ${prof().days} days a week, ${prof().mins} minutes each.</p>${go('plan', 'Change my plan')}`
   : `${ol(['<b>Pain or doctor’s advice:</b> type what’s bothering you, or skip it.', '<b>Main goal:</b> pick what matters most right now.', '<b>Level:</b> choose Gentle if you’re new or getting back into it. You can move up any time.', '<b>Equipment:</b> tick what you have, and enter your lightest and heaviest weights so it only suggests ones you own. No equipment is fine.', '<b>Safety check:</b> read the list and tick anything that applies.', 'Tap <b>Build my plan</b> at the bottom.'])}${go('plan', 'Build my plan', 1)}`},
 {t:'Set your food amounts', why:'Daily calories and protein that fit you', opt:1, done:() => !!prof()?.nut?.mode, need:1, body:() => `<p>Until you do this, the app uses the standard amounts from food labels.</p>${ol(['Open <b>About you</b> and enter your age, height, weight and sex.', 'Open <b>Suggested amounts</b> and choose whether to have them estimated or to enter your own numbers.', 'Tap <b>Save</b>. You can change them any time in Account.'])}<div class="row">${go('me', 'About you')}${go('goals', 'Suggested amounts')}</div><p class="soft" style="margin-top:14px">If a doctor or dietitian has given you amounts, use theirs.</p>`},
 {t:'Log your first food', why:'Search, scan or type it in', need:1, done:() => all('f').length > 0, body:() => `${ol(['Open the <b>Food</b> tab.', '<b>Scan barcode</b> for anything in a package. Allow the camera when asked, and check the numbers against the label.', '<b>Search</b> for everything else, such as “banana”. Pick the serving and how many.', 'Tap <b>Add to today</b>.'])}${go('food', 'Open Food', 1)}<h3 style="margin-top:24px">Save time later</h3><ul class="how"><li><b>Same breakfast every day?</b> Log it once, then tap <b>Save as a meal</b>. Next time it’s one tap.</li><li><b>Cooked a big batch?</b> Tap <b>Make a recipe</b>, add what went in, and log it by the serving.</li></ul>`},
 {t:'Do your first workout', why:'Clips, timers and weights along the way', need:1, done:() => all('w').length > 0, body:() => `${ol(['Open <b>Today</b> and tap <b>Start workout</b>.', 'Rate your pain from 0 to 10, then tap <b>Begin</b>.', 'Watch the clip and follow the steps. For weights, enter how much you lifted and how many reps you did.', 'Tap <b>Done</b> after each set. The rest timer starts by itself.', 'If a move hurts, tap <b>This hurts</b> to drop it.', 'At the end, rate your pain again and tap <b>Save workout</b>.'])}${go('workout', 'Open today’s workout', 1)}<p class="soft" style="margin-top:14px">Stop if you get sharp or worsening pain, chest pain, dizziness or trouble breathing, and get medical help if you need it.</p>`},
 {t:'Everyday tips', why:'Syncing, fixing mistakes and getting help', done:() => !!gm.tips, body:() => `<ul class="how"><li><b>If you see a Sync button at the top,</b> tap it. Google’s sign-in lasts about an hour, so you’ll sometimes need to sign in again.</li><li><b>No signal?</b> Keep logging. Changes wait on your phone until you sync.</li><li><b>Made a mistake?</b> Tap <b>Edit</b> or <b>Delete</b> beside the entry, or fix it in your sheet.</li><li><b>In your sheets,</b> leave the KeeferForge ID column alone. It’s how the app matches each row.</li><li><b>Share</b> workouts and plans from the Plan tab, and meals and recipes from the Food tab. You send a link, and nothing private goes with it.</li><li><b>Updates</b> arrive by themselves. If something looks out of date, close the app fully and open it again.</li><li><b>Light or dark,</b> meal names, equipment and this guide are all under <b>Account</b>.</li><li><b>Stuck?</b> Email <a href="mailto:KeeferForge@gmail.com">KeeferForge@gmail.com</a>.</li></ul>`}];
const gdDone = () => STEPS.filter(s => s.done()).length, gdNext = () => STEPS.findIndex(s => !s.done()) + 1;                        // the first unfinished step, or 0
const gdSum = () => gdDone() === STEPS.length ? 'All done. Open it any time' : `${gdDone()} of ${STEPS.length} steps done`;

const TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>';
const guide = () => { const next = gdNext(), n = STEPS.length;
  if (!gd) return `<section class="hero"><h1>${prof() ? 'Getting started' : 'Welcome to KeeferForge'}</h1><p>${prof() ? gdSum() + '.' : 'Workouts built around your goals and equipment, and an easy way to track what you eat. This guide sets everything up, one step at a time.'}</p>
   ${next ? `<button class="go" style="margin-top:12px" data-act="gdstep" data-v="${next}">${gdDone() ? 'Continue' : 'Start'}</button>` : ''}</section><div class="pad"><ol class="steps">${STEPS.map((s, i) => `<li><button type="button" class="sechead" data-act="gdstep" data-v="${i + 1}"><i class="${s.done() ? 'ok' : ''}">${s.done() ? TICK : i + 1}</i><span class="grow"><b>${s.t}</b><span class="soft">${s.done() ? 'Done' : s.why + (s.opt ? ' (optional)' : '')}</span></span></button></li>`).join('')}</ol>
   ${prof() ? '<button class="txt" style="margin-left:-8px" data-act="gdclose">Close the guide</button>' : `<p class="soft" style="margin-top:18px">Used KeeferForge on another phone? Start with <b>Connect Google</b> to bring your plan back.</p><h2>What KeeferForge does</h2><p>KeeferForge is a free app that plans workouts, shows you how to do each move, and tracks your exercise, food and progress.</p>
   <h2>How it uses Google</h2><p>Connecting Google is optional. If you do, KeeferForge asks for access to only the Google Drive files it makes or that you pick. It uses them to save your food, workouts and plan in your own spreadsheets, and to show them on your other devices. The <a href="privacy.html">privacy policy</a> has the details.</p><button class="txt" style="margin-left:-8px" data-act="gdskip">Skip the guide and just build a plan</button><p class="small soft" style="margin-top:20px"><a href="privacy.html">Privacy policy</a> &nbsp; <a href="terms.html">Terms of service</a></p>`}</div>`;
  const s = STEPS[gd - 1], ok = s.done(), wait = s.need && !prof();                       // some steps only make sense once there's a plan
  return `<section class="hero"><p style="margin:0 0 8px">Step ${gd} of ${n}</p><div class="track"><i style="width:${gd / n * 100}%"></i></div><h1 style="margin-top:14px">${s.t}</h1><p>${s.why}.</p></section><div class="pad" style="padding-top:18px">
   ${ok && gd !== n ? `<p class="okay">${TICK}<span>Done</span></p>` : ''}${wait ? `<p>You’ll need a workout plan first.</p><button class="go" data-act="gdstep" data-v="3">Go to that step</button>` : s.body()}
   <div class="row gdnav"><button data-act="gdstep" data-v="${gd - 1}">Back</button><button data-act="gdstep" data-v="${gd === n ? 0 : gd + 1}">${gd === n ? 'Finish' : ok ? 'Next' : 'Skip for now'}</button></div></div>`; };
// While someone is off doing a step, this strip takes them back
const tripBar = () => trip ? `<div class="trip"><button data-act="gdback">Back to the guide</button><button data-act="gdend" aria-label="Close the guide">Close</button></div>` : '';
// A nudge on Today for anyone whose Google sheets aren't connected yet
const gdCard = () => who || gm.hide || !GOOGLE.client || (g.food && g.work) ? '' : `<div class="gear" style="padding:16px;margin-top:18px"><h3>Finish setting up</h3><p>Google isn’t ${linked() ? 'fully ' : ''}connected yet, so ${linked() ? 'some of ' : ''}your records are only on this phone.</p><div class="row"><button data-act="gdstep" data-v="2">Show me how</button><button class="txt" data-act="gdhide">Not now</button></div></div>`;

const render = () => {
  if (!ready) return;
  if (!prof() && !draft) draft = {...blank, areas:[], eq:[], skip:[], flags:[], openS:['a-google','why','goal','lvl','gear','safe'], fresh:1};       // first visit: start setup
  const key = gd != null ? 'guide' + gd + (gd ? '' : gdDone()) : draft ? 'setup' + who + (draft.view || '') : tab + (mk ? 'mk' + (mk.id || '') + mk.type + mk.items.length : '') + (ea?.id || '') + (open || '') + foodDay + (edit || '') + (food1?.id || '') + own + !!nd + (nd?.mode || '') + (cw ? 'cw' : '') + (sh ? 'sh' : sp ? 'sp' : '') + pick + who, same = key === shown, typed = {}, focus = document.activeElement?.id;
  if (same) document.querySelectorAll('#view input[id],#view textarea[id],#view select[id]').forEach(i => { typed[i.id] = i.type === 'checkbox' ? i.checked : i.value; });
  $('#view').innerHTML = gd != null ? guide() : tripBar() + (draft ? setup() : {Today:today, Plan:plan, Moves:moves, Food:food, Progress:progress, Account:account}[tab]());
  if (same) { for (const id in typed) { const i = document.getElementById(id); if (i) i.type === 'checkbox' ? i.checked = typed[id] : i.type !== 'file' && (i.value = typed[id]); } if (focus) document.getElementById(focus)?.focus({preventScroll:true}); }
  else scrollTo(0, 0);
  shown = key;
  $('#tabs').parentElement.style.display = (draft || gd != null) && !prof() ? 'none' : '';  // hide tabs until there is a plan
  badge(); $('#bar').hidden = !prof(); $('#mename').textContent = nameOf(who) === 'Me' ? 'Account' : nameOf(who); $('#me').toggleAttribute('aria-current', tab === 'Account');
  $('#tabs').innerHTML = TABS.map(t => `<button data-act="tab" data-v="${t}" ${!draft && gd == null && t === tab ? 'aria-current="page"' : ''}>${t}</button>`).join('');
};

/* =====================================================================
   SECTION 7 - WORKOUT PLAYER
   W holds the live workout. Each step is one set (or one side of a hold).
   ===================================================================== */
const begin = (name, ms, planned) => { if (!ms.length) return;
  const steps = ms.flatMap(m => [...Array(m.sets).keys()].flatMap(i => m.s && m.side       // timed holds: a step per side
    ? ['first side', 'other side'].map(side => ({...m, set:i + 1, label:side})) : [{...m, set:i + 1, label:m.side ? 'each side' : ''}]));
  W = {name, plan:!!planned, steps, i:0, stage:'before', before:0, after:0, start:0, end:0, left:0, did:[], sets:[], cur:null};
  paint(); $('#player').querySelector('button')?.focus();
  try { navigator.wakeLock?.request('screen').catch(() => {}); } catch {}                   // keep the screen on if allowed
};
const scale = (k, v) => `<label for="pain">Pain right now: <span id="painv">${v}</span> out of 10</label><input type="range" id="pain" data-in="${k}" min="0" max="10" value="${v}">`;
const painTip = v => v >= 7 ? '<div class="warn"><h3>That’s a lot of pain</h3><p>Skip exercise today. If it lasts, keeps coming back or is getting worse, call your doctor. Call 911 for numbness around the groin, new bladder or bowel trouble, or weakness in both legs.</p></div>' : '';

const paint = () => { const el = $('#player'); el.hidden = !W; document.body.style.overflow = W ? 'hidden' : ''; if (!W) return;
  const s = W.steps[W.i], e = s && X[s.id];
  if (W.stage === 'before') el.innerHTML = `<div class="stage"><button data-act="quit">Close</button>${X[W.steps[0].id].g != null ? anim(X[W.steps[0].id]) : demo(W.steps[0].id)}</div><div class="body"><h1>${esc(W.name)}</h1><p>Clear some floor space. Mild effort or stretching is fine. Stop any move that causes sharp, spreading or worsening pain.</p>${scale('before', W.before)}<div id="tip">${painTip(W.before)}</div><p></p><button class="go" id="begin" data-act="begin" ${W.before >= 7 ? 'disabled' : ''}>Begin</button></div>`;
  else if (W.stage === 'after') el.innerHTML = `<div class="stage"><h1 style="padding:26px 0 18px">${W.did.length ? 'Nicely done' : 'Finish up'}</h1></div><div class="body"><p>You did ${W.did.length} of ${W.steps.length} sets.</p>${records().map(x => `<div class="won"><b>New record!</b> ${esc(X[x.id].name)}: ${recordSay(x)}</div>`).join('')}${scale('after', W.after)}<div id="tip">${painTip(W.after)}</div><label for="wnote" style="margin-top:16px">Note (optional)</label><input id="wnote" maxlength="200" placeholder="Left side felt tight"><p></p><button class="go" data-act="savework" ${W.did.length ? '' : 'disabled'}>Save workout</button><button class="txt" data-act="discard">Don’t save</button></div>`;
  else { const rest = W.stage === 'rest', won = rest && records().find(x => x.i === W.i - 1);             // did the set just finished break a record?
    el.innerHTML = `<div class="stage"><div class="row"><button data-act="finish">End</button><span class="grow" style="text-align:right">${W.i + 1} of ${W.steps.length}</span></div><div class="prog"><i style="width:${W.i / W.steps.length * 100}%"></i></div>${demo(s.id)}</div>
    <div class="body">${won ? `<div class="won" role="status"><b>New record!</b> ${esc(X[won.id].name)}: ${recordSay(won)}</div>` : ''}<h1>${rest ? 'Rest. Next: ' : ''}${esc(e.name)}</h1><p class="soft">${[s.sets > 1 && `Set ${s.set} of ${s.sets}`, s.label].filter(Boolean).join(', ')}</p>
    <div class="clock" id="clock">${rest || s.s ? '' : s.r + ' reps'}</div>${!rest && W.cur ? liftBox(s.id) : ''}<ol style="padding-left:22px">${e.cue.map(c => `<li>${esc(c)}</li>`).join('')}</ol><p><a href="${esc(video(e))}" target="_blank" rel="noopener">Watch on YouTube</a></p><details><summary style="padding:10px 0;font-weight:600;cursor:pointer">Muscles used</summary>${bodyMap(e.on, e.also)}${muscleKey(e.on, e.also)}</details>
    ${rest ? '<button class="go" data-act="gonow">I’m ready</button><button style="width:100%;margin-top:10px" data-act="longer">Rest 30 seconds more</button>' : s.s ? `<button class="go" data-act="timer" id="timer">${W.end ? 'Pause' : W.left < s.s ? 'Resume' : 'Start timer'}</button>` : '<button class="go" data-act="done">Done</button>'}
    <div class="row" style="justify-content:space-between;margin-top:8px"><button class="txt" data-act="prev" ${W.i ? '' : 'disabled'}>Previous</button><button class="txt" data-act="hurts">This hurts</button><button class="txt" data-act="skip">Skip</button></div></div>`; clock(); } };

// Weight and reps boxes for loaded moves, with last time's numbers as a guide
const liftBox = id => { const e = X[id], p = prof() || blank, h = lifts(id)[0], all = weights(e, p), u = p.unit || 'lb', k = loadKind(e, p), s = W.steps[W.i];
  const per = k === 'dumbbells' && e.id !== 'o-dumbbell-goblet-squat' ? 'each dumbbell' : k === 'barbell' ? 'bar included' : k === 'tonal' ? 'as shown on Tonal' : '';
  const nailed = h && h.unit === u && !rises()[0] && h.sets.every(x => +x.w > 0 && +x.r >= s.r), was = nailed && Math.min(...h.sets.map(x => +x.w)), up = nailed && nextWeight(was, 1, e, p);   // every rep done last time?
  const tip = !h ? 'Start light. The last few reps should feel hard but controlled.' : `Last time (${nice(h.day)}): ${esc(setText(h))}.` + (!nailed ? '' : up > was ? ` You did every rep. If it felt controlled, try ${up} ${u}.` : ' That’s your heaviest. Add a rep or two, or lower more slowly.');
  return `<label for="lw">Weight in ${u}${per ? ` <span class="soft small">(${per})</span>` : ''}</label><div class="lift"><button data-act="lighter" aria-label="Lighter">−</button><input id="lw" type="number" inputmode="decimal" min="0" max="2000" step="any" enterkeyhint="done" data-in="lift" data-f="w" value="${esc(W.cur.w)}"><button data-act="heavier" aria-label="Heavier">+</button></div>
  <label for="lr" style="margin-top:10px">Reps done</label><input id="lr" type="number" inputmode="numeric" min="0" max="999" enterkeyhint="done" data-in="lift" data-f="r" value="${esc(W.cur.r)}"><p class="soft">${tip}${all ? ` Your range: ${all[0]} to ${all.at(-1)} ${u}.` : ''}</p>`; };
// Load step i, optionally with a rest first
const goTo = (i, rest) => { if (i >= W.steps.length) { W.stage = 'after'; W.after = W.before; W.end = 0; return paint(); }
  if (i < W.i) { W.did = W.did.filter(d => d.i < i); W.sets = W.sets.filter(d => d.i < i); }      // going back redoes that set
  const s = W.steps[i], prev = W.steps[W.i];
  W.i = i; W.stage = rest ? 'rest' : 'work'; W.left = s.s || 0; W.end = rest ? Date.now() + restOf(prev.id) * 1000 : 0;
  // Start from this session's last weight for the move, or else last time's
  const was = [...W.sets].reverse().find(x => x.id === s.id) || lifts(s.id)[0]?.sets.at(-1);
  W.cur = X[s.id].load && s.r ? {w:fit(was?.w ?? '', X[s.id], prof() || blank), r:s.r} : null; paint(); $('#player').scrollTop = 0; };
const doneStep = () => { const id = W.steps[W.i].id; W.did.push({i:W.i, id}); if (W.cur) W.sets.push({i:W.i, id, w:W.cur.w, r:W.cur.r});
  if (records().some(x => x.i === W.i)) try { navigator.vibrate?.([80, 60, 80, 60, 200]); } catch {}      // a little celebration
  goTo(W.i + 1, true); };
// Timers compare against the real clock, so they stay right if the phone sleeps
const clock = () => { if (!W || !$('#clock') || (W.stage !== 'rest' && !W.steps[W.i].s)) return;
  const left = W.end ? Math.max(0, Math.ceil((W.end - Date.now()) / 1000)) : W.left;
  $('#clock').textContent = left + ' s';
  if (W.end && left <= 0) { try { navigator.vibrate?.(200); } catch {} W.stage === 'rest' ? goTo(W.i) : doneStep(); } };
setInterval(clock, 250);

/* =====================================================================
   SECTION 8 - WHAT EACH BUTTON DOES
   One listener covers the page; data-act names the entry, v is its value.
   ===================================================================== */
const flip = (list, v) => list.includes(v) ? list.filter(x => x !== v) : [...list, v];       // add or remove v from a vector
const setProf = ch => save(mine('profile'), {...prof(), ...ch});
let backTab = 'Moves', backY = 0;                           // where to return after viewing a move
const keepY = () => { const y = scrollY; render(); scrollTo(0, y); };                       // redraw without jumping
const swapMoves = (i, j) => { [cw.moves[i], cw.moves[j]] = [cw.moves[j], cw.moves[i]]; shown = ''; keepY(); return false; };
const gearSet = (k, f, v) => { draft.gear = draft.gear || {}; draft.gear[k] = {...draft.gear[k], [f]:v}; };          // record one equipment detail
const ACT = {
  // Getting started guide
  guide: () => { gd = 0; trip = null; }, gdstep: v => { const n = +v; if (gd === STEPS.length && !n) keepGm({tips:1}); gd = n; trip = null; }, gdclose: () => { gd = null; }, gdskip: () => { gd = null; }, gdend: () => { trip = null; keepY(); return false; }, gdhide: () => { keepGm({hide:1}); },
  gdhome: () => { keepGm({home:1}); gd = 2; }, gdinstall: () => { const p = install; install = null; p?.prompt(); p?.userChoice.then(c => { if (c.outcome === 'accepted') keepGm({home:1}); keepY(); }); return false; },
  gdback: () => { gd = trip; trip = null; nd = null; if (prof()) draft = null; },
  gdgo: v => { trip = gd; gd = null; ({plan:() => { if (prof()) ACT.adjust(); }, me:() => ACT.aboutme(), goals:() => ACT.mygoals(), food:() => { ACT.tab('Food'); }, workout:() => { ACT.tab('Today'); }})[v](); },
  tab: v => { gd = null; tab = v; open = null; edit = null; food1 = null; own = false; nd = null; mf = null; pick = false; draft = prof() ? null : draft; }, open: v => { backTab = tab; backY = scrollY; tab = 'Moves'; open = v; draft = null; }, close: () => { open = null; const y = backY; tab = backTab; if (cw && !pick) tab = 'Plan'; render(); scrollTo(0, y); return false; },
  more: () => { lim += 30; $('#res').innerHTML = results(); return false; },
  // Building your own workout
  newcw: () => { cw = {name:'', moves:[]}; }, dropcw: () => { cw = null; }, editcw: v => { cw = {id:v, name:items[v].name, moves:known(items[v].moves).map(m => ({...m}))}; }, copystart: v => { cw = {name:v, moves:starter(preset(v))}; },
  pick: () => { pick = true; tab = 'Moves'; open = null; }, endpick: () => { pick = false; open = null; tab = 'Plan'; }, peek: v => { backTab = 'Plan'; backY = scrollY; tab = 'Moves'; open = v; },
  add: (v, b) => { cw.moves.push(fresh(v, X[v].type === 'str' ? 3 : 1)); if (open) return; const n = cw.moves.length; b.textContent = 'Added'; $('.pickbar span').textContent = `${cw.name || 'New workout'}: ${n} ${n === 1 ? 'move' : 'moves'}`; return false; },
  addto: v => { cw = cw || {name:'', moves:[]}; cw.moves.push(fresh(v, X[v].type === 'str' ? 3 : 1)); tab = 'Plan'; open = null; },
  cwup: v => swapMoves(+v, +v - 1), cwdown: v => swapMoves(+v, +v + 1), cwout: v => { cw.moves.splice(+v, 1); shown = ''; keepY(); return false; },
  savecw: () => { save(cw.id || newId('c'), {k:'c', at:cw.id ? items[cw.id].at : Date.now(), name:cw.name.trim() || 'My workout', moves:cw.moves}); cw = null; },
  startcw: v => begin(items[v].name, known(items[v].moves)), startst: v => begin(v, starter(preset(v))),
  // People sharing the account
  person: v => { who = v; try { localStorage.setItem('keeferforge-who', v); } catch {} mk = null; ea = null; undo = null; sh = null; sp = null; cw = null; edit = null; food1 = null; nd = null; mf = null; draft = null; tab = 'Today'; },
  delperson: (v, b) => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Tap again to delete everything for ' + nameOf(who); return false; } const id = who; ACT.person(''); for (const k of Object.keys(items)) if (k === id || items[k]?.who === id) put(k, null); },
  swap: () => { asFig = !asFig; },                       // video or figure on a move's page
  example: () => { draft.text = 'My doctor says my posture is what’s bothering my back'; $('#say').value = draft.text; draft.areas = readNote(draft.text); draft.focus = 'posture'; },
  gym: () => { const extra = draft.eq.filter(k => k === 'tonal'); draft.eq = GYM.every(k => draft.eq.includes(k)) ? extra : [...GYM, ...extra]; },
  // Changing units converts the weights already entered, to the nearest half
  unit: v => { if (v === (draft.unit || 'lb')) return; const now = JSON.stringify(draft.gear || {});
    if (draft.prev?.after === now && draft.prev.unit === v) { draft.gear = JSON.parse(draft.prev.gear); draft.prev = null; draft.unit = v; shown = ''; keepY(); return false; }   // straight back again: restore the exact numbers
    const f = v === 'kg' ? 1 / 2.2046 : 2.2046, half = n => Math.round(n * f * 2) / 2;
    for (const g of Object.values(draft.gear || {})) { for (const k of ['min','max','step']) if (g[k]) g[k] = Math.max(.5, half(+g[k])); if (g.list) g.list = parseList(g.list).map(half).join(', '); }
    draft.prev = {unit:draft.unit || 'lb', gear:now, after:JSON.stringify(draft.gear || {})};
    draft.unit = v; shown = ''; keepY(); return false; },
  benchkind: v => { gearSet('bench', 'kind', v); }, model: v => { gearSet('tonal', 'model', v); }, only: v => setProf({only:v}), body: v => { draft.body = v; },
  area: v => { draft.areas = flip(draft.areas, v); }, focus: v => { draft.focus = v; draft.chose = 1; }, mins: v => { draft.mins = +v; }, days: v => { draft.days = +v; }, lvl: v => { draft.lvl = +v; }, eq: v => { draft.eq = flip(draft.eq, v); const k = 'g-' + v; draft.openS = (draft.openS || []).filter(x => x !== k); if (draft.eq.includes(v)) draft.openS.push(k); }, unhide: v => { draft.skip = flip(draft.skip, v); },
  saveplan: () => { if (draft.flags.length) return; const {flags, chose, prev, view, openS, fresh, ...p} = draft; save(mine('profile'), p); draft = null; if (!view || view === 'plan') tab = 'Today'; if (trip) { gd = trip; trip = null; } },          // back to the guide if that's where they came from
  mygear: () => { ACT.adjust(); draft.view = 'gear'; draft.openS = []; }, mywhy: () => { ACT.adjust(); draft.view = 'why'; draft.openS = ['why','safe']; },
  // Open or close setup sections
  sec: v => { if (draft) draft.openS = flip(draft.openS || [], v); else accOpen = flip(accOpen, v); keepY(); return false; }, secall: () => { const every = SECS.every(isOpen); draft.openS = every ? [] : [...new Set([...(draft.openS || []), ...SECS])]; keepY(); return false; },
  adjust: () => { draft = {...blank, ...prof(), gear:JSON.parse(JSON.stringify(prof().gear || {})), flags:[], openS:['goal','lvl','time'], view:'plan'}; }, cancel: () => { draft = null; if (!prof()) ACT.person(''); }, switch: v => setProf({focus:v}),
  hide: v => setProf({skip:[...prof().skip, v]}), show: v => setProf({skip:prof().skip.filter(x => x !== v)}),
  startplan: () => begin(FOCUS[prof().focus], build(prof(), nextNo()), true), quick: v => { const ms = quick(QUICK[v]); if (ms.length) begin(v, ms); },
  day: v => { undo = null; ea = null; const d = shift(foodDay, +v); if (d <= dayOf()) foodDay = d; edit = null; food1 = null; own = false; },
  water: v => { const id = mine('h-' + foodDay), n = Math.max(0, (items[id]?.n || 0) + +v); save(id, {k:'h', day:foodDay, n, at:Date.now()}); },
  again: v => { if (mk) { mkAdd(itemOf(items[v])); return false; } undo = null; const {id, ...f} = {id:v, ...items[v]}; save(newId('f'), {...f, day:foodDay, meal:guess(), at:Date.now()}); }, editfood: v => { const f = items[v]; prod = null; edit = v; own = false; food1 = f.f && foodBy(f.f) ? {id:f.f, q:f.q, i:f.i} : null; if (!food1) own = true; render(); $('.pickfood,form[data-form=food]')?.scrollIntoView({block:'center'}); return false; },
  // Barcode scanner
  scan: () => { openScan(); return false; }, scanoff: () => { closeScan(); return false; }, scanretry: () => { lookUp(prod.code); return false; }, fixprod: () => { const v = items[mine(food1.id)]; if (v) prod = {...v, fix:true}; showPick(); return false; },
  scanlight: (v, b) => { if (!cam?.stream) return false; cam.lit = !cam.lit; b.setAttribute('aria-pressed', cam.lit); cam.stream.getVideoTracks()[0].applyConstraints({advanced:[{torch:cam.lit}]}).catch(() => {}); return false; },
  stopedit: () => { prod = null; edit = null; food1 = null; own = false; keepY(); return false; },
  pickfood: v => { food1 = {id:v, q:1, i:0}; edit = null; keepY(); $('.pickfood').scrollIntoView({block:'center'}); return false; }, ownfood: () => { own = true; keepY(); return false; },
  // Save a food chosen from the list, keeping how it was measured so it can be edited
  savefood: () => { const f = foodBy(food1.id), q = +food1.q; if (!(q > 0)) return false; const [l] = sizes(f)[food1.i], old = edit && items[edit];
    if (mk) { mkAdd({name:f.name, q, u:l, f:f.id, i:+food1.i, ...worth(f, q, food1.i)}); return false; }                // building a meal or recipe
    undo = null;
    save(edit || newId('f'), {k:'f', day:old?.day || foodDay, at:old?.at || Date.now(), name:f.name, meal:$('#fmeal').value, note:$('#fnote').value.trim(), f:f.id, q, i:+food1.i, amt:amtOf(q, l), ...(f.recipe ? {m:f.id.slice(2)} : {}), ...worth(f, q, food1.i)}); food1 = null; edit = null; fq = ''; shown = ''; keepY(); return false; },
  // Sharing workouts and plans
  sharecw: v => { sendLink(items[v].name, '#workout=' + toCode([items[v].name, slim(known(items[v].moves))])); return false; }, sharetoday: () => { const p = prof(); sendLink(FOCUS[p.focus] + ' workout', '#workout=' + toCode([FOCUS[p.focus], slim(build(p, nextNo()))])); return false; },
  shareplan: () => { sp = {next:true, ids:{}}; }, sendplan: () => { const p = prof(), works = [...(sp.next ? nextUp() : []), ...all('c').filter(c => sp.ids[c.id]).map(c => ({name:c.name, moves:known(c.moves)}))]; sendLink('My workout plan', '#plan=' + toCode([p.focus, p.days, p.mins, p.lvl, works.map(w => [w.name, slim(w.moves)])])).then(() => { sp = null; render(); }); return false; },
  shcancel: () => { sh = null; sp = null; }, shstart: () => { const w = sh.works[0], ms = kept(w, prof()); sh = null; begin(w.name, ms); },
  shsave: () => { const p = prof(), L = sh.works.filter(w => w.on && kept(w, p).length), used = sh.use; L.forEach(keepWork); if (used) setProf(sh.set); sh = null; shown = ''; render(); note([L.length ? `Saved under My workouts.` : '', used ? 'Your plan now uses their settings.' : ''].join(' ').trim()); const said = $('#note').textContent; setTimeout(() => { if ($('#note').textContent === said) note(''); }, 6000); return false; },
  // Saved meals and recipes. A meal logs at once; a recipe asks how much
  addmeal: v => { const m = items[v]; if (!m) return; if (m.type === 'recipe') { food1 = {id:'r-' + v, q:1, i:0}; edit = null; own = false; prod = null; undo = null; keepY(); $('.pickfood')?.scrollIntoView({block:'center'}); return false; } logMeal(m); shown = ''; keepY(); $('#undo')?.scrollIntoView({block:'center'}); return false; },
  eachamt: v => { ea = v && ea?.id !== v ? {id:v, qs:items[v].items.map(t => t.q)} : null; shown = ''; keepY(); return false; }, addeach: () => { logMeal(items[ea.id], ea.qs); shown = ''; keepY(); $('#undo')?.scrollIntoView({block:'center'}); return false; },
  undomeal: () => { for (const id of undo.ids) put(id, null); undo = null; shown = ''; keepY(); return false; }, allmeals: () => { allm = true; keepY(); return false; },
  keepmeal: v => { openMk({meal:v, items:all('f').filter(f => f.day === foodDay && f.meal === v).sort((a, b) => a.at - b.at).map(itemOf)}); }, newrecipe: () => { openMk({type:'recipe'}); }, editmeal: v => { openMk({...JSON.parse(JSON.stringify(items[v])), id:v}); },
  linkbox: () => { lk = !lk; keepY(); $('#mlink')?.focus(); return false; },
  sharemeal: v => { sendLink(items[v].name, '#meal=' + pack(items[v])); return false; },
  mktype: v => { mk.type = v; if (v === 'recipe' && !(+mk.servings > 1)) mk.servings = 4; shown = ''; keepY(); return false; }, mkdrop: v => { mk.items.splice(+v, 1); mk.qs.splice(+v, 1); shown = ''; keepY(); return false; }, stopmk: () => { mk = null; food1 = null; own = false; prod = null; fq = ''; },
  savemk: () => { const name = String(mk.name).trim(), rec = mk.type === 'recipe', bad = !name ? 'Give it a name first.' : !mk.items.length ? 'Add at least one food first.' : rec && !(+mk.servings > 0) ? 'Enter how many servings it makes.' : mk.qs.some(q => !(+q > 0)) ? 'Every amount needs to be more than 0. Use Remove to take a food out.' : '';
    if (bad) { mk.msg = bad; keepY(); return false; }
    save(mk.id || newId('m'), {k:'m', at:(mk.id && items[mk.id]?.at) || Date.now(), type:mk.type, name, meal:rec ? '' : mk.meal, servings:rec ? +mk.servings : 1, grams:rec && +mk.grams > 0 ? +mk.grams : '', items:mk.items.map((t, i) => rescale(t, +mk.qs[i]))});
    mk = null; food1 = null; own = false; fq = ''; lk = false; undo = null; },
  delmk: (v, b) => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Tap to confirm'; return false; } put(mk.id, null); mk = null; },
  // Google Sheets
  gsign: () => { signIn(() => linked() ? sync() : findSheets()); return false; }, gsync: () => { if (signedIn()) sync(); else signIn(sync); return false; }, gnow: () => { sync(); return false; },
  gmake: (v, b) => { if (!signedIn()) { signIn(() => ACT.gmake(v)); return false; } if (b) b.disabled = true; makeSheet(v).then(() => { shown = shown || 'x'; keepY(); }); return false; }, gpick: v => { if (signedIn()) pickSheet(v); else signIn(() => pickSheet(v)); return false; },
  gtrust: () => { g.trust = 1; delete g.lost; keepG(); if (signedIn()) sync(); else signIn(sync); return false; }, grefill: () => { delete g.lost; for (const k of ['food', 'work']) if (g[k]) g[k].first = true; keepG(); if (signedIn()) sync(); else signIn(sync); return false; },
  gunlink: (v, b) => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Tap again. The sheet itself stays in your Drive'; return false; } delete g[v]; for (const id in g.out) if (sheetOf(g.out[id]) === v) delete g.out[id]; if (v === 'food') { delete g.lib; delete g.goals; } keepG(); keepY(); return false; },
  gout: () => { if (signedIn()) google.accounts.oauth2.revoke(token, () => {}); token = null; g = {out:{}}; keepG(); say('Disconnected. Your sheets are still in your Drive, and this device keeps its copy.'); keepY(); return false; },
  // Account screen
  aboutme: () => { nd = null; tab = 'Account'; accOpen = ['a-me']; }, mygoals: () => { tab = 'Food'; ACT.goals(); }, mesex: v => { mf.sex = v; },
  saveme: () => { const {name, ...me} = mf; mf = null; accOpen = accOpen.filter(k => k !== 'a-me'); if (who) { put(who, {...items[who], name:name?.trim() || items[who].name}); setProf({me}); } else setProf({me, name:name?.trim() || ''}); shown = ''; keepY(); return false; },
  tday: v => setProf({tdays:flip(prof().tdays || [], +v)}), accbody: v => setProf({body:v}),
  look: v => { try { if (v) localStorage.setItem(LOOK, v); else localStorage.removeItem(LOOK); } catch {} wear(); },
  savemeals: () => { const l = [...new Set($('#mealtxt').value.split('\n').map(x => x.trim().slice(0, 40)).filter(Boolean))].slice(0, 20); accOpen = accOpen.filter(k => k !== 'a-meals'); setProf({meals:l, mw:1}); shown = ''; keepY(); return false; },
  // Changing units here also converts the equipment weights
  accunit: v => { if (v === (prof().unit || 'lb')) return; ACT.adjust(); draft.prev = prof().unitBack || null; ACT.unit(v); const {gear, unit, prev} = draft; draft = null; mf = null; setProf({gear, unit, unitBack:prev || null}); shown = ''; },   // unitBack lets a switch straight back restore the exact weights
  // Mark a day by hand; choosing what the app already worked out clears the mark
  daykind: v => { const id = mine('t-' + foodDay), had = items[id]; if (had) put(id, null); if (dayKind(foodDay).v !== v) save(id, {k:'t', day:foodDay, v, at:Date.now()}); },
  // Suggested amounts screen
  goals: () => { nd = JSON.parse(JSON.stringify(prof().nut || {})); }, closegoals: () => { nd = null; }, nmode: v => { nd.mode = v; }, nset: v => { const [k, x] = v.split(':'); nd[k] = x; },
  savegoals: () => { for (const x of [nd.own, nd.rest]) if (x && +x.cal < 1200) x.cal = ''; setProf({nut:nd}); nd = null; if (trip) { gd = trip; trip = null; } },
  // Deleting asks for a second tap, so a slip can't lose a record
  del: (v, b) => { if (b.dataset.sure) { put(v, null); if (edit === v) edit = null; } else { b.dataset.sure = 1; b.textContent = 'Tap to confirm'; return false; } },
  download: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(items, null, 1)], {type:'application/json'})); a.download = `keeferforge-backup-${dayOf()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); return false; },
  restore: () => { const file = $('#bfile').files[0], finish = t => { const say = restore(t); shown = ''; keepY(); const el = $('#bsay'); if (el) el.textContent = say; };
    if (file) file.text().then(finish, () => finish('')); else finish($('#btext').value); return false; },
  copy: (v, b) => { navigator.clipboard.writeText(JSON.stringify(items, null, 1)).then(() => { b.textContent = 'Copied'; }, () => { b.textContent = 'Copying was blocked'; }); return false; }
};
const stepWeight = d => { W.cur.w = nextWeight(W.cur.w, d, X[W.steps[W.i].id], prof() || blank); $('#lw').value = W.cur.w; };
// Buttons inside the workout player; these repaint the player, not the page
const PLAY = {
  quit: () => { W = null; paint(); }, begin: () => { W.start = Date.now(); goTo(0); }, done: doneStep, gonow: () => goTo(W.i), prev: () => goTo(W.i - 1), skip: () => goTo(W.i + 1),
  timer: () => { if (W.end) { W.left = Math.max(1, Math.ceil((W.end - Date.now()) / 1000)); W.end = 0; } else W.end = Date.now() + W.left * 1000; $('#timer').textContent = W.end ? 'Pause' : 'Resume'; clock(); },
  swap: () => { asFig = !asFig; if (W.stage !== 'rest' && W.end) { W.left = Math.max(1, Math.ceil((W.end - Date.now()) / 1000)); W.end = 0; } paint(); }, // pauses a running hold
  // Pain: drop every remaining set of this move
  hurts: () => { const id = W.steps[W.i].id; W.steps = W.steps.filter((s, i) => i < W.i || s.id !== id); goTo(W.i); },
  // Step through the weights they own
  lighter: () => stepWeight(-1), heavier: () => stepWeight(1),
  longer: () => { W.end += 30000; clock(); },
  finish: () => { W.stage = 'after'; W.after = W.before; W.end = 0; paint(); }, discard: () => { W = null; paint(); },
  savework: () => { save(newId('w'), {k:'w', at:Date.now(), day:dayOf(), name:W.name, plan:W.plan, mins:Math.max(1, Math.round((Date.now() - W.start) / 60000)), before:W.before, after:W.after, moves:W.did.map(d => d.id), unit:prof()?.unit || 'lb', sets:W.sets.map(({id, w, r}) => ({id, w, r})), note:$('#wnote').value.trim()}); W = null; paint(); tab = 'Progress'; open = null; render(); }
};
document.addEventListener('click', ev => { const b = ev.target.closest('[data-act]'); if (!b || b.disabled) return;
  if (PLAY[b.dataset.act] && W) return PLAY[b.dataset.act]();
  if (ACT[b.dataset.act]?.(b.dataset.v, b) !== false) render(); });

// Enter closes the phone's keyboard for any box that isn't in a form. iPhones do this on
// their own, but Android doesn't. Boxes in a form keep submitting it, as usual
document.addEventListener('keydown', ev => { const i = ev.target; if (ev.key === 'Enter' && i.tagName === 'INPUT' && !i.form && !/^(checkbox|radio|range|file|button)$/.test(i.type)) { ev.preventDefault(); i.blur(); } });

// Typing and sliders: update only the part that depends on them
document.addEventListener('input', ev => { const i = ev.target, k = i.dataset.in; if (!k) return;
  if (k === 'say') { const old = readNote(draft.text), now = readNote(i.value); draft.areas = [...new Set([...draft.areas.filter(a => !old.includes(a) || now.includes(a)), ...now.filter(a => !old.includes(a))])]; draft.text = i.value; $('#areas').innerHTML = areaChips();
    if (!draft.chose && !prof()) { draft.focus = now.some(a => ['posture','neck','upper','low'].includes(a)) ? 'posture' : 'strength'; const box = $('#goals'); if (box) box.innerHTML = goalChips(); $('#sum-goal').textContent = FOCUS[draft.focus]; }
    $('#sum-why').textContent = whySum(draft); }   // suggest a goal until they pick one
  if (k === 'find') { find[i.dataset.f] = i.value; lim = 30; $('#res').innerHTML = results(); }
  if (k === 'gear') { gearSet(i.dataset.i, i.dataset.f, i.value); $(`#g-${i.dataset.i}-say`).textContent = gearSay(draft, i.dataset.i); $(`#sum-g-${i.dataset.i}`).textContent = rangeOf(draft, i.dataset.i); const all = $('#sum-gear'); if (all) all.textContent = gearSum(draft); }
  if (k === 'fq') { fq = i.value; $('#fhits').innerHTML = foodHits(); }
  if (k === 'pf') { food1[i.dataset.f] = i.value; $('#pfacts').innerHTML = facts(worth(foodBy(food1.id), food1.q, food1.i)); }
  if (k === 'sh') { const f = i.dataset.f, v = i.checked; if (f === 'next') sp.next = v; else if (f === 'id') sp.ids[i.dataset.i] = v; else { if (f === 'on') sh.works[+i.dataset.i].on = v; else sh[f] = v; const inside = [...document.querySelectorAll('#view details')].map(d => d.open); keepY(); document.querySelectorAll('#view details').forEach((d, n) => { d.open = inside[n]; }); } }
  if (k === 'mk') { const f = i.dataset.f, n = +i.dataset.i; if (f === 'q') { mk.qs[n] = i.value; const t = mk.items[n]; if (+i.value > 0 && t.cal !== '' && t.cal != null) $('#mkc' + n).textContent = num(rescale(t, +i.value).cal); } else mk[f] = i.value; mk.msg = ''; $('#view .warn')?.remove(); const box = $('#mktot'); if (box) box.innerHTML = mkTotal(); }
  if (k === 'ea') ea.qs[+i.dataset.i] = i.value;
  if (k === 'nd') { const f = i.dataset.f, v = +i.value || '';
    if (f === 'n-special') nd.special = i.checked; if (f === 'n-two') { nd.two = i.checked; shown = ''; keepY(); return; }
    if (f.startsWith('r-')) nd.rest = {...nd.rest, [f.slice(2)]:v};
    if (f.startsWith('o-')) nd.own = {...nd.own, [f.slice(2)]:v}; $('#nsum').innerHTML = goalSum(); }
  // Body details: height is kept in cm and weights in kg, whatever units are typed
  if (k === 'me') { const f = i.dataset.f, v = +i.value || '', kg = n => n && (kgs() ? n : n / 2.2046);
    if (f === 'name') mf.name = i.value; if (f === 'age' || f === 'bmr') mf[f] = v; if (f === 'w' || f === 'ffm') mf[f] = kg(v); if (f === 'cm') mf.h = v;
    if (f === 'ft' || f === 'in') mf.h = +$('#m-ft').value ? (+$('#m-ft').value * 12 + +$('#m-in').value) * 2.54 : ''; }
  if (k === 'cwname') cw.name = i.value;
  if (k === 'cw') cw.moves[i.dataset.i][i.dataset.f] = Math.max(1, Math.min(+i.max, Math.round(+i.value) || 1));
  if (k === 'lift') W.cur[i.dataset.f] = i.value === '' ? '' : Math.max(0, +i.value);
  if (k === 'flag') { draft.flags = FLAGS.map((_, n) => n).filter(n => $('#flag' + n).checked); $('#flagbox').innerHTML = flagBox(); $('#sum-safe').textContent = safeSum(draft); $('#makeplan').disabled = !!draft.flags.length; }
  if (k === 'before' || k === 'after') { W[k] = +i.value; $('#painv').textContent = i.value; $('#tip').innerHTML = painTip(W[k]); if (k === 'before') $('#begin').disabled = W.before >= 7; } });

// Forms: food entries and other activities
document.addEventListener('submit', ev => { ev.preventDefault(); const val = id => $('#' + id).value.trim();
  if (ev.target.dataset.form === 'code') { const code = tidy(val('scancode')); if (!code) return scanSay('That number doesn’t look right. Type every digit under the barcode, including the small ones at each end.'); closeScan(); lookUp(code); return; }
  if (ev.target.dataset.form === 'prod') { if (val('pr-name') && val('pr-size')) saveProd(val); return; }
  if (ev.target.dataset.form === 'link') { if (!openLink(val('mlink'))) return note('That doesn’t look like a KeeferForge link. Copy the whole link and try again.'); note(''); lk = false; render(); return; }
  if (ev.target.dataset.form === 'food') { if (!val('fname')) return; const old = edit && items[edit], v = Object.fromEntries(NUT.map(([n]) => [n, val('f-' + n) === '' ? '' : Math.max(0, +val('f-' + n))]));
    if (v.cal === '' && v.pro !== '' && v.carb !== '' && v.fat !== '') v.cal = Math.round(v.pro * 4 + v.carb * 4 + v.fat * 9);     // work out calories from the three macros
    if (mk) { mkAdd({name:val('fname'), q:1, u:val('famt'), ...v}); return; }                               // building a meal or recipe
    undo = null;
    save(edit || newId('f'), {k:'f', day:old?.day || foodDay, at:old?.at || Date.now(), name:val('fname'), meal:val('fmeal'), amt:val('famt'), note:val('fnote'), ...v}); edit = null; own = false; }
  else if (ev.target.dataset.form === 'person') { if (!val('pname')) return; const id = newId('q'); put(id, {k:'q', name:val('pname'), at:Date.now()}); ACT.person(id); render(); return; }
  else { if (!val('aname')) return; save(newId('w'), {k:'w', at:Date.now(), day:dayOf(), name:val('aname'), mins:+val('amin'), tr:$('#atr').checked}); }
  shown = ''; const y = scrollY; render(); scrollTo(0, y); });                           // clear the form, stay in place

/* =====================================================================
   SECTION 9 - GOOGLE SHEETS
   Each person's sheets are the main record and this device keeps a copy.
     Food sheet:    "Daily Log" (one row per food) and "Food Library"
     Workout sheet: "Workouts" (one row per session), "Sets" (one row per
                    weighted set) and "App Data" (settings, as text)
   Every row carries a KeeferForge ID, so a fix made here changes the same
   row, and a fix made in the sheet shows up here at the next sync.
   Permission is limited to files made by this app or picked by the person.
   ===================================================================== */
// From the KeeferForge project in Google Cloud. Both are public by design: Google
// only accepts them from this site's address, and neither one opens anyone's files.
const GOOGLE = {client:'339505318501-rnt421ik3364alj912qoh2qqeir4ivga.apps.googleusercontent.com', key:'AIzaSyBXRW0NVH-P6dSMxaMj4y3K0QeI2xcjF4Q'};
const SCOPE = 'https://www.googleapis.com/auth/drive.file';
const GKEY = 'keeferforge-google';
// g.food and g.work = {id, name}; g.out = ids changed here but not yet in the sheet, with their kind;
// g.lib = the person's own food library; g.at = time of the last good sync
let g = {out:{}}, token = null, tokenEnd = 0, busy = false, again = 0, gsay = '', later = 0;
try { g = {out:{}, ...JSON.parse(localStorage.getItem(GKEY))}; } catch {}
const keepG = () => { try { localStorage.setItem(GKEY, JSON.stringify(g)); } catch {} };
const linked = () => !!(g.food || g.work);
const signedIn = () => token && Date.now() < tokenEnd;
const sheetOf = k => k === 'f' || k === 'b' || k === 'm' ? 'food' : 'work';        // which sheet a kind of record lives in
const waiting = () => Object.values(g.out).filter(k => g[sheetOf(k)]).length;

// Called after every save. Only the first person on this device syncs.
const changed = (id, val, old) => { const v = val || old; if (!v || v.who || v.k === 'q' || !g[sheetOf(v.k)]) return;
  g.out[id] = v.k; keepG(); badge(); if (signedIn()) { clearTimeout(later); later = setTimeout(sync, 1200); } };

/* ----- Signing in ----- */
const script = src => new Promise((ok, no) => { if (document.querySelector(`script[src="${src}"]`)) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { s.remove(); no(Error('offline')); }; document.head.append(s); });
const GSI = 'https://accounts.google.com/gsi/client';
let client = null, onToken = null;
// Load Google's sign-in code ahead of the tap, because phones only allow a pop-up right after a tap
const readyGoogle = async () => { if (client || !GOOGLE.client) return; await script(GSI);
  client = google.accounts.oauth2.initTokenClient({client_id:GOOGLE.client, scope:SCOPE,
    callback:r => { if (!r.access_token || !google.accounts.oauth2.hasGrantedAllScopes(r, SCOPE)) { say('Google didn’t give permission. Try again and tick the box for your Drive files.'); return; }
      token = r.access_token; tokenEnd = Date.now() + (r.expires_in - 60) * 1000; const f = onToken; onToken = null; say(''); f?.(); },
    error_callback:() => say('The Google window closed before you finished signing in.')}); };
const signIn = then => { if (!client) { readyGoogle().catch(() => say('Couldn’t reach Google. Check your signal.')); return say('Getting Google ready. Tap again in a moment.'); }
  onToken = then; client.requestAccessToken({prompt:''}); };
const say = t => { gsay = t; const el = $('#gsay'); if (el) el.textContent = t; badge(); };

/* ----- Talking to Google ----- */
const SHEETS = 'https://sheets.googleapis.com/v4/spreadsheets';
const call = async (url, method = 'GET', body) => { if (!signedIn()) throw Error('signin');
  const a = await fetch(url, {method, headers:{Authorization:'Bearer ' + token, ...(body && {'Content-Type':'application/json'})}, body:body && JSON.stringify(body)});
  if (a.status === 401) { token = null; throw Error('signin'); }
  if (a.status === 403 || a.status === 404) throw Error('noaccess'); if (!a.ok) throw Error('google ' + a.status);
  return a.status === 204 ? null : a.json(); };
const quoted = (tab, cells) => encodeURIComponent(`'${tab.replace(/'/g, "''")}'!${cells}`);
const letter = n => { let s = ''; for (n++; n; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; };   // 0 is A, 26 is AA
// Text goes in with a leading apostrophe so Sheets never reads it as a formula or a date
const lit = v => v === '' || v == null ? '' : "'" + v;
// Dates come back as days since 30 Dec 1899, or as typed text
const readDay = v => typeof v === 'number' ? new Date(Date.UTC(1899, 11, 30) + Math.floor(v) * 864e5).toISOString().slice(0, 10) : /^\d{4}-\d\d-\d\d/.test(v) ? String(v).slice(0, 10) : '';
const readNum = v => v === '' || v == null ? '' : typeof v === 'number' ? Math.round(v * 100) / 100 : (m => m ? +m[0] : '')(String(v).replace(/,/g, '').match(/-?\d+(\.\d+)?/));

/* ----- The three synced tables -----
   cols: [field, heading, how to recognise it in an existing sheet, type]
   Types: d = date, t = text, n = number. "id" is always last. */
const ID = ['id', 'KeeferForge ID', /keeferforge id/i, 't'];
const TABLES = {
 food:{tab:'Daily Log', kinds:['f'], cols:[['day','Date',/^date/i,'d'],['meal','Meal Category',/^meal(?!.*note)/i,'t'],['name','Food Item',/^food/i,'t'],['amt','Portion / Serving',/portion|serving/i,'t'],['cal','Calories (kcal)',/^calorie/i,'n'],['pro','Protein (g)',/^protein/i,'n'],['fat','Fat (g)',/^fat/i,'n'],['carb','Carbs (g)',/^carb/i,'n'],['note','Meal Notes',/note/i,'t'],['fib','Fiber (g)',/^fib/i,'n'],['sat','Saturated Fat (g)',/^sat/i,'n'],['na','Sodium (mg)',/^sodium/i,'n'],ID],
   ok:r => r.day && r.name,
   // Keep the "how it was measured" details only while the row still matches them
   make:(r, old) => { const same = old && old.amt === r.amt && +old.cal === +r.cal && old.f; return {k:'f', ...r, meal:r.meal || 'Snack', ...(same ? {f:old.f, q:old.q, i:old.i, ...(old.m ? {m:old.m} : {})} : {})}; }},
 work:{tab:'Workouts', kinds:['w'], cols:[['day','Date',/^date/i,'d'],['name','Workout',/^workout/i,'t'],['mins','Minutes',/^minute/i,'n'],['before','Pain Before (0-10)',/before/i,'n'],['after','Pain After (0-10)',/after/i,'n'],['tr','Training Day',/^training/i,'t'],['list','Exercises',/^exercises/i,'t'],['note','Notes',/note/i,'t'],['more','App Details',/^app details/i,'t'],ID],
   ok:r => r.day && r.name,
   row:v => ({...v, tr:v.tr || v.moves?.length ? 'Yes' : 'No', list:[...new Set(v.moves || [])].map(m => X[m]?.name || m).join(', '), more:JSON.stringify({moves:v.moves, plan:v.plan, unit:v.unit})}),
   make:r => { let m = {}; try { m = JSON.parse(r.more || '{}'); } catch {} return {k:'w', at:r.at, day:r.day, name:r.name, mins:r.mins, note:r.note, tr:/^y/i.test(r.tr), ...(m.moves ? {moves:m.moves, plan:!!m.plan, unit:m.unit} : {}), ...(r.after === '' ? {} : {before:r.before || 0, after:r.after})}; }},
 data:{tab:'App Data', kinds:['p','h','c','t'], cols:[['kind','Type (please don’t edit this tab)',/^type/i,'t'],['json','Data',/^data/i,'t'],ID], ok:r => r.json && r.id,
   row:v => ({kind:{p:'Profile', h:'Water', c:'Saved workout', t:'Training or rest day'}[v.k], json:JSON.stringify(v)}), make:r => { try { return JSON.parse(r.json); } catch { return null; } }}};
const SETS = ['Date','Workout','Exercise','Set','Weight','Unit','Reps','Exercise ID','Workout ID'];
const LIB = ['Food Item','Brand / Source','Serving Size','Calories (kcal)','Protein (g)','Fat (g)','Carbs (g)','Notes'];

// Read one tab as rows of plain values
const readTab = async (sid, tab) => (await call(`${SHEETS}/${sid}/values/${quoted(tab, 'A1:Z')}?valueRenderOption=UNFORMATTED_VALUE`)).values || [];
const write = (sid, data) => data.length ? call(`${SHEETS}/${sid}/values:batchUpdate`, 'POST', {valueInputOption:'USER_ENTERED', data}) : null;
// Add rows below everything already in the tab, growing the sheet if it's full
const addRows = async (sid, tab, info, after, rows) => { if (!rows.length) return;
  const short = after + rows.length - info.rows; if (short > 0) { await call(`${SHEETS}/${sid}:batchUpdate`, 'POST', {requests:[{appendDimension:{sheetId:info.id, dimension:'ROWS', length:short + 100}}]}); info.rows += short + 100; }
  await write(sid, [{range:`'${tab}'!A${after + 1}`, values:rows}]); };
// Delete rows (numbered from 0), last first so the others don't shift
const dropRows = (sid, info, at) => at.length ? call(`${SHEETS}/${sid}:batchUpdate`, 'POST', {requests:[...at].sort((a, b) => b - a).map(i => ({deleteDimension:{range:{sheetId:info.id, dimension:'ROWS', startIndex:i, endIndex:i + 1}}}))}) : null;

// Find the heading row and which column holds what; add any columns that are missing
const layout = async (sid, t, rows, info) => { const need = t.cols.filter(c => !['fib','sat','na','id'].includes(c[0])).slice(0, 3);
  const head = rows.findIndex((r, i) => i < 30 && need.every(c => r.some(x => c[2].test(String(x).trim())))); if (head < 0) throw Error('headings:' + t.tab);
  const at = {}; for (const c of t.cols) { const i = rows[head].findIndex((x, n) => c[2].test(String(x).trim()) && !Object.values(at).includes(n)); if (i >= 0) at[c[0]] = i; }
  let next = Math.max(rows[head].length, ...rows.slice(head + 1).map(r => r.length)); const miss = t.cols.filter(c => !(c[0] in at));
  if (next + miss.length > info.cols) { const length = next + miss.length - info.cols; await call(`${SHEETS}/${sid}:batchUpdate`, 'POST', {requests:[{appendDimension:{sheetId:info.id, dimension:'COLUMNS', length}}]}); info.cols += length; }
  await write(sid, miss.map(c => { at[c[0]] = next++; return {range:`'${t.tab}'!${letter(at[c[0]])}${head + 1}`, values:[[c[1]]]}; }));
  return {head, at}; };

/* Sync one table, sheet first:
   1. read the rows, giving an ID to any typed straight into the sheet
   2. send this device's waiting changes
   3. replace this device's copy with what the sheet says */
const syncTable = async (sid, t, info, first) => { const rows = await readTab(sid, t.tab), {head, at} = await layout(sid, t, rows, info), got = {}, place = {}, fresh = [];
  // When a sheet is first linked, a row without an ID may be an entry this device already has
  // (say, from a copy of the same sheet). "twins" groups those by content so they pair up instead of doubling.
  const same = v => JSON.stringify([v.day, v.meal, v.name, v.amt || '', String(v.cal ?? '')]), inSheet = new Set(rows.map(x => x[at.id])), twins = {};
  if (first && t.tab === 'Daily Log') for (const [id, v] of Object.entries(items)) if (v.k === 'f' && !v.who && !inSheet.has(id)) (twins[same(v)] = twins[same(v)] || []).push(id);
  for (let i = head + 1; i < rows.length; i++) { const cell = k => rows[i][at[k]] ?? '', r = Object.fromEntries(t.cols.map(([k, , , type]) => [k, type === 'd' ? readDay(cell(k)) : type === 'n' ? readNum(cell(k)) : String(cell(k)).trim()]));
    if (!t.ok(r)) continue; let {id, ...v} = r;
    if (!/^[\w-]{1,90}$/.test(id) || place[id] != null) { id = twins[same(r)]?.shift() || newId(t.kinds[0]) + i; fresh.push({range:`'${t.tab}'!${letter(at.id)}${i + 1}`, values:[[lit(id)]]}); }   // typed in the sheet, or a copied row
    place[id] = i; const old = items[id]; v.at = old?.at || (v.day ? toDate(v.day).getTime() + 4e7 + i * 1000 : Date.now()); const x = t.make(v, old); if (x) got[id] = x; }
  await write(sid, fresh);
  const local = Object.entries(items).filter(([, v]) => t.kinds.includes(v.k) && !v.who);
  // First time together: anything only on this device gets added, and the sheet wins where both have it
  if (first) for (const [id, v] of local) if (place[id] == null) g.out[id] = v.k; else delete g.out[id];
  // Safety stop: a sheet that lost most of its rows is more likely an accident than a wish
  const known = local.filter(([id]) => !g.out[id]).length, lost = local.filter(([id]) => !g.out[id] && place[id] == null).length;
  if (!first && !g.trust && known > 10 && lost > known / 2) throw Error('lost:' + lost);
  const out = Object.entries(g.out).filter(([, k]) => t.kinds.includes(k)).map(([id]) => [id, items[id]]), edit = [], add = [], drop = [];
  for (const [id, v] of out) { if (!v) { if (place[id] != null) drop.push(place[id]); continue; }
    const r = {...(t.row ? t.row(v) : v), id}, cells = t.cols.map(([k, , , type]) => [at[k], type === 't' ? lit(r[k]) : r[k] ?? '']);
    if (place[id] != null) edit.push(...cells.map(([c, x]) => ({range:`'${t.tab}'!${letter(c)}${place[id] + 1}`, values:[[x]]})));   // cell by cell, so other columns aren't touched
    else { const line = Array(Math.max(...Object.values(at)) + 1).fill(''); for (const [c, x] of cells) line[c] = x; add.push(line); } }
  let last = head; rows.forEach((r, i) => { if (i > head && r.some(x => x !== '')) last = i; });
  await write(sid, edit); await addRows(sid, t.tab, info, last + 1, add); await dropRows(sid, info, drop);
  // Only now is it safe to forget those changes, unless one changed again meanwhile
  const safe = clean(got); for (const [id, v] of out) { if (items[id] === v) delete g.out[id]; if (items[id]) safe[id] = items[id]; else delete safe[id]; }
  for (const [id, v] of Object.entries(items)) if (t.kinds.includes(v.k) && !v.who && !safe[id] && !g.out[id]) delete items[id];
  for (const id in safe) if (t.kinds.includes(safe[id].k)) items[id] = safe[id];
  return out; };

// The Sets tab: write sets for new workouts, clear those of deleted ones, then read weights back
const syncSets = async (sid, info, sent) => { let rows = await readTab(sid, 'Sets'); const have = new Set(rows.slice(1).map(r => r[8])), gone = sent.filter(([, v]) => !v).map(([id]) => id);
  const add = sent.filter(([id, v]) => v?.sets?.length && !have.has(id)).flatMap(([id, v]) => { const n = {}; return v.sets.map(s => [v.day, lit(v.name), lit(X[s.id]?.name || s.id), n[s.id] = (n[s.id] || 0) + 1, s.w ?? '', v.unit || 'lb', s.r ?? '', lit(s.id), lit(id)]); });
  await addRows(sid, 'Sets', info, Math.max(1, rows.length), add); await dropRows(sid, info, rows.flatMap((r, i) => i && gone.includes(r[8]) ? [i] : []));
  if (add.length || gone.length) rows = await readTab(sid, 'Sets');
  const by = {}; for (const r of rows.slice(1)) if (r[8] && r[7]) (by[r[8]] = by[r[8]] || []).push({id:String(r[7]), w:readNum(r[4]), r:readNum(r[6])});
  for (const [id, v] of Object.entries(items)) if (v.k === 'w' && !v.who && v.moves) items[id] = {...v, sets:(by[id] || []).filter(s => /^[\w-]+$/.test(s.id))}; };

/* The person's own food library, shown first in food search. Rows with a
   barcode pair up with scanned products both ways; other rows are only read,
   never changed. Extra columns are added the first time a product is saved. */
const LIBCOLS = [['name',/^food item/i,'Food Item','t'],['brand',/^brand/i,'Brand / Source','t'],['size',/^serving/i,'Serving Size','t'],['cal',/^calorie/i,'Calories (kcal)'],['pro',/^protein/i,'Protein (g)'],['fat',/^fat/i,'Fat (g)'],['carb',/^carb/i,'Carbs (g)'],['fib',/^fib/i,'Fiber (g)'],['sat',/^sat/i,'Saturated Fat (g)'],['na',/^sodium/i,'Sodium (mg)'],['code',/^barcode/i,'Barcode','t']];
const DISH = 'KeeferForge recipe';                       // the brand that marks a recipe's line in the library
const syncLib = async (sid, tabs, first) => { const mineB = () => Object.entries(items).filter(([, v]) => v.k === 'b' && !v.who), done = id => { delete g.out[id]; };
  if (first) for (const [id] of mineB()) g.out[id] = 'b';                               // a newly linked sheet gets every product saved here
  const out = Object.entries(g.out).filter(([, k]) => k === 'b').map(([id]) => [id, items[id]]);
  if (!tabs['Food Library']) { if (!out.length && !Object.values(items).some(m => m.k === 'm' && m.type === 'recipe' && !m.who)) return; await wantTab(sid, tabs, 'Food Library', LIB); }
  const info = tabs['Food Library'], rows = await readTab(sid, 'Food Library'), h = rows.findIndex((r, i) => i < 30 && r.some(x => /^food item/i.test(x)) && r.some(x => /^calorie/i.test(x)));
  if (h < 0) { out.forEach(([id]) => done(id)); return; }                                 // no headings to go by: keep products on this device only
  const at = {}; for (const [k, re] of LIBCOLS) at[k] = rows[h].findIndex(x => re.test(String(x).trim()));
  // Read every row: barcoded ones by code, the rest as plain library foods
  const cell = (r, k) => at[k] < 0 ? '' : r[at[k]] ?? '', where = {}, seen = new Set(), lib = [], dishes = [];
  rows.forEach((r, i) => { const name = String(cell(r, 'name')).trim(); if (i <= h || !name || !cell(r, 'size')) return;      // skips averages and unnamed rows
    const raw = String(cell(r, 'code')).replace(/\D/g, ''), code = raw && tidy(raw.length > 8 ? raw.padStart(13, '0') : raw.padStart(8, '0')), nums = Object.fromEntries(NUT.map(([k]) => [k, readNum(cell(r, k))]));   // a typed number may have lost its leading zeros
    if (cell(r, 'brand') === DISH) { dishes.push({i, name, size:String(cell(r, 'size')), ...nums}); return; }
    if (code) { if (!where['b-' + code]) where['b-' + code] = {i, v:{k:'b', code, at:items['b-' + code]?.at || Date.now(), name, brand:String(cell(r, 'brand')), size:String(cell(r, 'size')), ...nums}}; return; }
    const id = 'lib-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 70); if (seen.has(id)) return; seen.add(id);
    lib.push({id, name, size:String(cell(r, 'size')), brand:String(cell(r, 'brand')), per:NUT.map(([k]) => nums[k] === '' ? null : nums[k])}); });
  // Recipes also get a line here, so the library is complete. They're worked out from the recipe, so the app's version wins
  const dish = Object.entries(items).filter(([, m]) => m.k === 'm' && !m.who && m.type === 'recipe').map(([, m]) => { const p = perServing(m); return {name:m.name, brand:DISH, size:+m.grams > 0 ? `1 serving (${Math.round(m.grams / m.servings)} g)` : '1 serving', code:'', ...Object.fromEntries(NUT.map(([k]) => [k, p[k] == null ? '' : +p[k].toFixed(k === 'cal' || k === 'na' ? 0 : 1)]))}; });
  const low = v => String(v).trim().toLowerCase(), wanted = new Set(dish.map(d => low(d.name))), stale = dishes.filter((d, n) => !wanted.has(low(d.name)) || dishes.findIndex(x => low(x.name) === low(d.name)) !== n).map(d => d.i);
  const moved = dish.flatMap(d => { const old = dishes.find(x => low(x.name) === low(d.name)); return old && old.size === d.size && NUT.every(([k]) => old[k] === d[k]) ? [] : [[old?.i ?? -1, d]]; });       // new or changed: [row, or -1, values]
  // Send waiting products: change the matching row, or add a new one
  const send = out.filter(([id, v]) => v && !(first && where[id]));                        // on first linking, the sheet's version wins
  const add = [];                                                                             // new lines, added last so row numbers stay true until then
  if (send.length || moved.length) { let next = Math.max(...rows.slice(h).map(r => r.length)); const miss = LIBCOLS.filter(([k]) => at[k] < 0);
    if (next + miss.length > info.cols) { await call(`${SHEETS}/${sid}:batchUpdate`, 'POST', {requests:[{appendDimension:{sheetId:info.id, dimension:'COLUMNS', length:next + miss.length - info.cols}}]}); info.cols = next + miss.length; }
    await write(sid, miss.map(([k, , head]) => { at[k] = next++; return {range:`'Food Library'!${letter(at[k])}${h + 1}`, values:[[head]]}; }));
    const cells = v => LIBCOLS.map(([k, , , t]) => [at[k], t === 't' ? lit(v[k]) : v[k] ?? '']);
    const jobs = [...send.map(([id, v]) => [where[id]?.i ?? -1, v]), ...moved];
    await write(sid, jobs.filter(([i]) => i >= 0).flatMap(([i, v]) => cells(v).map(([c, x]) => ({range:`'Food Library'!${letter(c)}${i + 1}`, values:[[x]]}))));
    for (const [i, v] of jobs) if (i < 0) { const line = Array(Math.max(...Object.values(at)) + 1).fill(''); for (const [c, x] of cells(v)) line[c] = x; add.push(line); } }
  await dropRows(sid, info, stale);                                                            // recipes since renamed or deleted; only lines this app wrote
  // "append" finds the end of the table itself, so it can't land on rows something else just added
  if (add.length) await call(`${SHEETS}/${sid}/values/${quoted('Food Library', `A${h + 1}:${letter(Math.max(...Object.values(at)))}${h + 1}`)}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`, 'POST', {values:add});
  const sent = new Set(send.map(([id]) => id)); for (const [id, v] of out) if (items[id] === v) done(id);
  for (const [id] of mineB()) if (!where[id] && !sent.has(id) && !g.out[id]) delete items[id];                    // removed in the sheet
  for (const id in where) if (!sent.has(id) && !g.out[id]) items[id] = where[id].v;                               // added or fixed in the sheet
  const names = new Set([...mineB().map(([, v]) => v.name.toLowerCase()), ...wanted]); g.lib = lib.filter(f => !(/^auto added/i.test(f.brand) && names.has(f.name.toLowerCase()))).slice(0, 1000); };   // hide auto-added copies of scanned products

/* The "Meals and Recipes" tab: one row for each food in a meal or recipe, with the
   name and serving details repeated so every row makes sense by itself. Rows with the
   same ID belong together. A changed recipe has its rows removed and written again. */
const DISHCOLS = [['name','Name','t'],['type','Type','t'],['servings','Servings Made'],['grams','Cooked Weight (g)'],['meal','Usual Meal','t'],['food','Food','t'],['q','Amount'],['u','Unit','t'],['cal','Calories (kcal)'],['pro','Protein (g)'],['fat','Fat (g)'],['carb','Carbs (g)'],['fib','Fiber (g)'],['sat','Saturated Fat (g)'],['na','Sodium (mg)'],['more','App Details','t'],['id','KeeferForge ID','t']];
const syncMeals = async (sid, tabs, first) => { const T = 'Meals and Recipes', here = () => Object.entries(items).filter(([, v]) => v.k === 'm' && !v.who), requeue = () => { for (const [id] of here()) g.out[id] = 'm'; };
  if (!tabs[T]) { requeue(); if (!here().length) { for (const id in g.out) if (g.out[id] === 'm') delete g.out[id]; return; } await wantTab(sid, tabs, T, DISHCOLS.map(c => c[1])); }     // new, or deleted by accident: write everything
  const info = tabs[T], rows = await readTab(sid, T), h = rows.findIndex((r, i) => i < 30 && r.includes('Food') && r.includes('Name')); if (h < 0) throw Error('headings:' + T);
  const at = Object.fromEntries(DISHCOLS.map(([k, head]) => [k, rows[h].indexOf(head)])), cell = (r, k) => at[k] < 0 ? '' : r[at[k]] ?? ''; if (Object.values(at).some(i => i < 0)) throw Error('headings:' + T);
  // Gather rows into recipes. A row typed in without an ID joins the recipe of the same name, or starts a new one
  const group = {}, byName = {}, fresh = [];
  rows.forEach((r, i) => { const name = String(cell(r, 'name')).trim(), id = String(cell(r, 'id')); if (i > h && name && /^[\w-]{1,90}$/.test(id)) byName[name.toLowerCase()] ??= id; });
  rows.forEach((r, i) => { const name = String(cell(r, 'name')).trim(), food = String(cell(r, 'food')).trim(); if (i <= h || !name || !food) return; let id = String(cell(r, 'id'));
    if (!/^[\w-]{1,90}$/.test(id)) { id = byName[name.toLowerCase()] ??= newId('m') + i; fresh.push({range:`'${T}'!${letter(at.id)}${i + 1}`, values:[[lit(id)]]}); }
    const [f, n] = String(cell(r, 'more')).split('|'), v = group[id] ??= {rows:[], v:{k:'m', at:items[id]?.at || Date.now(), name, type:/^r/i.test(cell(r, 'type')) ? 'recipe' : 'meal', servings:readNum(cell(r, 'servings')), grams:readNum(cell(r, 'grams')), meal:String(cell(r, 'meal')), items:[]}};
    v.rows.push(i); v.v.items.push({name:food, q:readNum(cell(r, 'q')), u:String(cell(r, 'u')), ...(f ? {f, i:+n || 0} : {}), ...Object.fromEntries(NUT.map(([k]) => [k, readNum(cell(r, k))]))}); });
  await write(sid, fresh);
  if (first) { for (const [id] of here()) if (!group[id]) g.out[id] = 'm'; else delete g.out[id]; } else if (!Object.keys(group).length && here().length > 1) requeue();       // an emptied tab is more likely a slip than a wish
  const out = Object.entries(g.out).filter(([, k]) => k === 'm').map(([id]) => [id, items[id]]), gone = out.flatMap(([id]) => group[id]?.rows || []);
  // Remove old rows first. If the signal drops after that, the recipe is still waiting here and gets written next time
  await dropRows(sid, info, gone); let last = h; rows.filter((r, i) => !gone.includes(i)).forEach((r, i) => { if (r.some(x => x !== '')) last = i; });
  const add = out.flatMap(([, m]) => !m ? [] : m.items.map(t => { const v = {...t, ...m, food:t.name, type:m.type === 'recipe' ? 'Recipe' : 'Meal', more:t.f != null ? `${t.f}|${t.i || 0}` : '', ...nums(t)}, line = Array(Math.max(...Object.values(at)) + 1).fill(''); return [v, line]; }).map(([v, line]) => { for (const [k, , t] of DISHCOLS) line[at[k]] = t === 't' ? lit(v[k]) : v[k] ?? ''; return line; }));
  add.forEach((line, n) => { let k = n; for (const [id, m] of out) if (m) { if (k < m.items.length) { line[at.id] = lit(id); break; } k -= m.items.length; } });                        // stamp each row with its recipe's ID
  await addRows(sid, T, info, last + 1, add);
  // Take the sheet's version of everything that wasn't just sent
  const sent = new Set(out.map(([id]) => id)), safe = clean(Object.fromEntries(Object.entries(group).filter(([id]) => !sent.has(id)).map(([id, x]) => [id, x.v])));
  for (const [id, v] of out) if (items[id] === v) delete g.out[id];
  for (const [id] of here()) if (!sent.has(id) && !g.out[id] && !safe[id]) delete items[id];
  Object.assign(items, Object.fromEntries(Object.entries(safe).filter(([id]) => !g.out[id]))); };

// A small tab of each day's targets, so a dashboard in the sheet can follow training days too.
// Covers the last 30 days and the next 14; rewritten only when something in it changes.
const putTargets = async (sid, tabs) => { const p = items.profile; if (!p?.nut?.mode || who) return;
  const rows = [...Array(45).keys()].map(i => { const day = shift(dayOf(), i - 30), kind = dayKind(day).v, t = targets(p.nut, kind === 'rest'); return [day, kind === 'rest' ? 'Rest' : 'Training', t.cal, t.pro, t.fat, t.carb]; }), key = JSON.stringify(rows);
  if (g.goals === key && tabs['Daily Targets']) return; await wantTab(sid, tabs, 'Daily Targets', ['Date','Day Type','Calories (kcal)','Protein (g)','Fat (g)','Carbs (g)']);
  await write(sid, [{range:"'Daily Targets'!A2:F46", values:rows}]); g.goals = key; };

// Which tabs a sheet has, with their size
const tabsOf = async sid => Object.fromEntries((await call(`${SHEETS}/${sid}?fields=properties.title,sheets.properties`)).sheets.map(s => [s.properties.title, {id:s.properties.sheetId, rows:s.properties.gridProperties?.rowCount || 1000, cols:s.properties.gridProperties?.columnCount || 26}]));
// Make sure a tab exists, with bold headings that stay in view
const wantTab = async (sid, tabs, name, heads) => { if (tabs[name]) return;
  const a = await call(`${SHEETS}/${sid}:batchUpdate`, 'POST', {requests:[{addSheet:{properties:{title:name, gridProperties:{rowCount:1000, columnCount:26, frozenRowCount:1}}}}]}), p = a.replies[0].addSheet.properties; tabs[name] = {id:p.sheetId, rows:1000, cols:26};
  await write(sid, [{range:`'${name}'!A1`, values:[heads.map(lit)]}]);
  await call(`${SHEETS}/${sid}:batchUpdate`, 'POST', {requests:[{repeatCell:{range:{sheetId:p.sheetId, startRowIndex:0, endRowIndex:1}, cell:{userEnteredFormat:{textFormat:{bold:true}}}, fields:'userEnteredFormat.textFormat.bold'}}]}); };

// One full sync. A second request while busy runs once more afterwards.
const sync = async () => { if (!linked()) return; if (!signedIn()) return badge(); if (busy) { again = 1; return; }
  busy = true; say('Syncing…');
  try {
    if (g.food) { const sid = g.food.id, tabs = await tabsOf(sid), t = TABLES.food; await wantTab(sid, tabs, t.tab, t.cols.map(c => c[1])); await syncTable(sid, t, tabs[t.tab], g.food.first); await syncMeals(sid, tabs, g.food.first); await syncLib(sid, tabs, g.food.first); delete g.food.first; }
    if (g.work) { const sid = g.work.id, tabs = await tabsOf(sid), w = TABLES.work, d = TABLES.data; await wantTab(sid, tabs, w.tab, w.cols.map(c => c[1])); await wantTab(sid, tabs, 'Sets', SETS); await wantTab(sid, tabs, d.tab, d.cols.map(c => c[1]));
      const before = Object.fromEntries(Object.entries(items).filter(([, v]) => v.k === 'w').map(([id, v]) => [id, v])), sent = await syncTable(sid, w, tabs[w.tab], g.work.first);
      for (const id in items) if (items[id].k === 'w' && !items[id].sets && before[id]?.sets) items[id].sets = before[id].sets;
      await syncSets(sid, tabs.Sets, sent); await syncTable(sid, d, tabs[d.tab], g.work.first); delete g.work.first; }
    if (g.food) await putTargets(g.food.id, await tabsOf(g.food.id));   // last, so it knows about workouts from other devices
    delete g.trust; delete g.lost; g.at = Date.now(); keep(); keepG(); busy = false; say('');
  } catch (e) { busy = false; keep(); keepG(); const m = e.message;
    if (m.startsWith('lost:')) { g.lost = +m.slice(5); keepG(); }
    say(m === 'signin' ? 'Tap Sync to sign in again.' : m === 'noaccess' ? 'Google wouldn’t open that sheet. It may have been deleted, or it belongs to another Google account.' : m.startsWith('headings:') ? `Couldn’t find the headings on the ${m.slice(9)} tab. It needs a row with Date and the other column names.` : m.startsWith('lost:') ? '' : 'Couldn’t sync just now. Your changes are safe on this device and will be sent later.'); }
  if (again) { again = 0; return sync(); }
  if (prof() && draft && !draft.view && draft.fresh) draft = null;                 // a returning person's plan arrived during setup
  if (!W && !typing() && !mk && !ea && !$('#view form[data-form=food],#view form[data-form=prod],.pickfood')) { const y = scrollY; shown = shown || 'x'; render(); scrollTo(0, y); } };
const typing = () => /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) && $('#view').contains(document.activeElement);

/* ----- Choosing, making and finding sheets ----- */
const mark = (id, kind) => call(`https://www.googleapis.com/drive/v3/files/${id}?fields=id`, 'PATCH', {appProperties:{keeferforge:kind}}).catch(() => {});   // lets another phone find it
const attach = async (kind, id, name) => { g[kind] = {id, name, first:true}; keepG(); await mark(id, kind); await sync(); };
const makeSheet = async kind => { say('Making your sheet…'); const name = kind === 'food' ? 'KeeferForge Food Log' : 'KeeferForge Workouts';
  try { const a = await call(SHEETS + '?fields=spreadsheetId', 'POST', {properties:{title:name}, sheets:[{properties:{title:kind === 'food' ? 'Notes' : 'About'}}]}), id = a.spreadsheetId, tabs = await tabsOf(id), old = Object.values(tabs)[0].id;
    if (kind === 'food') { await wantTab(id, tabs, 'Daily Log', TABLES.food.cols.map(c => c[1])); await wantTab(id, tabs, 'Food Library', LIB); } else for (const [t, h] of [['Workouts', TABLES.work.cols.map(c => c[1])], ['Sets', SETS], ['App Data', TABLES.data.cols.map(c => c[1])]]) await wantTab(id, tabs, t, h);
    await call(`${SHEETS}/${id}:batchUpdate`, 'POST', {requests:[{deleteSheet:{sheetId:old}}]}); await attach(kind, id, name); return true;
  } catch (e) { say(e.message === 'signin' ? 'Please sign in again.' : 'Couldn’t make the sheet. Try again in a moment.'); return false; } };
const pickSheet = async kind => { try { await script('https://apis.google.com/js/api.js'); await new Promise((ok, no) => gapi.load('picker', {callback:ok, onerror:no})); } catch { return say('Couldn’t open Google Drive. Check your signal.'); }
  const P = google.picker, view = new P.DocsView(P.ViewId.SPREADSHEETS).setMode(P.DocsViewMode.LIST);
  new P.PickerBuilder().addView(view).setOAuthToken(token).setDeveloperKey(GOOGLE.key).setAppId(GOOGLE.client.split('-')[0]).setTitle(kind === 'food' ? 'Choose your food sheet' : 'Choose your workout sheet')
    .setCallback(d => { if (d.action !== P.Action.PICKED) return; const f = d.docs[0], other = kind === 'food' ? 'work' : 'food'; if (g[other]?.id === f.id) return say('That sheet is already used for the other tracker. Pick a different one.'); attach(kind, f.id, f.name); }).build().setVisible(true); };
// After signing in on a new phone, look for sheets this app already uses
const findSheets = async () => { say('Looking for your sheets…');
  try { const q = encodeURIComponent("trashed=false and mimeType='application/vnd.google-apps.spreadsheet'"), a = await call(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name,appProperties)&orderBy=modifiedTime desc&pageSize=100`);
    for (const kind of ['food', 'work']) { const f = !g[kind] && a.files.find(f => f.appProperties?.keeferforge === kind); if (f) g[kind] = {id:f.id, name:f.name, first:true}; } keepG(); } catch {}
  say(linked() ? '' : 'Signed in. Now make your sheets, or choose ones you already have.'); if (linked()) await sync(); else { shown = shown || 'x'; keepY(); } };

/* ----- What the person sees ----- */
// The Sync button in the top bar shows only when a tap is needed
const badge = () => { const b = $('#gsync'); if (!b) return; const n = waiting(); b.hidden = !linked() || busy || (signedIn() && !n); b.textContent = n ? `Sync ${n}` : 'Sync'; };
const gSum = () => !linked() ? 'Not connected' : waiting() ? `${waiting()} ${waiting() === 1 ? 'change' : 'changes'} waiting to sync` : g.at ? 'Synced ' + new Date(g.at).toLocaleString(undefined, {weekday:'short', hour:'numeric', minute:'2-digit'}) : 'Connected';
const gBox = brief => {                                                                     // brief: leave out the introduction, for the guide
   const one = (kind, title, what) => `<div class="gear" style="padding:14px"><h3>${title}</h3>${g[kind] ? `<p style="margin-bottom:4px"><a href="https://docs.google.com/spreadsheets/d/${esc(g[kind].id)}/edit" target="_blank" rel="noopener">${esc(g[kind].name)}</a></p><button class="txt" style="margin-left:-8px" data-act="gunlink" data-v="${kind}">Stop using this sheet</button>`
    : `<p class="soft">${what}</p><div class="row"><button data-act="gmake" data-v="${kind}">Make one for me</button><button data-act="gpick" data-v="${kind}">Choose one I have</button></div>`}</div>`;
  return `${brief ? '' : '<p>Keep your food and workouts in your own Google Drive, so they’re safe if you lose this phone and show up on your other devices. KeeferForge can only open sheets it made or that you pick.</p>'}
  ${g.lost ? `<div class="warn"><h3>Sync paused</h3><p>Your sheet is missing ${g.lost} entries that are on this phone. Were they deleted on purpose?</p><div class="row"><button data-act="gtrust">Yes, remove them here</button><button data-act="grefill">No, put them back</button></div></div>` : ''}
  ${linked() || signedIn() ? one('food', 'Food', 'A food log, with room for your own food library.') + one('work', 'Workouts', 'Workouts, every weighted set, and your plan settings.') : ''}
  <div class="row">${signedIn() ? (linked() ? '<button data-act="gnow">Sync now</button>' : '') : `<button class="go" data-act="gsign">${linked() ? 'Sign in and sync' : 'Sign in with Google'}</button>`}${linked() || signedIn() ? '<button class="txt" data-act="gout">Disconnect Google</button>' : ''}</div>
  <p id="gsay" role="status">${esc(gsay)}</p>${who ? `<p class="soft small">Only ${esc(nameOf(''))}’s records sync. Others can use their own phone and Google account.</p>` : ''}`; };

/* =====================================================================
   SECTION 9B - BARCODE SCANNER
   Camera -> barcode number -> product facts -> a form to check -> saved.
   Android's browser reads barcodes itself; others (iPhone) load a small
   reader from the "scan" folder the first time. Pictures never leave the
   phone; only the barcode number is sent, to Open Food Facts.
   Saved products are records of kind 'b' with the id b-<barcode>.
   ===================================================================== */
const BARS = ['ean_13', 'ean_8', 'upc_a', 'upc_e'];      // the barcode styles used on groceries
let cam = null;                                          // the open camera: {stream, timer, last, lit}
let prod = null;                                         // the product being checked: record fields plus load, msg, off, fix

/* ----- Barcode numbers ----- */
// The last digit checks the others: counting back from it, digits are worth 3, 1, 3, 1...
const checks = d => (10 - [...d.slice(0, -1)].reverse().reduce((n, x, i) => n + x * (i % 2 ? 1 : 3), 0) % 10) % 10 === +d.slice(-1);
// Small cans use a shortened 8-digit code (UPC-E). Its 7th digit says where the dropped zeros go
const widen = d => { const x = d.slice(1, 7), k = +x[5], mid = k < 3 ? x.slice(0, 2) + k + '0000' + x.slice(2, 5) : k === 3 ? x.slice(0, 3) + '00000' + x.slice(3, 5) : k === 4 ? x.slice(0, 4) + '00000' + x[4] : x.slice(0, 5) + '0000' + k;
  return d[0] + mid + d[7]; };
// One standard form for every code: 8 digits, or 13 with leading zeros. '' if it was misread or mistyped
const tidy = (raw, style) => { let d = String(raw).replace(/\D/g, '');
  if (d.length === 8 && /^[01]/.test(d) && style !== 'ean_8' && checks(widen(d))) d = widen(d);
  if (d.length === 14 && d[0] === '0') d = d.slice(1);
  return [8, 12, 13, 14].includes(d.length) && checks(d) ? d.length === 12 ? '0' + d : d : ''; };

/* ----- The camera ----- */
const getReader = async () => {
  try { const have = await BarcodeDetector.getSupportedFormats(), use = BARS.filter(f => have.includes(f)); if (use.length === BARS.length) return new BarcodeDetector({formats:use}); } catch {}   // built in on Android
  await script('scan/reader.js'); const B = window.BarcodeDetectionAPI;
  B.prepareZXingModule({overrides:{locateFile:(f, at) => f.endsWith('.wasm') ? 'scan/' + f : at + f}});   // use our own copy, not one from another site
  return new B.BarcodeDetector({formats:BARS}); };
const scanSay = t => { $('#scansay').textContent = t; };
const closeScan = () => { const c = cam; cam = null; if (c) { clearTimeout(c.timer); c.stream?.getTracks().forEach(t => t.stop()); } $('#scanvid').srcObject = null; if ($('#scan').open) $('#scan').close(); };
const openScan = async () => { const c = cam = {last:''}, v = $('#scanvid'); $('#scancode').value = ''; $('#scanlit').hidden = true; v.hidden = false; $('#scan').showModal(); scanSay('Starting the camera…');
  const typeIt = t => { v.hidden = true; scanSay(t + ' You can still type the number under the barcode.'); };
  if (!navigator.mediaDevices?.getUserMedia) return typeIt('This browser can’t use the camera here.');
  let reader;
  try { const got = navigator.mediaDevices.getUserMedia({audio:false, video:{facingMode:{ideal:'environment'}, width:{ideal:1280}, height:{ideal:720}}}); c.stream = await got; }
  catch (e) { if (cam === c) typeIt(e.name === 'NotAllowedError' ? 'The camera is blocked. Allow it for this site in your browser’s settings.' : 'The camera couldn’t start.'); return; }
  if (cam !== c) return c.stream.getTracks().forEach(t => t.stop());                       // closed while asking for permission
  v.srcObject = c.stream; await v.play().catch(() => {});
  const track = c.stream.getVideoTracks()[0]; try { $('#scanlit').hidden = !track.getCapabilities?.().torch; } catch {}
  try { reader = await getReader(); } catch { if (cam === c) typeIt('The barcode reader couldn’t load. Check your signal.'); return; }
  if (cam !== c) return; scanSay('Point the camera at the barcode and hold still.');
  // Look about five times a second, and accept a number only when it's read the same twice in a row
  const look = async () => { if (cam !== c) return; let code = '';
    try { if (v.readyState > 1) for (const f of await reader.detect(v)) code = code || tidy(f.rawValue, f.format); } catch {}
    if (cam !== c) return; if (code && code === c.last) { navigator.vibrate?.(60); closeScan(); return lookUp(code); }
    c.last = code || c.last; c.timer = setTimeout(look, 180); };
  look(); };

/* ----- Finding the product ----- */
const OFF = 'https://world.openfoodfacts.org';
// Turn an Open Food Facts product into our fields, for one serving where it's known, otherwise 100 g
const fromOFF = p => { const n = p.nutriments || {}, ok = v => v !== '' && v != null && Number.isFinite(+v) && +v >= 0, grams = +p.serving_quantity || 0, unit = p.serving_quantity_unit === 'ml' ? 'ml' : 'g';
  const served = !!p.serving_size && (grams > 0 || ok(n['energy-kcal_serving']));
  const get = k => served ? (ok(n[k + '_serving']) ? +n[k + '_serving'] : ok(n[k + '_100g']) && grams ? n[k + '_100g'] * grams / 100 : '') : ok(n[k + '_100g']) ? +n[k + '_100g'] : '';
  const one = v => v === '' ? '' : Math.round(v * 10) / 10, kj = get('energy'), kcal = get('energy-kcal'), salt = get('salt'), na = get('sodium');     // sodium comes in grams; salt is 2.5 times sodium
  const text = served ? String(p.serving_size).trim() : '100 g';
  return {name:String(p.product_name_en || p.product_name || '').trim().slice(0, 120), brand:String(p.brands || '').split(',')[0].trim().slice(0, 60), size:(served && grams && !weight(text) ? `${text} (${grams} ${unit})` : text).slice(0, 60),
    cal:kcal !== '' ? Math.round(kcal) : kj !== '' ? Math.round(kj / 4.184) : '', pro:one(get('proteins')), carb:one(get('carbohydrates')), fat:one(get('fat')), fib:one(get('fiber')), sat:one(get('saturated-fat')), na:na !== '' ? Math.round(na * 1000) : salt !== '' ? Math.round(salt * 400) : ''}; };
// The weight written in a serving, like "2/3 cup (55 g)": [55, 'gram']. Lets people log by weight
const weight = s => { const m = String(s).match(/(\d+(?:\.\d+)?)\s*(g|ml)\b/i); return m && +m[1] > 0 ? [+m[1], m[2].toLowerCase() === 'g' ? 'gram' : 'ml'] : null; };
const lookUp = async code => { own = false; edit = null; food1 = null; const id = 'b-' + code; tab = 'Food';
  if (items[mine(id)]) { prod = null; food1 = {id, q:1, i:0}; return showPick(); }          // scanned before: go straight to the amount
  nd = null; const p = prod = {code, load:true}; showPick(); const blank = {name:'', brand:'', size:'1 serving'};
  if (/^0?2/.test(code) && code.length === 13) Object.assign(p, blank, {msg:'This looks like a store’s own label for something weighed or packed there, so its facts aren’t in a shared list. Type them in if the package shows them.'});
  else try { const a = await fetch(`${OFF}/api/v2/product/${code}.json?fields=product_name,product_name_en,brands,serving_size,serving_quantity,serving_quantity_unit,nutriments&app_name=KeeferForge`, {signal:AbortSignal.timeout?.(10000)});
    if (!a.ok && a.status !== 404) throw Error(a.status); const got = a.status === 404 ? {} : await a.json();
    if (got.product && got.status !== 0) { Object.assign(p, fromOFF(got.product), {off:true}); const by = p.pro * 4 + p.carb * 4 + p.fat * 9;      // calories should roughly match the macros
      if (p.cal === '') p.msg = 'The listing has no calories. Copy the missing numbers from the label.'; else if (Math.abs(by - p.cal) > Math.max(40, p.cal * .3)) p.msg = 'The calories don’t quite match the protein, carbs and fat here, so check these numbers closely.'; }
    else Object.assign(p, blank, {msg:'This one isn’t in Open Food Facts yet. Copy the facts from the label once, and your next scan will find it.'}); }
  catch { Object.assign(p, blank, {msg:'Couldn’t reach the product list. Try again, or copy the facts from the label.', retry:true}); }
  delete p.load; if (prod === p && tab === 'Food') showPick(); };
const showPick = () => { shown = ''; render(); $('.pickfood,form[data-form=prod]')?.scrollIntoView({block:'start'}); };

/* ----- The form for checking a product's label ----- */
const prodForm = () => prod.load ? '<div class="pickfood"><p role="status">Looking up the product…</p><button class="txt" data-act="stopedit">Cancel</button></div>'
  : `<form data-form="prod"><h3>${prod.fix ? 'Fix label numbers' : 'Check against the label'}</h3>${prod.msg ? `<p class="warn" role="status">${esc(prod.msg)}</p>` : ''}${prod.off ? `<p class="soft small">From <a href="${OFF}/product/${esc(prod.code)}" target="_blank" rel="noopener">Open Food Facts</a>, a list anyone can edit. Fix anything that doesn’t match your package.</p>` : ''}${prod.retry ? '<button type="button" data-act="scanretry">Try again</button>' : ''}
  <div><label for="pr-name">Product</label><input id="pr-name" required maxlength="120" value="${esc(prod.name)}" autocomplete="off"></div><div><label for="pr-brand">Brand (optional)</label><input id="pr-brand" maxlength="60" value="${esc(prod.brand)}" autocomplete="off"></div>
  <div><label for="pr-size">Serving size</label><input id="pr-size" required maxlength="60" value="${esc(prod.size)}" placeholder="2/3 cup (55 g)" autocomplete="off"></div><p class="soft small">Amounts for one serving. Leave blank anything the label doesn’t show.</p>
  <div class="two">${NUT.map(([k, l, u]) => `<div><label for="pr-${k}">${l}${u ? ` (${u})` : ''}</label><input id="pr-${k}" type="number" min="0" max="20000" step="any" inputmode="decimal" ${k === 'cal' ? 'required' : ''} value="${esc(prod[k])}"></div>`).join('')}</div>
  <button class="go">Save and choose amount</button><button type="button" class="txt" data-act="stopedit">Cancel</button><p class="soft small">Barcode ${esc(prod.code)}</p></form>`;
const saveProd = val => { const old = items[mine('b-' + prod.code)]; save(mine('b-' + prod.code), {k:'b', code:prod.code, at:old?.at || Date.now(), name:val('pr-name'), brand:val('pr-brand'), size:val('pr-size'), ...Object.fromEntries(NUT.map(([k]) => [k, val('pr-' + k) === '' ? '' : Math.max(0, +val('pr-' + k))]))});
  food1 = food1 && prod.fix ? {...food1, i:0} : {id:'b-' + prod.code, q:1, i:0}; prod = null; showPick(); };

/* =====================================================================
   SECTION 10 - START UP
   Restores an unfinished workout or setup if the page updates mid-use.
   ===================================================================== */
// Phones often close a page that's in the background. Keep the unfinished
// workout or form for this tab, and drop it after 6 hours.
const LEFT = 'keeferforge-left';
const hot = { snapshot: f => document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') try { sessionStorage.setItem(LEFT, JSON.stringify({at:Date.now(), today:dayOf(), d:f()})); } catch {} }) };
try { const l = JSON.parse(sessionStorage.getItem(LEFT)); if (l && Date.now() - l.at < 216e5) { hot.data = l.d; if (l.today !== dayOf()) hot.data.foodDay = dayOf(); } } catch {}
hot?.snapshot?.(() => ({tab, draft, open, foodDay, edit, W, cw, pick, find, fq, food1, prod:prod?.load ? null : prod, own, nd, mf, mk, sh, gd, trip, accOpen, form:Object.fromEntries([...document.querySelectorAll('#view form input,#view form select,#wnote')].map(i => [i.id, i.value]))}));
// Fetch a data file beside this page; null if it can't be reached
const load = async f => { try { const a = await fetch(f); return a.ok ? await a.json() : null; } catch { return null; } };
const boot = async d => { wear(); if (d?.tab) { ({tab, draft, open, foodDay, edit, W, cw = null, pick = false, find = find, fq = '', food1 = null, prod = null, own = false, nd = null, mf = null, mk = null, sh = null, gd = null, trip = null, accOpen = []} = d); if (W && (!W.sets || W.did.some(x => typeof x === 'string'))) W = null; }
  EX.forEach(adopt);
  const [core, written, drawing] = await Promise.all(['core.json', 'written.json', 'body.json'].map(load));
  (core || []).forEach(e => admit(e)); (written || []).forEach(e => admit(e, 1)); BODY = drawing; for (const id in RECHECK) if (X[id]) X[id].not = RECHECK[id]; indexAll();
  if (!core || !written) setTimeout(() => note('Some moves couldn’t load. Check your signal and reopen the app.'), 1500);
  if (who && !items[who]) who = '';                      // that person was removed on another device
  if (prof()) { ready = true; if (!prof().eq) prof().eq = []; }                              // show the phone's copy at once, then sync
  render(); paint(); for (const id in d?.form || {}) { const i = document.getElementById(id); if (i) i.value = d.form[id]; }
  if (!still) requestAnimationFrame(tick); else document.querySelectorAll('svg[data-live]').forEach(s => { s.lastElementChild.innerHTML = body(X[s.dataset.live], 1); });
  if (still) new MutationObserver(() => document.querySelectorAll('svg[data-live]:not([data-set])').forEach(s => { s.dataset.set = 1; s.lastElementChild.innerHTML = body(X[s.dataset.live], 1); })).observe(document.body, {childList:true, subtree:true});
  if (gd == null && !trip && !prof() && !who) gd = 0;                                             // nothing set up yet: open the guide
  connect(); fromLink(); addEventListener('hashchange', fromLink); if (GOOGLE.client) readyGoogle().catch(() => {}); };
/* Updates: remember which version of this file is running. On coming back to the app,
   ask the site if there's a newer one and reload, unless something is unfinished. */
let running = '', lastLook = Date.now();
const version = async () => { try { const a = await fetch('app.js', {method:'HEAD', cache:'no-cache'}); return a.ok ? a.headers.get('etag') || a.headers.get('last-modified') || '' : ''; } catch { return ''; } };
version().then(v => { running = v; });
const freshen = async () => { if (document.hidden || Date.now() - lastLook < 6e4) return; lastLook = Date.now(); const v = await version(); if (!running) running = v;       // at most once a minute
  if (v && v !== running && !W && !cam && !busy && !typing() && !mk && !ea && !$('#view form[data-form=food],#view form[data-form=prod],.pickfood') && (!draft || draft.view)) location.reload(); };
document.addEventListener('visibilitychange', freshen);
addEventListener('online', () => { if (signedIn()) sync(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && cam) closeScan(); });     // never leave the camera on in the background
$('#scan').addEventListener('close', () => { if (cam) closeScan(); });                                  // closed with the back or Escape key
document.addEventListener('visibilitychange', () => { if (!document.hidden && signedIn() && linked() && Date.now() - (g.at || 0) > 6e4) sync(); });   // pick up sheet edits on return
hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
