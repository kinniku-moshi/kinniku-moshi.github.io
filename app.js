{
const PUBLIC='https://kinniku-moshi.github.io/';
const live=location.href.startsWith(PUBLIC),framed=self!==top;
const $=id=>document.getElementById(id),pad=k=>String(k+1).padStart(2,'0');
const hint=t=>{$('msg').textContent=t};
let cur=null;

// 友達の結果から来た人
const from=+new URLSearchParams(location.search).get('from');
if(from>=1&&from<=20){$('from').textContent=`友達は「${T[from-1][0]}」でした。あなたは？`;$('from').hidden=false}

const val=name=>document.querySelector(`input[name=${name}]:checked`).value;
function mode(){const p=val('lift')==='push';$('bench').hidden=p;$('push').hidden=!p;$('knee').hidden=val('sex')!=='f';err('')}
document.querySelectorAll('input[type=radio]').forEach(e=>e.addEventListener('change',mode));
const err=t=>{$('err').textContent=t};
const num=(id,lo,hi)=>{const s=$(id).value.normalize('NFKC').trim(),x=Number(s);return s!==''&&Number.isFinite(x)&&x>=lo&&x<=hi?x:null};
function read(){
  const v={sex:val('sex'),lift:val('lift')};
  const bad=(id,t)=>{err(t);$(id).focus();return null};
  if(v.lift==='push'){const r=num('pushreps',0,300);if(r===null)return bad('pushreps','腕立ての回数を0〜300で入れてください');v.reps=Math.floor(r)}
  else{
    if((v.weight=num('weight',25,250))===null)return bad('weight','体重を25〜250kgで入れてください');
    if((v.kg=num('kg',1,400))===null)return bad('kg','ベンチの重さを1〜400kgで入れてください');
    const r=num('reps',1,30);if(r===null)return bad('reps','上げた回数を1〜30で入れてください');v.reps=Math.floor(r)}
  err('');return v;
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
$('form').addEventListener('submit',async e=>{
  e.preventDefault();const v=read();if(!v)return;
  document.activeElement?.blur();
  const n=scoreOf(v),k=titleOf(n);
  $('start').hidden=true;$('mark').hidden=false;scrollTo(0,0);
  try{
    const [c]=await Promise.all([drawCard(v,n),wait(matchMedia('(prefers-reduced-motion:reduce)').matches?0:1500)]);
    const blob=await new Promise(r=>c.toBlob(r,'image/png'));
    if(cur)URL.revokeObjectURL(cur.url);
    cur={v,n,k,blob,url:URL.createObjectURL(blob)};
    $('card').src=cur.url;$('card').alt=`筋トレ偏差値${n}。称号は「${T[k][0]}」、${T[k][1]}。合格判定は、${judge(k).map(([q,a])=>q+'が'+a).join('、')}。`;
    show();
  }catch(x){console.error(x);$('mark').hidden=true;$('start').hidden=false;err('画像を読み込めませんでした。電波のいい所で、もう一度押してください')}
});
function show(){
  const {v,k}=cur,nx=nextOf(v),[name,col]=RV[k%4];
  $('mark').hidden=true;$('result').hidden=false;hint('');
  document.body.style.setProperty('--c',col);document.body.style.setProperty('--i',k%4>1?'#fff':'#000');
  $('nl').hidden=!nx;
  $('next').textContent=nx?(v.lift==='push'?`腕立てあと${nx.add}回`:`ベンチあと${nx.add}kg`)+`で「${T[nx.k][0]}」`:'これより上の称号はありません';
  $('rival').textContent=nx?`${name}が先に「${T[k+1][0]}」になる前に。`:`${name}に追いつかれる前に。`;
  $('rimg').src=`${ROOT}img/b${k}.webp`;
  scrollTo(0,0);
}
const text=()=>`筋トレ偏差値${cur.n}でした。\n称号は「${T[cur.k][0]}」（${T[cur.k][1]}）\n\nお前らいくつ？ #筋トレ偏差値`;
const link=()=>`${PUBLIC}r/${pad(cur.k)}/`;
const file=()=>new File([cur.blob],`kinniku-moshi-${cur.n}.png`,{type:'image/png'});
$('x').addEventListener('click',()=>{
  $('x').href='https://x.com/intent/tweet?text='+encodeURIComponent(text())+(live?'&url='+encodeURIComponent(link()):'');
});
// LINEなどへ、画像と文をまとめて渡す
$('send').addEventListener('click',async()=>{
  const d={files:[file()],text:text()+(live?'\n'+link():'')};
  try{if(navigator.canShare?.(d)){await navigator.share(d);return}}catch(x){if(x.name==='AbortError')return}
  try{await navigator.clipboard.writeText(d.text);hint('文をコピーしました。LINEに貼って、上の画像と一緒に送ってください')}
  catch{hint('上の画像を長押しすると、保存や共有ができます')}
});
$('save').addEventListener('click',async()=>{
  const d={files:[file()]};
  // iPhoneは共有の画面から「画像を保存」で写真に入る
  try{if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.(d)){await navigator.share(d);return}}catch(x){if(x.name==='AbortError')return}
  if(framed||matchMedia('(pointer:coarse)').matches){hint('上の画像を長押し（PCは右クリック）すると保存できます');return}
  const a=document.createElement('a');a.href=cur.url;a.download=`kinniku-moshi-${cur.n}.png`;a.click();hint('保存しました');
});
$('again').addEventListener('click',()=>{$('result').hidden=true;$('start').hidden=false;document.body.style.removeProperty('--c');scrollTo(0,0)});
mode();
}
