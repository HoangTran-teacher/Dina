'use strict';
/* words.js – NỘI DUNG câu hỏi của game "Khủng long né thiên thạch"
   Bài 1 (ảnh 1): so sánh hơn big-bigger, small-smaller, noisy-noisier, quiet-quieter;
                  "The Green village is bigger than the Brown village."  → Look and choose / Choose the correct answer
   Bài 2 (ảnh 2): big, small, noisy, quiet, road, street, in the village / in the alley / in a town / in the mountains;
                  "Where do you live? – I live in … / I live at 25 … Street."; "What’s the … like? – It’s a busy street. / It’s busy."
                  → Reorder the words / Choose the correct option / Listen and choose the correct picture
   Muốn sửa câu hỏi: chỉnh các danh sách CMP_TEXT, OPT, SENT, PLACES, LISTEN bên dưới. File index.html không cần sửa.
   (words.js phải được nạp TRƯỚC script của index.html vì index.html dùng shuf, pick, makeQuestion.) */
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];

/* ---------- Hình vẽ ---------- */
const FONT='font-family="Baloo 2,Nunito,Segoe UI,sans-serif"';
const svg=(b,vb='0 0 120 120',cls='pic')=>`<svg class="${cls}" viewBox="${vb}" role="img" aria-hidden="true">${b}</svg>`;
const framed=b=>svg(`<defs><clipPath id="rc"><rect width="120" height="120" rx="14"/></clipPath></defs><g clip-path="url(#rc)"><rect width="120" height="120" fill="#dff1ff"/>${b}</g>`);
const house=(x,y,c)=>`<g transform="translate(${x},${y})"><rect x="3" y="12" width="20" height="18" fill="#fff4d6" stroke="#8a6d3b" stroke-width="1.5"/><path d="M0 13L13 0L26 13Z" fill="${c}" stroke="#6b3a2a" stroke-width="1.5" stroke-linejoin="round"/><rect x="10" y="19" width="6" height="11" fill="#8a5a2b"/></g>`;
const wins=(x,y,w,h)=>{let s='';for(let j=y+6;j<y+h-8;j+=12)for(let i=x+5;i<x+w-6;i+=9)s+=`<rect x="${i}" y="${j}" width="5" height="6" fill="#ffe27a"/>`;return s};

const PICS={
 village:framed(`<circle cx="96" cy="24" r="11" fill="#ffd24a"/><ellipse cx="60" cy="116" rx="86" ry="40" fill="#7ccf6a"/>${house(10,66,'#d9534f')}${house(42,60,'#e0a030')}${house(74,68,'#4c8bd9')}<rect x="108" y="80" width="4" height="14" fill="#7a4a21"/><circle cx="110" cy="74" r="9" fill="#3f9a3a"/>`),
 mountains:framed(`<circle cx="98" cy="24" r="10" fill="#ffd24a"/><path d="M-5 108L38 34L80 108Z" fill="#7a8fa6"/><path d="M38 34L49 56L42 52L38 58L33 52L27 56Z" fill="#fff"/><path d="M40 108L84 50L128 108Z" fill="#5f7790"/><path d="M84 50L94 68L88 64L84 70L79 64L73 68Z" fill="#fff"/><rect y="100" width="120" height="20" fill="#6cc15a"/>`),
 town:framed(`<rect x="8" y="46" width="26" height="66" fill="#8d99ae"/>${wins(8,46,26,66)}<rect x="38" y="22" width="30" height="90" fill="#6c7a93"/>${wins(38,22,30,90)}<rect x="72" y="54" width="22" height="58" fill="#a0aabc"/>${wins(72,54,22,58)}<rect x="96" y="36" width="20" height="76" fill="#7d8aa3"/>${wins(96,36,20,76)}<rect y="108" width="120" height="12" fill="#5b6070"/>`),
 alley:framed(`<polygon points="0,0 40,20 40,100 0,120" fill="#b08968"/><polygon points="120,0 80,20 80,100 120,120" fill="#9c7a5b"/><rect x="40" y="20" width="40" height="80" fill="#d9c2a3"/><rect x="53" y="52" width="14" height="48" fill="#7a4a21"/><polygon points="0,120 40,100 80,100 120,120" fill="#8a8a8a"/><rect x="6" y="40" width="10" height="14" fill="#ffe27a"/><rect x="104" y="40" width="10" height="14" fill="#ffe27a"/><text x="30" y="116" font-size="20">🐈</text>`),
 busy:framed(`<rect x="0" y="30" width="30" height="50" fill="#b56576"/>${wins(0,30,30,50)}<rect x="34" y="20" width="26" height="60" fill="#6d597a"/>${wins(34,20,26,60)}<rect x="64" y="34" width="28" height="46" fill="#e56b6f"/>${wins(64,34,28,46)}<rect x="94" y="24" width="26" height="56" fill="#355070"/>${wins(94,24,26,56)}<rect y="76" width="120" height="44" fill="#6b6f76"/><path d="M0 98H120" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/><text x="4" y="96" font-size="28">🚗</text><text x="42" y="116" font-size="28">🚌</text><text x="84" y="94" font-size="28">🛵</text><text x="76" y="116" font-size="24">🚕</text>`),
 quiet:framed(`<circle cx="98" cy="22" r="10" fill="#ffd24a"/><rect y="84" width="120" height="36" fill="#7ccf6a"/><ellipse cx="28" cy="84" rx="56" ry="22" fill="#8fd18a"/><ellipse cx="100" cy="86" rx="50" ry="20" fill="#7ccf6a"/><path d="M50 84H70L112 120H8Z" fill="#8b8f96"/><path d="M60 90V120" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 6"/><text x="4" y="84" font-size="30">🌳</text><text x="84" y="82" font-size="30">🌳</text><text x="96" y="112" font-size="24">🌲</text>`)
};

