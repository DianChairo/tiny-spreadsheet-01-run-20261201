import fs from'node:fs';
const p=process.env,I=p.MAKEFUN_INPUT_DIR??'/input',O=p.MAKEFUN_OUTPUT_DIR??'/output',E=x=>({e:x}),e=v=>v&&v.e,VE=E('#VALUE!'),NA=E('#N/A'),NU=E('#NUM!'),DV=E('#DIV/0!'),TR='TRUE',FA='FALSE',tn=v=>typeof v=='number',ts=v=>typeof v=='string',tb=v=>typeof v=='boolean',NM=E('#NAME?'),RF=E('#REF!'),Z=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){const t=[...s.matchAll(/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy)];let i=0;const o=v=>t[i]&&t[i][5]===v,B=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a},G=()=>{const g=t[i++];if(g[1])return['n',+g[1]];if(g[2])return['n',g[2].slice(1,-1).replace(/""/g,'"')];if(g[3]){const[a,c]=g[3].replace(/\$/g,'').split(':'),u=Z(a);if(!c)return['r',...u,...u];const v=Z(c);return['R',...u.map((a,i)=>Math.min(a,v[i])),...u.map((a,i)=>Math.max(a,v[i]))]}if(g[4]){const w=g[4].toUpperCase();if(o('(')){i++;const a=[];for(;!o(')');o(',')&&i++)a.push(C());i++;return['f',w,a]}if(w===TR||w===FA)return['n',w===TR];return['N',w]}const a=C();i++;return a},u=()=>(o('-')||o('+')?['u',t[i++][5],u()]:G()),q=()=>{let a=u();for(;o('%');i++)a=['p',a];return a},w=B(q,'^'),x=B(w,'*/'),y=B(x,'+-'),z=B(y,'&'),C=B(z,'=<><><=>=');return C()}
function R(x){const C=new Map(),G=[];
for(const L of x.split('\n')){if(!L)continue;const[r,s]=L.split('\t'),[n,w]=Z(r),d={r,c:n,w,f:s[0]==='='};if(d.f){d.a=P(s.slice(1));G.push(d)}else d.v=s[0]==="'"?s.slice(1):s===TR?true:s===FA?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C.set(w*32+n,d)}
let z;const W=n=>{const t=n[0];if(t==='r'){const h=C.get(n[2]*32+n[1]);h&&h.f&&z.push(h)}else if(t==='R'){for(const h of G)if(h.c>=n[1]&&h.c<=n[3]&&h.w>=n[2]&&h.w<=n[4])z.push(h)}else for(const c of t==='f'?n[2]:n.slice(t==='p'?1:2))W(c)};
for(const g of G)W(g.a,z=[]),g.d=z
for(const g of G){const s=new Set,t=[...g.d];let w;while(w=t.pop())if(w===g){g.y=1;break}else if(!s.has(w)){s.add(w);t.push(...w.d)}}
const V=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.y)return E('#CIRC!');if(x.v==null){const v=X(x.a);x.v=v==null?0:v}return x.v},
N=v=>{if(tn(v))return v;if(v==null)return 0;if(e(v))return v;if(tb(v))return v?1:0;const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:VE},
T=v=>{if(ts(v))return v;if(v==null)return '';if(e(v))return v;if(tb(v))return v?TR:FA;return v===0?'0':''+(+v.toPrecision(15))},
B=v=>{if(tb(v))return v;if(e(v))return v;if(v==null)return false;if(tn(v))return v!==0;const u=v.toUpperCase();return u===TR||u===FA?u===TR:VE},
k=v=>tn(v)?0:ts(v)?1:2,df=(a,b)=>a??(tn(b)?0:ts(b)?'':false),
Q=(a,b)=>{a=df(a,b);b=df(b,a);const ra=k(a),rb=k(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0},
g=n=>'Rr'.includes(n[0])?n.slice(1):null,
A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o},
m=z=>{const o=[];for(const a of z){const q=g(a);if(q){for(const v of A(q)){if(e(v))return v;if(tn(v))o.push(v)}}else{const v=N(X(a));if(e(v))return v;o.push(v)}}return o},
l=(v,L,t)=>{let f=-1;for(let n=0;n<L.length;n++){const x=L[n];if(x==null||e(x)||k(x)!==k(v))continue;const o=Q(x,v);if(t===0){if(o===0)return n}else if(t===1?o<=0:o>=0)f=n;else break}return f},
w=v=>e(v)?v:Math.trunc(v),j=(a,l,h)=>a.length>=l&a.length<=h,h=x=>isFinite(x)?x:NU,n2=(a,i)=>w(N(X(a[i]))),
s=(a,L)=>{if(!j(a,1,2))return VE;const t=T(X(a[0]));if(e(t))return t;const n=a.length===2?n2(a,1):1;if(e(n))return n;if(n<0)return VE;return L?t.slice(0,n):n===0?'':t.slice(-n)},
d=(a,n)=>{if(!j(a,1,1))return VE;let v=N(X(a[0]));if(e(v))return v;v=Math.floor(v);if(v<61||v>2958465)return NU;return new Date((v-25569)*864e5).toISOString().slice(0,10).split('-').map(Number)[n]},
U=(a,op)=>{const x=m(a);if(e(x))return x;let s=0;for(const v of x)s+=v;if(op===0)return h(s);if(op===1)return x.length?h(s/x.length):DV;let r=x.length?x[0]:0;for(const v of x)if(op===2?v<r:v>r)r=v;return r},
FN={SUM:a=>U(a,0),AVERAGE:a=>U(a,1),MIN:a=>U(a,2),MAX:a=>U(a,3),
COUNT(a){let n=0;for(const x of a){const q=g(x);if(q){for(const v of A(q))n+=tn(v)}else{const v=X(x);n+=tn(v)||tb(v)||ts(v)&&!e(N(v))}}return n},
IF(a){if(!j(a,2,3))return VE;const c=B(X(a[0]));if(e(c))return c;return c?X(a[1]):a.length===3?X(a[2]):false},
VLOOKUP(a){if(!j(a,3,4))return VE;const v=X(a[0]);if(e(v))return v;if(v==null)return NA;const q=g(a[1]);if(!q)return VE;const col=n2(a,2);if(e(col))return col;const ap=a.length===4?B(X(a[3])):true;if(e(ap))return ap;if(col<1)return VE;if(col>q[2]-q[0]+1)return RF;const n=l(v,A([q[0],q[1],q[0],q[3]]),ap?1:0);if(n<0)return NA;return V(q[0]+col-1,q[1]+n)},
INDEX(a){if(!j(a,2,3))return VE;const q=g(a[0]);if(!q)return VE;let row=n2(a,1);if(e(row))return row;let col=1;if(a.length===3){col=n2(a,2);if(e(col))return col}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return VE;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return RF;return V(q[0]+col-1,q[1]+row-1)},
MATCH(a){if(!j(a,2,3))return VE;const v=X(a[0]);if(e(v))return v;if(v==null)return NA;const q=g(a[1]);if(!q)return VE;let t=1;if(a.length===3){t=n2(a,2);if(e(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return NA;const n=l(v,A(q),t);return n<0?NA:n+1},
CONCAT(a){let s='';for(const x of a){const q=g(x);for(const v of q?A(q):[X(x)]){const t=T(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>s(a,true),RIGHT:a=>s(a,false),
LEN(a){if(!j(a,1,1))return VE;const t=T(X(a[0]));return e(t)?t:t.length},
DATE(a){if(!j(a,3,3))return VE;const p=a.map(x=>w(N(X(x)))),q=p.find(e);if(q)return q;if(p[0]<1900||p[0]>9999)return NU;const n=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(!(n>=61&&n<=2958465))return NU;return n},
YEAR:a=>d(a,0),MONTH:a=>d(a,1),DAY:a=>d(a,2)};
function o(op,a,b){if(op==='&'){const x=T(a);if(e(x))return x;const y=T(b);return e(y)?y:x+y}
if('<=>'.includes(op[0])){if(e(a))return a;if(e(b))return b;const r=Q(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[op]}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
if(op==='+')return h(x+y);if(op==='-')return h(x-y);if(op==='*')return h(x*y);if(op==='/')return y===0?DV:h(x/y);
if(x===0&&y===0)return NU;if(x===0&&y<0)return DV;const z=Math.pow(x,y);return z!==z?NU:h(z)}
function X(n){const t=n[0];
if(t==='n')return n[1];
if(t==='r')return V(n[1],n[2]);
if(t==='R')return VE;
if(t==='N')return NM;
if(t==='u'){const v=X(n[2]);if(n[1]==='+')return v;const x=N(v);return e(x)?x:x===0?0:-x}
if(t==='p'){const x=N(X(n[1]));return e(x)?x:x/100}
if(t==='f'){const f=FN[n[1]];return f&&Object.hasOwn(FN,n[1])?f(n[2]):NM}
return o(n[1],X(n[2]),X(n[3]))}
const f=v=>e(v)?e(v):tb(v)?(v?TR:FA):ts(v)?JSON.stringify(v):''+v;
return G.map(g=>g.r+'\t'+f(V(g.c,g.w))+'\n').join('')}
for(const id of fs.readdirSync(I))fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',R(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
