import{l as e,v as t,w as n,x as r}from"./index-VQV3Q2O4.js";import{_ as i,a,c as o,d as s,f as c,g as l,h as u,i as d,l as f,m as p,n as m,o as h,p as g,r as _,s as v,t as y,u as b,v as x}from"./animals-XBe0fwha.js";function S(){return S=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},S.apply(null,arguments)}var C={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},w={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},T=n(r()),E=T.forwardRef(({scale:e=10,frames:t=1/0,opacity:n=1,width:r=1,height:a=1,blur:o=1,near:c=0,far:d=10,resolution:m=512,smooth:h=!0,color:g=`#000000`,depthWrite:_=!1,renderOrder:v,...y},E)=>{let D=T.useRef(null),O=b(e=>e.scene),k=b(e=>e.gl),A=T.useRef(null);r*=Array.isArray(e)?e[0]:e||1,a*=Array.isArray(e)?e[1]:e||1;let[j,M,N,P,F,I,L]=T.useMemo(()=>{let e=new x(m,m),t=new x(m,m);t.texture.generateMipmaps=e.texture.generateMipmaps=!1;let n=new l(r,a).rotateX(Math.PI/2),o=new p(n),c=new u;c.depthTest=c.depthWrite=!1,c.onBeforeCompile=e=>{e.uniforms={...e.uniforms,ucolor:{value:new s(g)}},e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform vec3 ucolor;
           void main() {
          `),e.fragmentShader=e.fragmentShader.replace(`vec4( vec3( 1.0 - fragCoordZ ), opacity );`,`vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );`)};let d=new i(C),f=new i(w);return f.depthTest=d.depthTest=!1,[e,n,c,o,d,f,t]},[m,r,a,e,g]),R=e=>{P.visible=!0,P.material=F,F.uniforms.tDiffuse.value=j.texture,F.uniforms.h.value=e/256,k.setRenderTarget(L),k.render(P,A.current),P.material=I,I.uniforms.tDiffuse.value=L.texture,I.uniforms.v.value=e/256,k.setRenderTarget(j),k.render(P,A.current),P.visible=!1},z=0,B,V;return f(()=>{A.current&&(t===1/0||z<t)&&(z++,B=O.background,V=O.overrideMaterial,D.current.visible=!1,O.background=null,O.overrideMaterial=N,k.setRenderTarget(j),k.render(O,A.current),R(o),h&&R(o*.4),k.setRenderTarget(null),D.current.visible=!0,O.overrideMaterial=V,O.background=B)}),T.useImperativeHandle(E,()=>D.current,[]),T.createElement(`group`,S({"rotation-x":Math.PI/2},y,{ref:D}),T.createElement(`mesh`,{renderOrder:v,geometry:M,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},T.createElement(`meshBasicMaterial`,{transparent:!0,map:j.texture,opacity:n,depthWrite:_})),T.createElement(`orthographicCamera`,{ref:A,args:[-r/2,r/2,a/2,-a/2,c,d]}))}),D=t();function O({reduced:e,mobile:t}){let n=(0,T.useRef)(),{model:r,animations:i}=a(`/live/petworld/models/dog.glb`,1.35),{actions:o,mixer:s}=h(i,n),l=(0,T.useMemo)(()=>[`Tail1`,`Tail2`,`Tail3`].map(e=>_(r.getObjectByName(e),i)),[r,i]);return(0,T.useEffect)(()=>{let t=o[m(o,`Idle`)],n=o[m(o,`Gallop_Jump`)];if(t?.reset().play(),e||!n)return;n.setLoop(c,1);let r=()=>{n.fadeOut(.3),t.reset().fadeIn(.3).play()};s.addEventListener(`finished`,r);let i=setInterval(()=>{t.fadeOut(.25),n.reset().fadeIn(.25).play()},7e3);return()=>{clearInterval(i),s.removeEventListener(`finished`,r)}},[o,s,e]),f(({clock:t})=>{if(e)return;let n=t.elapsedTime;l.forEach((e,t)=>e(0,Math.sin(n*9-t*.6)*.3,0))}),(0,D.jsx)(`group`,{ref:n,position:t?[-.62,0,.9]:[-1.35,0,.2],rotation:[0,t?.35:.55,0],scale:t?.8:1,children:(0,D.jsx)(`primitive`,{object:r})})}function k({reduced:e,mobile:t}){let n=(0,T.useRef)(),{model:r,animations:i}=a(`/live/petworld/models/cat.glb`,.95),{actions:o}=h(i,n),s=(0,T.useMemo)(()=>_(r.getObjectByName(`Head`),i),[r,i]),c=(0,T.useMemo)(()=>y(r),[r]);return(0,T.useEffect)(()=>{o[m(o,`Idle`)]?.reset().play()},[o]),f(({clock:t},r)=>{if(!n.current)return;e||c(t.elapsedTime);let i=-.5+d.x*.7;n.current.rotation.y=g.damp(n.current.rotation.y,i,4,r),e||s(-d.y*.15,0,d.x*.3)}),(0,D.jsx)(`group`,{ref:n,position:t?[.68,0,1.1]:[1.35,0,.5],rotation:[0,-.5,0],scale:t?.85:1,children:(0,D.jsx)(`primitive`,{object:r})})}function A({reduced:e}){let t=(0,T.useRef)(),{model:n}=a(`/live/petworld/models/bird.glb`,.32);return f(({clock:n})=>{if(!t.current)return;let r=e?0:n.elapsedTime*.45,i=Math.sin(r)*3.2,a=-2.2+Math.cos(r)*1.2,o=2.3+Math.sin(r*3)*.18;t.current.position.set(i,o,a),t.current.rotation.set(0,Math.atan2(Math.cos(r)*3.2,-Math.sin(r)*1.2),Math.sin(r)*-.35)}),(0,D.jsx)(`group`,{ref:t,children:(0,D.jsx)(`primitive`,{object:n})})}function j({position:e,scale:t=1,color:n=`#3FA34D`}){return(0,D.jsxs)(`group`,{position:e,scale:t,children:[(0,D.jsxs)(`mesh`,{position:[0,.45,0],castShadow:!0,children:[(0,D.jsx)(`cylinderGeometry`,{args:[.08,.12,.9,6]}),(0,D.jsx)(`meshStandardMaterial`,{color:`#8B5A3C`,flatShading:!0})]}),(0,D.jsxs)(`mesh`,{position:[0,1.25,0],castShadow:!0,children:[(0,D.jsx)(`icosahedronGeometry`,{args:[.55,0]}),(0,D.jsx)(`meshStandardMaterial`,{color:n,flatShading:!0})]}),(0,D.jsxs)(`mesh`,{position:[.25,1.6,.1],castShadow:!0,children:[(0,D.jsx)(`icosahedronGeometry`,{args:[.35,0]}),(0,D.jsx)(`meshStandardMaterial`,{color:n,flatShading:!0})]})]})}function M({mobile:e}){let t=(0,T.useMemo)(()=>{let t=[`#FF6B6B`,`#FFD43B`,`#F783AC`,`#FFFFFF`,`#B197FC`];return Array.from({length:e?14:30},(e,n)=>{let r=n/30*Math.PI*2*3.1,i=2.2+n*37%17/10;return{p:[Math.cos(r)*i,.06,Math.sin(r)*i-.6],c:t[n%t.length]}})},[e]);return(0,D.jsxs)(`group`,{children:[(0,D.jsxs)(`mesh`,{rotation:[-Math.PI/2,0,0],receiveShadow:!0,children:[(0,D.jsx)(`circleGeometry`,{args:[7,48]}),(0,D.jsx)(`meshStandardMaterial`,{color:`#7BD389`})]}),(0,D.jsxs)(`mesh`,{rotation:[-Math.PI/2,0,0],position:[0,.005,.4],receiveShadow:!0,children:[(0,D.jsx)(`circleGeometry`,{args:[2.6,40]}),(0,D.jsx)(`meshStandardMaterial`,{color:`#9BE0A4`})]}),(0,D.jsx)(j,{position:[-3.6,0,-1.8],scale:1.3}),(0,D.jsx)(j,{position:[3.8,0,-2.2],scale:1.1,color:`#52B95F`}),!e&&(0,D.jsx)(j,{position:[-2.4,0,-3.4],scale:.9,color:`#5CC46A`}),!e&&(0,D.jsx)(j,{position:[2.2,0,-3.6],scale:1.2,color:`#47A857`}),t.map((e,t)=>(0,D.jsxs)(`mesh`,{position:e.p,children:[(0,D.jsx)(`sphereGeometry`,{args:[.035,8,8]}),(0,D.jsx)(`meshStandardMaterial`,{color:e.c})]},t)),(0,D.jsxs)(`mesh`,{position:[.05,.16,1.2],castShadow:!0,children:[(0,D.jsx)(`sphereGeometry`,{args:[.16,24,24]}),(0,D.jsx)(`meshStandardMaterial`,{color:`#FF6B6B`})]}),(0,D.jsxs)(`group`,{position:[-.4,.06,1.55],rotation:[0,.6,0],children:[(0,D.jsxs)(`mesh`,{rotation:[0,0,Math.PI/2],castShadow:!0,children:[(0,D.jsx)(`cylinderGeometry`,{args:[.04,.04,.32,10]}),(0,D.jsx)(`meshStandardMaterial`,{color:`#FFF4E6`})]}),[-.17,.17].map(e=>[-.04,.04].map(t=>(0,D.jsxs)(`mesh`,{position:[e,0,t],castShadow:!0,children:[(0,D.jsx)(`sphereGeometry`,{args:[.055,12,12]}),(0,D.jsx)(`meshStandardMaterial`,{color:`#FFF4E6`})]},`${e}${t}`)))]})]})}function N({count:e=14,reduced:t}){let n=(0,T.useRef)(),r=(0,T.useMemo)(()=>Array.from({length:e},(e,t)=>({x:Math.sin(t*12.9)*.5*7,y:.4+t*7.3%10/10*1.8,z:-1.5+t*3.7%10/10*2.5,s:.6+t%5*.15})),[e]);return f(({clock:e})=>{if(t||!n.current)return;let i=e.elapsedTime;n.current.children.forEach((e,t)=>{let n=r[t];e.position.set(n.x+Math.sin(i*.4*n.s+t)*.35,n.y+Math.sin(i*.9*n.s+t*2)*.18,n.z+Math.cos(i*.3*n.s+t)*.3),e.material.opacity=.45+.55*Math.max(0,Math.sin(i*2*n.s+t*1.7))})}),(0,D.jsx)(`group`,{ref:n,children:r.map((e,t)=>(0,D.jsxs)(`mesh`,{position:[e.x,e.y,e.z],children:[(0,D.jsx)(`sphereGeometry`,{args:[.035,8,8]}),(0,D.jsx)(`meshBasicMaterial`,{color:`#F6FF9E`,transparent:!0,opacity:.8,toneMapped:!1})]},t))})}function P({reduced:t,mobile:n}){let{dark:r}=e();return(0,D.jsxs)(o,{shadows:!n&&`percentage`,dpr:n?[1,1.5]:[1,2],frameloop:t?`demand`:`always`,camera:{position:[0,1.6,n?7.2:5.6],fov:40},gl:{alpha:!0,antialias:!0},onCreated:({camera:e})=>e.lookAt(0,.8,0),children:[(0,D.jsx)(`hemisphereLight`,{args:r?[`#8EA4FF`,`#1E3A2B`,.75]:[`#FFFFFF`,`#7BD389`,1.1]}),(0,D.jsx)(`directionalLight`,{position:[4,7,5],color:r?`#C7D4FF`:`#FFFFFF`,intensity:r?1.05:1.8,castShadow:!0,"shadow-mapSize":[1024,1024],"shadow-camera-left":-5,"shadow-camera-right":5,"shadow-camera-top":5,"shadow-camera-bottom":-5}),(0,D.jsxs)(T.Suspense,{fallback:null,children:[(0,D.jsx)(M,{mobile:n}),(0,D.jsx)(O,{reduced:t,mobile:n}),(0,D.jsx)(k,{reduced:t,mobile:n}),(0,D.jsx)(A,{reduced:t}),(0,D.jsx)(E,{position:[0,.01,0],opacity:r?.5:.35,scale:8,blur:2.4,far:2}),r&&(0,D.jsx)(N,{count:n?8:14,reduced:t})]})]})}v.preload(`/live/petworld/models/dog.glb`),v.preload(`/live/petworld/models/cat.glb`),v.preload(`/live/petworld/models/bird.glb`);export{P as default};