/* Hình so sánh hai ngôi làng (rộng): v = {n:tên màu, c:màu mái, h:số nhà, noise:'🔊'|'🤫'|''} */
const HPOS={2:[[26,56],[68,60]],3:[[22,40],[66,40],[44,70]],5:[[8,34],[46,30],[84,36],[26,66],[66,68]]};
const vill=(v,ox)=>`<g transform="translate(${ox},0)"><ellipse cx="60" cy="84" rx="56" ry="34" fill="${v.c}" fill-opacity=".2" stroke="${v.c}" stroke-width="2"/>${HPOS[v.h].map(p=>house(p[0],p[1],v.c)).join('')}<text x="60" y="26" text-anchor="middle" font-size="22">${v.noise}</text><text x="60" y="124" text-anchor="middle" font-size="14" font-weight="800" fill="#2a1b4a" ${FONT}>${v.n} village</text></g>`;
const villagesPic=(l,r)=>svg(`<rect x="2" y="2" width="236" height="124" rx="14" fill="#eaf6ff"/><path d="M120 10V118" stroke="#b9cbe0" stroke-width="2" stroke-dasharray="5 5"/>${vill(l,0)}${vill(r,120)}`,'0 0 240 128','pic wide');

/* ---------- Dữ liệu từ vựng / mẫu câu ---------- */
const ADJ={
 big:{cmp:'bigger',opp:'small',bad:'more big'},
 small:{cmp:'smaller',opp:'big',bad:'more small'},
 noisy:{cmp:'noisier',opp:'quiet',bad:'more noisy'},
 quiet:{cmp:'quieter',opp:'noisy',bad:'more quiet'}
};
const cmpOpts=a=>shuf([{h:ADJ[a].cmp,ok:true},{h:ADJ[ADJ[a].opp].cmp,ok:false},{h:ADJ[a].bad,ok:false}]);
const VCOL=[{n:'Green',c:'#3fae49'},{n:'Brown',c:'#8b5a2b'},{n:'Blue',c:'#3a7bd5'},{n:'Red',c:'#d64545'},{n:'Yellow',c:'#e0a800'}];

/* [ngữ cảnh, câu có chỗ trống, tính từ gốc] */
const CMP_TEXT=[
 ['The elephant is big. The mouse is small.','The mouse is ___ than the elephant.','small'],
 ['The road is noisy. The alley is quiet.','The road is ___ than the alley.','noisy'],
 ['The town is big. The village is small.','The village is ___ than the town.','small'],
 ['The mountains are quiet. The town is noisy.','The mountains are ___ than the town.','quiet'],
 ['The town is big. The village is small.','The town is ___ than the village.','big'],
 ['The street is noisy. The alley is quiet.','The alley is ___ than the street.','quiet'],
 ['My house is big. Your house is small.','My house is ___ than your house.','big'],
 ['The road is quiet. The street is noisy.','The street is ___ than the road.','noisy'],
 ['The Green village is small. The Brown village is big.','The Green village is ___ than the Brown village.','small'],
 ['The village is quiet. The town is noisy.','The village is ___ than the town.','quiet']
];
const PLACES=[
 {k:'village',s:'I live in the village.'},{k:'alley',s:'I live in the alley.'},
 {k:'town',s:'I live in a town.'},{k:'mountains',s:'I live in the mountains.'}
];
/* [ngữ cảnh, câu có chỗ trống, các lựa chọn (đáp án đúng đứng đầu)] */
const OPT=[
 ['Where do you live?','I live ___ the village.',['in','at','to']],
 ['Where do you live?','I live ___ the mountains.',['in','at','to']],
 ['Where do you live?','I live ___ a town.',['in','at','to']],
 ['Where do you live?','I live ___ the alley.',['in','at','to']],
 ['Where do you live?','I live ___ Green Street.',['in','at','to']],
 ['Where do you live?','I live ___ 25 Green Street.',['at','in','to']],
 ['Where do you live?','I live ___ 8 Park Road.',['at','in','to']],
 ['What’s the street like?','It’s ___ street.',['a busy','busy','an busy']],
 ['What’s the road like?','It’s ___ road.',['a quiet','quiet','an quiet']],
 ['There are many cars and people.','What’s the street like? It’s ___.',['busy','quiet','small']],
 ['There are no cars in the alley.','What’s the alley like? It’s ___.',['quiet','noisy','busy']],
 ['The cars are very loud.','What’s the road like? It’s ___.',['noisy','quiet','small']]
];
const SENT=[
 'I live in a small village.','I live in the mountains.','I live in the alley.','I live in a big town.',
 'I live at 25 Green Street.','Where do you live?','What’s the street like?',
 'It’s a busy street.','It’s a quiet road.','I live in a quiet village.'
];
/* say = câu máy đọc; a = hình đúng; pool = các hình gây nhiễu */
const LISTEN=[
 {say:"Where do you live? I live in the village.",a:'village',pool:['alley','town','mountains'],rv:'I live in the village.'},
 {say:"Where do you live? I live in the alley.",a:'alley',pool:['village','town','mountains'],rv:'I live in the alley.'},
 {say:"Where do you live? I live in a town.",a:'town',pool:['village','alley','mountains'],rv:'I live in a town.'},
 {say:"Where do you live? I live in the mountains.",a:'mountains',pool:['village','alley','town'],rv:'I live in the mountains.'},
 {say:"What's the street like? It's a busy street.",a:'busy',pool:['quiet','mountains','village'],rv:'It’s a busy street.'},
 {say:"What's the road like? It's quiet.",a:'quiet',pool:['busy','town'],rv:'It’s quiet.'}
];

