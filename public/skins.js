// ตัวละครจิบิฮู้ดแดง
const LOOKS=[ // ผม, ตา, ของแต่ง
['#d9b48f','happy'],['#eceaf2','happy'],['#3a2524','open','shades'],['#e89aa6','happy'],['#b5121f','open','shades'],
['#5a382c','wink','cap mask'],['#ece6ea','happy','buns top'],['#f4f2f7','happy','clip'],['#2b1d1f','wink','peace'],
['#e7a09c','wink'],['#f1eef4','happy','top'],['#9a1c28','happy','clip']];
let SKIN=[8,6];
try{const v=JSON.parse(localStorage.getItem('zepSkin'));if(v?.every(n=>LOOKS[n]))SKIN=v}catch{}
function chibi([hair,eye,acc=''],f){
 const c=document.createElement('canvas');c.width=c.height=192;const x=c.getContext('2d');x.scale(4,4);x.lineJoin=x.lineCap='round';
 const has=a=>acc.includes(a),back=f>4,o=[5,3,0,-3,-5,-2,0,2][f],ink='#2a1014';
 const path=(fill,fn,line=ink)=>{x.beginPath();fn();if(fill){x.fillStyle=fill;x.fill()}if(line){x.strokeStyle=line;x.lineWidth=.8;x.stroke()}};
 const oval=(cx,cy,rx,ry,col,line)=>path(col,()=>x.ellipse(cx,cy,rx,ry,0,0,7),line);
 const stroke=(col,w,...p)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()};
 for(const l of[19,29]){oval(l,40,4.2,5,'#17121a');oval(l+o*.2,45,4.6,2.4,'#b3121f')}
 path('#b41422',()=>{x.moveTo(15,28);x.quadraticCurveTo(24,25,33,28);x.lineTo(35,39);x.quadraticCurveTo(24,42,13,39);x.closePath()});
 stroke('#7d0b16',1,[18,35],[30,35]);
 if(!back){stroke('#fff',.8,[21+o*.4,29],[20+o*.4,34]);stroke('#fff',.8,[27+o*.4,29],[28+o*.4,34])}
 oval(13,34,3.2,4.5,'#c4182a');oval(12.5,38,2,2,'#ffdfce');
 if(has('peace')&&!back){oval(37,28,3,5,'#c4182a');stroke('#ffdfce',2.2,[37,24],[35,18]);stroke('#ffdfce',2.2,[38,24],[41,18]);oval(37.5,24,2.4,2.4,'#ffdfce')}
 else{oval(35,34,3.2,4.5,'#c4182a');oval(35.5,38,2,2,'#ffdfce')}
 if(has('buns'))for(const bx of[9,39])oval(bx,8,6,6,'#1b1418');
 oval(24,17,15,14,hair);
 if(!back){
  oval(24+o,20,12,10.5,'#ffe3d3',null);
  for(const[i,ex]of[18.5+o,29.5+o].entries()){
   if(eye=='happy'||(eye=='wink'&&i))stroke(ink,1.3,[ex-2.5,22],[ex,20],[ex+2.5,22]);
   else{oval(ex,21,2.2,2.9,has('mask')?'#2a1a1a':'#5a2b30');oval(ex-.7,20,.8,1,'#fff',null)}
   oval(ex,25,2,1,'#ff8f9a88',null)}
  if(has('mask'))path('#17121a',()=>{x.moveTo(14+o,23);x.lineTo(34+o,23);x.quadraticCurveTo(24+o,35,14+o,23)});
  else path('#c23a4a',()=>{x.moveTo(21+o,25.5);x.quadraticCurveTo(24+o,31,27+o,25.5);x.closePath()});
  // ผมหน้าม้า
  path(hair,()=>{x.moveTo(10,21);x.quadraticCurveTo(7,2,24,3);x.quadraticCurveTo(41,2,38,21);
   for(const[px,py]of[[34,14],[31,19],[27,13],[23,19],[19,13],[15,19],[13,14]])x.lineTo(px+o*.6,py);x.closePath()});
  if(has('shades')){for(const ex of[18.5+o,29.5+o])oval(ex,21,4.6,3.2,'#0d0b10ee','#c9c9d4');stroke('#c9c9d4',.8,[23+o,20],[25+o,20])}
 }else stroke('#0003',1,[24+o,4],[22+o,16],[25+o,27]);
 stroke('#ffffff66',1.4,[15,9],[19,6],[25,5.5]);
 if(has('clip')&&!back){stroke(ink,1.2,[33+o*.5,13],[36+o*.5,16]);stroke(ink,1.2,[32+o*.5,15],[35+o*.5,18])}
 if(has('top'))for(const ex of[19+o,29+o])oval(ex,8,4.4,2.8,'#0d0b10','#c9c9d4');
 if(has('cap')){path('#b41422',()=>{x.moveTo(9,13);x.quadraticCurveTo(10,0,24,1);x.quadraticCurveTo(38,0,39,13);x.quadraticCurveTo(24,8,9,13)});
  if(!back)oval(24+o*2,11,10,2.4,'#8d0d19')}
 return c}
const sheets=[],sheet=n=>sheets[n]??=Array.from({length:8},(_,f)=>chibi(LOOKS[n],f));
window.lookOf=(s,i)=>sheet((s.skin||(s===foe?[1,3]:SKIN))[i]);
(()=>{
 const row=document.createElement('div');row.className='row';$('#list').after(row);
 const show=()=>{row.innerHTML='';SKIN.forEach((n,i)=>{
  const b=document.createElement('button'),p=sheet(n)[2];p.style.cssText='width:96px;height:96px;display:block;margin:auto';
  const view=document.createElement('canvas');view.width=view.height=192;view.style.cssText=p.style.cssText;view.getContext('2d').drawImage(p,0,0);
  b.append(view,`${M[i][0]} · ลุค ${n+1}/${LOOKS.length} ▶`);
  b.onclick=()=>{SKIN[i]=(n+1)%LOOKS.length;try{localStorage.setItem('zepSkin',JSON.stringify(SKIN))}catch{}show();menu()};row.append(b)})};
 show();menu();
})();
