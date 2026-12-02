import*as F from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const ie=v=>v&&v.e;
const fin=x=>Number.isFinite(x)?x:U;
const TRX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|\$?([A-Z])\$?(\d+)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
const NTX=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const z=v=>typeof v==='number'?0:typeof v==='string'?'':false;
function ps(s){let x=0,cur;
const nx=()=>{TRX.lastIndex=x;const m=TRX.exec(s);if(!m){cur=null;return;}x=TRX.lastIndex;
cur=m[1]!==undefined?[0,+m[1]]:m[2]!==undefined?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[3]!==undefined?[1,m[3].charCodeAt(0)-64,+m[4]]:m[5]!==undefined?[3,m[5].toUpperCase()]:[8,m[6]];};
nx();
const is=v=>cur&&cur[0]===8&&cur[1]===v;
const BP={'^':8,'*':7,'/':7,'+':6,'-':6,'&':5,'=':4,'<>':4,'<':4,'>':4,'<=':4,'>=':4};
const ex=p=>{let a=un();while(cur&&cur[0]===8&&BP[cur[1]]>=p){const o=cur[1];nx();a=[7,o,a,ex(BP[o]+1)];}return a;};
const pr=()=>{const t=cur;nx();
if(t[0]===0)return t;
if(t[0]===1&&!is(':'))return t;
if(t[0]===1){nx();const u=cur;nx();return[2,t[1],t[2],u[1],u[2]];}
if(t[0]===3){if(is('(')){nx();const a=[];if(!is(')')){a.push(ex(1));while(is(',')){nx();a.push(ex(1));}}nx();return[4,t[1],a];}
const w=t[1];return w==='TRUE'?[0,true]:w==='FALSE'?[0,false]:[3,w];}
const e=ex(1);nx();return e;};
const un=()=>{if(is('-')){nx();return[5,un()];}if(is('+')){nx();return un();}let a=pr();while(is('%')){nx();a=[6,a];}return a;};
return ex(1);}
function wb(text){
const M=[],od=[];
for(const line of text.split('\n')){const t=line.indexOf('\t');
const r=+line.slice(1,t),c=line.charCodeAt(0)-64,s=line.slice(t+1),f=s[0]==='=';
const o={c,r,ref:line.slice(0,t),f,a:f?ps(s.slice(1)):null,v:f?undefined:s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:s!==''&&!isNaN(+s)?+s:s};
M[r*32+c]=o;if(f)od.push(o);}
const val=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.f)return x.v;
if(x.v!==undefined)return x.v;if(x.g)return C;x.g=1;
try{x.v=ev(x.a);}catch(e){x.v=e;}x.g=0;if(x.v===null)x.v=0;return x.v;};
const cx=(v,k)=>{if(ie(v))throw v;
if(k===0){if(typeof v==='number')return v;if(v===null)return 0;
if(typeof v==='boolean')return v?1:0;const m=NTX.exec(v);if(!m)throw V;
return+m[1]/(m[2]?100:1);}
if(k===1){if(typeof v==='string')return v;if(v===null)return '';
if(typeof v==='boolean')return v?'TRUE':'FALSE';return+v.toPrecision(15)+'';}
if(typeof v==='boolean')return v;if(v===null)return false;
if(typeof v==='number')return v!==0;const u=v.toUpperCase();
if(u==='TRUE')return true;if(u==='FALSE')return false;throw V;};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const cm=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);
const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;
if(ra===1){const la=a.toLowerCase(),lb=b.toLowerCase();return la<lb?-1:la>lb?1:0;}
return a<b?-1:a>b?1:0;};
const wn=x=>Math.trunc(cx(ev(x),0));
const rc=n=>n[0]===2?n.slice(1):n[0]===1?[n[1],n[2],n[1],n[2]]:null;
const RQ=a=>{const q=rc(a);if(q===null)throw V;return q;};
const co=([a,b,c,d])=>{const o=[];
for(let r=b;r<=d;r++)for(let x=a;x<=c;x++){const y=M[r*32+x];if(y&&y.g)throw C;o.push(val(x,r));}
return o;};
const nums=a=>{const o=[];for(const x of a){const q=rc(x);for(const v of q!==null?co(q):[cx(ev(x),0)]){if(ie(v))throw v;if(typeof v==='number')o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];
if(x===null||ie(x)||rk(x)!==rk(v))continue;const o=cm(x,v);
if(t===0){if(o===0)return k;}else if(t*o<=0)f=k;else break;}return f;};
function sd(a,l){const t=cx(ev(a[0]),1);
const n=a.length===2?wn(a[1]):1;if(n<0)throw V;
return l?t.slice(0,n):n===0?'':t.slice(-n);}
function pt(a,k){const n=wn(a[0]);
return n<61||n>2958465?U:+new Date((n-25569)*864e5).toISOString().slice(k===0?0:k===1?5:8,k===0?4:k===1?7:10);}
const G={
SUM:a=>fin(nums(a).reduce((s,y)=>s+y,0)),
AVERAGE(a){const x=nums(a);return x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):D;},
MIN(a){const x=nums(a);return x.length?Math.min(...x):0;},
MAX(a){const x=nums(a);return x.length?Math.max(...x):0;},
COUNT(a){let n=0;for(const x of a){const q=rc(x);
if(q!==null){for(const v of co(q))if(typeof v==='number')n++;continue;}
const v=ev(x);if(typeof v==='number'||typeof v==='boolean')n++;
else if(typeof v==='string'&&NTX.test(v))n++;}return n;},
IF:a=>cx(ev(a[0]),2)?ev(a[1]):ev(a[2]),
VLOOKUP(a){const v=ev(a[0]);if(ie(v))return v;if(v===null)return A;const q=RQ(a[1]);
const c=wn(a[2]);const ap=a.length===4?cx(ev(a[3]),2):true;
if(c<1)return V;if(c>q[2]-q[0]+1)return R;
const k=lk(v,co([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return A;
return val(q[0]+c-1,q[1]+k);},
INDEX(a){const q=RQ(a[0]);
let r=wn(a[1]);let c=1;
if(a.length===3)c=wn(a[2]);
else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}
if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;
return val(q[0]+c-1,q[1]+r-1);},
MATCH(a){const v=ev(a[0]);if(ie(v))return v;if(v===null)return A;const q=RQ(a[1]);
const t=a.length===3?wn(a[2]):1;
if(q[1]!==q[3]&&q[0]!==q[2])return A;
const k=lk(v,co(q),t);return k<0?A:k+1;},
CONCAT(a){let s='';for(const x of a){const q=rc(x);
for(const v of q!==null?co(q):[ev(x)])s+=cx(v,1);}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>cx(ev(a[0]),1).length,
DATE(a){const[y,m,d]=a.map(wn);
if(y<1900||y>9999)throw U;const s=Date.UTC(y,m-1,d)/864e5+25569;
return s<61||s>2958465?U:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k<4)return k===1?val(n[1],n[2]):k===0?n[1]:k===2?V:N;
if(k===5)return -cx(ev(n[1]),0);
if(k===6)return cx(ev(n[1]),0)/100;
if(k===4)return G[n[1]]?G[n[1]](n[2]):N;
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o==='&')return cx(a,1)+cx(b,1);
if(o[0]==='='||o[0]==='<'||o[0]==='>'){if(ie(a))return a;if(ie(b))return b;const c=cm(a,b);
return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;}
const x=cx(a,0),y=cx(b,0);
if(o==='+')return fin(x+y);if(o==='-')return fin(x-y);if(o==='*')return fin(x*y);
if(o==='/')return y===0?D:fin(x/y);
return x===0?y===0?U:y<0?D:0:fin(x**y);}
const fv=v=>ie(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v==='string'?JSON.stringify(v):v===null?'0':v+'';
return od.map(x=>x.ref+'\t'+fv(val(x.c,x.r))+'\n').join('');}
for(const id of F.readdirSync(I)){F.mkdirSync(O+'/'+id,{recursive:true});F.writeFileSync(O+'/'+id+'/values.txt',wb(F.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
