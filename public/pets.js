// กล่องสุ่มสัตว์เลี้ยง
(()=>{
const PETS=[['ยุง','🦟'],['หมา','🐶'],['แมว','🐱'],['กระต่าย','🐰'],['เป็ด','🦆'],['กบ','🐸'],['มังกร','🐲']];
let boxes=[],owner=null;const trail=new WeakMap();
$('#lv').style.display='none'; // ไม่มีบอทแล้ว ไม่ต้องเลือกความยาก
const clamp=(v,max)=>Math.max(60,Math.min(max-60,v));
const newBox=near=>near?{x:clamp(me.x+rand(-330,330),W),y:clamp(me.y+rand(-200,200),H)}:{x:rand(60,W-60),y:rand(60,H-60)};
const farm0=farm;
farm=dt=>{
 if(owner!==me){owner=me;boxes=Array.from({length:12},(_,i)=>newBox(i<2))}
 creeps=[];farm0(dt);
 boxes.forEach((b,i)=>{if(Math.hypot(b.x-me.x,b.y-me.y)>45)return;
  let n;do n=Math.random()*PETS.length|0;while(n===me.pet);
  me.pet=n;gem+=3;gain(3);sparks(b.x,b.y,30);
  bits.push({x:b.x,y:b.y-50,vx:0,vy:-25,life:1.8,c:'#ffe14d',txt:`ได้ ${PETS[n][0]}!`});
  boxes[i]=newBox();hud()});
};
const hurt0=hurt;
hurt=(s,...a)=>{if(!window.duel&&s===foe)return;hurt0(s,...a)};
function pet(s){
 if(s.pet==null||!PETS[s.pet])return;
 const t=performance.now(),p=trail.get(s)||{x:s.x-45,y:s.y};trail.set(s,p);
 const d=Math.hypot(s.x-p.x,s.y-p.y);
 if(d>500){p.x=s.x-45;p.y=s.y}else if(d>55){p.x+=(s.x-p.x)*.08;p.y+=(s.y-p.y)*.08}
 const fly=s.pet==0||s.pet==6,b=fly?Math.sin(t/90)*6-22:-Math.abs(Math.sin(t/140))*(d>60?9:2);
 g.textAlign='center';g.fillStyle='#0004';g.beginPath();g.ellipse(p.x,p.y+26,13,5,0,0,7);g.fill();
 g.fillStyle='#fff';g.font='30px sans-serif';g.fillText(PETS[s.pet][1],p.x,p.y+22+b);
}
const drawFarm0=drawFarm;
drawFarm=()=>{
 drawFarm0();
 for(const b of boxes){box(b.x-17,b.y-14,34,30,'#b8782f','#5a3512');box(b.x-20,b.y-20,40,10,'#d99a45','#5a3512');
  g.fillStyle='#ffe14d';g.font='600 18px Mitr,sans-serif';g.textAlign='center';g.fillText('?',b.x,b.y+10)}
 // ลูกศรชี้กล่องที่ใกล้ที่สุด
 const n=boxes.reduce((a,b)=>!a||Math.hypot(b.x-me.x,b.y-me.y)<Math.hypot(a.x-me.x,a.y-me.y)?b:a,null);
 if(n&&Math.hypot(n.x-me.x,n.y-me.y)>200){const a=Math.atan2(n.y-me.y,n.x-me.x);
  g.fillStyle='#ffe14d';g.font='600 22px sans-serif';g.textAlign='center';g.fillText('📦',me.x+Math.cos(a)*85,me.y+Math.sin(a)*85)}
 pet(me);
 if(window.duel)for(const q of Object.values(window.duel.p))if(!q.dead&&!hidden(q,me))pet(q);
};
})();
