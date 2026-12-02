var e=matchMedia(`(prefers-reduced-motion: reduce)`).matches,t=9.81/.16,n=.16,r=700,i=new URLSearchParams(location.search).has(`lite`)||matchMedia(`(pointer: coarse)`).matches,a=1/240,o=i?3:4,s=6,c=10,l=.9,u=.7,d=.85,f=1200,p=1600,m=60,h=1,g=.06,_=45,v=.36,y=.4,b=28*Math.PI/180,x=Math.PI/2-v+.12,S=(e,t,n)=>Math.min(n,Math.max(t,e)),C=(e,t,n)=>{let r=S((n-e)/(t-e),0,1);return r*r*(3-2*r)},w=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25},T=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],E=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],D=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},O=e=>[1,3,5].map(t=>{let n=parseInt(e.slice(t,t+2),16)/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4});function k(e,t){let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++){let a=0;for(let n=0;n<4;n++)a+=e[n*4+i]*t[r*4+n];n[r*4+i]=a}return n}function A(e){let[t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g]=e,_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=1/(_*O-v*D+y*E+b*T-x*w+S*C);return new Float32Array([(o*O-s*D+c*E)*k,(r*D-n*O-i*E)*k,(m*S-h*x+g*b)*k,(d*x-u*S-f*b)*k,(s*T-a*O-c*w)*k,(t*O-r*T+i*w)*k,(h*y-p*S-g*v)*k,(l*S-d*y+f*v)*k,(a*D-o*T+c*C)*k,(n*T-t*D-i*C)*k,(p*x-m*y+g*_)*k,(u*y-l*x-f*_)*k,(o*w-a*E-s*C)*k,(t*E-n*w+r*C)*k,(m*v-p*b-h*_)*k,(l*b-u*v+d*_)*k])}var j=(e,t)=>[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]];function M(e){let[t,n,r,i]=e;return[[1-2*(n*n+r*r),2*(t*n+i*r),2*(t*r-i*n)],[2*(t*n-i*r),1-2*(t*t+r*r),2*(n*r+i*t)],[2*(t*r+i*n),2*(n*r-i*t),1-2*(t*t+n*n)]]}function N(e,t,n){for(let r=0;r<n;r++){let n=M(t),r=[0,0,0],i=0;for(let t=0;t<3;t++){let a=T(n[t],e[t]);r[0]+=a[0],r[1]+=a[1],r[2]+=a[2],i+=E(n[t],e[t])}let a=1/(Math.abs(i)+1e-9),o=Math.hypot(r[0],r[1],r[2])*a;if(o<1e-9)break;let s=Math.sin(o/2)/(o/a);t=j([r[0]*s,r[1]*s,r[2]*s,Math.cos(o/2)],t);let c=Math.hypot(...t);t=t.map(e=>e/c)}return t}var P=(e,t)=>[e[0][0]*t[0]+e[1][0]*t[1]+e[2][0]*t[2],e[0][1]*t[0]+e[1][1]*t[1]+e[2][1]*t[2],e[0][2]*t[0]+e[1][2]*t[1]+e[2][2]*t[2]],F=i?14:20,I=i?72:100,L=null,R=0,z=200,B=(e,t)=>(1-Math.abs(Math.sin(L.ribs*e/2))**+L.sharp)*Math.sin(t)**.6;function V(e,t){let n=Math.sin(t),r=Math.cos(t),i=1/Math.hypot(n,r/L.hb);if(r<-.001&&(i=w(i,L.base/-r,.12)),r>.001&&(i=w(i,L.top/r,.1)),L.neck&&(i=-w(-i,-H(n,r,L.neck),L.neck.k)),i*=1-L.dimple*Math.exp(-((t/.32)**2)),i*=1-.13*Math.exp(-(((Math.PI-t)/.22)**2)),i*=1-(L.rib+L.lobe*Math.sin(3*e+1.7))*B(e,t),i*=1+.014*Math.sin(2*e+.6)+.01*Math.sin(3*e+2.2),L.bumps){let t=[n*Math.cos(e),r,n*Math.sin(e)];for(let e of L.bumps)i+=e[3]*Math.exp((E(t,e)-1)/e[4])}return i*L.scale}function H(e,t,n){if(t<=0)return n.r0;let r=n.r0/Math.max(e+(n.r0-n.r1)*t/n.h,1e-4);return r*t<=n.h?r:n.h*t+Math.sqrt(Math.max(n.r1*n.r1-n.h*n.h*e*e,0))}function ee(e){let t=11,n=()=>(t=t*16807%2147483647)/2147483647,r=[];for(;r.length<e;){let e=n()*2*Math.PI-Math.PI,t=.45+n()*2.2;Math.abs(e)<.6&&t>1&&t<2||r.push([Math.sin(t)*Math.cos(e),Math.cos(t),Math.sin(t)*Math.sin(e),.026+.03*n(),.0028+.0035*n()])}return r}function U(e,t,n){let r=t-R,i=Math.hypot(e,r,n);return i<1e-9?-1:i-V(Math.atan2(n,e)-x,Math.acos(S(r/i,-1,1)))}function te(){let e=z,t=2+(I-1)*e,n=new Float64Array(3*t),r=new Float32Array(3*t),i=0,a=(e,t)=>{let a=V(e,t),o=e+x,s=Math.sin(t);n[3*i]=a*s*Math.cos(o),n[3*i+1]=a*Math.cos(t),n[3*i+2]=a*s*Math.sin(o);let c=B(e,t);r[3*i]=c,r[3*i+1]=Math.max(.25,1-.62*c**1.2-(L.neck?0:.45)*Math.exp(-((t/.3)**2))-.3*Math.exp(-(((Math.PI-t)/.2)**2))),r[3*i+2]=Math.min(1,.2+.72*c+.5*Math.exp(-((t/.4)**2))+.3*Math.exp(-(((Math.PI-t)/.5)**2))),i++};a(0,0);for(let t=1;t<I;t++)for(let n=0;n<e;n++)a(2*Math.PI*n/e,Math.PI*(t/I)**(L.warp||1));a(0,Math.PI);let o=1/0;for(let e=1;e<n.length;e+=3)o=Math.min(o,n[e]);R=-o;for(let e=1;e<n.length;e+=3)n[e]+=R;let s=[],c=t=>1+(t-1)*e,l=t-1;for(let t=0;t<e;t++)s.push(0,c(1)+(t+1)%e,c(1)+t);for(let t=1;t<I-1;t++)for(let n=0;n<e;n++){let r=(n+1)%e,i=c(t)+n,a=c(t)+r,o=c(t+1)+n,l=c(t+1)+r;s.push(i,a,o,a,l,o)}for(let t=0;t<e;t++)s.push(l,c(I-1)+t,c(I-1)+(t+1)%e);return{NV:t,nt:e,pos:n,attr:r,idx:new Uint32Array(s),ring:c}}function ne(e,t){let n=[],r=[],i=[],a=L.scale,o=t.len*a,s=t.bend*a,c=t=>[e[0]+s*t*t,e[1]+o*t,e[2]-.4*s*t*t],l=e=>{let t=D([2*s*e,o,-.8*s*e]),n=D(T([0,0,1],t));return[t,n,T(t,n)]},u=(e,n)=>(.066+.11*Math.max(1-e,0)**4+.006*e)*t.girth*a*(.8+.2*(1-Math.abs(Math.sin(3*(n+.5*e))))**1.6)*(1+.025*Math.sin(2*n+1.3)),d=(e,t,n)=>{let r=c(e),[i,a,o]=l(e),s=[];for(let c=0;c<60;c++){let l=2*Math.PI*c/60,d=u(e,l)*t,f=[a[0]*Math.cos(l)+o[0]*Math.sin(l),a[1]*Math.cos(l)+o[1]*Math.sin(l),a[2]*Math.cos(l)+o[2]*Math.sin(l)],p=n?.38*d*Math.cos(l-.8):0;s.push([r[0]+f[0]*d+i[0]*p,r[1]+f[1]*d+i[1]*p,r[2]+f[2]*d+i[2]*p])}return s},f=(e,t)=>(n.push(...e),r.push(...t),n.length/3-1),p=[];for(let e=0;e<=30;e++){let t=-.12+1.12*e/30;p.push({s:t,pts:d(t,1,e===30)})}p.push({s:1,pts:d(1.012,.9,!0)});let m=p.map(e=>{let t=n.length/3;return e.pts.forEach(t=>f(t,[e.s,0,0])),t});for(let e=0;e<p.length-1;e++)for(let t=0;t<60;t++){let n=(t+1)%60,r=m[e]+t,a=m[e]+n,o=m[e+1]+t,s=m[e+1]+n;i.push(r,a,o,a,s,o)}let h=p[p.length-1].pts,[,g,_]=l(1),v=[0,0,0];h.forEach(e=>{v[0]+=e[0]/60,v[1]+=e[1]/60,v[2]+=e[2]/60});let y=u(1,0)*.9,b=f(v,[0,0,1]);h.forEach(e=>{let t=[e[0]-v[0],e[1]-v[1],e[2]-v[2]];f(e,[E(t,g)/y,E(t,_)/y,1])});for(let e=0;e<60;e++)i.push(b,b+1+e,b+1+(e+1)%60);let x=c(.26),S=D([-.9,0,.32]),C=[0,1,0],w=T(S,C),O=e=>{if(e<=.42){let t=e/.42;return[0,1,2].map(e=>x[e]+(S[e]*(.03+.3*t)+C[e]*.2*Math.sin(t*Math.PI/2))*a)}let t=O(.42),n=(e-.42)/.58,r=n*2.4*2*Math.PI,i=.055*(1-.55*n);return[0,1,2].map(e=>t[e]+(S[e]*(i*Math.sin(r)+.07*n)+C[e]*i*(1-Math.cos(r))+w[e]*.07*n)*a)};if(t.tendril){let e=n.length/3,t=null;for(let e=0;e<=170;e++){let n=e/170,r=O(n),i=O(Math.min(n+.001,1)),o=O(Math.max(n-.001,0)),s=D([i[0]-o[0],i[1]-o[1],i[2]-o[2]]),c=D(t?T(T(s,t),s):T(s,[0,0,1])),l=T(s,c);t=c;let u=.0105*a*(1-.6*n);for(let e=0;e<8;e++){let t=2*Math.PI*e/8;f([r[0]+u*(c[0]*Math.cos(t)+l[0]*Math.sin(t)),r[1]+u*(c[1]*Math.cos(t)+l[1]*Math.sin(t)),r[2]+u*(c[2]*Math.cos(t)+l[2]*Math.sin(t))],[n,0,2])}}for(let t=0;t<170;t++)for(let n=0;n<8;n++){let r=(n+1)%8,a=e+t*8+n,o=e+t*8+r,s=a+8,c=o+8;i.push(a,o,s,o,c,s)}}let k=n.length/3,A=new Float32Array(3*k);for(let e=0;e<i.length;e+=3){let[t,r,a]=[i[e],i[e+1],i[e+2]],o=T([n[3*r]-n[3*t],n[3*r+1]-n[3*t+1],n[3*r+2]-n[3*t+2]],[n[3*a]-n[3*t],n[3*a+1]-n[3*t+1],n[3*a+2]-n[3*t+2]]);for(let e of[t,r,a])A[3*e]+=o[0],A[3*e+1]+=o[1],A[3*e+2]+=o[2]}let j=new Float32Array(9*k);for(let e=0;e<k;e++){let t=D([A[3*e],A[3*e+1],A[3*e+2]]);j.set([n[3*e],n[3*e+1],n[3*e+2],t[0],t[1],t[2],r[3*e],r[3*e+1],r[3*e+2]],9*e)}let M=[c(1.02),...t.tendril?[O(1),O(.7)]:[],...d(1,1,!0).filter((e,t)=>t%10==0)];return{data:j,idx:new Uint32Array(i),nv:k,probes:M,pos:Float32Array.from(n)}}var re=[[1,2,4,7],[0,1,2,4],[3,1,2,7],[5,1,4,7],[6,2,4,7]],ie=[[0,3,5,6],[1,0,3,5],[2,0,3,6],[4,0,5,6],[7,3,5,6]];function ae(e){let t=.2*Math.max(L.scale,.8)*(i?1.15:1),n=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let t=0;t<e.length;t+=3)for(let i=0;i<3;i++)n[i]=Math.min(n[i],e[t+i]),r[i]=Math.max(r[i],e[t+i]);let a=[n[0]-.5*t,n[1]-.3*t,n[2]-.5*t],o=[0,1,2].map(e=>Math.ceil((r[e]-a[e])/t)+1),s=new Map,c=[],l=[],u=new Map,d=(e,n,r)=>{let i=e+(o[0]+1)*(n+(o[1]+1)*r),l=s.get(i);return l===void 0&&(l=c.length/3,s.set(i,l),c.push(a[0]+e*t,a[1]+n*t,a[2]+r*t)),l};for(let e=0;e<o[2];e++)for(let n=0;n<o[1];n++)for(let r=0;r<o[0];r++){let i=U(a[0]+(r+.5)*t,a[1]+(n+.5)*t,a[2]+(e+.5)*t)<.3*t;for(let o=0;o<8&&!i;o++)i=U(a[0]+(r+(o&1))*t,a[1]+(n+(o>>1&1))*t,a[2]+(e+(o>>2&1))*t)<0;if(!i)continue;let s=[];for(let t=0;t<8;t++)s.push(d(r+(t&1),n+(t>>1&1),e+(t>>2&1)));let c=[];for(let t of r+n+e&1?ie:re)c.push(l.length/4),l.push(s[t[0]],s[t[1]],s[t[2]],s[t[3]]);u.set(r+o[0]*(n+o[1]*e),c)}return{H:t,o:a,n:o,nodes:Float64Array.from(c),tets:Int32Array.from(l),cubeTets:u}}var W=null,oe=600,se=38,ce=.0028,G=null,K=0,le=e=>600*2**((e-72)/18);function ue(e){L=e.shape,z=L.ribs*F,L.warts&&!L.bumps&&(L.bumps=ee(L.warts));let t=te(),i=ae(t.pos),a=i.nodes.length/3,o=i.tets.length/4,s=i.nodes,c=i.tets,l=new Float64Array(9*o),u=new Float64Array(o),d=new Float64Array(o),f=new Float64Array(a),p=(e,t)=>s[3*e+t],m=0;for(let e=1;e<t.pos.length;e+=3)m=Math.max(m,t.pos[e]);for(let e=0;e<o;e++){let t=[1,2,3].map(t=>[0,1,2].map(n=>p(c[4*e+t],n)-p(c[4*e],n))),n=E(t[0],T(t[1],t[2]));if(n<0){let r=c[4*e+2];c[4*e+2]=c[4*e+3],c[4*e+3]=r,[t[1],t[2]]=[t[2],t[1]],n=-n}let r=[T(t[1],t[2]),T(t[2],t[0]),T(t[0],t[1])];for(let t=0;t<3;t++)for(let i=0;i<3;i++)l[9*e+3*t+i]=r[t][i]/n;u[e]=n/6;let i=[0,1,2,3].map(t=>[0,1,2].map(n=>p(c[4*e+t],n))),a=[0,1,2].map(e=>(i[0][e]+i[1][e]+i[2][e]+i[3][e])/4),o=+(U(...a)<0),s=1;for(let e of i)o+=U(...e)<0,o+=U(...e.map((e,t)=>(e+a[t])/2))<0,s+=2;for(let e=0;e<4;e++)for(let t=e+1;t<4;t++)o+=U(...i[e].map((e,n)=>(e+i[t][n])/2))<0,s++;let h=o/s;d[e]=h>.3&&U(...a)>-.18*L.scale?1.6:1;let g=u[e]*Math.max(h,.12)*(1.9-1.5*S(a[1]/m,0,1));for(let t=0;t<4;t++)f[c[4*e+t]]+=g/4}let h=f.map(e=>1/e),g=t.NV,_=new Int32Array(g),v=new Float64Array(4*g),y=(e,t)=>{let n=c[4*e],r=[t[0]-p(n,0),t[1]-p(n,1),t[2]-p(n,2)],i=9*e,a=l[i]*r[0]+l[i+1]*r[1]+l[i+2]*r[2],o=l[i+3]*r[0]+l[i+4]*r[1]+l[i+5]*r[2],s=l[i+6]*r[0]+l[i+7]*r[1]+l[i+8]*r[2];return[1-a-o-s,a,o,s]},b=0,C=e=>{let t=[0,1,2].map(t=>Math.floor((e[t]-i.o[t])/i.H)),n=-1/0,r=-1,a=null;for(let o=0;o<=1&&n<-1e-6;o++)for(let s=-o;s<=o;s++)for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++){let o=i.cubeTets.get(t[0]+l+i.n[0]*(t[1]+c+i.n[1]*(t[2]+s)));if(o)for(let t of o){let i=y(t,e),o=Math.min(...i);o>n&&(n=o,r=t,a=i)}}return b=Math.min(b,n),[r,a]};for(let e=0;e<g;e++){let[n,r]=C([t.pos[3*e],t.pos[3*e+1],t.pos[3*e+2]]);_[e]=n,v.set(r,4*e)}let w=[0,g-1];for(let e=1;e<I;e++)for(let n=0;n<t.nt;n++)e%3==1&&n%4==0&&w.push(t.ring(e)+n);let D=[t.pos[0],t.pos[1],t.pos[2]],O=[D[0],D[1]-.03*L.scale,D[2]],k=ne(O,e.stem),A=[];for(let e=0;e<a;e++)Math.hypot(p(e,0)-O[0],p(e,1)-O[1],p(e,2)-O[2])<.3*L.scale&&A.push(e);let j=0,M=[0,0,0];for(let e of A){j+=f[e];for(let t=0;t<3;t++)M[t]+=f[e]*p(e,t)}for(let e=0;e<3;e++)M[e]/=j;let N=new Float64Array(3*A.length);A.forEach((e,t)=>{for(let n=0;n<3;n++)N[3*t+n]=p(e,n)-M[n]});let P=0;for(let e=0;e<a;e++)P+=f[e];let B=[0,0,0];for(let e=0;e<a;e++)for(let t=0;t<3;t++)B[t]+=f[e]*p(e,t)/P;let H=(e,n)=>{let r=V(e,n),i=e+x,a=[r*Math.sin(n)*Math.cos(i),r*Math.cos(n)+R,r*Math.sin(n)*Math.sin(i)],o=0,s=1/0;for(let e=0;e<g;e++){let n=Math.hypot(t.pos[3*e]-a[0],t.pos[3*e+1]-a[1],t.pos[3*e+2]-a[2]);n<s&&(s=n,o=e)}return o},re={pal:e,YC:R,NN:a,NTET:o,T:c,Q:l,VOL:u,K:d,M:f,W:h,X0:s,X:Float64Array.from(s),P:Float64Array.from(s),V:new Float64Array(3*a),surf:t,NV:g,embT:_,embB:v,col:Int32Array.from(w),stem:k,CL:Int32Array.from(A),c0:M,clR0:N,clM:A.map(e=>f[e]),clQ:[0,0,0,1],clC:M.slice(),totalM:P,com0:B,faceVert:H(0,Math.PI/2-.13),knockVert:H(-.55,.62),render:new Float32Array(6*g),nacc:new Float32Array(3*g),volRest:0,vol:0,embedWorst:b},ie={S:W,MU:oe,DAMP_RATE:se,grab:G,contacts:K};W=re,oe=le(e.firm),se=80,G=null;for(let e=0;e<200;e++)de();return W.V.fill(0),W.rest={X:Float64Array.from(W.X),q:W.clQ.slice(),c:W.clC.slice()},ve(),W.volRest=W.vol,W.massKg=W.volRest*n**3*r,W.kgPerMass=W.massKg/P,{S:W,MU:oe,DAMP_RATE:se,grab:G,contacts:K}=ie,re}function de(){let e=a/o;for(let t=0;t<o;t++)fe(e);_e(a)}function fe(e){let{X:n,P:r,V:i,NN:a}=W;for(let o=0;o<a;o++){let a=3*o;i[a]+=Ke[0]*e,i[a+1]-=t*e,i[a+2]+=Ke[2]*e,r[a]=n[a],r[a+1]=n[a+1],r[a+2]=n[a+2],n[a]+=i[a]*e,n[a+1]+=i[a+1]*e,n[a+2]+=i[a+2]*e}pe(e),he(e),me(.6),K=ge(),qe&&Ze();let o=1/e;for(let e=0;e<3*a;e+=3){let t=(n[e]-r[e])*o,a=(n[e+1]-r[e+1])*o,s=(n[e+2]-r[e+2])*o,c=Math.hypot(t,a,s);if(c>40){let e=40/c;t*=e,a*=e,s*=e}i[e]=t,i[e+1]=a,i[e+2]=s}}function pe(e){let{X:t,P:n,W:r,T:i,Q:a,VOL:o,K:s,NTET:l}=W,u=1/(e*e),d=ce/e,f=oe,p=oe*c;for(let e=0;e<l;e++){let c=i[4*e],l=i[4*e+1],m=i[4*e+2],h=i[4*e+3],g=3*c,_=3*l,v=3*m,y=3*h,b=r[c],x=r[l],S=r[m],C=r[h],w=9*e,T=a[w],E=a[w+1],D=a[w+2],O=a[w+3],k=a[w+4],A=a[w+5],j=a[w+6],M=a[w+7],N=a[w+8],P=o[e]*s[e];for(let e=0;e<2;e++){let r=t[_]-t[g],i=t[_+1]-t[g+1],a=t[_+2]-t[g+2],o=t[v]-t[g],s=t[v+1]-t[g+1],c=t[v+2]-t[g+2],l=t[y]-t[g],m=t[y+1]-t[g+1],h=t[y+2]-t[g+2],w=r*T+o*O+l*j,F=i*T+s*O+m*j,I=a*T+c*O+h*j,L=r*E+o*k+l*M,R=i*E+s*k+m*M,z=a*E+c*k+h*M,B=r*D+o*A+l*N,V=i*D+s*A+m*N,H=a*D+c*A+h*N,ee,U,te,ne,re,ie,ae,W,oe,se,ce;if(e===0){if(ee=Math.sqrt(w*w+F*F+I*I+L*L+R*R+z*z+B*B+V*V+H*H),ee<1e-9)continue;let e=1/ee;U=w*e,te=F*e,ne=I*e,re=L*e,ie=R*e,ae=z*e,W=B*e,oe=V*e,se=H*e,ce=1/(f*P)}else U=R*H-z*V,te=z*B-L*H,ne=L*V-R*B,re=V*I-H*F,ie=H*w-B*I,ae=B*F-V*w,W=F*z-I*R,oe=I*L-w*z,se=w*R-F*L,ee=w*U+F*te+I*ne-1.1,ce=1/(p*P);let G=U*T+re*E+W*D,K=te*T+ie*E+oe*D,le=ne*T+ae*E+se*D,ue=U*O+re*k+W*A,de=te*O+ie*k+oe*A,fe=ne*O+ae*k+se*A,pe=U*j+re*M+W*N,me=te*j+ie*M+oe*N,he=ne*j+ae*M+se*N,ge=-G-ue-pe,_e=-K-de-me,ve=-le-fe-he,ye=b*(ge*ge+_e*_e+ve*ve)+x*(G*G+K*K+le*le)+S*(ue*ue+de*de+fe*fe)+C*(pe*pe+me*me+he*he);if(ye<1e-12)continue;let be=0,xe=0;e===0&&(xe=d,be=d*(ge*(t[g]-n[g])+_e*(t[g+1]-n[g+1])+ve*(t[g+2]-n[g+2])+G*(t[_]-n[_])+K*(t[_+1]-n[_+1])+le*(t[_+2]-n[_+2])+ue*(t[v]-n[v])+de*(t[v+1]-n[v+1])+fe*(t[v+2]-n[v+2])+pe*(t[y]-n[y])+me*(t[y+1]-n[y+1])+he*(t[y+2]-n[y+2])));let Se=(-ee-be)/((1+xe)*ye+ce*u),q=b*Se;t[g]+=ge*q,t[g+1]+=_e*q,t[g+2]+=ve*q,q=x*Se,t[_]+=G*q,t[_+1]+=K*q,t[_+2]+=le*q,q=S*Se,t[v]+=ue*q,t[v+1]+=de*q,t[v+2]+=fe*q,q=C*Se,t[y]+=pe*q,t[y+1]+=me*q,t[y+2]+=he*q}}}function me(e){let{X:t,CL:n,clR0:r,clM:i}=W,a=0,o=[0,0,0];for(let e=0;e<n.length;e++){let r=3*n[e];a+=i[e],o[0]+=i[e]*t[r],o[1]+=i[e]*t[r+1],o[2]+=i[e]*t[r+2]}o[0]/=a,o[1]/=a,o[2]/=a;let s=[[0,0,0],[0,0,0],[0,0,0]];for(let e=0;e<n.length;e++){let a=3*n[e],c=i[e],l=t[a]-o[0],u=t[a+1]-o[1],d=t[a+2]-o[2];for(let t=0;t<3;t++){let n=r[3*e+t]*c;s[t][0]+=l*n,s[t][1]+=u*n,s[t][2]+=d*n}}if(W.clQ=N(s,W.clQ,2),W.clC=o,!e)return;let c=M(W.clQ);for(let i=0;i<n.length;i++){let a=3*n[i],s=P(c,[r[3*i],r[3*i+1],r[3*i+2]]);t[a]+=e*(s[0]+o[0]-t[a]),t[a+1]+=e*(s[1]+o[1]-t[a+1]),t[a+2]+=e*(s[2]+o[2]-t[a+2])}}function he(e){if(!G)return;let{X:t,P:n,W:r}=W,i=1/(e*e),a=g/e,o=G.target||[0,0,0],s=G.prevTarget||o,c=o[0]-s[0],l=o[1]-s[1],u=o[2]-s[2];if(G.prevTarget=o.slice(),G.mode===`point`){let e=G.off[0],s=G.off[1],d=G.off[2],p=0,m=0,g=0;for(let r=0;r<G.idx.length;r++){let i=3*G.idx[r],a=G.wt[r];e+=a*t[i],s+=a*t[i+1],d+=a*t[i+2],p+=a*(t[i]-n[i]),m+=a*(t[i+1]-n[i+1]),g+=a*(t[i+2]-n[i+2])}let _=e-o[0],v=s-o[1],y=d-o[2],b=Math.hypot(_,v,y);if(b>h){let e=h/b;_*=e,v*=e,y*=e}G.force=Math.min(b,h)*f;let x=(1+a)*G.wsum+i/f,S=-(_+a*(p-c))/x,C=-(v+a*(m-l))/x,w=-(y+a*(g-u))/x;for(let e=0;e<G.idx.length;e++){let n=G.idx[e],i=3*n,a=r[n]*G.wt[e];t[i]+=S*a,t[i+1]+=C*a,t[i+2]+=w*a}}else{let e=0,s=Math.cos(G.angle),d=Math.sin(G.angle);for(let f=0;f<G.idx.length;f++){let g=G.idx[f],_=3*g,v=r[g],y,b,x,S,C=a,w=c,T=l,E=u;if(G.mode===`stem`){let e=G.off[3*f],t=G.off[3*f+2];y=o[0]+s*e+d*t,b=o[1]+G.off[3*f+1],x=o[2]-d*e+s*t,S=G.idx.length/p}else{let e=G.base[3*f]-G.axis[0],n=G.base[3*f+2]-G.axis[1];y=G.axis[0]+s*e+d*n,b=t[_+1],x=G.axis[1]-d*e+s*n,S=1/(m*G.wt[f]),C=0,w=T=E=0}let D=t[_]-y,O=t[_+1]-b,k=t[_+2]-x,A=Math.hypot(D,O,k);if(A>h){let e=h/A;D*=e,O*=e,k*=e}let j=-v/((1+C)*v+S*i);t[_]+=(D+C*(t[_]-n[_]-w))*j,t[_+1]+=(O+C*(t[_+1]-n[_+1]-T))*j,t[_+2]+=(k+C*(t[_+2]-n[_+2]-E))*j,e+=Math.min(A,h)/S}G.force=e}}function ge(){let{X:e,P:t,W:n,T:r,embT:i,embB:a,col:o}=W,s=0;for(let c=0;c<o.length;c++){let d=o[c],f=4*i[d],p=r[f],m=r[f+1],h=r[f+2],g=r[f+3],_=a[4*d],v=a[4*d+1],y=a[4*d+2],b=a[4*d+3],x=3*p,S=3*m,C=3*h,w=3*g,T=_*e[x]+v*e[S]+y*e[C]+b*e[w],E=_*e[x+1]+v*e[S+1]+y*e[C+1]+b*e[w+1],D=_*e[x+2]+v*e[S+2]+y*e[C+2]+b*e[w+2],O=0,k=0,A=0;if(E<0){s++;let e=-E;k=e;let n=T-(_*t[x]+v*t[S]+y*t[C]+b*t[w]),r=D-(_*t[x+2]+v*t[S+2]+y*t[C+2]+b*t[w+2]),i=Math.hypot(n,r);if(i<l*e)O=-n,A=-r;else if(i>0){let t=Math.min(u*e/i,1);O=-n*t,A=-r*t}}if(k===0)continue;let j=n[p]*_,M=n[m]*v,N=n[h]*y,P=n[g]*b,F=j*_+M*v+N*y+P*b;if(F<=0)continue;let I=j/F,L=M/F,R=N/F,z=P/F;e[x]+=I*O,e[x+1]+=I*k,e[x+2]+=I*A,e[S]+=L*O,e[S+1]+=L*k,e[S+2]+=L*A,e[C]+=R*O,e[C+1]+=R*k,e[C+2]+=R*A,e[w]+=z*O,e[w+1]+=z*k,e[w+2]+=z*A}let c=M(W.clQ),d=0;for(let e of W.stem.probes){let t=P(c,[e[0]-W.c0[0],e[1]-W.c0[1],e[2]-W.c0[2]]);d=Math.max(d,-(t[1]+W.clC[1]))}if(d>0){s++;for(let t of W.CL)e[3*t+1]+=d}return s}function _e(e){let{X:t,V:n,M:r,NN:i}=W,a=[0,0,0],o=[0,0,0];for(let e=0;e<i;e++)for(let i=0;i<3;i++)a[i]+=r[e]*t[3*e+i],o[i]+=r[e]*n[3*e+i];for(let e=0;e<3;e++)a[e]/=W.totalM,o[e]/=W.totalM;let s=0,c=0,l=0,u=0,f=0,p=0,m=0,h=0,g=0;for(let e=0;e<i;e++){let i=t[3*e]-a[0],o=t[3*e+1]-a[1],d=t[3*e+2]-a[2],_=n[3*e],v=n[3*e+1],y=n[3*e+2],b=r[e];s+=b*(o*y-d*v),c+=b*(d*_-i*y),l+=b*(i*v-o*_),u+=b*(o*o+d*d),f+=b*(i*i+d*d),p+=b*(i*i+o*o),m-=b*i*o,h-=b*i*d,g-=b*o*d}let v=[s,c,l],[y,b,x,w,T,E,D,O,k]=[u,m,h,m,f,g,h,g,p],A=y*(T*k-E*O)-b*(w*k-E*D)+x*(w*O-T*D),j=[T*k-E*O,-(b*k-x*O),b*E-x*T,-(w*k-E*D),y*k-x*D,-(y*E-x*w),w*O-T*D,-(y*O-b*D),y*T-b*w].map(e=>e/A),N=[j[0]*v[0]+j[1]*v[1]+j[2]*v[2],j[3]*v[0]+j[4]*v[1]+j[5]*v[2],j[6]*v[0]+j[7]*v[1]+j[8]*v[2]],F=Math.hypot(a[0],a[2]),I=o.slice();if(F>d){let n=a[0]/F,r=a[2]/F,s=Math.max(o[0]*n+o[2]*r,0),c=-(F-d)*40*e-s*(1-Math.exp(-10*e));if(I[0]+=c*n,I[2]+=c*r,F>d+.4){let e=F-d-.4;for(let a=0;a<i;a++)t[3*a]-=e*n,t[3*a+2]-=e*r;a[0]-=e*n,a[2]-=e*r}}let L=1-Math.exp(-se*e),R=Math.exp(-(K>0&&!G?2.6*(W.pal.settle||1):G?1.2:.15)*e),z=N.map(e=>e*R);if(K===0||G)W.wedged=0;else{let t=P(M(W.clQ),[0,1,0]),n=Math.acos(S(t[1],-1,1)),r=-t[2],i=t[0];Math.hypot(r,i)<.05&&(r=.05,i=0),W.wedged=n>.9?(W.wedged||0)+e:0;let a=_*(1+3*C(.3,1.8,W.wedged))*C(.2,.8,n)*e,o=r*a,s=i*a;z[0]+=j[0]*o+j[2]*s,z[1]+=j[3]*o+j[5]*s,z[2]+=j[6]*o+j[8]*s}let[B,V,H]=N,[ee,U,te]=z,ne=1-L;for(let e=0;e<i;e++){let r=3*e,i=t[r]-a[0],s=t[r+1]-a[1],c=t[r+2]-a[2];n[r]=I[0]+(U*c-te*s)+ne*(n[r]-o[0]-(V*c-H*s)),n[r+1]=I[1]+(te*i-ee*c)+ne*(n[r+1]-o[1]-(H*i-B*c)),n[r+2]=I[2]+(ee*s-U*i)+ne*(n[r+2]-o[2]-(B*s-V*i))}}function ve(){let{X:e,T:t,embT:n,embB:r,NV:i,render:a,nacc:o}=W,s=W.surf.idx;for(let o=0;o<i;o++){let i=4*n[o],s=4*o,c=3*t[i],l=3*t[i+1],u=3*t[i+2],d=3*t[i+3],f=r[s],p=r[s+1],m=r[s+2],h=r[s+3];a[6*o]=f*e[c]+p*e[l]+m*e[u]+h*e[d],a[6*o+1]=f*e[c+1]+p*e[l+1]+m*e[u+1]+h*e[d+1],a[6*o+2]=f*e[c+2]+p*e[l+2]+m*e[u+2]+h*e[d+2]}o.fill(0);let c=0;for(let e=0;e<s.length;e+=3){let t=6*s[e],n=6*s[e+1],r=6*s[e+2],i=a[t],l=a[t+1],u=a[t+2],d=a[n]-i,f=a[n+1]-l,p=a[n+2]-u,m=a[r]-i,h=a[r+1]-l,g=a[r+2]-u,_=f*g-p*h,v=p*m-d*g,y=d*h-f*m;c+=i*_+l*v+u*y;let b=3*s[e],x=3*s[e+1],S=3*s[e+2];o[b]+=_,o[b+1]+=v,o[b+2]+=y,o[x]+=_,o[x+1]+=v,o[x+2]+=y,o[S]+=_,o[S+1]+=v,o[S+2]+=y}W.vol=c/6;for(let e=0;e<i;e++){let t=o[3*e],n=o[3*e+1],r=o[3*e+2],i=Math.hypot(t,n,r)||1;a[6*e+3]=t/i,a[6*e+4]=n/i,a[6*e+5]=r/i}}function ye(){bt(),W.X.set(W.rest.X),W.P.set(W.rest.X),W.V.fill(0),W.clQ=W.rest.q.slice(),W.clC=W.rest.c.slice(),G=null,K=1}function be(){let{X:e,M:t,NN:n}=W,r=[0,0,0];for(let i=0;i<n;i++)for(let n=0;n<3;n++)r[n]+=t[i]*e[3*i+n];return r.map(e=>e/W.totalM)}function xe(e,t,n){bt();let{X:r,W:i,NN:a,CL:o}=W;if(n===`twist`){let e=be(),i=[],o=[];for(let t=0;t<a;t++){let n=C(e[1]-.1,e[1]+.45,r[3*t+1]);n>.02&&(i.push(t),o.push(n))}G={mode:n,idx:Int32Array.from(i),wt:Float64Array.from(o),base:Float64Array.from(i.flatMap(e=>[r[3*e],r[3*e+1],r[3*e+2]])),axis:[e[0],e[2]],angle:0,anchor:t,force:0}}else if(e===`stem`){let e=new Float64Array(3*o.length);o.forEach((n,i)=>{for(let a=0;a<3;a++)e[3*i+a]=r[3*n+a]-t[a]}),G={mode:`stem`,idx:o,off:e,target:t.slice(),anchor:t,angle:0,force:0}}else{let e=[],n=[];for(let i=0;i<a;i++){let a=(r[3*i]-t[0])**2+(r[3*i+1]-t[1])**2+(r[3*i+2]-t[2])**2;a<.42*.42&&(e.push(i),n.push(W.M[i]*Math.exp(-a/(.4*.2))))}let o=n.reduce((e,t)=>e+t,0),s=[0,0,0],c=0;e.forEach((e,t)=>{n[t]/=o;for(let i=0;i<3;i++)s[i]+=n[t]*r[3*e+i];c+=i[e]*n[t]*n[t]}),G={mode:`point`,idx:Int32Array.from(e),wt:Float64Array.from(n),off:t.map((e,t)=>e-s[t]),target:t.slice(),wsum:c,anchor:t,force:0}}}function Se(e){G&&G.target&&(G.target=[S(e[0],-2.6,2.6),Math.max(e[1],.03),S(e[2],-2.6,2.6)])}function q(e,t,n,r,i,a){let o=[n[i]-n[r],n[i+1]-n[r+1],n[i+2]-n[r+2]],s=[n[a]-n[r],n[a+1]-n[r+1],n[a+2]-n[r+2]],c=T(t,s),l=E(o,c);if(Math.abs(l)<1e-12)return-1;let u=[e[0]-n[r],e[1]-n[r+1],e[2]-n[r+2]],d=E(u,c)/l;if(d<0||d>1)return-1;let f=T(u,o),p=E(t,f)/l;return p<0||d+p>1?-1:E(s,f)/l}function Ce(e,t){let n={t:1/0,kind:null},r=W.render,i=W.surf.idx;for(let a=0;a<i.length;a+=3){let o=q(e,t,r,6*i[a],6*i[a+1],6*i[a+2]);o>0&&o<n.t&&(n={t:o,kind:`body`})}let a=M(W.clQ),o=W.clC,s=W.c0,c=e=>[E(a[0],e),E(a[1],e),E(a[2],e)],l=c([e[0]-o[0],e[1]-o[1],e[2]-o[2]]).map((e,t)=>e+s[t]),u=c(t),d=W.stem.pos,f=W.stem.idx;for(let e=0;e<f.length;e+=3){let t=q(l,u,d,3*f[e],3*f[e+1],3*f[e+2]);t>0&&t<n.t&&(n={t,kind:`stem`})}return n.kind?(n.point=[e[0]+t[0]*n.t,e[1]+t[1]*n.t,e[2]+t[2]*n.t],n):null}var J={blink:0,blinkT:-1,nextBlink:2.5,squish:0,lift:0,look:[0,0],lookTarget:[0,0]};function we(n){let r=be(),i=(W.rest?Math.hypot(...W.rest.c.map((e,t)=>e-W.com0[t])):1)-Math.hypot(W.clC[0]-r[0],W.clC[1]-r[1],W.clC[2]-r[2]),a=G?G.force/(W.totalM*t):0;J.squishOn=J.squishOn?i>.04||a>2:i>.075||a>3.2;let o=+!!J.squishOn,s=+(K===0);if(J.squish+=(o-J.squish)*(1-Math.exp(-n*14)),J.lift+=(s-J.lift)*(1-Math.exp(-n*(s?10:4))),e||(J.nextBlink-=n,J.nextBlink<=0&&(J.blinkT=0,J.nextBlink=2.2+Math.random()*4)),J.blinkT>=0){J.blinkT+=n;let e=J.blinkT/.17;J.blink=e<1?Math.sin(Math.PI*e):0,e>=1&&(J.blinkT=-1)}let c=1-Math.exp(-n*8);J.look[0]+=(J.lookTarget[0]-J.look[0])*c,J.look[1]+=(J.lookTarget[1]-J.look[1])*c,W.upDot=P(M(W.clQ),[0,1,0])[1]}var Te=`
struct U {
  viewProj: mat4x4f, invViewProj: mat4x4f, slabProj: mat4x4f, stem: mat4x4f,
  cam: vec4f, key: vec4f, keyC: vec4f, fill: vec4f, fillC: vec4f, rim: vec4f, rimC: vec4f,
  crest: vec4f, groove: vec4f, pale: vec4f, spot: vec4f, wood: vec4f, green: vec4f, cut: vec4f,
  sssC: vec4f, face: vec4f, look: vec4f, bg: vec4f, view: vec4f,
  face2: vec4f, face3: vec4f, eyeC: vec4f, mustC: vec4f, glowC: vec4f, mottle: vec4f, halo: vec4f, haloPos: vec4f,
  skin2: vec4f, tint2: vec4f,   // skin2: base roughness, stem-shadow radius, tint2 split height
  face4: vec4f,                 // eye spacing, eye height, eye scale
};
@group(0) @binding(0) var<uniform> u: U;
@group(0) @binding(1) var slabTex: texture_2d<f32>;
@group(0) @binding(2) var slabSmp: sampler;
@group(0) @binding(4) var shadeTex: texture_2d<f32>;

const PI = 3.14159265;
const EXPOSURE = 0.76;

fn hash3(p: vec3f) -> f32 {
  var q = fract(p * 0.1031);
  q += dot(q, q.zyx + 31.32);
  return fract((q.x + q.y) * q.z);
}
fn vnoise(p: vec3f) -> f32 {
  let i = floor(p); let f = fract(p); let s = f * f * (3.0 - 2.0 * f);
  let a = mix(mix(hash3(i), hash3(i + vec3f(1, 0, 0)), s.x), mix(hash3(i + vec3f(0, 1, 0)), hash3(i + vec3f(1, 1, 0)), s.x), s.y);
  let b = mix(mix(hash3(i + vec3f(0, 0, 1)), hash3(i + vec3f(1, 0, 1)), s.x), mix(hash3(i + vec3f(0, 1, 1)), hash3(i + vec3f(1, 1, 1)), s.x), s.y);
  return mix(a, b, s.z) * 2.0 - 1.0;
}
fn fbm(p: vec3f) -> f32 {
  var s = 0.0; var a = 0.5; var q = p;
  for (var k = 0; k < 4; k++) { s += a * vnoise(q); q = q * 2.03 + vec3f(7.1, 3.3, 5.7); a *= 0.5; }
  return s;
}
fn dots(p: vec3f, density: f32, size: f32) -> f32 {
  let i = floor(p); let f = fract(p);
  let c = 0.25 + 0.5 * vec3f(hash3(i), hash3(i + 17.3), hash3(i + 41.7));
  return step(1.0 - density, hash3(i + 5.1)) * (1.0 - smoothstep(size * 0.5, size, length(f - c)));
}
// Bump from a scalar height without tangents (Mikkelsen surface gradient).
fn bump(n: vec3f, p: vec3f, h: f32) -> vec3f {
  let dpx = dpdx(p); let dpy = dpdy(p);
  let dhx = dpdx(h); let dhy = dpdy(h);
  let r1 = cross(dpy, n); let r2 = cross(n, dpx);
  let det = dot(dpx, r1);
  let g = sign(det) * (dhx * r1 + dhy * r2);
  return normalize(abs(det) * n - g + n * 1e-12);
}
fn ggx(n: vec3f, v: vec3f, l: vec3f, rough: f32, f0: f32) -> f32 {
  let h = normalize(l + v);
  let nl = max(dot(n, l), 0.0); let nv = max(dot(n, v), 1e-3); let nh = max(dot(n, h), 0.0); let vh = max(dot(v, h), 0.0);
  let a = rough * rough; let a2 = a * a;
  let d = nh * nh * (a2 - 1.0) + 1.0;
  let k = a * 0.5;
  let vis = 0.25 / ((nl * (1.0 - k) + k) * (nv * (1.0 - k) + k));
  let F = f0 + (1.0 - f0) * pow(1.0 - vh, 5.0) * 0.5;   // deliberately low Fresnel
  return a2 / (PI * d * d) * vis * F * nl;
}
// Khronos PBR Neutral: keeps hue and saturation until the very top.
fn neutral(c0: vec3f) -> vec3f {
  var c = c0 * EXPOSURE;
  let x = min(c.r, min(c.g, c.b));
  let off = select(0.04, x - 6.25 * x * x, x < 0.08);
  c -= off;
  let peak = max(c.r, max(c.g, c.b));
  if (peak < 0.76) { return c; }
  let d = 0.24;
  let np = 1.0 - d * d / (peak + d - 0.76);
  c *= np / peak;
  let g = 1.0 - 1.0 / (0.1 * (peak - np) + 1.0);
  return mix(c, vec3f(np), g);
}
fn srgb(c0: vec3f) -> vec3f {
  let c = clamp(c0, vec3f(0.0), vec3f(1.0));
  return select(1.055 * pow(c, vec3f(1.0 / 2.4)) - 0.055, c * 12.92, c <= vec3f(0.0031308));
}

// ---------------------------------------------------------------- backdrop + contact shadow
@vertex fn vsFull(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  return vec4f(p * 2.0 - 1.0, 0.0, 1.0);
}
fn slab(xz: vec2f) -> vec2f {   // lowest / highest surface above this floor point
  let uv = vec2f(0.5 + xz.x / (2.0 * u.bg.w), 0.5 - xz.y / (2.0 * u.bg.w));
  let t = textureSampleLevel(slabTex, slabSmp, uv, 0.0);
  return vec2f(-t.r, t.g);
}
fn floorShade(P: vec3f) -> f32 {
  var c1 = 0.0;
  for (var k = 0; k < 8; k++) {
    let a = f32(k) * 0.785398 + 0.2;
    c1 += 1.0 - smoothstep(0.0, 0.09, slab(P.xz + vec2f(cos(a), sin(a)) * 0.06).x);
  }
  var c2 = 0.0;
  for (var k = 0; k < 16; k++) {
    let a = f32(k) * 2.39996;
    let r = sqrt((f32(k) + 0.5) / 16.0) * 0.7;
    c2 += 1.0 - smoothstep(0.0, 0.85, slab(P.xz + vec2f(cos(a), sin(a)) * r).x);
  }
  var sh = 0.0;
  let L = normalize(u.key.xyz);
  let side = normalize(cross(L, vec3f(0.0, 1.0, 0.0)));
  for (var j = 0; j < 4; j++) {
    let dir = normalize(L + side * (f32(j) - 1.5) * 0.14);
    var hit = 0.0;
    for (var k = 1; k <= 14; k++) {
      let q = P + dir * (f32(k) * 0.11);
      let s = slab(q.xz);
      hit = max(hit, select(0.0, 1.0, q.y > s.x && q.y < s.y));
    }
    sh += hit;
  }
  return 1.0 - 0.40 * c1 / 8.0 - 0.28 * c2 / 16.0 - 0.14 * sh / 4.0;
}
@fragment fn fsShade(@builtin(position) fc: vec4f) -> @location(0) vec4f {   // one texel per floor patch, not per pixel
  let uv = fc.xy / 256.0;
  let P = vec3f((uv.x - 0.5) * 2.0 * u.bg.w, 0.0, (0.5 - uv.y) * 2.0 * u.bg.w);
  var shade = 1.0;
  if (dot(P.xz, P.xz) < 8.0) { shade = floorShade(P); }
  return vec4f(shade, 0.0, 0.0, 1.0);
}
@fragment fn fsBg(@builtin(position) fc: vec4f) -> @location(0) vec4f {
  let ndc = vec2f(fc.x / u.view.x * 2.0 - 1.0, 1.0 - fc.y / u.view.y * 2.0);
  let a = u.invViewProj * vec4f(ndc, 0.0, 1.0);
  let b = u.invViewProj * vec4f(ndc, 1.0, 1.0);
  let o = a.xyz / a.w; let d = normalize(b.xyz / b.w - o);
  var shade = 1.0;
  if (d.y < -1e-4) {
    let P = o + d * (-o.y / d.y);
    shade = textureSampleLevel(shadeTex, slabSmp, vec2f(0.5 + P.x / (2.0 * u.bg.w), 0.5 - P.z / (2.0 * u.bg.w)), 0.0).r;
  }
  if (u.view.w > 0.5) { return vec4f(0.0, 0.0, 0.0, 0.7 * smoothstep(0.18, 0.75, 1.0 - shade)); }   // cut out (mugshots): no floor, just the contact shadow
  // reveal halo: a soft wash of the rarity colour behind the pal
  let hd = (ndc - u.haloPos.xy) * vec2f(u.haloPos.z, 1.0);
  let col = mix(u.bg.rgb * shade, u.halo.rgb, u.halo.w * exp(-dot(hd, hd) * 1.6));
  return vec4f(srgb(col), 1.0);
}

// ---------------------------------------------------------------- height slab (top-down, blend max)
struct SO { @builtin(position) pos: vec4f, @location(0) y: f32 };
@vertex fn vsSlabP(@location(0) p: vec3f) -> SO { var o: SO; o.pos = u.slabProj * vec4f(p, 1.0); o.y = p.y; return o; }
@vertex fn vsSlabS(@location(0) p: vec3f) -> SO { var o: SO; let w = u.stem * vec4f(p, 1.0); o.pos = u.slabProj * w; o.y = w.y; return o; }
@fragment fn fsSlab(i: SO) -> @location(0) vec4f { return vec4f(-i.y, i.y, 0.0, 0.0); }

// ---------------------------------------------------------------- the face (painted in rest space)
fn cover(d: f32, fw: f32) -> f32 { return clamp(0.5 - d / fw, 0.0, 1.0); }
fn sdSeg(p: vec2f, a: vec2f, b: vec2f) -> f32 { let pa = p - a; let ba = b - a; return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0)); }
fn sdEll(p: vec2f, r: vec2f) -> f32 { let k0 = length(p / r); let k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / max(k1, 1e-6); }
fn sdBox(p: vec2f, b: vec2f) -> f32 { let d = abs(p) - b; return length(max(d, vec2f(0.0))) + min(max(d.x, d.y), 0.0); }
// arc of radius r round the origin, spanning ±span about +y (dir = 1) or -y (dir = -1)
fn sdArc(q: vec2f, r: f32, span: f32, dir: f32) -> f32 {
  let e = r * vec2f(sin(span), cos(span) * dir);
  return select(min(length(q - e), length(q - vec2f(-e.x, e.y))), abs(length(q) - r), abs(atan2(q.x, q.y * dir)) < span);
}
fn sdHeart(p0: vec2f) -> f32 {   // tip at the origin, lobes up to y ≈ 1 (Inigo Quilez)
  let p = vec2f(abs(p0.x), p0.y);
  if (p.y + p.x > 1.0) { return length(p - vec2f(0.25, 0.75)) - 0.35355; }
  let a = p - vec2f(0.0, 1.0); let b = p - 0.5 * max(p.x + p.y, 0.0);
  return sqrt(min(dot(a, a), dot(b, b))) * sign(p.x - p.y);
}
// tapered stroke from a to c, bent toward b: r0 thick at a, r1 at the tip
fn taper(q: vec2f, a: vec2f, b: vec2f, c: vec2f, r0: f32, r1: f32) -> f32 {
  var d = 1e3;
  var prev = a;
  for (var j = 1; j <= 6; j++) {
    let t = f32(j) / 6.0;
    let p = mix(mix(a, b, t), mix(b, c, t), t);
    d = min(d, sdSeg(q, prev, p) - mix(r0, r1, t));
    prev = p;
  }
  return d;
}
fn fang(p: vec2f, w: f32, h: f32) -> f32 {   // little downward tooth, top edge at the origin
  return max(abs(p.x) - w * clamp(1.0 + p.y / h, 0.0, 1.0), max(p.y, -p.y - h));
}
// One waxed half of a handlebar (mirrored by |x|): thick at the lip, tapering to a fine tip that curls up into a spiral.
fn handlebar(ap: vec2f) -> f32 {
  var d = 1e3;
  var prev = vec2f(0.01, 0.004);
  for (var k = 1; k <= 22; k++) {
    let t = f32(k) / 22.0;
    var q = vec2f(0.01 + 0.126 * t * 2.0, 0.004 - 0.02 * sin(PI * t * 2.0));          // the sweep: out, down, back up
    if (t > 0.5) {
      let s = t * 2.0 - 1.0;                                                        // the curl: under, round, back in
      let a = -0.5 * PI + s * 1.3 * PI;
      q = vec2f(0.136, 0.03) + 0.026 * (1.0 - 0.45 * s) * vec2f(cos(a), sin(a));
    }
    d = min(d, sdSeg(ap, prev, q) - mix(0.0195, 0.0034, pow(t, 0.75)));
    prev = q;
  }
  return d;
}
struct Face { eye: f32, ink: f32, white: f32, tongue: f32, blush: f32, hair: f32, gold: f32, glow: f32, halo: f32, freckle: f32 };
fn faceLayer(uv: vec2f, fw: f32) -> Face {
  let eyes = i32(u.face2.x + 0.5); let mouth = i32(u.face2.y + 0.5); let stache = i32(u.face2.z + 0.5); let brows = i32(u.face2.w + 0.5);
  // expressions morph (eyes squeeze shut, then become > <) rather than cross-fade
  let blink = u.face.x; let sq = u.face.y; let lift = u.face.z * (1.0 - sq);
  let open = max(1.0 - max(blink, smoothstep(0.0, 0.55, sq)), 0.1);
  let chev = smoothstep(0.5, 0.85, sq);
  var f = Face(0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
  for (var k = 0; k < 2; k++) {
    let s = f32(k) * 2.0 - 1.0;                       // -1 viewer's left, +1 viewer's right
    let c = vec2f(u.face4.x * s, 0.11) + u.look.xy * vec2f(0.024, 0.016);
    var st = eyes;
    if (eyes == 2) { st = select(0, 1, k == 0); }     // wink: the left one is happy-shut
    if (eyes == 4 && lift > 0.5) { st = 0; }          // sleepy pals wake up when lifted
    let q = (uv - c) / ((1.0 + 0.12 * lift) * select(1.0, 0.86, st == 5) * u.face4.z);
    let rx = 0.068;
    let oval = cover(sdEll(q, vec2f(rx, u.face4.y * open)), fw);
    var e = 0.0;
    if (st == 0 || st == 5 || st == 6) { e = oval; }
    if (st == 1) { e = cover(sdArc(q + vec2f(0.0, 0.03), 0.05, 1.15, 1.0) - 0.011, fw); }
    if (st == 3) { e = cover(sdHeart(vec2f(q.x, q.y / open) / 0.17 + vec2f(0.0, 0.52)) * 0.17 * open, fw); }
    if (st == 4) { e = cover(sdArc(q - vec2f(0.0, 0.03), 0.055, 1.1, -1.0) - 0.011, fw); }   // asleep: ︶
    if (st == 7) {   // glowing iris, slit pupil
      e = cover(sdEll(q, vec2f(0.016, 0.07 * open)), fw) * oval;
      f.glow = max(f.glow, oval * (1.0 - e) * (1.0 - chev));
      f.halo = max(f.halo, exp(-dot(q, q) / 0.012) * (1.0 - chev));
    }
    let isRound = select(0.0, 1.0, st == 0 || st == 5 || st == 6 || st == 7);
    let hi1 = cover(length((q - vec2f(-0.022, 0.032 * open)) / vec2f(1.0, open)) - 0.023, fw);
    let hi2 = cover(length(q - vec2f(0.024, -0.030 * open)) - 0.010 * open, fw);
    var w = max(hi1, hi2) * oval * isRound;
    if (st == 3) { w = cover(length(q - vec2f(-0.035, 0.045 * open)) - 0.014, fw) * e; }
    if ((i32(u.face3.x + 0.5) & 2) != 0 && (st == 0 || st == 3 || st == 4)) {   // lashes
      var o0 = vec2f(s * 0.058, 0.05 * open);
      var l = min(sdSeg(q, o0, o0 + vec2f(s * 0.032, 0.02)), sdSeg(q, o0 + vec2f(-s * 0.016, 0.018 * open), o0 + vec2f(s * 0.01, 0.042)));
      if (st == 4) {   // sleeping lashes droop
        o0 = vec2f(s * 0.04, -0.008);
        l = min(sdSeg(q, o0, o0 + vec2f(s * 0.022, -0.024)), sdSeg(q, o0 - vec2f(s * 0.03, 0.012), o0 + vec2f(-s * 0.022, -0.042)));
      }
      e = max(e, cover(l - 0.0055, fw));
    }
    if ((i32(u.face3.x + 0.5) & 4) != 0 && (st == 0 || st == 3)) {   // winged lashes: a flick off the outer corner, two lashes above it
      let o = open;
      var l = taper(q, vec2f(s * 0.06, 0.022 * o), vec2f(s * 0.1, 0.026 * o), vec2f(s * 0.134, 0.06 * o), 0.012, 0.0025);
      l = min(l, taper(q, vec2f(s * 0.045, 0.048 * o), vec2f(s * 0.07, 0.064 * o), vec2f(s * 0.094, 0.088 * o), 0.0065, 0.002));
      l = min(l, taper(q, vec2f(s * 0.025, 0.06 * o), vec2f(s * 0.04, 0.084 * o), vec2f(s * 0.06, 0.106 * o), 0.0055, 0.002));
      e = max(e, cover(l, fw));
    }
    if (st == 6 && k == 1) {   // monocle and its chain
      f.gold = max(f.gold, cover(min(abs(length(q) - 0.104) - 0.008, sdSeg(q, vec2f(0.075, -0.074), vec2f(0.16, -0.26)) - 0.0035), fw));
    }
    // squint chevrons override every style
    let apex = c + vec2f(-s * 0.034, 0.0);
    let dch = min(sdSeg(uv, apex, c + vec2f(s * 0.044, 0.042)), sdSeg(uv, apex, c + vec2f(s * 0.044, -0.042))) - 0.013;
    f.eye = max(f.eye, mix(e, cover(dch, fw), chev));
    f.white = max(f.white, w * step(max(blink, sq), 0.4));
    if (brows > 0) {   // same colour as the mustache
      let bq = q - vec2f(0.0, 0.02 * lift);
      var db = sdArc(bq - vec2f(0.0, 0.015), 0.12, 0.42, 1.0) - 0.011;
      if (brows == 2) { db = sdSeg(bq, vec2f(s * 0.075, 0.16), vec2f(-s * 0.05, 0.118)) - 0.014; }
      f.hair = max(f.hair, cover(db, fw));
    }
    let b = (uv - vec2f(0.43 * s, -0.035)) / vec2f(0.085, 0.045);
    f.blush = max(f.blush, exp(-dot(b, b) * 1.6));
    if ((i32(u.face3.x + 0.5) & 1) != 0) {   // freckles
      for (var j = 0; j < 3; j++) {
        let fp = vec2f(0.4 * s + (f32(j) - 1.0) * 0.038 * s, -0.005 - 0.022 * f32(j % 2));
        f.freckle = max(f.freckle, cover(length(uv - fp) - 0.0085, fw));
      }
    }
  }
  f.blush *= u.face.w + 0.6 * sq;
  // mouth (drops a little to make room for a mustache)
  let m = uv - vec2f(0.0, select(-0.035, -0.078, stache > 0));
  var base = cover(sdArc(m - vec2f(0.0, 0.045), 0.07, 0.95, -1.0) - 0.010, fw);
  var tongue = 0.0; var teeth = 0.0;
  if (mouth == 1) {   // open grin
    base = cover(max(sdEll(m - vec2f(0.0, 0.006), vec2f(0.062, 0.056)), m.y - 0.006), fw);
    tongue = cover(sdEll(m - vec2f(0.0, -0.038), vec2f(0.03, 0.014)), fw) * base;
  }
  if (mouth == 2) {   // tongue out
    let t = max(sdEll(m - vec2f(0.012, -0.044), vec2f(0.022, 0.028)), m.y + 0.021);
    tongue = cover(t, fw);
    base = max(base, cover(abs(t) - 0.004, fw));
  }
  if (mouth == 3) { base = cover(sdEll(m - vec2f(0.0, -0.012), vec2f(0.026, 0.032)), fw); }
  if (mouth == 4) { teeth = cover(sdBox(m - vec2f(0.02, -0.035), vec2f(0.011, 0.012)) - 0.002, fw); }
  if (mouth == 5) { teeth = cover(min(fang(m - vec2f(-0.03, -0.017), 0.012, 0.03), fang(m - vec2f(0.03, -0.017), 0.012, 0.03)), fw); }
  if (mouth == 7) {   // cat: ω with two little teeth
    let cm = vec2f(abs(m.x), m.y) - vec2f(0.027, 0.0);
    base = cover(sdArc(cm, 0.027, 1.45, -1.0) - 0.0085, fw);
    teeth = cover(fang(vec2f(abs(m.x), m.y) - vec2f(0.03, -0.024), 0.0095, 0.026), fw);
  }
  if (mouth == 6) { base = cover(sdArc(m - vec2f(0.0, 0.028), 0.045, 0.8, -1.0) - 0.009, fw); }
  let oM = cover(sdEll(m - vec2f(0.0, -0.01), vec2f(0.032, 0.042)), fw);
  let oT = cover(sdEll(m - vec2f(0.0, -0.034), vec2f(0.022, 0.014)), fw) * oM;
  let dM = cover(max(sdEll(m, vec2f(0.055, 0.05)), m.y), fw);
  let dT = cover(sdEll(m - vec2f(0.0, -0.042), vec2f(0.024, 0.011)), fw) * dM;
  let oSel = smoothstep(0.4, 0.6, lift); let dSel = smoothstep(0.4, 0.6, sq);
  f.ink = mix(mix(base, oM, oSel), dM, dSel);
  f.tongue = mix(mix(tongue, oT, oSel), dT, dSel);
  f.white = max(f.white, teeth * (1.0 - max(oSel, dSel)));
  if (stache > 0) {
    let p = uv - vec2f(0.0, 0.004);
    let ap = vec2f(abs(p.x), p.y);
    var d = 0.0;
    if (stache == 1) {   // walrus: bushy, droopy, combed
      d = min(sdEll(p - vec2f(0.0, -0.004), vec2f(0.075, 0.042)), sdEll(ap - vec2f(0.095, -0.03), vec2f(0.095, 0.046)));
      d += 0.011 * (0.5 + 0.5 * sin(p.x * 120.0)) * (1.0 - smoothstep(-0.06, -0.01, p.y));
    } else if (ap.x < 0.2 && abs(p.y - 0.01) < 0.07) {   // handlebar: only near the lip
      d = handlebar(ap);
    } else { d = 1.0; }
    f.hair = max(f.hair, cover(d, fw));
  }
  return f;
}

// ---------------------------------------------------------------- pumpkin skin
struct PV { @builtin(position) pos: vec4f, @location(0) w: vec3f, @location(1) n: vec3f, @location(2) r: vec3f, @location(3) a: vec3f };
@vertex fn vsPumpkin(@location(0) p: vec3f, @location(1) n: vec3f, @location(2) r: vec3f, @location(3) a: vec3f) -> PV {
  var o: PV; o.pos = u.viewProj * vec4f(p, 1.0); o.w = p; o.n = n; o.r = r; o.a = a; return o;
}
fn skin(N: vec3f, V: vec3f, L: vec3f, lc: vec3f, alb: vec3f, wrap: vec3f, rough: f32, ks: f32, thick: f32, sss: f32, ao: f32) -> vec3f {
  let nl = dot(N, L);
  let diff = clamp((vec3f(nl) + wrap) / (1.0 + wrap), vec3f(0.0), vec3f(1.0));
  var c = alb * diff * mix(0.5, 1.0, ao);
  c += vec3f((1.4 * ggx(N, V, L, rough, 0.035) + 0.7 * ggx(N, V, L, min(rough + 0.3, 1.0), 0.035)) * ks * ao);
  // light that entered on the far side and leaks out through thin flesh
  let t = pow(clamp(dot(V, -normalize(L + N * 0.35)), 0.0, 1.0), 2.5) * (1.0 - thick) * (1.0 - thick);
  c += u.sssC.rgb * t * sss * 1.5;
  return c * lc;
}
@fragment fn fsPumpkin(i: PV) -> @location(0) vec4f {
  let rel = i.r - vec3f(0.0, u.look.w, 0.0);
  let rxz = length(rel.xz);
  var th = atan2(rel.z, rel.x) - u.look.z;
  th = th - 2.0 * PI * floor((th + PI) / (2.0 * PI));
  let env = rxz / max(length(rel), 1e-4);
  let groove = i.a.x; let cav = i.a.y; let thick = i.a.z;

  // rest-space detail: it deforms with the flesh
  let wob = 0.6 * sin(rel.y * 7.0 + th * 2.0);
  let stri = (0.5 * sin(th * 53.0 + wob) + 0.3 * sin(th * 97.0 + 1.3 + 1.4 * wob) + 0.2 * sin(th * 151.0 + 2.1 - wob)) * smoothstep(0.15, 0.6, env);
  let irr = fbm(i.r * 2.5);
  let fine = vnoise(i.r * 42.0);
  let speck = max(dots(i.r * 36.0, 0.16, 0.2), 0.7 * dots(i.r * 67.0 + 3.7, 0.12, 0.2)) * smoothstep(0.1, 0.45, env);
  let scuff = smoothstep(0.5, 0.75, vnoise(vec3f(i.r.x * 3.5, i.r.y * 1.2, i.r.z * 3.5) + 11.0)) * (0.55 + 0.45 * vnoise(vec3f(i.r.x * 30.0, i.r.y * 6.0, i.r.z * 30.0)));
  let spotD = length(rel.xz - vec2f(0.1, -0.06)) + fbm(i.r * 4.0) * 0.12;
  let spot = (1.0 - smoothstep(0.28, 0.6, spotD)) * (1.0 - smoothstep(-0.47, -0.3, rel.y));
  let bottom = 1.0 - smoothstep(-0.36, -0.3, rel.y);
  let db = length(rel.xz) + vnoise(i.r * 55.0) * 0.008;
  let scar = (1.0 - smoothstep(0.042, 0.055, db)) * bottom;
  let scarRing = (smoothstep(0.045, 0.06, db) - smoothstep(0.075, 0.11, db)) * bottom;

  let fuv = vec2f(-th * 0.95 / u.face3.y, rel.y / (u.face3.z * u.face3.y) - u.face3.w);
  let fw = min(length(fwidth(fuv)), 0.03) + 1e-5;
  var F = faceLayer(fuv, fw);
  let front = 1.0 - smoothstep(0.9, 1.1, abs(th));
  F.eye *= front; F.ink *= front; F.white *= front; F.tongue *= front; F.blush *= front;
  F.hair *= front; F.gold *= front; F.glow *= front; F.halo *= front; F.freckle *= front;
  let paint = clamp(F.eye + F.ink + F.white + F.tongue + F.hair + F.gold + F.glow, 0.0, 1.0);

  let hgt = stri * 0.0011 + irr * 0.004 + fine * 0.0007 - speck * 0.0012 + scuff * fine * 0.0015 - scar * 0.008 + scarRing * 0.004;
  let Ng = normalize(i.n);
  let N = normalize(mix(bump(Ng, i.w, hgt), Ng, paint * 0.8));

  var alb = mix(u.crest.rgb, u.groove.rgb, smoothstep(0.0, 0.6, groove));
  alb = mix(alb, u.groove.rgb, 0.4 * (1.0 - smoothstep(0.2, 0.6, env)));
  if (u.mottle.w > 0.0) { alb = mix(alb, u.mottle.rgb, u.mottle.w * smoothstep(-0.05, 0.3, fbm(i.r * 1.7 + 4.0))); }
  alb = mix(alb, u.tint2.rgb * (1.0 - 0.2 * smoothstep(0.0, 0.6, groove)), u.tint2.w * smoothstep(u.skin2.z - 0.08, u.skin2.z + 0.08, rel.y + 0.05 * irr));
  alb *= 1.0 + 0.10 * irr + 0.05 * stri;
  alb = mix(alb, u.pale.rgb, speck * 0.4);
  alb = mix(alb, mix(alb, u.pale.rgb, 0.45), scuff * 0.4);
  alb = mix(alb, u.spot.rgb * (0.92 + 0.08 * fine), spot * 0.9);
  alb = mix(alb, vec3f(0.14, 0.11, 0.07), scar);
  alb = mix(alb, alb * 0.72, scarRing * 0.7);
  alb = mix(alb, mix(alb, vec3f(0.95, 0.30, 0.36), 0.6), F.blush * 0.8);
  alb *= 1.0 - 0.3 * F.freckle;
  alb = mix(alb, u.eyeC.rgb, F.eye);
  alb = mix(alb, mix(vec3f(0.012, 0.008, 0.007), u.mustC.rgb, u.mustC.w), F.ink);
  alb = mix(alb, vec3f(0.60, 0.13, 0.12), F.tongue);
  alb = mix(alb, u.mustC.rgb, F.hair);
  alb = mix(alb, vec3f(0.62, 0.45, 0.16), F.gold);
  alb = mix(alb, u.glowC.rgb * 0.6, F.glow);
  alb = mix(alb, vec3f(0.92, 0.9, 0.86), F.white);

  var rough = mix(u.skin2.x, 0.62, scuff);
  rough = mix(rough, 0.82, max(spot, scar));
  rough = mix(rough, 0.2, paint);
  let ks = (1.0 - 0.6 * spot) * (1.0 - scar) * mix(1.0, 1.6, paint);
  let sss = u.crest.w * (1.0 - 0.6 * spot) * (1.0 - paint) * (1.0 - scar);

  var ao = cav * mix(0.32, 1.0, smoothstep(0.05, u.skin2.y, length(rel - vec3f(0.0, u.view.z - u.look.w, 0.0))));
  ao *= 1.0 - (1.0 - smoothstep(0.0, 0.3, i.w.y)) * clamp(0.55 - Ng.y, 0.0, 1.0) * 0.7;

  let V = normalize(u.cam.xyz - i.w);
  let wrap = vec3f(0.55, 0.30, 0.18) * sss;
  var col = skin(N, V, u.key.xyz, u.keyC.rgb, alb, wrap, rough, ks, thick, sss, ao)
          + skin(N, V, u.fill.xyz, u.fillC.rgb, alb, wrap, rough, ks * 0.6, thick, sss, ao)
          + skin(N, V, u.rim.xyz, u.rimC.rgb, alb, wrap, rough, ks * 0.45, thick, sss, ao);
  col += alb * mix(vec3f(0.40, 0.33, 0.27), vec3f(0.50, 0.50, 0.52), N.y * 0.5 + 0.5) * ao;
  col += u.sssC.rgb * alb * 0.10 * sss * (1.0 - thick) * ao;
  let Rv = reflect(-V, N);
  let fr = 0.035 + 0.965 * pow(1.0 - max(dot(N, V), 0.0), 5.0) * 0.5;
  col += vec3f(mix(0.2, 1.3, smoothstep(-0.2, 0.8, Rv.y)) * fr * (1.0 - 0.5 * rough) * ks * ao * 0.6);
  col += u.glowC.rgb * (F.glow * 1.5 + F.halo * 0.35);   // glowing eyes light their own sockets
  return vec4f(srgb(neutral(col)), 1.0);
}

// ---------------------------------------------------------------- stem
struct SV { @builtin(position) pos: vec4f, @location(0) w: vec3f, @location(1) n: vec3f, @location(2) a: vec3f, @location(3) r: vec3f };
@vertex fn vsStem(@location(0) p: vec3f, @location(1) n: vec3f, @location(2) a: vec3f) -> SV {
  var o: SV; let w = u.stem * vec4f(p, 1.0);
  o.pos = u.viewProj * w; o.w = w.xyz; o.n = (u.stem * vec4f(n, 0.0)).xyz; o.a = a; o.r = p; return o;
}
fn woody(N: vec3f, V: vec3f, L: vec3f, lc: vec3f, alb: vec3f, ao: f32) -> vec3f {
  let nl = dot(N, L);
  let d = clamp((nl + 0.15) / 1.15, 0.0, 1.0);
  let back = pow(clamp(dot(V, L), 0.0, 1.0), 2.0) * 0.15 * max(nl, 0.0);   // dusty retro-reflection
  return (alb * (d * mix(0.6, 1.0, ao) + back) + vec3f(ggx(N, V, L, 0.78, 0.03) * 0.5 * ao)) * lc;
}
@fragment fn fsStem(i: SV) -> @location(0) vec4f {
  let s = i.a.x; let mat = i.a.z;
  let isCut = step(0.5, mat) * (1.0 - step(1.5, mat));
  let isTen = step(1.5, mat);
  let fib = vnoise(vec3f(i.r.x * 60.0, i.r.y * 5.0, i.r.z * 60.0)) * 0.6 + vnoise(vec3f(i.r.x * 150.0, i.r.y * 12.0, i.r.z * 150.0)) * 0.4;
  let cp = i.a.xy;
  let rc = length(cp);
  let crack = 1.0 - smoothstep(0.0, 0.06, abs(vnoise(vec3f(cp * 5.0, 1.3))));
  let radial = (1.0 - smoothstep(0.0, 0.15, abs(sin(atan2(cp.y, cp.x) * 4.0 + vnoise(vec3f(cp * 3.0, 7.0)) * 2.5)))) * smoothstep(0.25, 0.8, rc);
  let rings = 0.5 + 0.5 * sin(rc * 30.0 + vnoise(vec3f(cp * 4.0, 2.0)) * 2.0);
  let h = mix(fib * 0.0035, (rings * 0.3 - max(crack, radial)) * 0.004, isCut);
  let N = bump(normalize(i.n), i.w, h);

  var alb = mix(u.green.rgb, u.wood.rgb, smoothstep(0.0, 0.4, s));
  alb *= 0.78 + 0.4 * fib;
  let dry = smoothstep(0.2, 0.7, vnoise(vec3f(i.r.x * 18.0, i.r.y * 3.0, i.r.z * 18.0)));
  alb = mix(alb, u.cut.rgb * 0.7, dry * 0.3 * smoothstep(0.35, 0.9, s));
  var cutA = u.cut.rgb * (0.9 + 0.1 * rings);
  cutA = mix(cutA, u.cut.rgb * 0.42, max(crack * 0.85, radial * 0.6));
  cutA = mix(cutA, u.wood.rgb * 0.85, smoothstep(0.8, 1.0, rc));
  alb = mix(alb, cutA, isCut);
  alb = mix(alb, mix(u.green.rgb, u.wood.rgb, 0.4 + 0.5 * s) * (0.85 + 0.25 * fib), isTen);
  let ao = mix(mix(0.45, 1.0, smoothstep(-0.05, 0.3, s)), 1.0, max(isCut, isTen));

  let V = normalize(u.cam.xyz - i.w);
  var col = woody(N, V, u.key.xyz, u.keyC.rgb, alb, ao) + woody(N, V, u.fill.xyz, u.fillC.rgb, alb, ao) + woody(N, V, u.rim.xyz, u.rimC.rgb, alb, ao);
  col += alb * mix(vec3f(0.50, 0.43, 0.36), vec3f(0.62, 0.62, 0.64), N.y * 0.5 + 0.5) * ao;
  return vec4f(srgb(neutral(col)), 1.0);
}

`,Y=new Float32Array(184),Ee={cam:64,key:68,keyC:72,fill:76,fillC:80,rim:84,rimC:88,crest:92,groove:96,pale:100,spot:104,wood:108,green:112,cut:116,sssC:120,face:124,look:128,bg:132,view:136,face2:140,face3:144,eyeC:148,mustC:152,glowC:156,mottle:160,halo:164,haloPos:168,skin2:172,tint2:176,face4:180},De=3,Oe=256,ke=4,X={eye:[0,0,0],view:null,proj:null,viewProj:null,inv:null},Z=null,Q=null,Ae=null,je=null,Me=null,Ne=null,Pe=new Map;function Fe(){return Ae||(Ae=(async()=>{if(!navigator.gpu)throw Error(`This browser does not expose navigator.gpu, so WebGPU is not available here.`);let e=await navigator.gpu.requestAdapter({powerPreference:`high-performance`});if(!e)throw Error(`WebGPU exists, but no GPU adapter was granted.`);let t=await e.requestDevice();t.lost.then(e=>{Ae=null,Pe.forEach(e=>{e.gpu=null}),xt=!1,je?.(Error(`The GPU device was lost (${e.reason||`unknown`}): ${e.message}`))}),t.addEventListener(`uncapturederror`,e=>console.error(`WebGPU:`,e.error.message));let n=navigator.gpu.getPreferredCanvasFormat(),r=t.createShaderModule({code:Te}),i=(await r.getCompilationInfo()).messages.filter(e=>e.type===`error`);if(i.length)throw Error(`WGSL: `+i.map(e=>`${e.lineNum}:${e.linePos} ${e.message}`).join(`
`));let a={device:t,format:n,uni:t.createBuffer({size:Y.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),slab:t.createTexture({size:[Oe,Oe],format:`rgba16float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),sampler:t.createSampler({magFilter:`linear`,minFilter:`linear`})};a.slabView=a.slab.createView(),a.shade=t.createTexture({size:[Oe,Oe],format:`r8unorm`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),a.shadeView=a.shade.createView();let o={format:`depth24plus`,depthWriteEnabled:!0,depthCompare:`less`},s={count:ke},c=(e,t)=>({shaderLocation:e,offset:t,format:`float32x3`}),l=[{arrayStride:24,attributes:[c(0,0),c(1,12)]},{arrayStride:24,attributes:[c(2,0),c(3,12)]}],u=[{arrayStride:36,attributes:[c(0,0),c(1,12),c(2,24)]}],d=(e,i,a)=>t.createRenderPipeline({layout:`auto`,vertex:{module:r,entryPoint:e,buffers:a.buffers||[]},fragment:{module:r,entryPoint:i,targets:[a.target||{format:n}]},primitive:{topology:`triangle-list`,cullMode:a.cull||`none`},depthStencil:a.depth,multisample:a.ms}),f={color:{operation:`max`,srcFactor:`one`,dstFactor:`one`},alpha:{operation:`max`,srcFactor:`one`,dstFactor:`one`}};a.pShade=d(`vsFull`,`fsShade`,{target:{format:`r8unorm`}}),a.pBg=d(`vsFull`,`fsBg`,{depth:{format:`depth24plus`,depthWriteEnabled:!1,depthCompare:`always`},ms:s}),a.pPump=d(`vsPumpkin`,`fsPumpkin`,{buffers:l,depth:o,ms:s,cull:`back`}),a.pStem=d(`vsStem`,`fsStem`,{buffers:u,depth:o,ms:s,cull:`back`}),a.pSlabP=d(`vsSlabP`,`fsSlab`,{buffers:[{arrayStride:24,attributes:[c(0,0)]}],target:{format:`rgba16float`,blend:f}}),a.pSlabS=d(`vsSlabS`,`fsSlab`,{buffers:[{arrayStride:36,attributes:[c(0,0)]}],target:{format:`rgba16float`,blend:f}});let p=(e,n=[])=>t.createBindGroup({layout:e.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:a.uni}},...n]});a.gShade=p(a.pShade,[{binding:1,resource:a.slabView},{binding:2,resource:a.sampler}]),a.gBg=p(a.pBg,[{binding:2,resource:a.sampler},{binding:4,resource:a.shadeView}]),a.gPump=p(a.pPump),a.gStem=p(a.pStem),a.gSlabP=p(a.pSlabP),a.gSlabS=p(a.pSlabS);let m=new Float32Array(16);m[0]=1/De,m[9]=1/De,m[14]=.5,m[15]=1,Y.set(m,32);let h=(e,t,n=0)=>Y.set([t[0],t[1],t[2],n],Ee[e]);return h(`key`,D([-.55,.9,.5])),h(`keyC`,[1.9,1.805,1.672]),h(`fill`,D([.9,.25,.35])),h(`fillC`,[.294,.3276,.3864]),h(`rim`,D([.25,.55,-1])),h(`rimC`,[1.5,1.32,1.125]),a})().catch(e=>{throw Ae=null,e}))}function Ie(e){if(e.gpu)return e.gpu;let{device:t}=Q,n=GPUBufferUsage.VERTEX,r=GPUBufferUsage.INDEX,i=(e,n)=>{let r=t.createBuffer({size:Math.ceil(e.byteLength/4)*4,usage:n|GPUBufferUsage.COPY_DST});return t.queue.writeBuffer(r,0,e),r},a=new Float32Array(6*e.NV);for(let t=0;t<e.NV;t++)a.set([e.surf.pos[3*t],e.surf.pos[3*t+1],e.surf.pos[3*t+2],e.surf.attr[3*t],e.surf.attr[3*t+1],e.surf.attr[3*t+2]],6*t);return e.gpu={dyn:i(e.render,n),rest:i(a,n),idx:i(e.surf.idx,r),stemV:i(e.stem.data,n),stemI:i(e.stem.idx,r)}}var Le={round:0,happy:1,wink:2,hearts:3,sleepy:4,shy:5,monocle:6,glow:7},Re={smile:0,grin:1,tongue:2,o:3,tooth:4,fangs:5,small:6,cat:7},ze={none:0,walrus:1,handlebar:2},Be={none:0,soft:1,grumpy:2};function Ve(e){let t=e.colors,n=e.face,r=(e,t,n=0)=>Y.set([...O(t),n],Ee[e]);r(`crest`,t.crest,t.amt),r(`groove`,t.groove),r(`pale`,t.pale),r(`spot`,t.spot),r(`wood`,t.wood),r(`green`,t.green),r(`cut`,t.cut),r(`sssC`,t.sss),r(`mottle`,t.mottle||`#000000`,t.mottleAmt||0),r(`tint2`,t.tint2||`#000000`,+!!t.tint2),Y.set([t.rough??.42,t.stemAo??.36,t.split??0,0],Ee.skin2),Y.set([n.eyeGap??.29,n.eyeH??.088,n.eyeScale??1,0],Ee.face4),r(`eyeC`,n.eyeC||`#1b1413`),r(`mustC`,n.mustC||`#2b1a10`,+!!n.lightInk),r(`glowC`,n.glowC||`#ffb02a`),Y.set([Le[n.eyes],Re[n.mouth],ze[n.stache||`none`],Be[n.brows||`none`]],Ee.face2),Y.set([+!!n.freckles+(n.lashes?2:0)+(n.wings?4:0),n.size||1,e.shape.scale,.02+(n.y||0)],Ee.face3)}function He(){let e=Math.min(devicePixelRatio||1,i?1.5:2),t=Math.max(1,Math.round(Z.clientWidth*e)),n=Math.max(1,Math.round(Z.clientHeight*e));(Z.width!==t||Z.height!==n||!Q.msaa)&&(Z.width=t,Z.height=n,Q.msaa?.destroy(),Q.depth?.destroy(),Q.msaa=Q.device.createTexture({size:[t,n],sampleCount:ke,format:Q.format,usage:GPUTextureUsage.RENDER_ATTACHMENT}),Q.depth=Q.device.createTexture({size:[t,n],sampleCount:ke,format:`depth24plus`,usage:GPUTextureUsage.RENDER_ATTACHMENT}),Q.msaaView=Q.msaa.createView(),Q.depthView=Q.depth.createView()),Ue()}function Ue(e=Z.clientWidth||1,t=Z.clientHeight||1){let n=e/2,r=t*.64,i=Math.tan(b/2),a=e/t,o=e<600?.76:.66,s=Math.max(t*1.18/(o*Math.min(e,t)*i),3);Je=.9*s*i*a;let c=[0,.5,0];X.eye=[c[0]+s*Math.cos(y)*Math.sin(v),c[1]+s*Math.sin(y),c[2]+s*Math.cos(y)*Math.cos(v)];let l=D(X.eye.map((e,t)=>e-c[t])),u=D(T([0,1,0],l)),d=T(l,u);X.fwd=l.map(e=>-e),X.view=new Float32Array([u[0],d[0],l[0],0,u[1],d[1],l[1],0,u[2],d[2],l[2],0,-E(u,X.eye),-E(d,X.eye),-E(l,X.eye),1]);let f=1/i,p=1/-59.9;X.proj=new Float32Array([f/a,0,0,0,0,f,0,0,0,0,60*p,-1,0,0,6*p,0]),X.proj[8]=-(n/e*2-1),X.proj[9]=-(1-r/t*2),X.viewProj=k(X.proj,X.view),X.inv=A(X.viewProj)}function We(e,t){let n=Z.getBoundingClientRect(),r=(e-n.left)/n.width*2-1,i=1-(t-n.top)/n.height*2,a=e=>{let t=X.inv,n=[r,i,e,1],a=[0,0,0,0];for(let e=0;e<4;e++)for(let r=0;r<4;r++)a[e]+=t[r*4+e]*n[r];return[a[0]/a[3],a[1]/a[3],a[2]/a[3]]},o=a(0);return{o,d:D(a(1).map((e,t)=>e-o[t]))}}function Ge(e,t=null){let{device:n}=Q,r=Ie(W),i=t||{color:Q.ctx.getCurrentTexture().createView(),msaa:Q.msaaView,depth:Q.depthView,w:Z.width,h:Z.height},a=M(W.clQ),o=W.clC,s=P(a,W.c0);Y.set(X.viewProj,0),Y.set(X.inv,16),Y.set([a[0][0],a[0][1],a[0][2],0,a[1][0],a[1][1],a[1][2],0,a[2][0],a[2][1],a[2][2],0,o[0]-s[0],o[1]-s[1],o[2]-s[2],1],48),Y.set([...X.eye,e],Ee.cam),Y.set([J.blink,J.squish,J.lift,W.pal.face.blush],Ee.face),Y.set([J.look[0],J.look[1],x,W.YC],Ee.look),Y.set([i.w,i.h,W.surf.pos[1],0],Ee.view),n.queue.writeBuffer(Q.uni,0,Y),vt&&(n.queue.writeBuffer(r.dyn,0,W.render),vt=!1);let c=n.createCommandEncoder(),l=c.beginRenderPass({colorAttachments:[{view:Q.slabView,clearValue:{r:-1e3,g:-1e3,b:0,a:0},loadOp:`clear`,storeOp:`store`}]});l.setPipeline(Q.pSlabP),l.setBindGroup(0,Q.gSlabP),l.setVertexBuffer(0,r.dyn),l.setIndexBuffer(r.idx,`uint32`),l.drawIndexed(W.surf.idx.length),l.setPipeline(Q.pSlabS),l.setBindGroup(0,Q.gSlabS),l.setVertexBuffer(0,r.stemV),l.setIndexBuffer(r.stemI,`uint32`),l.drawIndexed(W.stem.idx.length),l.end(),l=c.beginRenderPass({colorAttachments:[{view:Q.shadeView,clearValue:{r:1,g:0,b:0,a:1},loadOp:`clear`,storeOp:`store`}]}),l.setPipeline(Q.pShade),l.setBindGroup(0,Q.gShade),l.draw(3),l.end(),l=c.beginRenderPass({colorAttachments:[{view:i.msaa,resolveTarget:i.color,clearValue:{r:0,g:0,b:0,a:1},loadOp:`clear`,storeOp:`discard`}],depthStencilAttachment:{view:i.depth,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}}),l.setPipeline(Q.pBg),l.setBindGroup(0,Q.gBg),l.draw(3),l.setPipeline(Q.pPump),l.setBindGroup(0,Q.gPump),l.setVertexBuffer(0,r.dyn),l.setVertexBuffer(1,r.rest),l.setIndexBuffer(r.idx,`uint32`),l.drawIndexed(W.surf.idx.length),l.setPipeline(Q.pStem),l.setBindGroup(0,Q.gStem),l.setVertexBuffer(0,r.stemV),l.setIndexBuffer(r.stemI,`uint32`),l.drawIndexed(W.stem.idx.length),l.end(),n.queue.submit([c.finish()])}var Ke=[0,0,0],qe=null,Je=1.4;function Ye(e){if(e===null){Ke=[0,0,0],qe=null,d=.85,bt();return}let n=D([X.view[0],0,X.view[8]]),r=D([X.view[2],0,X.view[10]]),i=2*t*S(e,-.7,.7),a=Ke;Ke=[n[0]*i,0,n[2]*i],qe=[n[0],n[2],Je,-n[0],-n[2],Je,r[0],r[2],1.6,-r[0],-r[2],1.6],d=9,Math.abs(Ke[0]-a[0])+Math.abs(Ke[2]-a[2])>.5&&bt()}function Xe(e,t){if(!W||Math.hypot(e,t)<1.5)return;let r=D([X.view[0],0,X.view[8]]),i=-1/(n*60),a=r[0]*e*i,o=t*i,s=r[2]*e*i;for(let e=0;e<W.NN;e++)W.V[3*e]+=a,W.V[3*e+1]+=o,W.V[3*e+2]+=s;bt()}function Ze(){let{X:e,W:t,T:n,embT:r,embB:i,col:a}=W;for(let o=0;o<a.length;o++){let s=a[o],c=4*r[s],l=n[c],u=n[c+1],d=n[c+2],f=n[c+3],p=i[4*s],m=i[4*s+1],h=i[4*s+2],g=i[4*s+3],_=3*l,v=3*u,y=3*d,b=3*f,x=p*e[_]+m*e[v]+h*e[y]+g*e[b],S=p*e[_+2]+m*e[v+2]+h*e[y+2]+g*e[b+2];for(let n=0;n<12;n+=3){let r=qe[n],i=qe[n+1],a=x*r+S*i-qe[n+2];if(a<=0)continue;let o=t[l]*p,s=t[u]*m,c=t[d]*h,C=t[f]*g,w=o*p+s*m+c*h+C*g;if(w<=0)continue;let T=-a*r/w,E=-a*i/w;e[_]+=o*T,e[_+2]+=o*E,e[v]+=s*T,e[v+2]+=s*E,e[y]+=c*T,e[y+2]+=c*E,e[b]+=C*T,e[b+2]+=C*E}}}async function Qe(e){let{device:t,format:n}=Q,r=GPUTextureUsage.RENDER_ATTACHMENT,i=(n,r,i)=>t.createTexture({size:[e,e],sampleCount:n,format:r,usage:i}),a=i(1,n,r|GPUTextureUsage.COPY_SRC),o=i(ke,n,r),s=i(ke,`depth24plus`,r);Ue(e,e);let c=X.viewProj,l=[1/0,1/0],u=[-1/0,-1/0],d=(e,t,n)=>{let r=c[3]*e+c[7]*t+c[11]*n+c[15],i=(c[0]*e+c[4]*t+c[8]*n+c[12])/r,a=(c[1]*e+c[5]*t+c[9]*n+c[13])/r;l[0]=Math.min(l[0],i),l[1]=Math.min(l[1],a),u[0]=Math.max(u[0],i),u[1]=Math.max(u[1],a)};for(let e=0;e<W.NV;e++)d(W.render[6*e],W.render[6*e+1],W.render[6*e+2]);let f=P(M(W.clQ),W.stem.probes[0].map((e,t)=>e-W.c0[t]));d(f[0]+W.clC[0],f[1]+W.clC[1],f[2]+W.clC[2]),X.proj[8]+=(l[0]+u[0])/2,X.proj[9]+=(l[1]+u[1])/2-.08,X.viewProj=k(X.proj,X.view),X.inv=A(X.viewProj);let p=J.blink;J.blink=0,Ge(performance.now()/1e3,{color:a.createView(),msaa:o.createView(),depth:s.createView(),w:e,h:e}),J.blink=p,Ue();let m=Math.ceil(e*4/256)*256,h=t.createBuffer({size:m*e,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),g=t.createCommandEncoder();g.copyTextureToBuffer({texture:a},{buffer:h,bytesPerRow:m},[e,e]),t.queue.submit([g.finish()]);try{await h.mapAsync(GPUMapMode.READ);let t=new Uint8Array(h.getMappedRange()),r=new Uint8ClampedArray(e*e*4),i=n===`bgra8unorm`;for(let n=0;n<e;n++)for(let a=0;a<e;a++){let o=n*m+4*a,s=4*(n*e+a);r[s]=t[o+(i?2:0)],r[s+1]=t[o+1],r[s+2]=t[o+(i?0:2)],r[s+3]=255}return new ImageData(r,e,e)}finally{h.destroy(),a.destroy(),o.destroy(),s.destroy()}}var $=new Map,$e=null,et=e=>e.preventDefault(),tt=e=>e.pointerType!==`mouse`,nt=e=>{try{Z.setPointerCapture(e)}catch{}},rt=(e,t)=>{tt(e)&&Ne?.({id:e.pointerId,x:e.clientX,y:e.clientY,type:t})},it=24,at=36;function ot(e,t,n){let r=Z.getBoundingClientRect(),i=X.viewProj,a=null,o=1/0,s=(n,s,c,l)=>{let u=i[3]*s+i[7]*c+i[11]*l+i[15],d=r.left+((i[0]*s+i[4]*c+i[8]*l+i[12])/u*.5+.5)*r.width,f=r.top+(.5-(i[1]*s+i[5]*c+i[9]*l+i[13])/u*.5)*r.height,p=Math.hypot(d-e,f-t);p<o&&(o=p,a={kind:n,point:[s,c,l]})},c=M(W.clQ),l=W.stem.pos;for(let e=0;e<l.length;e+=9){let t=P(c,[l[e]-W.c0[0],l[e+1]-W.c0[1],l[e+2]-W.c0[2]]);s(`stem`,t[0]+W.clC[0],t[1]+W.clC[1],t[2]+W.clC[2])}if(!n)for(let e=0;e<W.NV;e+=3)s(`body`,W.render[6*e],W.render[6*e+1],W.render[6*e+2]);return o<(n?it:at)?a:null}function st(e){if(!W)return;if($.has(e.pointerId)&&($.delete(e.pointerId),G=null),$.size===1&&G){$.set(e.pointerId,{x:e.clientX,y:e.clientY}),nt(e.pointerId);let[t,n]=[...$.values()],r=G.anchor;xe(null,r,`twist`),G.pairAngle0=Math.atan2(n.y-t.y,n.x-t.x),rt(e,`grab`);return}if($.size)return;let{o:t,d:n}=We(e.clientX,e.clientY),r=tt(e)?t=>ot(e.clientX,e.clientY,t):()=>null,i=r(!0)||Ce(t,n)||r(!1);if(!i){rt(e,`miss`);return}e.preventDefault(),nt(e.pointerId),$.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX}),xe(i.kind,i.point,e.shiftKey||e.button===2?`twist`:null),Z.style.cursor=`grabbing`,Me?.(),rt(e,`grab`)}function ct(e){$e={x:e.clientX,y:e.clientY};let t=$.get(e.pointerId);if(!t||!G)return;if(t.x=e.clientX,t.y=e.clientY,rt(e,`move`),G.mode===`twist`){if($.size>=2){let[e,t]=[...$.values()];G.angle=S(Math.atan2(t.y-e.y,t.x-e.x)-G.pairAngle0,-.7,.7)}else G.angle=S((e.clientX-(t.x0??e.clientX))*.006,-.7,.7);return}let{o:n,d:r}=We(e.clientX,e.clientY),i=X.fwd,a=G.anchor,o=E(r,i);if(Math.abs(o)<1e-6)return;let s=E([a[0]-n[0],a[1]-n[1],a[2]-n[2]],i)/o;Se([n[0]+r[0]*s,n[1]+r[1]*s,n[2]+r[2]*s])}function lt(e){$.delete(e.pointerId)&&(rt(e,`up`),(!$.size||G?.pairAngle0!==void 0)&&(G=null,Z.style.cursor=``))}var ut=()=>{$.size||($e=null)},dt=e=>{G&&e.preventDefault()};function ft(){let t=W.pal.face.eyes===`shy`;if(!$e){J.lookTarget=t?[-.7,-.6]:[0,0];return}let{o:n,d:r}=We($e.x,$e.y);if(!$.size){let e=be(),t=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],i=E(t,r),a=E(t,t)-1.1*1.1;Z.style.cursor=i*i-a>0?`grab`:``}let i=W.faceVert,a=[W.render[6*i],W.render[6*i+1],W.render[6*i+2]],o=X.fwd,s=E(r,o);if(e||Math.abs(s)<1e-6)return;let c=E([a[0]-n[0],a[1]-n[1],a[2]-n[2]],o)/s,l=[n[0]+r[0]*c-a[0],n[1]+r[1]*c-a[1],n[2]+r[2]*c-a[2]],u=M(W.clQ),d=P(u,[Math.sin(x),0,-Math.cos(x)]),f=P(u,[0,1,0]),p=E(l,d)/.9,m=E(l,f)/.9,h=Math.hypot(p,m);h>1&&(p/=h,m/=h),J.lookTarget=t?[S(-p*.8-.35,-1,1),-.6]:[p,m]}var pt=e=>{let t=Pe.get(e.id);return t||Pe.set(e.id,t=ue(e)),t};function mt(e,t){let n=pt(e);if(W=n,L=e.shape,R=n.YC,oe=le(e.firm),se=e.damp||38,G=null,ye(),Ve(e),Ie(n),J.squishOn=!1,J.squish=0,t){let e=be(),n=[(Math.random()-.5)*2.4,0,(Math.random()-.5)*1.6];for(let r=0;r<W.NN;r++){let i=T(n,[W.X[3*r]-e[0],W.X[3*r+1]-e[1],W.X[3*r+2]-e[2]]);W.X[3*r+1]+=t,W.P[3*r+1]+=t,W.V[3*r]=i[0],W.V[3*r+1]=i[1]-3,W.V[3*r+2]=i[2]}K=0}}var ht=()=>{let e=0;for(let t=0;t<W.NN;t++)e+=.5*W.M[t]*(W.V[3*t]**2+W.V[3*t+1]**2+W.V[3*t+2]**2);return e*W.kgPerMass*n*n*1e3},gt=!1,_t=0,vt=!0,yt=!0;function bt(){gt=!1,_t=0}var xt=!1,St=0,Ct=0,wt=0,Tt=1;function Et(e){if(!xt)return;let t=Math.min((e-St)/1e3,.1);if(St=e,!yt||!W){wt=requestAnimationFrame(Et);return}if(!gt){Ct+=t*Tt;let e=0;for(;Ct>=a&&e<s;)de(),Ct-=a,e++;e===s&&(Ct=0),Number.isFinite(W.X[0]+W.X[W.X.length-1])||ye(),_t=!G&&K>0&&ht()<.02?_t+t:0,_t>.6&&(gt=!0,Ct=0,W.V.fill(0)),ve(),vt=!0}ft(),we(t),Ge(e/1e3),wt=requestAnimationFrame(Et)}var Dt=0,Ot=null,kt=()=>Fe().then(()=>void 0);async function At(t,n={}){let r=await Fe();Ot?.();let i=++Dt;Q=r,Z=t,je=n.onLost,Me=n.onGrab,Ne=n.onFinger,Tt=1,Q.ctx=t.getContext(`webgpu`),Q.ctx.configure({device:Q.device,format:Q.format,alphaMode:`opaque`}),Q.msaa=null;let a=(n.bg||[239,234,227]).map(e=>(e/=255,e<=.04045?e/12.92:((e+.055)/1.055)**2.4));Y.set([a[0],a[1],a[2],De],Ee.bg);let o=[[`contextmenu`,et],[`pointerdown`,st],[`pointermove`,ct],[`pointerup`,lt],[`pointercancel`,lt],[`pointerleave`,ut],[`touchstart`,dt],[`touchmove`,dt]];o.forEach(([e,n])=>t.addEventListener(e,n,{passive:!1}));let s=new ResizeObserver(He);s.observe(t);let c=new IntersectionObserver(([e])=>{yt=e.isIntersecting});return c.observe(t),He(),Ot=()=>{xt=!1,Ot=null,cancelAnimationFrame(wt),o.forEach(([e,n])=>t.removeEventListener(e,n)),s.disconnect(),c.disconnect(),$.clear(),$e=null,G=null,Ke=[0,0,0],qe=null,d=.85,Q.msaa?.destroy(),Q.depth?.destroy(),Q.msaa=Q.depth=null,Q.ctx.unconfigure(),Z=null,W=null},{prepare(e){i===Dt&&Ie(pt(e))},show(t,n=!1){i===Dt&&Z&&(mt(t,n&&!e?3.2:0),xt||(xt=!0,St=performance.now(),wt=requestAnimationFrame(Et)))},slowMo(e){Tt=e?.25:1},tilt(e){Ye(e)},shake(e,t){Xe(e,t)},photo(e=1080){return Qe(e)},destroy(){i===Dt&&Ot?.()}}}export{At as mount,kt as warmUp};