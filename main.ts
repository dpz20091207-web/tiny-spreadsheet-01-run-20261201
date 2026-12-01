import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',J=e.MAKEFUN_OUTPUT_DIR??'/output';
const[V,U,A,D,R,M,C]='#VALUE! #NUM! #N/A #DIV/0! #REF! #NAME? #CIRC!'.split(' ').map(c=>({e:c}));
const E=v=>v&&v.e;
const F=x=>isFinite(x)?x:U;
const W=v=>E(v)?v:Math.trunc(v);
const K=v=>v===+v?0:typeof v=='string'?1:2;
const z=[0,'',false];
const G=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
const N=v=>v===+v?v:v==null?0:E(v)?v:typeof v=='boolean'?+v:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:V;
const T=v=>typeof v=='string'?v:v==null?'':E(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:E(v)?v:v==null?false:typeof v=='number'?!!v:(v=v.toUpperCase())=='TRUE'||v=='FALSE'?v=='TRUE':V;
const O=(a,b)=>{if(a==null)a=z[K(b)];if(b==null)b=z[K(a)];const x=K(a),y=K(b);if(x-y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x!=null&&!E(x)&&K(x)===K(v)){const o=O(x,v);if(!t&&!o)return k;if(t&&(t>0?o<=0:o>=0))f=k;else if(t)break;}}return f;};
const Q=864e5,_=-25569*Q;
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const PP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function Y(src,F,g,b){
const ts=[];const NM=[];
TR.lastIndex=0;
while(TR.lastIndex<src.length&&(m=TR.exec(src)))ts.push(m);
let i=0;
const isO=v=>ts[i]&&ts[i][5]==v;
const E2=p=>{let a=U();for(;;){const t=ts[i];if(!t||!(PP[t[5]]>=p))break;const o=ts[i++][5],l=a,r=E2(PP[o]+1);a=()=>b(o,l(),r());}return a;};
const U=()=>{let a,w;if(isO('-')||isO('+')){const o=ts[i++][5],x=U();a=o=='+'?()=>x():()=>((w=N(x())),E(w)?w:-w||0);}else a=prim();while(isO('%')){i++;const x=a;a=()=>((w=N(x())),E(w)?w:w/100);}return a;};
const prim=()=>{
const t=ts[i++];
if(!t)throw 0;
if(t[1]!==undefined)return()=>+t[1];
if(t[2]!==undefined)return()=>t[2].slice(1,-1).replaceAll('""','"');
if(t[3]!==undefined){
const p=t[3].replaceAll('$','').split(':'),a=G(p[0]),c=p[1]?G(p[1]):0,q=p[1]?[Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]:a.concat(a),f=()=>p[1]?V:g(a[0],a[1]);f.q=q;NM.push(q);return f;
}
if(t[4]!==undefined){
const w=t[4].toUpperCase();
if(isO('(')){
i++;
const as=[];
if(!isO(')'))do{as.push(E2(1));}while(isO(',')&&i++);
if(!isO(')'))throw 0;
i++;
return Object.hasOwn(F,w)?()=>F[w](as):()=>M;
}
return()=>w=='TRUE'?true:w=='FALSE'?false:M;
}
if(t[5]=='('){const e=E2(1);if(!isO(')'))throw 0;i++;return e;}
throw 0;
};
const t=E2(1);
if(i<ts.length)throw 0;
return[t,NM];
}
function Z(text){
const cells={};
const g=(c,r)=>{const x=cells[r*32+c];return!x?null:!x.a?x.v:x.cc?C:x.v==null?x.v=x.a()??0:x.v;};
const y=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(g(c,r));return o;};
const n=a=>{const o=[];for(const x of a){const q=x.q;if(q){for(const v of y(q)){if(E(v))return v;typeof v=='number'&&o.push(v);}}else{let v;if(E(v=N(x())))return v;o.push(v);}}return o;};
const ag=(a,k)=>{const x=n(a);if(E(x))return x;let s=0,m=x[0]||0;for(const v of x){s+=v;if(k>1&&(k==2?v<m:v>m))m=v;}return k==0?F(s):k==1?x.length?F(s/x.length):D:m;};
const s=(a,l)=>{if(!a.length||a.length>2)return V;const t=T(a[0]());if(E(t))return t;const w=a.length==2?W(N(a[1]())):1;if(E(w))return w;if(w<0)return V;return l?t.slice(0,w):t.slice(-w||1/0);};
const p=(a,k)=>{if(a.length-1)return V;let v=N(a[0]());if(E(v))return v;v=Math.trunc(v);if(v<61||v>2958465)return U;const d=new Date(_+v*Q),s=d.toISOString().slice(0,10).split('-');return+s[k];};
const $={
SUM:a=>ag(a,0),
AVERAGE:a=>ag(a,1),
MIN:a=>ag(a,2),
MAX:a=>ag(a,3),
COUNT:a=>{let k=0;for(const x of a){const q=x.q;if(q){for(const v of y(q))typeof v=='number'&&k++;}else{const v=x();if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!E(N(v)))k++;}}return k;},
IF:a=>{if(a.length<2||a.length>3)return V;const c=B(a[0]());if(E(c))return c;if(c)return a[1]();return a.length==3?a[2]():false;},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const v=a[0]();if(E(v))return v;if(v==null)return A;const q=a[1].q;if(!q)return V;const c=W(N(a[2]()));if(E(c))return c;const ap=a.length==4?B(a[3]()):true;if(E(ap))return ap;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=L(v,y([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return A;return g(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(a.length<2||a.length>3)return V;const q=a[0].q;if(!q)return V;let r=W(N(a[1]()));if(E(r))return r;let c=1;if(a.length==3){c=W(N(a[2]()));if(E(c))return c;}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return g(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(a.length<2||a.length>3)return V;const v=a[0]();if(E(v))return v;if(v==null)return A;const q=a[1].q;if(!q)return V;let w=1;if(a.length==3){w=W(N(a[2]()));if(E(w))return w;w=Math.sign(w);}if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=L(v,y(q),w);return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=x.q;for(const v of q?y(q):[x()]){const w=T(v);if(E(w))return w;s+=w;}}return s;},
LEFT:a=>s(a,1),
RIGHT:a=>s(a,0),
LEN:a=>{if(a.length-1)return V;const w=T(a[0]());return E(w)?w:w.length;},
DATE:a=>{if(a.length-3)return V;const p=[];for(const x of a){const v=W(N(x()));if(E(v))return v;p.push(v);}if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])- _)/Q;if(!(s>=61&&s<=2958465))return U;return s;},
YEAR:a=>p(a,0),
MONTH:a=>p(a,1),
DAY:a=>p(a,2),
};
function b(op,a,c){
if(op=='&'){const s=T(a);if(E(s))return s;const t=T(c);return E(t)?t:s+t;}
if('<><=>='.includes(op)){if(E(a))return a;if(E(c))return c;const o=O(a,c);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=N(a);if(E(x))return x;const y=N(c);if(E(y))return y;
if(op!='/'&&op!='^')return F(op=='+'?x+y:op=='-'?x-y:x*y);
if(op=='/')return!y?D:F(x/y);
if(!x)return!y?U:y<0?D:0;
const p=Math.pow(x,y);
return p!=p?U:F(p);
}
for(const line of text.split('\n')){
if(!line)continue;
const[ref,s2]=line.split('\t'),[c,r]=G(ref),x={c,r,f:ref};
if(s2[0]=='='){[x.a,x.nm]=Y(s2.slice(1),$,g,b);}
else x.v=s2[0]=="'"?s2.slice(1):s2=='TRUE'?true:s2=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s2)?+s2:s2;
cells[r*32+c]=x;
}
const forms=Object.values(cells).filter(x=>x.a);
for(const f of forms){const out=new Set();for(const q of f.nm)for(const h of forms)if(!(h.c<q[0]||h.c>q[2]||h.r<q[1]||h.r>q[3]))out.add(h);f.d=out;}
for(const f of forms){const s2=[f],q=[f];let h=0;while(q.length&&!h){const x=q.pop();for(const d of x.d){if(d===f){h=1;break;}if(!s2.includes(d))q.push(d),s2.push(d);}}f.cc=h;}
const fmt=v=>E(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
return forms.map(x=>x.f+'\t'+fmt(g(x.c,x.r))+'\n').join('');
}
fs.readdirSync(I).sort().forEach(id=>{fs.mkdirSync(J+'/'+id,{recursive:true});fs.writeFileSync(J+'/'+id+'/values.txt',Z(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));});
