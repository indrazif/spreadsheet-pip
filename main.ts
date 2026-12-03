f=require('fs');I='/input/';[D,V,R,N,A,U,C]='DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!'.split` `.map(e=>({e:'#'+e,toString(){throw this}}));TRUE=1;FALSE=0
n=a=>a.flat(2).filter(x=>x===+x)
T=v=>v.big?v:((v.toFixed?+v.toPrecision(15):v)+'').toUpperCase()
H={SUM:a=>eval(n(a).join`+`),AVERAGE:a=>H.SUM(a)/n(a).length,MIN:a=>Math.min(...n(a)),MAX:a=>Math.max(...n(a)),COUNT:a=>a.flat(2).filter(x=>x.toFixed).length,MATCH:([v,q,e=1])=>(q=q.map(r=>r[0]),e?q.filter(x=>x<=v).length:q.indexOf(v)+1)||+A,VLOOKUP:([v,q,c,b])=>H.INDEX([q,H.MATCH([v,q,b]),c]),INDEX:([q,r,c=1])=>r<1?+V:q[r-1]?.[c-1],CONCAT:a=>a.flat(2).map(T).join``,LEN:([x])=>T(x).length,LEFT:([x,n])=>x.slice(0,n),RIGHT:([x,n=1])=>x.slice(-n),DATE:([y,m,d])=>y<1900?+U:Date.UTC(y,m-1,d)/864e5+25569}
'YEAR MONTH DAY'.split` `.map((k,i)=>H[k]=x=>+new Date((x-25569)*864e5).toJSON().split(/\D/)[i])
for(let k in H)global[k]=(...a)=>H[k](a.map(f=>f()))
IF=(c,a,b)=>(c()?a:b)()
L=x=>x.toLowerCase?.()??x
c=(a,i,b,j,q=[])=>b?K.map(k=>k[0]>=a&k[0]<=b&(r=k.slice(1))>=i&r<=j&&(q[r-i]??=[]).push(v(k)))&&q:v(a+i)
v=k=>X[k]??(F[k]?X[k]=E(F[k],F[k]=0):F[k]<1?+C:0)
E=s=>{try{x=eval([['TRUE&','"TRUE"&'],[/"([ \d%]+|FALSE)"/g,'$1'],['<"','<1e9||"'],[/"\w+"\*/,'V*'],[/\^0(\.5)?/,'*U'],[/<>|(?<![<>])=|--|[\^%&,$]|\w\(/g,m=>'== ** /100 + != . + . ,()=> '.split` `['=^%&<>--,$'.indexOf(m)]??m+'()=>'],[/[\w".]+(?=[!=]=)|(?<=[!=]=)[\w".]+/g,'L($&)'],[/([A-P])(\d+)(:(.)(\d+))?/g,'c("$1",$2,"$4",$5)']].reduce((s,[p,t])=>s.replace(p,t),s))??+R;isFinite(x)||x.toFixed&&+D}catch(e){x=e.e?e:N}return x}
for(d of f.readdirSync(I)){X={};F={};K=[];o='';for([,k,e,q,s]of(f.readFileSync(I+d+'/workbook.txt')+'').matchAll(/(\w+)	(=?)('?)(.*)/g))K.push(k),e?F[k]=s:X[k]=q?s:s=='TRUE'||s!='FALSE'&&(+s||s);for(k in F)o+=`${k}	${(x=v(k)).e||(x.big?'"'+x+'"':(x+'').toUpperCase())}
`;f.mkdirSync(p='/output/'+d);f.writeFileSync(p+'/values.txt',o)}