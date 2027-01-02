const LG=(y0,y1,...s)=>{const g=x.createLinearGradient(0,y0,0,y1);s.forEach(([p,c])=>g.addColorStop(p,c));return g};const RG=(a,b,r,...s)=>{const g=x.createRadialGradient(a,b,0,a,b,r);s.forEach(([p,c])=>g.addColorStop(p,c));return g};
const PL=(p,c)=>{x.fillStyle=c;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fill()};
const hill=(y,a,f,ph,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,H);for(let i=0;i<=54;i++)x.lineTo(i*20,y-Math.sin(i*f+ph)*a-Math.sin(i*f*2.3+ph)*a*.35);x.lineTo(W,H);x.closePath();x.fill()};
const title=(l,c,sub,sc)=>{const n=l.length,z=n>1?158:138;l.forEach((s,i)=>TX(s,540,270+i*z*1.14,z,c));TX(sub,540,270+(n-1)*z*1.14+112,62,sc)};
const brand=c=>TX('사랑흐름 그때 그 놀이',540,1846,52,c);
/* 안1 활쏘기 */
function bow(t=0){x.fillStyle=LG(0,1920,[0,'#8CCBE0'],[.42,'#D8EEF0'],[.55,'#F7F0D8'],[1,'#F7F0D8']);x.fillRect(0,0,W,H);C(200,760,64,'#FFF6D2');hill(1010,70,.11,1,'#B5D3CF');hill(1060,60,.15,3,'#8FBBAA');x.fillStyle=LG(1040,1920,[0,'#A9CB7C'],[1,'#5F9A4C']);x.fillRect(0,1080,W,H);hill(1090,8,.3,0,'#A4C878');
 RR(330,1050,16,110,8,'#8A5A3A');RR(434,1050,16,110,8,'#8A5A3A');O(390,1164,110,14,'rgba(50,80,40,.25)');C(390,960,128,'#fff');C(390,960,98,'#E4573D');C(390,960,66,'#fff');C(390,960,34,'#F7B32B');
 x.save();x.translate(1080,1960);x.scale(.86,.86);x.translate(-1080,-1960); const gx=655,gy=1290,hx=905,hy=1640;CU([835,520],[520,760],[520,1190],[gx,gy],34,'#7A4526');CU([gx,gy],[560,1500],[650,1760],[930,1900],34,'#7A4526');CU([835,520],[540,770],[540,1180],[gx-4,gy],9,'#B5713F');LN([[835,520],[hx,hy],[930,1900]],6,'#FFF8E6');
 LN([[hx,hy],[505,1110]],22,'#D9A45C');LN([[hx,hy],[505,1110]],8,'#F3CD8E');at(505,1110,Math.atan2(1110-hy,505-hx),1,()=>{x.fillStyle='#4E5963';x.beginPath();x.roundRect(-4,-20,74,40,20);x.fill()});
 at(hx-40,hy-52,Math.atan2(1110-hy,505-hx),1,()=>{x.fillStyle='#E4573D';x.beginPath();x.roundRect(-60,-46,112,32,16);x.fill();x.beginPath();x.roundRect(-60,14,112,32,16);x.fill()});
 LN([[1120,1960],[1010,1790],[hx+30,hy+40]],120,'#F28BB4');C(hx+8,hy+12,64,SKIN);[-34,0,34].forEach((d,i)=>at(hx-30,hy+d*.9+10,-.5,1,()=>RR(-46,-17,76,34,17,SKIN)));
 LN([[1120,1400],[860,1330]],110,'#F28BB4');LN([[850,1330],[700,1298]],78,SKIN);[-50,-16,18,52].forEach(d=>RR(gx-48,gy+d-16,86,34,17,SKIN));x.restore()}
