import fs from'fs';
const $a={e:'#VALUE!'},$b={e:'#DIV/0!'},$c={e:'#NUM!'},$d={e:'#N/A'},$e={e:'#REF!'},$f={e:'#NAME?'},$g={e:'#CIRC!'},Z=-2209161600000,ty=v=>typeof v=='number'?0:typeof v=='string'?1:2;
let K,Y,R;
function tn(v){if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return v?1:0;if(typeof v=='string'){let s=v.trim(),p=s.endsWith('%')?.01:1;if(p<1)s=s.slice(0,-1);if(!/^[+-]?[\d.]+([eE][+-]?\d+)?$/.test(s)||+s!=+s)throw $a;return +s*p}throw v}
function tt(v){let t=ty(v);if(t==1)return v;if(v===null)return'';if(t==0)return''+ +v.toPrecision(15);if(typeof v=='boolean')return v?'TRUE':'FALSE';throw v}
function tb(v){if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;if(typeof v=='string'){let l=v.toLowerCase();if(l=='true'||l=='false')return l=='true';throw $a}throw v}
function cs(a,b){if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return typeof a=='boolean'?a-b:(a>b)-(a<b)}
function cp(o,a,b){if(a===null)a=[0,'',false][ty(b)];if(b===null)b=[0,'',false][ty(a)];let x=ty(a),y=ty(b),c=x==y?cs(a,b):x<y?-1:1;return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
function tk(s){return s.match(/\d+(?:\.\d*)?|"(?:[^"]|"")*"|[\w$]+|<>|<=|>=|\S/g)||[]}
function rf(w){let q=/^\$?([A-Z])\$?(\d+)$/.exec(w);return q?[q[1].charCodeAt(0)-65,+q[2]]:0}
function ps(s){let S=tk(s),p=0;R=[];function pe(m){let t=S[p++],l;if(!t)return[9];let c=t[0];if(c>='0'&&c<='9')l=[0,+t];else if(c=='"')l=[1,t.slice(1,-1).replaceAll('""','"')];else if(/[A-Za-z$]/.test(c)){let w=t,q=rf(w);if(q){let x=q[0],y=q[1];if(S[p]==':'){p++;let z=rf(S[p++]);if(!z)return[9];l=[10,Math.min(x,z[0]),Math.min(y,z[1]),Math.max(x,z[0]),Math.max(y,z[1])];R.push(l.slice(1))}else{l=[11,x,y,x,y];R.push(l.slice(1))}}else if(w=='TRUE')l=[2,true];else if(w=='FALSE')l=[2,false];else if(S[p]=='('){p++;let a=[];if(S[p]!=')'){while(a.push(pe(0)),S[p]==',')p++;}p++;l=[4,w.toUpperCase(),a]}else l=[9]}else if(c=='('){l=pe(0);p++}else if(c=='-')l=[5,pe(6)];else if(c=='+')l=[8,pe(6)];else l=[9];while(S[p]){let o=S[p];if(o=='%'){p++;l=[6,l];continue}let b=+'111233445'['=<>&+-*/^'.indexOf(o[0])]||0;if(!b||b<m)break;p++;l=[7,o,l,pe(b+1)]}return l}return pe(0)}
function cv(id){let cl=K[id];if(!cl||!cl.f)return cl?cl.v:null;if(cl.m!==undefined){if(typeof cl.m=='object')throw cl.m;return cl.m}if(Y[id])throw $g;try{let v=ev(cl.a);cl.m=v===null?0:v;return cl.m}catch(e){cl.m=e;throw e}}
function ev(n){switch(n[0]){case 0:case 1:case 2:return n[1];case 9:throw $f;case 11:return cv(n[2]*32+n[1]);case 10:throw $a;case 5:return -tn(ev(n[1]));case 8:return ev(n[1]);case 6:return tn(ev(n[1]))/100;case 7:{let o=n[1];if(o=='&')return tt(ev(n[2]))+tt(ev(n[3]));if('<=>'.includes(o[0]))return cp(o,ev(n[2]),ev(n[3]));let a=tn(ev(n[2])),b=tn(ev(n[3])),r;if(o=='/'){if(b==0)throw $b;r=a/b}else if(o=='^'){if(a==0){if(b==0)throw $c;if(b<0)throw $b;r=0}else{r=Math.pow(a,b);if(r!=r)throw $c}}else r=o=='+'?a+b:o=='-'?a-b:a*b;if(!isFinite(r))throw $c;return r}case 4:return fn(n)}}
function ca(n,s){let q=n.slice(1),a=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){try{a.push(cv(r*32+c))}catch(e){if(!s)throw e;a.push(e)}}return a}
function lk(v,a,t){let w=ty(v),l=-1;for(let i=0;i<a.length;i++){let x=a[i];if(typeof x=='object'||ty(x)!=w)continue;let c=cs(x,v);if(t==0&&c==0)return i;if(t!=0){if(c*t>0)break;l=i}}return t==0?-1:l}
function wa(A,f,s){for(let a of A){if(a[0]>9)for(let v of ca(a,s))f(v,1);else{let v;try{v=ev(a)}catch(e){v=e}f(v,0)}}}
function ac(A,l,h){if(A.length<l||A.length>h)throw $a}
function vl(A){let v=ev(A[0]);if(v===null)throw $d;if(A[1][0]<10)throw $a;return[v,A[1].slice(1)]}
function fn(n){let f=n[1],A=n[2],g=i=>Math.trunc(tn(ev(A[i])));
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX'){ac(A,1,999);let s=0,c=0,mn=1/0,mx=-1/0;function u(x){s+=x;if(!isFinite(s))throw $c;c++;if(x<mn)mn=x;if(x>mx)mx=x}wa(A,(v,r)=>{if(r){if(typeof v=='number')u(v)}else u(tn(v))});if(f!='AVERAGE')return f=='SUM'?s:f=='MIN'?(c?mn:0):(c?mx:0);if(!c)throw $b;return s/c}
if(f=='COUNT'){ac(A,1,999);let k=0;wa(A,(v,r)=>{try{k+=r?typeof v=='number'?1:0:typeof v=='number'||typeof v=='boolean'?1:typeof v=='string'?(tn(v),1):0}catch(e){}},1);return k}
if(f=='CONCAT'){ac(A,1,999);let s='';wa(A,v=>s+=tt(v));return s}
if(f=='IF'){ac(A,2,3);if(tb(ev(A[0])))return ev(A[1]);return A.length==3?ev(A[2]):false}
if(f=='VLOOKUP'){ac(A,3,4);let[v,q]=vl(A),c=g(2),ap=A.length<4||tb(ev(A[3]));if(c<1||c>q[2]-q[0]+1)throw c<1?$a:$e;let i=lk(v,ca([10,q[0],q[1],q[0],q[3]],1),ap);if(i<0)throw $d;return cv((q[1]+i)*32+q[0]+c-1)}
if(f=='INDEX'){ac(A,2,3);if(A[0][0]<10)throw $a;let q=A[0].slice(1),h=q[3]-q[1]+1,w=q[2]-q[0]+1,row=g(1),col=1;if(A.length==3)col=g(2);else if(h==1&&w>1){col=row;row=1}if(row<1||col<1)throw $a;if(row>h||col>w)throw $e;return cv((q[1]+row-1)*32+q[0]+col-1)}
if(f=='MATCH'){ac(A,2,3);let[v,q]=vl(A),t=A.length==3?Math.sign(g(2)):1;if(q[3]>q[1]&&q[2]>q[0])throw $d;let i=lk(v,ca(A[1],1),t);if(i<0)throw $d;return i+1}
if(f=='LEFT'||f=='RIGHT'){ac(A,1,2);let s=tt(ev(A[0])),nn=A.length==2?g(1):1;if(nn<0)throw $a;return f=='LEFT'?s.slice(0,nn):nn?s.slice(-nn):''}
if(f=='LEN'){ac(A,1,1);return tt(ev(A[0])).length}
if(f=='DATE'){ac(A,3,3);let y=g(0),m=g(1),d=g(2);if(y<1900||y>9999)throw $c;let s=(Date.UTC(y,m-1,d)-Z)/864e5;if(!isFinite(s)||s<61||s>2958465)throw $c;return s}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){ac(A,1,1);let x=g(0);if(!isFinite(x)||x<61||x>2958465)throw $c;let dt=new Date(Z+x*864e5);return f=='YEAR'?dt.getUTCFullYear():f=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
throw $f}
function pv(s){return s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s}
function fm(v){return typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v.e}
const E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output';
for(let id of fs.readdirSync(I).sort()){
let t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');
K={};let o=[];
for(let ln of t.split('\n')){if(!ln)continue;let x=ln.indexOf('\t'),f=ln.slice(0,x),s=ln.slice(x+1),k=+f.slice(1)*32+f.charCodeAt(0)-65,e=s[0]=='=';o.push(k);K[k]=e?{f:1,a:ps(s.slice(1)),g:f,r:R}:{f:0,v:pv(s),g:f}}
let F=o.filter(k=>K[k].f),J={};
for(let k of F){let m=[];for(let q of K[k].r)for(let g of F){let a=g&31,b=g>>5;if(a>=q[0]&&a<=q[2]&&b>=q[1]&&b<=q[3])m.push(g)}J[k]=m}
Y={};
for(let k of F){let s=new Set(J[k]);for(let x of s)for(let y of J[x])s.add(y);if(s.has(k))Y[k]=1}
let u='';
for(let k of o){let cl=K[k];if(!cl.f)continue;let v;try{v=cv(k)}catch(e){v=e}u+=cl.g+'\t'+fm(v)+'\n'}
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',u);
}
