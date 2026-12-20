(function(){function i(e,n){const o={uBg:{value:new e.Color},uSunset:{value:0},uLavender:{value:new e.Color(11907544)},uPeach:{value:new e.Color(16635069)}},u=new e.ShaderMaterial({uniforms:o,depthWrite:!1,depthTest:!1,vertexShader:`varying float vHeight;
   void main(){
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    vHeight=.5+.5*gl_Position.y/gl_Position.w;
   }`,fragmentShader:`varying float vHeight;
   uniform vec3 uBg,uLavender,uPeach;
   uniform float uSunset;
   void main(){
    float h=clamp(vHeight,0.,1.);
    vec3 top=mix(uBg,uLavender,.78*uSunset);
    vec3 bottom=mix(uBg,uPeach,.96*uSunset);
    vec3 col=mix(bottom,uBg,smoothstep(0.,.43,h));
    col=mix(col,top,smoothstep(.43,1.,h));
    float light=mix(.2*(1.-h),.10+.12*h,uSunset);
    gl_FragColor=vec4(mix(col,vec3(1.),light),1.);
   }`}),t=new e.Mesh(new e.PlaneGeometry(140,140),u);return t.rotation.x=-Math.PI/2,t.renderOrder=-10,t.frustumCulled=!1,n.add(t),{plane:t,update(a,l,r){t.position.set(a.x,-.01,a.z),o.uBg.value.copy(l),o.uSunset.value=r}}}window.Floor={create:i}})();