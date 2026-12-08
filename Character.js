function scytherGeometryV4(face,t=0,pose='idle'){
const P=Math.PI,T=2*P,sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{let n=Math.hypot(...a)||1;return a.map(v=>v/n)};
const G='#83b648',D='#487831',L='#a4c65e',C='#e4d8aa',B='#f0efdc';
let h=Math.sin(t*2.2)*1.5+(pose==='flight'?25+Math.sin(t*5)*4:0);
const f=(v,col,flat=false,alpha=1)=>face(v.map(([x,y,z])=>[x,y+h,z]),col,flat,alpha);
function shell(rings,col,N=10,offset=0){let r=rings.map(([x,y,z,rx,rz])=>Array.from({length:N},(_,i)=>{let a=i*T/N+offset;return[x+rx*Math.cos(a),y,z+rz*Math.sin(a)]}));for(let j=0;j<r.length-1;j++)for(let i=0;i<N;i++){let k=(i+1)%N;f([r[j][i],r[j][k],r[j+1][k],r[j+1][i]],col)}f(r[0].slice().reverse(),col);f(r.at(-1),col)}
function armor(x,y,z,rx,ry,rz,col,N=10){shell([[x,y-ry,z,rx*.35,rz*.35],[x,y-ry*.6,z,rx*.85,rz*.85],[x,y+ry*.25,z,rx,rz],[x,y+ry*.78,z,rx*.7,rz*.7],[x,y+ry,z,rx*.25,rz*.25]],col,N)}
function limb(a,b,r1,r2,col,N=8){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.95?[1,0,0]:[0,1,0])),w=cross(d,u);let rings=[0,.2,.7,1].map(q=>Array.from({length:N},(_,i)=>{let r=(r1*(1-q)+r2*q)*(q===0||q===1?.8:1);return a.map((v,k)=>v+(b[k]-v)*q+r*(u[k]*Math.cos(i*T/N)+w[k]*Math.sin(i*T/N)))}));for(let j=0;j<3;j++)for(let i=0;i<N;i++)f([rings[j][i],rings[j][(i+1)%N],rings[j+1][(i+1)%N],rings[j+1][i]],col);f(rings[0],col);f(rings[3],col)}
function plate(p,r,col,flat=false){for(let i=0;i<p.length;i++)f([p[i],p[(i+1)%p.length],r],col,flat)}
shell([[0,55,-37,8,10],[0,64,-37,23,29],[0,83,-28,30,32],[0,103,-16,27,25],[0,119,-4,14,15]],G,12);
for(let j=0;j<3;j++){let y=72+j*15,z=-5+j*6,w=24-j*3;plate([[-w,y-6,z],[w,y-6,z],[w+1,y+5,z-1],[-w-1,y+5,z-1]],[0,y,z+11],C)}
shell([[0,111,1,15,15],[0,124,4,24,22],[0,143,2,31,24],[0,153,0,20,17]],G,10);
plate([[-17,119,21],[17,119,21],[24,139,18],[0,147,24],[-24,139,18]],[0,134,30],C);
limb([0,148,3],[0,165,18],13,14,D,8);
shell([[0,160,29,16,23],[0,171,26,29,34],[0,186,14,31,28],[0,199,6,23,20],[0,205,2,12,11]],G,12);
plate([[-24,175,39],[-17,160,49],[-10,160,70],[10,160,70],[17,160,49],[24,175,39],[0,181,51]],[0,174,65],G);
plate([[-19,161,47],[-10,157,69],[10,157,69],[19,161,47]],[0,154,53],L);
for(let s of [-1,1]){plate([[s*8,185,49],[s*28,190,29],[s*31,177,31],[s*14,174,48]],[s*22,181,43],'#fff2ce',true);plate([[s*18,183,46],[s*23,184,42],[s*23,176,43],[s*18,176,48]],[s*21,180,48],'#25301d',true);plate([[s*7,187,50],[s*29,195,28],[s*33,187,26],[s*14,182,49]],[s*21,192,42],D);f([[s*9,166,70],[s*14,166,68],[s*12,169,69]],D,true)}
for(let s of [-1,0,1]){let x=s*17,y=s?196:203,z=s?1:7;plate([[x-9,y,z+11],[x+9,y,z+11],[x+8,y,z-10],[x+s*7,y+32,z-20],[x-8,y,z-10]],[x,y+12,z],G)}
for(let s of [-1,1]){let hip=[s*22,84,-15],knee=[s*42,51,14],ankle=[s*37,16,-7];armor(...hip,18,22,20,G);limb(hip,knee,20,15,G);armor(...knee,17,17,17,G);limb(knee,ankle,12,8,D);shell([[s*37,3,9,17,24],[s*37,10,11,20,26],[s*37,22,1,12,15]],G,8);for(let j=-1;j<=1;j++){let x=s*37+j*11;plate([[x-5,12,24],[x+5,12,24],[x+4,5,31],[x,3,47],[x-4,5,31]],[x,13,34],B)}let lift=pose==='combat'?17:0;let sh=[s*29,142,0],el=[s*58,112+lift,18],wr=[s*67,125+lift,31];armor(...sh,17,19,17,G);limb(sh,el,11,8,G);armor(...el,10,11,10,D,8);limb(el,wr,9,14,G);armor(...wr,14,15,15,G);let rings=[];for(let i=0;i<=10;i++){let q=i/10,x=s*(67+34*Math.sin(q*P*.9)-13*q*q),y=125+lift+105*q,z=31+68*q*q;let w=20*Math.pow(1-q,.75)+.08,k=5*Math.pow(1-q,.8)+.08;rings.push([[x-s*w,y,z],[x,y,z+k],[x+s*w*.65,y,z],[x,y,z-k]])}for(let i=0;i<10;i++)for(let j=0;j<4;j++){let k=(j+1)%4;f([rings[i][j],rings[i][k],rings[i+1][k],rings[i+1][j]],j===0||j===1?B:'#bfc9b6')}}
for(let s of [-1,1])for(let k=0;k<2;k++){let a=.45+(pose==='flight'?Math.sin(t*50+k*.8)*.9:Math.sin(t*2+k)*.035);let root=[s*14,143-k*23,-23],len=k?94:132;let W=(u,v,w)=>[root[0]+s*(u*Math.cos(a)+w*Math.sin(a)),root[1]+v,root[2]-u*Math.sin(a)-w*Math.cos(a)];let p=[W(0,0,0),W(len*.3,27,10),W(len*.7,41,25),W(len,35,32),W(len*.83,12,27),W(len*.43,-10,15)],m=W(len*.48,15,17);for(let j=0;j<p.length;j++)f([p[j],p[(j+1)%p.length],m],j%2?'#c4d9c3':'#e7efdd',true,.89);for(let j=1;j<p.length;j++)limb(m,p[j],.6,.3,'#9bb49b',4)}
}
