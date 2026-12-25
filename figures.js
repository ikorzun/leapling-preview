window.BeadFigures=(()=>{const F={mist:15791336,blush:16638429,pink:16368078,rose:15957908,berry:12926057,vermilion:15422244,persimmon:16023655,scarlet:14307933,wine:10890295,light:16773038,gold:16631166,amber:14857536,ochre:12951403,mint:11919052,sprout:11523186,moss:7443568,jade:4758382,pine:20294,sky:10999012,water:7917008,blue:5931699,ocean:23437,iris:11907544,violet:6709916,indigo:4212074,night:859203},k=[{name:"Sakura",need:20,perk:{life:1},bloom:!0,draw:z},{name:"Moonrise",need:30,perk:{coins:10},draw:I},{name:"Twin leaves",need:40,perk:{x2:10},draw:S},{name:"Lantern",need:50,perk:{coins:5},draw:j},{name:"Mount Fuji",need:60,perk:{coins:25},draw:B},{name:"Twin koi",need:80,perk:{life:2},draw:C},{name:"Matcha",need:7,days:!0,perk:{gift:2},draw:P}],{cos:M,sin:h,PI:x}=Math;function m(n,e,o,s,t,a=1,i=1){for(let c=0;c<s;c++)n(e+(c-(s-1)/2)*a,o,typeof t=="function"?t(c):t,i)}function z(n){for(let o=0;o<5;o++){let i=function(c,f,u,l=1){n(t*c+a*f,t*f-a*c,u,l)};var e=i;const s=2*x*o/5+.12,t=M(s),a=h(s);for(const[c,f]of[2,3,4,5,4].entries()){const u=["berry","rose","rose","pink","pink"][c];for(let l=0;l<f;l++){const d=(l-(f-1)/2)*(c===4?1.18:.98);i(d,1.85+c*.93-.095*d*d,l===0&&c>=2?"blush":u)}}for(const c of[-1.12,1.12])i(c,6.35,c<0?"blush":"pink",.9);i(0,1.05,"gold",.9),i(.62,.85,"light",.65)}n(0,0,"amber",1.22)}function I(n){for(let e=0;e<4;e++){const o=20-e*2;for(let s=0;s<=o;s++){const t=s/o,a=1.28+4.49*t,i=h(x*t);if(e&&i<.22*e)continue;const c=4.62-e*1.04*i;n(c*M(a),1.85+c*h(a),["amber","gold","gold","light"][e],.62+.42*i)}}n(2.5,2.1,"gold",.9),n(3.35,3.35,"ochre",.54);for(const[e,o,s,t]of[[-4,-3.65,5,"blue"],[.7,-3.65,4,"gold"],[4.9,-3.65,3,"sky"],[-2.4,-4.8,3,"sky"],[1.2,-4.8,3,"amber"],[4.1,-4.8,2,"blue"],[-.4,-5.95,4,"water"]])m(n,e,o,s,t,.98,.85)}function S(n){function e(o,s,t,a,i,c,f){const u=Math.hypot(t,a),l=-a/u,d=t/u;for(let p=0;p<c.length;p++){const r=c[p],g=Math.min(1,(r-1)/u);for(let y=0;y<r;y++){const w=y/(r-1),v=.5+(w-.5)*g,b=(p-2)*.92+i*h(x*v);n(o+t*v+l*b,s+a*v+d*b,f[p],.79+.26*h(x*w))}}}for(let o=0;o<6;o++)n(-1.35+.19*o+.045*o*o,-5.75+.88*o,"pine",.84);e(.67,-.8,4.87,7.63,1.28,[5,8,11,8,5],["pine","jade","mint","moss","sprout"]),e(-.36,-2.36,-6.65,3.8,-1.14,[4,7,10,7,4],["jade","moss","sprout","jade","pine"]),n(-4,3.8,"water",.87),n(-3,4.98,"sky",.55)}function j(n){for(const e of[6.8,6])n(0,e,"indigo",.65);for(const e of[1,-1])m(n,0,.7+e*4.64,5,"indigo",.94,.97);for(let e=-4;e<=4;e++){const o=[10,10,9,8,6][Math.abs(e)];for(let s=0;s<o;s++){const t=s-(o-1)/2,a=Math.abs(t)/(o/2),i=a>.8?"wine":a>.6?"scarlet":a>.36?"persimmon":e%2?"gold":"light";n(t,.7+e*.98+.014*t*t,i,e%2?.9:1)}}m(n,0,-4.8,3,"gold",.8,.85);for(let e=0;e<3;e++)m(n,.14*e,-5.62-.75*e,e+1,e===2?"scarlet":"vermilion",.72,.75)}function B(n){for(let e=-2;e<=2;e++)m(n,3.9,3.65+e*.87,[3,5,5,5,3][e+2],e<0?"scarlet":"persimmon",.88,.9);for(let e=0;e<8;e++){const o=[3,4,5,7,9,11,13,16][e];for(let s=0;s<o;s++){const t=s-(o-1)/2;let a=t<-1?"blue":t<1?"violet":"indigo";e<=1||e===2&&s!==1||e===3&&(s===1||s===4)?a="mist":(e===3||s===0)&&(a="sky"),n(t*.94-.85+e*.12,2.3-e*.9+Math.abs(t)*.04,a)}}m(n,-4.95,3.3,4,"iris",1,.75),m(n,-5.75,2.35,2,"sky",.92,.68),m(n,-1.65,-5.15,8,"blue",1,.78),m(n,4.6,-5.15,3,"sky",1,.78)}function C(n){for(const o of[-1,1]){let i=function(f,u,l,d=1){n(o*(4.6+u)*M(f),o*(4.6+u)*h(f),l,d)};var e=i;const s=o===1?"persimmon":"blue",t=o===1?"scarlet":"indigo",a=o===1?"gold":"water";[2,4,4,5,4,4,3,3,2,2,1].forEach((f,u)=>{for(let l=0;l<f;l++){const d=(l-(f-1)/2)*.94,p=1.13-.187*u,r=u===1&&(l===0||l===3)?"night":u===3||u===4&&l<2||u===7?"mist":l===0?t:s;i(p,d,r,Math.min(1.09,.98+d*.1))}});for(const f of[-1,1])i(.31,f*2.35,a,.9),i(.16,f*2.71,a,.76),i(-.94,f*.41,s,.94),i(-1.1,f*.9,s,.98),i(-1.27,f*1.29,a,.94),i(-1.39,f*1.94,a,.78),i(-1.32,f*.61,a,.68)}}function P(n){m(n,0,-5,6,"indigo"),[8,10,11,12,13,14].forEach((e,o)=>{for(let s=0;s<e;s++){const t=s-(e-1)/2;let a=o===0?"blue":o===1?"ocean":o===2?"sky":"mist";o===3&&s%4<2&&(a="blue"),o===4&&(s===3||s===7||s===11)&&(a="blue"),n(t,-4.05+o*.89+.016*t*t,a)}}),m(n,0,1.38,12,"moss",.97,.94),m(n,0,2.18,10,e=>e<4?"sprout":"jade",.92,.9);for(let e=-1;e<=1;e++)for(let o=0;o<(e?4:5);o++)n(2.4*e+.38*h(1.6*o),3.36+o*.88,"iris",.81-.065*o,!0)}function A(n){const e=[];n.draw((t,a,i,c=1,f=!1)=>e.push({x:t,y:a,key:i,color:F[i],r:c,steam:f})),e.sort((t,a)=>t.steam-a.steam||t.y-a.y||t.x-a.x);const o=e.filter(t=>!t.steam).length;e.forEach((t,a)=>{t.band=t.steam?6:Math.floor(a*(n.days?6:n.need)/o)});const s=2*Math.max(...e.map(t=>Math.max(Math.abs(t.x),Math.abs(t.y))+.6*t.r));return{beads:e,size:s}}function G(n,e){if(e==null)return 0;if(!n.days)return n.need;const o=e.indexOf("-");return o<0?n.need:o}const _=`
 attribute vec4 bead; // center.xy, band, steam
 attribute vec4 tint; // bead color and radius scale
 uniform vec2 origin;
 uniform float time,age,unit,progress,only,assembly,bloom,still;
 varying vec2 local;
 varying vec3 pigment;
 void main(){
  vec2 p=bead.xy*unit;
  float owned=1.-step(progress,bead.z);
  float seed=fract(bead.z*.618+bead.x*.37+bead.y*.71);
  float delay=only<0. ? .04+.52*(.45+p.y*.55)+.08*seed : .04+.19*seed;
  float add=only<0.?1.:1.-step(.5,abs(bead.z-only));
  float k=1.-assembly*add*(1.-smoothstep(delay,delay+.29,time));
  float d=distance(p,origin);
  float t=age-.43*d;
  float wave=(1.-smoothstep(.0,.17,abs(t-.15)))-.26*(1.-smoothstep(.0,.14,abs(t-.34)));
  wave*=1.-still;
  float pulse=bloom*owned*(1.-still)*(.5-.5*cos(time*1.44));
  float steam=bead.w*owned*(1.-still);
  p.x+=steam*unit*.32*sin(2.6*time-1.6*bead.y);
  p.y+=steam*unit*.16*sin(2.1*time-.65*bead.y);
  p*=1.+.037*pulse;
  p.y+=unit*(.31*wave-.52*(1.-k));
  float radius=unit*.529*tint.w*k*(1.+.20*wave+.045*pulse);
  local=position.xy;
  vec3 porcelain=mix(vec3(.82,.835,.89),tint.rgb,.42);
  vec3 base=mix(porcelain,tint.rgb,owned);
  base*=1.025-.085*dot(p,p)+.055*p.y-.022*p.x;
  pigment=mix(base,vec3(1.,.98,.91),.36*max(wave,0.)+.36*(1.-k));
  gl_Position=vec4(p+local*radius,0.,1.);
 }`,q=`
 varying vec2 local;
 varying vec3 pigment;
 uniform float edge;
 void main(){
  float r=dot(local,local);
  if(r>=1.)discard;
  vec3 normal=vec3(local,sqrt(1.-r));
  float key=clamp(dot(normal,vec3(-.40,.53,.74)),0.,1.);
  vec3 color=pigment*mix(vec3(.79,.77,.86),vec3(1.075,1.055,1.03),key);
  vec2 h=local-vec2(-.30,.40);
  float glow=1.-smoothstep(.0,.34,dot(h,h));
  color=mix(color,vec3(1.,.985,.96),.17*glow+.08*glow*glow*glow+.08*r*r);
  gl_FragColor=vec4(color,1.-smoothstep(1.-edge,1.,r));
 }`;function L(n,e){const o=new n.Scene,s=new n.Camera,t={origin:{value:new n.Vector2}};for(const l of["time","age","unit","progress","only","assembly","bloom","still","edge"])t[l]={value:0};const a=new n.ShaderMaterial({uniforms:t,vertexShader:_,fragmentShader:q,transparent:!0,depthTest:!1,depthWrite:!1}),i=new Map;function c(l){if(i.has(l))return i.get(l);const{size:d,beads:p}=A(k[l]),r=new n.InstancedBufferGeometry;r.setAttribute("position",new n.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);const g=[],y=[];for(const b of p)g.push(b.x,b.y,b.band,+b.steam),y.push(...new n.Color(b.color).toArray(),b.r);r.setAttribute("bead",new n.InstancedBufferAttribute(new Float32Array(g),4)),r.setAttribute("tint",new n.InstancedBufferAttribute(new Float32Array(y),4)),r.instanceCount=p.length;const w=new n.Mesh(r,a);w.frustumCulled=!1;const v={mesh:w,unit:1.67/d};return i.set(l,v),v}function f(l){const d=c(l);o.children[0]!==d.mesh&&(o.clear(),o.add(d.mesh)),t.unit.value=d.unit,t.bloom.value=+!!k[l].bloom}function u(l,d,p,r){f(l);const g=Math.min(320,Math.ceil(p));e.domElement.width!==Math.floor(g*e.getPixelRatio())&&e.setSize(g,g,!1),t.edge.value=Math.min(.68,5.2/(e.domElement.width*t.unit.value)),t.progress.value=d,t.time.value=r?r.t:0,t.age.value=r?r.age:-1,t.origin.value.set(r?r.x:0,r?r.y:0),t.assembly.value=r&&r.assemble?1:0,t.only.value=r&&r.only!=null?r.only:-1,t.still.value=r?0:1,e.render(o,s)}return{draw:u,warm(){f(0),e.compile(o,s)}}}return{FIG:k,pattern:A,progress:G,create:L}})();