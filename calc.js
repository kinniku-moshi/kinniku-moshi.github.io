// 独自計算のネタ診断。決まりはここだけを直せばよい
// 男性: ベンチ=体重で50、体重の1/4ごとに+10。腕立て25回で50、1回で+1
// 女性: ベンチ=体重の半分で50、体重の1/8ごとに+10。腕立て10回で50、1回で+1(10回より下は1回で2.5)
const MIN=20,MAX=90;
const max1=(kg,reps)=>reps>1?kg*(1+reps/30):kg; // 1回だけ上げられる重さの目安
function scoreOf(v){
  let n;
  if(v.lift==='push')n=v.sex==='f'?(v.reps<10?25+v.reps*2.5:40+v.reps):25+v.reps;
  else{const r=max1(v.kg,v.reps)/v.weight;n=v.sex==='f'?50+(r-.5)*80:50+(r-1)*40}
  return Math.min(MAX,Math.max(MIN,Math.floor(n+1e-9)));
}
const titleOf=n=>n<=25?0:Math.min(19,Math.floor((n-26)/3)+1);
function rankOf(n){const z=(n-50)/10,t=1/(1+.2316419*Math.abs(z)),p=.39894228*Math.exp(-z*z/2)*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return Math.min(99,Math.max(1,Math.round(100*(z>0?p:1-p))))}
// 次の称号まで、あと何回(何kg)か
function nextOf(v){
  const k=titleOf(scoreOf(v));if(k===19)return null;
  for(let i=1;i<400;i++){const w={...v};v.lift==='push'?w.reps+=i:w.kg+=i;const t=titleOf(scoreOf(w));if(t>k)return{add:i,k:t}}
  return null;
}
if(typeof module!=='undefined')module.exports={scoreOf,titleOf,rankOf,nextOf};