/* 안2 종이비행기 */
function plane(t=0){x.fillStyle=LG(0,1920,[0,'#F58F6C'],[.35,'#FBB977'],[.62,'#FFE3A6'],[1,'#FFE9B8']);x.fillRect(0,0,W,H);x.fillStyle=RG(540,1330,560,[0,'rgba(255,255,235,.95)'],[.25,'rgba(255,246,205,.7)'],[1,'rgba(255,240,190,0)']);x.fillRect(0,700,W,1000);C(540,1330,120,'#FFFBE8');
 [[190,820,1],[900,1080,.8]].forEach(([a,b,s])=>at(a,b,0,s,()=>{RR(-150,-26,300,56,28,'rgba(255,255,255,.55)');C(-40,-30,56,'rgba(255,255,255,.55)');C(44,-22,42,'rgba(255,255,255,.55)')}));
 x.fillStyle='#8C4A52';RR(560,1330,470,210,8,'#9A545A');RR(760,1270,90,80,8,'#9A545A');for(let r=0;r<2;r++)for(let i=0;i<6;i++)RR(590+i*72,1362+r*78,44,46,6,'#FFD68C');hill(1540,26,.1,.6,'#7A3E4A');hill(1610,20,.13,2,'#5E2E3E');
 /* 두 친구 뒷모습 */ [[300,1560,1,'#3A1E2C'],[430,1572,.9,'#3A1E2C']].forEach(([a,b,s,c],i)=>at(a,b,0,s,()=>{C(0,-150,42,c);RR(-42,-104,84,120,34,c);RR(-34,0,28,90,14,c);RR(6,0,28,90,14,c);LN(i?[[30,-80],[70,-120],[78,-170]]:[[30,-84],[82,-150],[118,-214]],24,c);LN([[-30,-80],[-58,-30]],22,c);if(i){C(-38,-136,20,c);C(38,-136,20,c)}}));
 x.setLineDash([4,34]);CU([430,1330],[620,1180],[250,1120],[420,980],9,'#fff');x.setLineDash([]);
 at(600,860,-.32,1.25,()=>{PL([[260,-60],[-250,-120],[-90,20]],'#fff');PL([[260,-60],[-90,20],[-60,130]],'#D9CFC4');PL([[260,-60],[-60,130],[10,48]],'#F1E9DE');PL([[260,-60],[10,48],[-210,120]],'#FFFDF8')});}
/* 안3 딱지치기 */
function ttakji(t=0){x.fillStyle='#E9B98A';x.fillRect(0,0,W,H);for(let r=0;r<9;r++)for(let i=-1;i<6;i++)RR(i*216+(r%2)*108+8,620+r*62,200,50,8,r%3===i%3?'#D58F63':'#CF8658');x.fillStyle='rgba(255,236,196,.9)';x.fillRect(0,0,W,620);x.fillStyle=LG(1180,1920,[0,'#E8C48F'],[1,'#D3A468']);x.fillRect(0,1180,W,H);RR(-20,1160,W+40,34,10,'#B57549');
 const dk=(a,b,q,s,sy,c1,c2,c3)=>{x.save();x.translate(a,b);x.scale(1,sy);x.rotate(q);x.scale(s,s);RR(-170,-154,340,340,26,c3);RR(-170,-170,340,340,26,c1);x.save();x.beginPath();x.roundRect(-170,-170,340,340,26);x.clip();PL([[-170,-170],[170,-170],[0,0]],c2);PL([[-170,170],[170,170],[0,0]],c2);LN([[-170,-170],[170,170]],7,c3);LN([[170,-170],[-170,170]],7,c3);x.restore();x.restore()};
 O(560,1560,330,90,'rgba(120,70,30,.28)');dk(540,1530,.3,1.25,.5,'#3E86C6','#2F6CA6','#1E4A76');
 [[200,1600,44],[890,1600,50],[140,1560,26],[950,1550,30],[260,1650,28],[820,1660,30]].forEach(([a,b,r])=>C(a,b,r,'rgba(255,244,222,.85)'));
 [[-1,.0],[-.6,.25],[.6,.25],[1,0]].forEach(([a])=>LN([[540+a*330,1420-Math.abs(a)*-20],[540+a*420,1330]],14,'#fff'));
 dk(560,1010,-.38,1.5,.94,'#F0553F','#D9402C','#9E2A1E');
 LN([[250,760],[200,690]],14,'#fff');LN([[880,800],[950,740]],14,'#fff');LN([[900,1180],[970,1210]],14,'#fff');}
