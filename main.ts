import fs from'node:fs';
const p=process.env,I=p.MAKEFUN_INPUT_DIR??'/input',O=p.MAKEFUN_OUTPUT_DIR??'/output',F=Math.floor;
const E=x=>({e:x}),e=v=>v&&v.e;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const dy=(y,m,d)=>new Date(0).setUTCFullYear(y,m-1,d)/864e5+25569;
const cv=n=>new Date((n-25569)*864e5).toISOString().slice(0,10).split('-').map(Number);
function P(s){const t=[...s.matchAll(TK)];let i=0;
const o=v=>t[i]&&t[i][5]===v;
const B=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const G=()=>{const g=t[i++];
if(g[1])return['n',+g[1]];
if(g[2])return['n',g[2].slice(1,-1).replace(/""/g,'"')];
if(g[3]){const[a,c]=g[3].replace(/\$/g,'').split(':'),u=[a.charCodeAt(0)-64,+a.slice(1)];if(!c)return['r',u[0],u[1],u[0],u[1]];const v=[c.charCodeAt(0)-64,+c.slice(1)];return['R',Math.min(u[0],v[0]),Math.min(u[1],v[1]),Math.max(u[0],v[0]),Math.max(u[1],v[1])]}
if(g[4]){const w=g[4].toUpperCase();if(o('(')){i++;const a=[];for(;!o(')');o(',')&&i++)a.push(C());i++;return['f',w,a]}if(w==='TRUE'||w==='FALSE')return['n',w==='TRUE'];return['N',w]}
const a=C();i++;return a};
const u=()=>(o('-')||o('+')?['u',t[i++][5],u()]:G());
const p=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};
const w=B(p,'^'),x=B(w,'*/'),y=B(x,'+-'),z=B(y,'&'),C=B(z,'=<><><=>=');return C()}
function R(x){const C=new Map(),G=[];
for(const L of x.split('\n')){if(!L)continue;const[r,s]=L.split('\t'),n=r.charCodeAt(0)-64,w=+r.slice(1),d={r,c:n,w,f:s[0]==='='};
if(d.f){d.a=P(s.slice(1));G.push(d)}else d.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(w*32+n,d)}
const D=new Map();
for(const g of G){const s=[],q=[];(function W(n){if(n[0]==='r')s.push(n);else if(n[0]==='R')q.push(n);else if(n[0]==='b'){W(n[2]);W(n[3])}else if(n[0]==='u')W(n[2]);else if(n[0]==='p')W(n[1]);else if(n[0]==='f')for(const a of n[2])W(a)})(g.a);
const o=new Set();for(const a of s){const h=C.get(a[2]*32+a[1]);if(h&&h.f)o.add(h)}
for(const a of q)for(const h of G)if(h.c>=a[1]&&h.c<=a[3]&&h.w>=a[2]&&h.w<=a[4])o.add(h);
D.set(g,o)}
const Y=new Set();
for(const g of G){const s=new Set([g]),t=[...D.get(g)];let w;while(w=t.pop()){if(w===g){Y.add(g);break}if(s.has(w))continue;s.add(w);for(const u of D.get(w))t.push(u)}}
const V=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(Y.has(x))return E('#CIRC!');if(x.v==null){const v=X(x.a);x.v=v==null?0:v}return x.v};
const N=v=>{if(typeof v==='number')return v;if(v==null)return 0;if(e(v))return v;if(typeof v==='boolean')return v?1:0;const m=NR.exec(v);if(!m)return E('#VALUE!');return m[2]?+m[1]/100:+m[1]};
const T=v=>{if(typeof v==='string')return v;if(v==null)return '';if(e(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+(+v.toPrecision(15))};
const B=v=>{if(typeof v==='boolean')return v;if(e(v))return v;if(v==null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:E('#VALUE!')};
const k=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const Q=(a,b)=>{a=a??(typeof b==='number'?0:typeof b==='string'?'':false);b=b??(typeof a==='number'?0:typeof a==='string'?'':false);const ra=k(a),rb=k(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return a<b?-1:a>b?1:0};
const g=n=>'Rr'.includes(n[0])?n.slice(1):null;
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
const m=z=>{const o=[];for(const a of z){const q=g(a);if(q){for(const v of A(q)){if(e(v))return v;if(typeof v==='number')o.push(v)}}else{const v=N(X(a));if(e(v))return v;o.push(v)}}return o};
const l=(v,L,t)=>{let f=-1;for(let n=0;n<L.length;n++){const x=L[n];if(x==null||e(x)||k(x)!==k(v))continue;const o=Q(x,v);if(t===0&&o===0)return n;if(t!==0){if(t===1?o<=0:o>=0)f=n;else break}}return f};
const w=v=>e(v)?v:Math.trunc(v);
const j=(a,lo,hi)=>a.length>=lo&&a.length<=hi;
const h=x=>isFinite(x)?x:E('#NUM!');
const s=(a,left)=>{if(!j(a,1,2))return E('#VALUE!');const t=T(X(a[0]));if(e(t))return t;const n=a.length===2?w(N(X(a[1]))):1;if(e(n))return n;if(n<0)return E('#VALUE!');return left?t.slice(0,n):n===0?'':t.slice(-n)};
const d=(a,n)=>{if(!j(a,1,1))return E('#VALUE!');let v=N(X(a[0]));if(e(v))return v;v=F(v);if(v<61||v>2958465)return E('#NUM!');return cv(v)[n]};
const U=(a,op)=>{const x=m(a);if(e(x))return x;let s=0;for(const v of x)s+=v;if(op===0)return h(s);if(op===1)return x.length?h(s/x.length):E('#DIV/0!');let r=x.length?x[0]:0;for(const v of x)if(op===2?v<r:v>r)r=v;return r};
const FN={SUM:a=>U(a,0),AVERAGE:a=>U(a,1),MIN:a=>U(a,2),MAX:a=>U(a,3),
COUNT(a){let n=0;for(const x of a){const q=g(x);if(q){for(const v of A(q))n+=typeof v==='number'}else{const v=X(x);n+=typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&!e(N(v))}}return n},
IF(a){if(!j(a,2,3))return E('#VALUE!');const c=B(X(a[0]));if(e(c))return c;if(c)return X(a[1]);return a.length===3?X(a[2]):false},
VLOOKUP(a){if(!j(a,3,4))return E('#VALUE!');const v=X(a[0]);if(e(v))return v;if(v==null)return E('#N/A');const q=g(a[1]);if(!q)return E('#VALUE!');const col=w(N(X(a[2])));if(e(col))return col;const ap=a.length===4?B(X(a[3])):true;if(e(ap))return ap;if(col<1)return E('#VALUE!');if(col>q[2]-q[0]+1)return E('#REF!');const n=l(v,A([q[0],q[1],q[0],q[3]]),ap?1:0);if(n<0)return E('#N/A');return V(q[0]+col-1,q[1]+n)},
INDEX(a){if(!j(a,2,3))return E('#VALUE!');const q=g(a[0]);if(!q)return E('#VALUE!');let row=w(N(X(a[1])));if(e(row))return row;let col=1;if(a.length===3){col=w(N(X(a[2])));if(e(col))return col}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return E('#VALUE!');if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return E('#REF!');return V(q[0]+col-1,q[1]+row-1)},
MATCH(a){if(!j(a,2,3))return E('#VALUE!');const v=X(a[0]);if(e(v))return v;if(v==null)return E('#N/A');const q=g(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length===3){t=w(N(X(a[2])));if(e(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return E('#N/A');const n=l(v,A(q),t);return n<0?E('#N/A'):n+1},
CONCAT(a){let s='';for(const x of a){const q=g(x);for(const v of q?A(q):[X(x)]){const t=T(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>s(a,true),RIGHT:a=>s(a,false),
LEN(a){if(!j(a,1,1))return E('#VALUE!');const t=T(X(a[0]));return e(t)?t:t.length},
DATE(a){if(!j(a,3,3))return E('#VALUE!');const p=[];for(const x of a){const v=w(N(X(x)));if(e(v))return v;p.push(v)}if(p[0]<1900||p[0]>9999)return E('#NUM!');const t=p[0]*12+(p[1]-1),yy=F(t/12),n=dy(yy,t-yy*12+1,1)+(p[2]-1);if(!(n>=61&&n<=2958465))return E('#NUM!');return n},
YEAR:a=>d(a,0),MONTH:a=>d(a,1),DAY:a=>d(a,2)};
function o(op,a,b){if(op==='&'){const x=T(a);if(e(x))return x;const y=T(b);return e(y)?y:x+y}
if('<=>'.includes(op[0])){if(e(a))return a;if(e(b))return b;const r=Q(a,b);return op==='='?r===0:op==='<>'?r!==0:op==='<'?r<0:op==='>'?r>0:op==='<='?r<=0:r>=0}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
if(op==='+')return h(x+y);if(op==='-')return h(x-y);if(op==='*')return h(x*y);if(op==='/')return y===0?E('#DIV/0!'):h(x/y);
if(x===0&&y===0)return E('#NUM!');if(x===0&&y<0)return E('#DIV/0!');const p=Math.pow(x,y);return p!==p?E('#NUM!'):h(p)}
function X(n){const t=n[0];
if(t==='n')return n[1];
if(t==='r')return V(n[1],n[2]);
if(t==='R')return E('#VALUE!');
if(t==='N')return E('#NAME?');
if(t==='u'){const v=X(n[2]);if(n[1]==='+')return v;const x=N(v);return e(x)?x:x===0?0:-x}
if(t==='p'){const x=N(X(n[1]));return e(x)?x:x/100}
if(t==='f'){const f=FN[n[1]];return f&&Object.hasOwn(FN,n[1])?f(n[2]):E('#NAME?')}
return o(n[1],X(n[2]),X(n[3]))}
const f=v=>e(v)?e(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v;
let out='';for(const g of G)out+=`${g.r}\t${f(V(g.c,g.w))}\n`;return out}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',R(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