/* ---------- Các dạng câu hỏi ---------- */
function qLook(){ /* ảnh 1 – Look and choose the correct answer */
 const [S,O]=shuf(VCOL).slice(0,2),attr=pick(['size','noise']),more=Math.random()<.5,
  adj=attr=='size'?(more?'big':'small'):(more?'noisy':'quiet'),
  mk=(v,m)=>attr=='size'?{...v,h:m?5:2,noise:''}:{...v,h:3,noise:m?'🔊':'🤫'},
  vs=[mk(S,more),mk(O,!more)];if(Math.random()<.5)vs.reverse();
 const t=`The ${S.n} village is ___ than the ${O.n} village.`;
 return {id:`look:${attr}:${S.n}:${O.n}:${more}`,type:'Look and choose the correct answer',kind:'choice',pic:villagesPic(vs[0],vs[1]),title:t,o:cmpOpts(adj),ans:t.replace('___',ADJ[adj].cmp),rv:t,tm:1}}
function qCmpText(){ /* ảnh 1 – Choose the correct answer */
 const i=Math.random()*CMP_TEXT.length|0,[ctx,t,adj]=CMP_TEXT[i];
 return {id:'cmp:'+i,type:'Choose the correct answer',kind:'choice',ctx,title:t,o:cmpOpts(adj),ans:t.replace('___',ADJ[adj].cmp),rv:t,tm:1}}
function qLive(){ /* ảnh 2 – nhìn hình chọn câu đúng */
 const p=pick(PLACES),o=shuf([p,...shuf(PLACES.filter(x=>x!==p)).slice(0,2)]);
 return {id:'live:'+p.k,type:'Look and choose the correct answer',kind:'choice',pic:PICS[p.k],title:'Where do you live?',o:o.map(x=>({h:x.s,ok:x===p})),ans:p.s,rv:'Where do you live? (nhìn hình)',tm:1}}
function qOption(){ /* ảnh 2 – Choose the correct option */
 const i=Math.random()*OPT.length|0,[ctx,t,ch]=OPT[i];
 return {id:'opt:'+i,type:'Choose the correct option',kind:'choice',ctx,title:t,o:shuf(ch.map((h,k)=>({h,ok:k==0}))),ans:t.replace('___',ch[0]),rv:t,tm:1}}
function qSort(){ /* ảnh 2 – Reorder the words */
 const s=pick(SENT);
 return {id:'sort:'+s,type:'Reorder the words',kind:'sort',ctx:'Chạm các từ theo đúng thứ tự',units:s.split(' '),ans:s,rv:'Sắp xếp từ thành câu',tm:1.7}}
function qListen(){ /* ảnh 2 – Listen and choose the correct picture */
 const L=pick(LISTEN),o=shuf([L.a,...shuf(L.pool).slice(0,2)]);
 return {id:'listen:'+L.a,type:'Listen and choose the correct picture',kind:'listen',say:L.say,ctx:'Nghe và chọn hình đúng',o:o.map(k=>({h:PICS[k],ok:k==L.a})),ans:L.rv,rv:'🔊 '+L.rv,tm:1.2}}
const Q_TYPES=[[qLook,3],[qCmpText,3],[qLive,2],[qOption,3],[qSort,3],[qListen,3]];
function makeQuestion(){
 let r=Math.random()*Q_TYPES.reduce((s,x)=>s+x[1],0);
 for(const [f,w] of Q_TYPES){if((r-=w)<0)return f()}
 return qOption()}
