import fs from'fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),K=v=>typeof v?.e=='string',fn=x=>isFinite(x)?x:W(),V=()=>E('#VALUE!'),W=()=>E('#NUM!'),H=()=>E('#N/A'),Y=()=>E('#DIV/0!'),ck=(a,l,h)=>a.length<l||a.length>h,th=v=>{if(K(v))throw v;return v;};
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const cl=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(src){const ts=[];
for(const m of src.matchAll(TOK)){
if(m[1])ts.push(['l',+m[1]]);
else if(m[2])ts.push(['l',m[2].slice(1,-1).replaceAll('""','"')]);
else if(m[3]){const[p,q]=m[3].replaceAll('$','').split(':'),a=cl(p),b=q?cl(q):a;ts.push([q?'g':'r',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])].slice(0,q?5:3));}
else if(m[4])ts.push(['w',m[4].toUpperCase()]);else ts.push(['o',m[5]]);}
let i=0;const op=v=>ts[i]&&ts[i][0]=='o'&&ts[i][1]==v;
const PR={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1};
const ex=p=>{let a=pc();while(ts[i]&&ts[i][0]=='o'&&PR[ts[i][1]]>=p){const o=ts[i++][1];a=['b',o,a,ex(PR[o]+1)];}return a;};
const prim=()=>{const t=ts[i++];if(!t)return['l',E('#NAME?')];
if(t[0]!='w'&&t[0]!='o')return t;
if(t[0]=='w'){if(op('(')){i++;const a=[];if(!op(')'))for(;;){a.push(ex(1));if(!op(','))break;i++;}i++;return['f',t[1],a];}
if(t[1]=='TRUE'||t[1]=='FALSE')return['l',t[1]=='TRUE'];return['l',E('#NAME?')];}
const e=ex(1);return i++,e;};
const un=()=>(op('-')||op('+')?['u',ts[i++][1],un()]:prim());
const pc=()=>{let a=un();while(op('%')){i++;a=['p',a];}return a;};
return ex(1);}
const EP=Date.UTC(1899,11,30);
const ds=(y,m,d)=>(Date.UTC(y,m-1,d)-EP)/864e5;
const cd=n=>new Date(EP+n*864e5).toISOString().slice(0,10).split('-').map(Number);
function wb(text){const cs=new Map(),fs=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=cl(ref),x={c,r,f:ref};
if(s[0]=='='){x.ast=ps(s.slice(1));fs.push(x);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cs.set(x.r*32+x.c,x);}
const nm=(n,a,b)=>{if(n[0]=='r')a.push(n);else if(n[0]=='g')b.push(n);else for(const x of n[0]=='b'?[n[2],n[3]]:n[0]=='f'?n[2]:n[0]=='u'?[n[2]]:n[0]=='p'?[n[1]]:[])nm(x,a,b);};
const dp=new Map();
for(const f of fs){const a=[],b=[];nm(f.ast,a,b);const o=new Set();
for(const s of a){const g=cs.get(s[2]*32+s[1]);if(g&&g.ast)o.add(g);}
for(const q of b)for(const g of fs)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.add(g);
dp.set(f,[...o]);}
const cc=new Set();
for(const f of fs){const st=dp.get(f).slice(),seen=new Set;let c=0;
while(st.length){const v=st.pop();if(v===f){c=1;break;}if(seen.has(v))continue;seen.add(v);st.push(...dp.get(v));}
if(c)cc.add(f);}
const g=(c,r)=>{const x=cs.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(cc.has(x))return E('#CIRC!');if(!('v'in x)){try{const v=ev(x.ast);x.v=v===null?0:v;}catch(e){x.v=e;}}return x.v;};
const NR=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v!='string')return v===null?0:K(v)?v:typeof v=='number'?v:+v;const m=NR.exec(v);return m===null?V():m[4]=='%'?+m[1]/100:+m[1];};
const S=v=>typeof v=='string'?v:v===null?'':K(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:K(v)?v:v===null?false:typeof v=='number'?v!==0:((u)=>u=='TRUE'?true:u=='FALSE'?false:V())(v.toUpperCase());
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,o)=>v===null?(R(o)==0?0:R(o)==1?'':false):v;
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);const ra=R(a),rb=R(b);if(ra!==rb)return ra<rb?-1:1;
if(ra==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;
return a<b?-1:a>b?1:0;};
const rc=n=>n[0]=='g'?n:n[0]=='r'?[0,n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(g(c,r));return o;};
const ns=args=>{const o=[];for(const a of args){const q=rc(a);
if(q!==null){for(const v of co(q)){th(v);if(typeof v=='number')o.push(v);}}
else o.push(th(N(ev(a))));}return o;};
const lk=(v,l,t)=>{let f=-1;for(const[j,x]of l.entries()){if(x===null||v===null||K(x)||K(v)||R(x)!=R(v))continue;const o=ord(x,v);
if(t===0){if(o===0)return j;}else if(t===1?o<=0:o>=0)f=j;else break;}return f;};
const tr=Math.trunc,wh=v=>{if(K(v))throw v;return tr(v);},na=a=>wh(N(ev(a)));
const sd=(a,l)=>{if(ck(a,1,2))throw V();const t=th(S(ev(a[0])));const n=a.length==2?na(a[1]):1;if(n<0)throw V();
return l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{if(ck(a,1,1))throw V();let n=th(N(ev(a[0])));n=Math.floor(n);
if(n<61||n>2958465)throw W();return cd(n)[k];};
const lu=(a,l,h)=>{if(ck(a,l,h))throw V();const v=th(ev(a[0]));if(v===null)throw H();const q=rc(a[1]);if(!q)throw V();return[v,q];};
const ex2=(a,h)=>{const x=ns(a);let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m;};
const F={SUM:a=>{const x=ns(a);return fn(x.reduce((s,y)=>s+y,0));},
AVERAGE:a=>{const x=ns(a);if(!x.length)throw Y();return fn(x.reduce((s,y)=>s+y,0)/x.length);},
MIN:a=>ex2(a,0),MAX:a=>ex2(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q!==null){for(const v of co(q))n+=typeof v=='number';}else{let v;try{v=ev(x);}catch{continue;}n+=v===null||K(v)?0:typeof v=='string'?!K(N(v)):1;}}return n;},
IF:a=>{if(ck(a,2,3))throw V();const c=th(B(ev(a[0])));return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{const[v,q]=lu(a,3,4);const c=na(a[2]);const p=a.length==4?th(B(ev(a[3]))):true;
if(c<1)throw V();if(c>q[3]-q[1]+1)throw E('#REF!');
const j=lk(v,co([0,q[1],q[2],q[1],q[4]]),p?1:0);if(j<0)throw H();return g(q[1]+c-1,q[2]+j);},
INDEX:a=>{if(ck(a,2,3))throw V();const q=rc(a[0]);if(!q)throw V();
let r=na(a[1]),c=1;
if(a.length==3)c=na(a[2]);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}
if(r<1||c<1)throw V();if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw E('#REF!');return g(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{const[v,q]=lu(a,2,3);let t=1;
if(a.length==3)t=Math.sign(na(a[2]));
if(q[2]!==q[4]&&q[1]!==q[3])throw H();const j=lk(v,co(q),t);return j<0?H():j+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q!==null?co(q):[ev(x)])s+=th(S(v));}return s;},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(ck(a,1,1))throw V();return th(S(ev(a[0]))).length;},
DATE:a=>{if(ck(a,3,3))throw V();const p=a.map(x=>na(x));
const[y,m,d]=p;if(y<1900||y>9999)throw W();const s=ds(y,m,d);return s<61||s>2958465||s!==s?W():s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bi(op,a,b){if(op=='&')return th(S(a))+th(S(b));
if(op[0]=='='||op[0]=='<'||op[0]=='>'){a=th(a);b=th(b);const o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=th(N(a)),y=th(N(b));
if(op<'/')return fn(op=='+'?x+y:op=='-'?x-y:x*y);
if(op=='/')return y==0?Y():fn(x/y);
if(x==0&&y==0)throw W();if(x==0&&y<0)throw Y();
const p=x**y;return p!==p?W():fn(p);}
function ev(n){switch(n[0]){
case'l':return n[1];case'r':return g(n[1],n[2]);case'g':throw V();
case'u':if(n[1]=='+')return ev(n[2]);return -th(N(ev(n[2])));
case'p':return th(N(ev(n[1])))/100;
case'f':{const f=F[n[1]];return f?f(n[2]):E('#NAME?');}
default:{const a=ev(n[2]);let b;try{b=ev(n[3])}catch(e){b=e}return bi(n[1],a,b);}}}
const fm=v=>K(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):String(v);
return fs.map(x=>x.f+'\t'+fm(g(x.c,x.r))+'\n').join('');}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
