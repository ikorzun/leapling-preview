(function(){function u(e,s){const n=new e.TextureLoader().load("art/valley.webp",()=>{a.loaded.value=1,window.dispatchEvent(new Event("resize"))});n.minFilter=e.LinearFilter,n.generateMipmaps=!1;const a={plate:{value:n},loaded:{value:0},uBg:{value:new e.Color},uSunset:{value:0},crop:{value:new e.Vector2(1,1)}},v=new e.ShaderMaterial({uniforms:a,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 v;
 void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);v=.5+.5*gl_Position.xy/gl_Position.w;}`,fragmentShader:`varying vec2 v;
 uniform vec2 crop;
 uniform float uSunset,loaded;
 uniform sampler2D plate;
 uniform vec3 uBg;
 void main(){
   vec2 st=(v-vec2(.5,.27))*crop+vec2(.5,.27);
   vec3 c=mix(uBg,texture2D(plate,st).rgb,loaded);
   float lum=dot(c,vec3(.27,.58,.15));
   vec3 dusk=mix(vec3(.32,.33,.52),vec3(1.,.80,.60),smoothstep(.20,.94,lum));
   dusk=mix(dusk,vec3(.98,.55,.44),.46*exp(-pow(abs(v.y-.38)*3.2,2.)));
   c=mix(c,dusk,uSunset*.78);
   c=mix(c,uBg,.045+.13*smoothstep(.86,1.,v.y));
   gl_FragColor=vec4(c,1.);
 }`}),t=new e.Mesh(new e.PlaneGeometry(140,140),v);return t.rotation.x=-Math.PI/2,t.renderOrder=-10,t.frustumCulled=!1,s.add(t),t.onBeforeRender=(r,i,o)=>{const l=(o.right-o.left)/(o.top-o.bottom)*1750/899;a.crop.value.set(Math.min(1,l),Math.min(1,1/l))},{plane:t,update(r,i,o){t.position.set(r.x,-.01,r.z),a.uBg.value.copy(i),a.uSunset.value=o}}}window.Floor={create:u}})();