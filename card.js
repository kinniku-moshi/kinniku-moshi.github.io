// 結果の画像(1080×1350)を描く
const IMG={};
const loadImg=k=>IMG[k]??=new Promise((ok,ng)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=ng;i.src=ROOT+`img/b${k}.webp`});
async function drawCard(v,n){
  const k=titleOf(n),[title,sub,say]=T[k],[name,col,tint]=RV[k%4];
  const [man]=await Promise.all([loadImg(k),document.fonts.load("76px Dela",title+'0'),document.fonts.load("700 40px Zen",'あ'),document.fonts.load("900 40px Zen",'あ')]);
  const c=document.createElement('canvas');c.width=1080;c.height=1350;const g=c.getContext('2d');
  const box=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
  const txt=(s,x,y,font,f,al='left')=>{g.font=font;g.fillStyle=f;g.textAlign=al;g.fillText(s,x,y)};
  const Z=(px,w=700)=>`${w} ${px}px Zen, sans-serif`,D=px=>`${px}px Dela, sans-serif`;
  box(0,0,1080,1350,'#fff');box(0,0,1080,92,col);
  txt('筋肉模試 成績表',48,62,D(44),'#fff');
  txt(v.lift==='push'?`腕立て ${v.reps}回`:`ベンチプレス ${v.kg}kg${v.reps>1?'×'+v.reps+'回':''}`,1032,59,Z(36),'#fff','right');
  // キャラと偏差値
  box(0,92,1080,500,tint);
  g.save();g.beginPath();g.rect(0,92,1080,500);g.clip();
  const s=k<7?760/850:1,w=man.width*s;g.drawImage(man,(k<14?860:870)-w/2,110,w,man.height*s);g.restore();
  txt('筋トレ偏差値',52,172,Z(46,900),'#000');
  g.font=D(365);g.textAlign='left';g.lineJoin='round';g.lineWidth=18;let x=34;const ds=[...String(n)].map(d=>{const o=[d,x];x+=g.measureText(d).width-18;return o});
  g.strokeStyle=tint;ds.forEach(([d,x])=>g.strokeText(d,x,475));g.fillStyle=col;ds.forEach(([d,x])=>g.fillText(d,x,475));
  txt('100人いたら',52,563,Z(38),'#000');const rx=52+g.measureText('100人いたら ').width;txt(`${rankOf(n)}番目`,rx,563,Z(54,900),'#000');
  // 称号
  box(0,592,1080,176,'#000');txt(title,540,684,D(76),'#fff','center');txt(sub,540,740,Z(38),'#fff','center');
  // 合格判定
  txt('合格判定',1032,807,Z(30),'#000','right');
  judge(k).forEach(([q,a],i)=>{const y=848+i*70;txt(q,48,y+15,Z(42),'#000');box(48,y+34,984,2,col);
    [...'ABCDE'].forEach((l,j)=>{const cx=761+j*62,on=l===a;g.beginPath();g.ellipse(cx,y,on?28:21.5,on?32:27.5,0,0,7);
      if(on){g.fillStyle='#000';g.fill()}else{g.lineWidth=3;g.strokeStyle=col;g.stroke()}
      txt(l,cx,y+(on?14:11),on?Z(40,900):Z(30),on?'#fff':col,'center')})});
  // ライバル
  g.save();g.beginPath();g.arc(109,1169,61,0,7);g.clip();box(48,1108,122,122,tint);const f=.67,fw=man.width*f;g.drawImage(man,109-fw/2,1116,fw,man.height*f);g.restore();
  txt(`同じ偏差値のライバル ${name}`,196,1152,Z(30),'#333');txt(`「${say}」`,179,1210,Z(42,900),'#000');
  box(0,1262,1080,88,col);txt('#筋トレ偏差値',48,1322,D(44),'#fff');txt('独自計算のネタ診断です',1032,1317,Z(27),'#fff','right');
  return c;
}