/* 안4 오락실 */
function arcade(t=0){x.fillStyle=LG(0,1920,[0,'#2A1B4E'],[1,'#160F2E']);x.fillRect(0,0,W,H);x.fillStyle=RG(540,1060,760,[0,'rgba(90,200,255,.5)'],[1,'rgba(90,200,255,0)']);x.fillRect(0,300,W,1620);
 x.fillStyle='#3B2A6B';x.beginPath();x.roundRect(150,620,780,1320,60);x.fill();RR(190,660,700,130,36,'#FF5C8A');TX('오락실',540,752,92,'#FFF4D6');RR(200,820,680,640,50,'#110B24');x.save();x.beginPath();x.roundRect(240,860,600,560,60);x.clip();x.fillStyle=LG(860,1420,[0,'#123B6B'],[1,'#0A2348']);x.fillRect(240,860,600,560);
 const K=['#FF5C8A','#FFC845','#4FD1A5'];for(let r=0;r<3;r++)for(let i=0;i<5;i++){if(r===2&&(i===2||i===3)||r===1&&i===2)continue;RR(264+i*112,900+r*62,98,46,14,K[r])}C(560,1130,24,'#fff');[[590,1190,15],[614,1240,10]].forEach(([a,b,r])=>C(a,b,r,'rgba(255,255,255,.4)'));RR(520,1346,190,34,17,'#FFF4D6');x.fillStyle='rgba(255,255,255,.07)';PL([[240,860],[520,860],[300,1420],[240,1420]],'rgba(255,255,255,.07)');x.restore();
 x.fillStyle='#4C388A';x.beginPath();x.roundRect(120,1490,840,230,50);x.fill();RR(318,1510,28,110,14,'#D9DCE6');C(332,1500,54,'#FF5C8A');C(314,1482,15,'rgba(255,255,255,.6)');[[620,1600,'#FFC845'],[750,1570,'#4FD1A5'],[870,1610,'#FF5C8A']].forEach(([a,b,c])=>{O(a,b+10,54,40,'#2A1B4E');O(a,b,54,40,c)});}
/* 젊은 친구들 */
const YG=m=>[{kind:'short',hair:'#2E211A',shirt:'#3E86C6'},{kind:'long',hair:'#6B4026',shirt:'#F7B32B'},{kind:'short',hair:'#4A3222',shirt:'#4FA38A',cap:'#F0553F',cap2:'#C93F2C'},{kind:'tails',hair:'#2E211A',shirt:'#F28BB4'}].map(o=>({...o,mood:m}));
function friends(t=0){x.fillStyle=LG(0,1920,[0,'#FFD9A0'],[1,'#FFC27A']);x.fillRect(0,0,W,H);C(540,1130,560,'rgba(255,255,255,.35)');const o=YG('laugh');[[225,1160,1.55],[862,1160,1.55],[540,1060,1.62]].forEach(([a,b,s],i)=>{const k=[0,1,2][i];if(i<2)return;man(a,b,s,{...o[k]})});man(225,1180,1.55,{...o[0],look:1,tilt:.08});man(862,1180,1.55,{...o[1],look:-1,tilt:-.08});x.fillStyle='#B97A45';x.fillRect(0,1570,W,H);RR(-20,1550,W+40,50,20,'#D0935A');at(540,1560,0,1,()=>{pback(0,0,250,0)});hand(408,1610,42);hand(672,1610,42);cup(150,1720);cup(930,1730)}
const people=(k,fx,fy,z,l1,l2)=>{photo(k,0,1920,fx,fy,z);x.fillStyle=LG(1120,1920,[0,'rgba(24,18,16,0)'],[.45,'rgba(24,18,16,.82)'],[1,'rgba(24,18,16,.95)']);x.fillRect(0,1120,W,800);TX(l1,540,1650,160,'#fff');TX(l2,540,1775,72,'#FFD98A')};
const A={a1:()=>{bow();title(['한 발만','쏴 볼까?'],'#1F3A4D','기다리는 동안, 그때 그 놀이','#B03A22');brand('#fff')},a2:()=>{plane();title(['그 하늘','기억나?'],'#fff','기다리는 동안, 그때 그 놀이','#6B2A38');brand('#FFE3A6')},a3:()=>{ttakji();title(['넘어가나','안 넘어가나'],'#4A2716','기다리는 동안, 그때 그 놀이','#B03A22');brand('#5A3216')},a4:()=>{arcade();title(['딱 한 판만!'],'#FFC845','기다리는 동안, 그때 그 놀이','#fff');brand('#FFF4D6')},
p1:()=>{friends();title(['우리 또 올까?'],'#4A2716','다시 찾는 우리 가게','#B03A22')},p2:()=>people('r5',.53,0,1.0,'행사장','다 같이 한 판'),p3:()=>people('r2',.5,.5,1.0,'모임 자리','웃음이 먼저 옵니다'),p4:()=>people('owner',.5,.4,1.0,'카페','사장님이 준비한 즐거움')};
window.art=k=>{H=1920;cv.height=H;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;A[k]();mark()};
