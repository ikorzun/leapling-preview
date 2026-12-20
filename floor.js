(function(){const M=Math.PI*2,w=4;function P(a,l){const d=new Uint8Array(l*l*4);let h=20261218;const i=()=>(h=h*16807%2147483647)/2147483647;for(let f=0;f<2;f++){const v=[],z=f?9:5,p=f?30:20;for(let c=0;c<p;c++){let s,o;do s=Math.round((i()*2-1)*z),o=Math.round((i()*2-1)*z);while(!s&&!o);v.push([s,o,i()*M,1/Math.hypot(s,o)])}const m=new Float32Array(l*l);let g=1e9,k=-1e9;for(let c=0;c<l;c++)for(let s=0;s<l;s++){let o=0;for(const e of v)o+=e[3]*Math.sin(M*(e[0]*s+e[1]*c)/l+e[2]);m[c*l+s]=o,o<g&&(g=o),o>k&&(k=o)}for(let c=0;c<l*l;c++)d[c*4+f]=Math.round((m[c]-g)/(k-g)*255)}for(let f=0;f<l*l;f++)d[f*4+3]=255;const u=new a.DataTexture(d,l,l,a.RGBAFormat);return u.wrapS=u.wrapT=a.RepeatWrapping,u.magFilter=a.LinearFilter,u.minFilter=a.LinearMipmapLinearFilter,u.generateMipmaps=!0,u.needsUpdate=!0,u}function S(a,l){const d=[],h=[];for(let i=0;i<w;i++)d.push(new a.Vector4),h.push(new a.Vector4);return new a.ShaderMaterial({uniforms:{uN:{value:l},uBg:{value:new a.Color},uT:{value:0},uNight:{value:0},uC:{value:new a.Vector2},uSh:{value:-99},uAmp:{value:1},uS:{value:d},uP:{value:h},uGlow:{value:new a.Color(16777215)},uBand:{value:new a.Color(16777215)},uCore:{value:new a.Color(16777215)},uFlash:{value:0}},vertexShader:"varying vec2 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D uN;uniform vec3 uBg,uGlow,uBand,uCore;uniform float uT,uSh,uAmp,uFlash,uNight;uniform vec2 uC;
  uniform vec4 uS[${w}];uniform vec4 uP[${w}];varying vec2 vW;
  
  vec3 pal(float x){float c=cos(6.2831853*x),sn=sin(6.2831853*x);return .5+.5*vec3(.8*c,-.45*c,.25*sn+.2);}
  float arc(float d,float w){return w/(abs(d)+w*.3);}                    
  
  float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float zz(float x,float row){float i=floor(x);return mix(h12(vec2(i,row)),h12(vec2(i+1.,row)),fract(x))-.5;}
  float zig(float x,float row){return zz(x,row)+zz(x*2.13+17.,row+31.)*.5+zz(x*4.37+41.,row+57.)*.25;}   
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(h12(i),h12(i+vec2(1.,0.)),f.x),mix(h12(i+vec2(0.,1.)),h12(i+vec2(1.,1.)),f.x),f.y)-.5;}
  float ss(float a,float b,float x){return smoothstep(a,b,x);}            
  void main(){
   float a=texture2D(uN,vW*.04+vec2(uT*.006,uT*.004)).r;
   float b=texture2D(uN,vW*.10+vec2(-uT*.008,uT*.007)+a*.3).g;
   vec2 r=vW-uC;
   float s=dot(r,vec2(-.7071,.7071));
   float f=a*.8+b*.35,L=smoothstep(.5,.92,f);
   vec3 col=uBg+(pal(f*1.1+s*.02)-.5)*(.015*uAmp);
   col+=L*uAmp*(vec3(.045)+(pal(f*2.4+s*.045+uT*.015)-.5)*.05);
   float q=dot(r,vec2(.8,.6))-uSh,sh=exp(-q*q*.09);
   col+=sh*uAmp*(vec3(.035)+(pal(q*.12+.15)-.5)*.045);
   
   if(uNight>.01){vec2 g=vW/1.3,id=floor(g),fp=fract(g)-.5;float hs=h12(id*1.7+3.1);
    if(hs>.55){vec2 o=vec2(h12(id+11.3),h12(id+27.9))-.5;float d=length(fp-o*.7)*1.3,rs=.03+.035*h12(id+5.7);
     float tw=.6+.4*sin(uT*(1.2+hs*2.2)+hs*40.);
     col+=uNight*tw*((1.-ss(0.,rs,d))*.85+exp(-d*d*90.)*.22)*vec3(1.,.97,.9);}}
   
   float glow=0.,core=0.,aura=0.;
   for(int i=0;i<${w};i++){vec4 S=uS[i],P=uP[i];
    if(S.w>.5){
     vec2 p=vW-S.xy+vec2(1e-4,0.);float t=S.z;
     if(S.w<1.5){                                                        
      float rr=length(p),an=atan(p.y,p.x),R=min(10.,.5+10.*t-2.4*t*t),fade=pow(max(0.,1.-t/1.5),1.1);
      float m=(1.-ss(R-1.4,R,rr))*fade;
      if(m>.002){
       float fl=.62+.38*step(.5,h12(vec2(floor(t*26.),P.z)));           
       for(int k=0;k<3;k++){float kf=float(k),fr=.2*pow(2.,kf),am=.62/pow(1.55,kf),w=.075/pow(1.45,kf);
        float ph=an*P.x/6.2831853+P.y+kf*.29,id=floor(ph+.5);
        float jit=zig(rr*fr*11.+P.z*5.+t*3.,id*7.+kf*23.+P.z)*1.2;
        float d=(fract(ph+.5)-.5)*6.2831853/P.x*rr+jit*am*min(1.,rr*.6);
        float e=1.-ss(R-1.4-kf*.9,R-.1,rr);                              
        glow+=arc(d,w)*e*m*fl*(1.-kf*.15);core+=arc(d,w*.3)*m*fl*(1.-kf*.45)*e;if(k==0)aura+=exp(-d*d*12.)*m*fl*e;}
       float dr=rr-R+zig(an*R*1.6+P.z*3.,P.z+7.)*.55;                    
       glow+=arc(dr,.05)*.55*fade*ss(.3,1.2,R)*ss(.05,.25,vn(vec2(an*2.2+P.z,t*2.)));}
      core+=exp(-rr*rr*3.)*fade*fade*3.;aura+=exp(-rr*rr*.6)*fade*.8;}  
     else{                                                               
      vec2 dir=P.xy,pe=vec2(-dir.y,dir.x);float u=dot(p,dir),v=dot(p,pe),head=P.w*min(1.,t/.62),age=max(0.,t-.62);
      float m=(1.-ss(head-.35,head+.15,u))*ss(0.,1.5,u)*(1.-ss(P.w-3.,P.w,u))
        *(.45+.55*exp(-max(0.,head-u)*.22))*pow(max(0.,1.-age/.5),1.5); 
      if(m>.002){
       float fl=.62+.38*step(.35,h12(vec2(floor(t*22.),P.z)));
       for(int k=0;k<3;k++){float kf=float(k),am=.32+kf*.22,w=.07/pow(1.45,kf);
        float d=v+zig(u*2.4+P.z*7.,P.z+kf*11.)*am+zig(u*.35+P.z,P.z+5.)*2.;   
        glow+=arc(d,w)*m*fl*(1.-kf*.18);core+=arc(d,w*.3)*m*fl*(1.-kf*.45);if(k==0)aura+=exp(-d*d*12.)*m*fl;}}}}}
   
   
   float A=clamp(aura*.22,0.,.16),G=clamp(glow*.3-.05,0.,.45),C=clamp(core*.22-.3,0.,.6);
   col=mix(col,uGlow,A);
   col=mix(col,uBand,G);
   col=mix(col,uCore,C);
   col=mix(col,vec3(1.),uFlash);                                         
   gl_FragColor=vec4(col,1.);}`,depthWrite:!1,depthTest:!1})}function y(a,l){const d=P(a,128),h=S(a,d),i=h.uniforms,u=new a.Mesh(new a.PlaneGeometry(140,140),h);u.rotation.x=-Math.PI/2,u.position.y=-.01,u.renderOrder=-10,u.frustumCulled=!1,l.add(u);const f=[],v=[];let z=0,p=4,m=7;function g(e,n){o.reduced||(c({x:e,z:n,kind:1,life:1.5,K:5+(Math.random()*3|0),ph:Math.random(),seed:Math.random()*50,len:0}),v.push({t:0,a:.12},{t:-.11,a:.07}))}function k(e={}){if(o.reduced)return;const n=e.angle!=null?e.angle:[.25,.6,1.05,2.1,2.55,3.4,3.9,5.5,6][Math.random()*9|0],x=Math.cos(n),t=Math.sin(n);c({x:o.look.x-x*15+(Math.random()-.5)*5*t,z:o.look.z-t*15-(Math.random()-.5)*5*x,kind:2,life:1.12,K:x,ph:t,seed:Math.random()*50,len:30})}function c(e){e.t=0,f.push(e),f.length>w&&f.shift()}function s(e,n){o.reduced=!!n.reduced,o.look=n.look,n.reduced||(z+=e),i.uT.value=z,i.uC.value.set(n.look.x,n.look.z),i.uBg.value.copy(n.bg),i.uNight.value=n.night||0,u.position.set(n.look.x,-.01,n.look.z),n.reduced?i.uSh.value=-99:(p-=e,p<=0&&(p=9+Math.random()*3),i.uSh.value=p<3.2?-16+32*(1-p/3.2):-99),!n.reduced&&n.ambient!==!1&&(m-=e,m<=0&&(m=10+Math.random()*8,k()));for(let t=f.length-1;t>=0;t--){const r=f[t];r.t+=e,r.t>=r.life&&f.splice(t,1)}for(let t=0;t<w;t++){const r=f[t];r?(i.uS.value[t].set(r.x,r.z,r.t,r.kind),i.uP.value[t].set(r.K,r.ph,r.seed,r.len)):i.uS.value[t].set(0,0,0,0)}let x=0;for(let t=v.length-1;t>=0;t--){const r=v[t];r.t+=e,r.t>=0&&(x=Math.max(x,r.a*Math.exp(-r.t/.06))),r.t>.5&&v.splice(t,1)}i.uFlash.value=x}const o={update:s,strike:g,bolt:k,boltIn(e){m=e},reduced:!1,look:{x:0,z:0},get active(){return f.length},plane:u};return o}window.Floor={create:y}})();