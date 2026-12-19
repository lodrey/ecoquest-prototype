import{$ as e,B as t,C as n,F as r,K as i,N as a,O as o,Q as s,R as c,U as l,W as u,Y as d,Z as f,_ as p,b as m,c as h,ct as g,d as ee,dt as te,f as ne,it as _,j as re,k as ie,l as v,lt as y,m as ae,n as b,nt as x,q as S,rt as C,t as w,tt as T,u as E,ut as D,v as O,w as k,y as A}from"./c-ui.js";import{t as j}from"./c-sky.js";import{t as M}from"./c-people.js";import{t as oe}from"./c-sora.js";var N=class{constructor(e,t,{x:n=0,z:r=0,yaw:i=0,pitch:a=0,eye:o=1.3,speed:s=1.9,areas:c=[],blocks:l=[],onTap:u}={}){Object.assign(this,{cam:e,dom:t,x:n,z:r,yaw:i,pitch:a,eye:o,speed:s,areas:c,blocks:l,onTap:u}),this.keys=new Set,this.mv=[0,0],this.vel=[0,0],this.goal=null,this.on=!0,this.ptr=new Map,this.ac=new AbortController;let d={signal:this.ac.signal};addEventListener(`keydown`,e=>{this.keys.add(e.code),/Arrow|Space/.test(e.code)&&e.preventDefault(),this.goal=null},d),addEventListener(`keyup`,e=>this.keys.delete(e.code),d),addEventListener(`blur`,()=>this.keys.clear(),d),this.stick=b(`div`,`stick`,`<i></i>`),document.body.append(this.stick),ee||(this.stick.style.display=`none`),t.addEventListener(`pointerdown`,e=>{t.setPointerCapture(e.pointerId);let[n,r]=v(e),i=e.pointerType!==`mouse`&&n<k.w*.38&&r>k.h*.35;this.ptr.set(e.pointerId,{left:i,x0:n,y0:r,x:n,y:r,t:e.timeStamp,moved:0}),i&&(this.stick.style.left=n+`px`,this.stick.style.top=r+`px`,this.stick.classList.add(`on`),this.goal=null)},d),t.addEventListener(`pointermove`,e=>{let t=this.ptr.get(e.pointerId);if(!t)return;let[n,r]=v(e),i=n-t.x,a=r-t.y;if(t.x=n,t.y=r,t.moved+=Math.abs(i)+Math.abs(a),t.left){let e=t.x-t.x0,n=t.y-t.y0,r=Math.hypot(e,n)||1,i=Math.min(1,r/46);this.mv=[e/r*i,n/r*i],this.stick.firstChild.style.transform=`translate(${e/r*i*46}px,${n/r*i*46}px)`}else{let e=2.1/k.h;this.yaw+=i*e,this.pitch=E(this.pitch-a*e,-.75,.9)}},d);let f=e=>{let t=this.ptr.get(e.pointerId);t&&(this.ptr.delete(e.pointerId),t.left&&(this.mv=[0,0],this.stick.classList.remove(`on`),this.stick.firstChild.style.transform=``),t.moved<9&&e.timeStamp-t.t<350&&this.onTap?.(...v(e)))};t.addEventListener(`pointerup`,f,d),t.addEventListener(`pointercancel`,f,d),this.apply()}free(e,t){let n=.34;return this.areas.some(([r,i,a,o])=>e>r+n&&e<i-n&&t>a+n&&t<o-n)?!this.blocks.some(r=>r.length===3?Math.hypot(e-r[0],t-r[1])<r[2]+n:e>r[0]-n&&e<r[1]+n&&t>r[2]-n&&t<r[3]+n):!1}ground(e,t){let n=new y(e/k.w*2-1,1-t/k.h*2,.5).unproject(this.cam).sub(this.cam.position).normalize();if(n.y>-.03)return null;let r=-this.cam.position.y/n.y;return[this.cam.position.x+n.x*r,this.cam.position.z+n.z*r]}turnTo(e,t,n){let r=(Math.atan2(e-this.x,-(t-this.z))-this.yaw)%(Math.PI*2);r>Math.PI&&(r-=Math.PI*2),r<-Math.PI&&(r+=Math.PI*2),this.yaw+=r*n}update(e){let t=this.keys,n=(t.has(`KeyW`)||t.has(`ArrowUp`)?1:0)-(t.has(`KeyS`)||t.has(`ArrowDown`)?1:0),r=+!!t.has(`KeyD`)-!!t.has(`KeyA`),i=(t.has(`ArrowRight`)||t.has(`KeyE`)?1:0)-(t.has(`ArrowLeft`)||t.has(`KeyQ`)?1:0);this.yaw+=i*1.7*e;let a=r+this.mv[0],o=-n+this.mv[1],s=Math.hypot(a,o);s>1&&(a/=s,o/=s);let c=Math.cos(this.yaw),l=Math.sin(this.yaw),u=a*c-o*l,d=a*l+o*c;if(this.goal&&s<.05){let e=this.goal[0]-this.x,t=this.goal[1]-this.z,n=Math.hypot(e,t);n<.15?this.goal=null:(u=e/n,d=t/n)}this.on||(u=d=0);let f=1-Math.exp(-e*9);this.vel[0]+=(u*this.speed-this.vel[0])*f,this.vel[1]+=(d*this.speed-this.vel[1])*f;let p=this.x+this.vel[0]*e,m=this.z+this.vel[1]*e,h=this.x,g=this.z;this.free(p,m)?(this.x=p,this.z=m):this.free(p,this.z)?this.x=p:this.free(this.x,m)?this.z=m:this.goal=null,this.moving=Math.hypot(this.x-h,this.z-g)/Math.max(e,1e-4),this.apply()}apply(){this.cam.position.set(this.x,this.eye,this.z),this.cam.rotation.set(this.pitch,-this.yaw,0,`YXZ`),this.cam.updateMatrixWorld()}dispose(){this.ac.abort(),this.stick.remove()}},P=class extends S{constructor(e,n={}){super(e),this.isWater=!0;let r=this,c=n.textureWidth===void 0?512:n.textureWidth,l=n.textureHeight===void 0?512:n.textureHeight,u=n.clipBias===void 0?0:n.clipBias,d=n.alpha===void 0?1:n.alpha,p=n.time===void 0?0:n.time,m=n.waterNormals===void 0?null:n.waterNormals,h=n.sunDirection===void 0?new y(.70707,.70707,0):n.sunDirection,ee=new a(n.sunColor===void 0?0xffffff:n.sunColor),ne=new a(n.waterColor===void 0?8355711:n.waterColor),re=n.eye===void 0?new y(0,0,0):n.eye,ie=n.distortionScale===void 0?20:n.distortionScale,v=n.side===void 0?0:n.side,ae=n.fog!==void 0&&n.fog,b=new s,x=new y,S=new y,C=new y,w=new i,T=new y(0,0,-1),E=new D,O=new y,k=new y,A=new D,j=new i,M=new f,oe=new te(c,l,{type:t}),N={name:`MirrorShader`,uniforms:g.merge([o.fog,o.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new i},sunColor:{value:new a(8355711)},sunDirection:{value:new y(.70707,.70707,0)},eye:{value:new y},waterColor:{value:new a(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.02;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), reflectionSample + specularLight, reflectance );
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},P=new _({name:N.name,uniforms:g.clone(N.uniforms),vertexShader:N.vertexShader,fragmentShader:N.fragmentShader,lights:!0,side:v,fog:ae});P.uniforms.mirrorSampler.value=oe.texture,P.uniforms.textureMatrix.value=j,P.uniforms.alpha.value=d,P.uniforms.time.value=p,P.uniforms.normalSampler.value=m,P.uniforms.sunColor.value=ee,P.uniforms.waterColor.value=ne,P.uniforms.sunDirection.value=h,P.uniforms.distortionScale.value=ie,P.uniforms.eye.value=re,r.material=P,r.onBeforeRender=function(e,t,n){if(S.setFromMatrixPosition(r.matrixWorld),C.setFromMatrixPosition(n.matrixWorld),w.extractRotation(r.matrixWorld),x.set(0,0,1),x.applyMatrix4(w),O.subVectors(S,C),O.dot(x)>0)return;O.reflect(x).negate(),O.add(S),w.extractRotation(n.matrixWorld),T.set(0,0,-1),T.applyMatrix4(w),T.add(C),k.subVectors(S,T),k.reflect(x).negate(),k.add(S),M.position.copy(O),M.up.set(0,1,0),M.up.applyMatrix4(w),M.up.reflect(x),M.lookAt(k),M.far=n.far,M.updateMatrixWorld(),M.projectionMatrix.copy(n.projectionMatrix),j.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),j.multiply(M.projectionMatrix),j.multiply(M.matrixWorldInverse),b.setFromNormalAndCoplanarPoint(x,S),b.applyMatrix4(M.matrixWorldInverse),E.set(b.normal.x,b.normal.y,b.normal.z,b.constant);let i=M.projectionMatrix;A.x=(Math.sign(E.x)+i.elements[8])/i.elements[0],A.y=(Math.sign(E.y)+i.elements[9])/i.elements[5],A.z=-1,A.w=(1+i.elements[10])/i.elements[14],E.multiplyScalar(2/E.dot(A)),i.elements[2]=E.x,i.elements[6]=E.y,i.elements[10]=E.z+1-u,i.elements[14]=E.w,re.setFromMatrixPosition(n.matrixWorld);let a=e.getRenderTarget(),o=e.xr.enabled,s=e.shadowMap.autoUpdate;r.visible=!1,e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(oe),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,M),r.visible=!0,e.xr.enabled=o,e.shadowMap.autoUpdate=s,e.setRenderTarget(a);let c=n.viewport;c!==void 0&&e.state.viewport(c)}}},se=[[-20,20,14.8,45],[-5.2,5.2,4.4,15.4]],F=[[-99,-15.4,19,40],[15.4,99,19,40],[6.2,8.2,25,27.4],[-8.2,-6.6,32.2,34.8]];for(let e=0;e<6;e++)for(let t of[-1,1])F.push([t*12.2,41.5-e*5.2,.3]);for(let e=0;e<4;e++)for(let t of[-1,1])F.push([t*9.3,39.5-e*7.6,.28]);for(let e=0;e<5;e++)for(let t of[-1,1])F.push([t*10.6,40-e*5.2,.75]);var I=(e,t)=>`<ruby>${e}<rt>${t}</rt></ruby>`,ce={w0:[-3.5,12,-3.2,46,9],w1:[8.2,44,7.6,14,14],w3:[-15,17.2,17,17.6,10],w4:[-6,44,-6.2,15,21],w6:[16,15.9,-16,16.2,6],w7:[4.6,14,5.4,46,3],w2:[-8.6,15.5,-8.4,45,13.2],w5:[-7.9,15,-7.7,45,12.6]};function le(t,n,i,a,o){let s=new Uint8Array(262144),c=new Float32Array(65536),d=e=>{let t=Math.sin(e*127.1+3.7)*43758.5453;return t-Math.floor(t)};for(let e=0;e<26;e++){let t=d(e)*6.283,n=2+Math.floor(d(e+50)*15),r=Math.round(Math.cos(t)*n),i=Math.round(Math.sin(t)*n),a=d(e+99)*6.283,o=1/(1+Math.hypot(r,i));for(let e=0;e<256;e++)for(let t=0;t<256;t++)c[e*256+t]+=o*Math.sin(6.283*(r*t+i*e)/256+a)}let f=new y,p=(e,t)=>c[(t+256)%256*256+(e+256)%256];for(let e=0;e<256;e++)for(let t=0;t<256;t++){f.set((p(t-1,e)-p(t+1,e))*1.1,(p(t,e-1)-p(t,e+1))*1.1,1).normalize();let n=(e*256+t)*4;s[n]=f.x*127+128,s[n+1]=f.y*127+128,s[n+2]=f.z*127+128,s[n+3]=255}let h=new r(s,256,256);h.wrapS=h.wrapT=T,h.magFilter=l,h.minFilter=u,h.generateMipmaps=!0,h.needsUpdate=!0;let g=new P(new e(t,n),{textureWidth:m().water,textureHeight:m().water,waterNormals:h,sunDirection:i,sunColor:a,waterColor:o,distortionScale:.17,fog:!0});return g.material.uniforms.size.value=9,g.rotation.x=-Math.PI/2,g}async function L({look:t=`cute`,name:r=`ハル`,time:i,pool:a,...o}={}){let s=(i??O.get(`time`))===`evening`,l=(a??O.get(`pool`))===`1`,u=O.get(`talk`),g=O.get(`mission`),te=ae(),_={...ce},v=[...F],b=new C,T=new f(te?50:54,k.w/k.h,.1,900),E=j(s?`evening`:`day`);b.background=E.tex,b.environment=ne(E.tex),b.environmentIntensity=s?.7:.62,b.fog=new c(s?0xd9a58a:0xc4d8ea,s?70:110,560);let D=n(s?new y(.34,.34,.9):E.sunDir,s?0xffae70:0xffe9c8,s?3.7:4.2,48,new y(0,0,22));b.add(D,D.target);let P={scene:await p(`./tokyo${m().sfx}.glb`)};A(P.scene),b.add(P.scene),P.scene.traverse(e=>{if(!e.isMesh)return;let t=e.material;t.name===`lamp`&&(t.emissive.set(0xffb45e),t.emissiveIntensity=s?4.5:0),t.name===`glow`&&(t.emissiveIntensity=s?1.5:.35),/plain|tower_/.test(t.name)&&(e.castShadow=!1)});let L=document.createElement(`canvas`);L.width=1024,L.height=640;let R=L.getContext(`2d`);R.fillStyle=`#f7f2e6`,R.fillRect(0,0,1024,640),R.fillStyle=`#0d8f9c`,R.fillRect(0,0,1024,104),R.fillStyle=`#fff`,R.font=`900 62px 'Zen Maru Gothic'`,R.fillText(`東京駅 のりば案内`,40,74),R.fillStyle=`#12305c`,R.font=`900 50px 'Zen Maru Gothic'`,[[`#1c4fa0`,`新幹線`,`中央口を入って右`],[`#e89a00`,`バス`,`駅前広場の左`],[`#4cb944`,`分別回収`,`広場の右`]].forEach(([e,t,n],r)=>{let i=170+r*150;R.fillStyle=e,R.beginPath(),R.roundRect(40,i,112,112,26),R.fill(),R.fillStyle=`#12305c`,R.font=`900 54px 'Zen Maru Gothic'`,R.fillText(t,186,i+52),R.font=`700 38px 'Zen Maru Gothic'`,R.fillText(n,186,i+102),R.fillStyle=`#fff`,R.font=`900 70px 'Zen Maru Gothic'`,R.fillText([`→`,`←`,`↗`][r],60,i+80)});let ue=new re(L);ue.colorSpace=x,ue.anisotropy=8;let z=new S(new e(2.36,1.4),new d({map:ue,roughness:.6}));z.position.set(-7.4,1.7,33.5),z.rotation.y=62*Math.PI/180,z.translateZ(.06),b.add(z);let B=z.clone();B.rotation.y+=Math.PI,B.position.set(-7.4,1.7,33.5),B.translateZ(.06),b.add(B);let V={},de=[`misaki`,`traveler`,`grandma`,...Object.keys(_)];await Promise.all(de.map(async e=>{V[e]=await M.make(e),b.add(V[e].root)}));let et={misaki:[1.5,30.6,-.12],traveler:[5.6,32.4,-.75],grandma:[-5.2,27.5,.5]};for(let[e,[t,n,r]]of Object.entries(et))V[e].root.position.set(t,0,n),V[e].root.rotation.y=r,v.push([t,n,.35]);let H=null;if(l){(H=le(13,13,E.sunDir,s?0xff9a55:0xffffff,s?1454650:1919574)).position.set(0,.035,26),b.add(H),v.push([-6.5,6.5,19.5,32.5]);let e=new d({color:9406332,roughness:.8});for(let[t,n,r,i]of[[0,-6.65,13.6,.3],[0,6.65,13.6,.3],[-6.65,0,.3,13],[6.65,0,.3,13]]){let a=new S(new ie(r,.12,i),e);a.position.set(t,.03,26+n),a.receiveShadow=a.castShadow=!0,b.add(a)}et.misaki=[2,33.6,.1],V.misaki.root.position.set(1.9,0,34.2),V.grandma.root.position.set(-7.3,0,30),Object.assign(_,{w0:[-7.6,12,-7.4,46,12],w7:[7.6,14,7.8,46,8],w1:[8.6,44,8.2,14,9]})}let U=O.get(`at`)?.split(`,`).map(Number)??(u===`misaki`?[1.3,32.75,.02,.05]:g?[4.35,34.35,.56,.05]:l?[-1.8,38.6,.07,.085]:[-1.1,37.2,.1,.085]),W=new N(T,document.querySelector(`canvas.gl`),{x:U[0],z:U[1],yaw:U[2],pitch:U[3]??.06,areas:se,blocks:v,onTap:(e,t)=>{let n=W.ground(e,t);n&&(W.goal=n)}}),G=await oe.make(t,1);G.root.scale.setScalar(.74),b.add(G.root);let tt=new h(b,T,{ao:{r:1.6,i:2.8,f:1},bloom:s?.35:.18,contrast:s?.16:.22,sat:s?0:.14,bright:.03,vignette:.22}),K=new w({place:`${I(`東京駅`,`とうきょうえき`)}<small>${I(`丸の内駅舎`,`まるのうちえきしゃ`)}</small>`,meta:`日本の旅 1日目・${s?`夕方`:`昼`}`,name:r,kind:t,met:0,leaves:u||g?2:1}),q=(e,t=.42)=>new y().copy(V[e].root.position).add(new y(0,V[e].eye+t,0)),nt={},J=null;if(u===`misaki`)V.misaki.talking=1,K.talk(`みさき（駅舎を守る人）`,`この${I(`駅舎`,`えきしゃ`)}は、1914年に できたの。<br>${I(`戦争`,`せんそう`)}で こわれた${I(`屋根`,`やね`)}を、2012年に もとの${I(`形`,`かたち`)}に もどしたのよ。`,[[`つぎへ`]]);else if(g)V.traveler.talking=1,K.talk(`町の人のミッション`,`${I(`新幹線`,`しんかんせん`)}に ${I(`乗`,`の`)}りたいんだ。<br>どっちへ 行けば いいか、${I(`教`,`おし`)}えて くれる？`,[[`あんない板を 見る`,`sub`],[`まかせて！`]],`m`),K.pin(q(`misaki`),`who`,`みさき<small>駅舎を守る人<span class="m"></span></small>`);else if(K.pin(q(`misaki`),`who`,`みさき<small>駅舎を守る人<span class="m"></span></small>`),nt=K.pin(q(`traveler`,.36),`mission`,`！`),l||(J=K.pin(new y(9.6,7.2,1.4),`find`,`発見ポイント<small>赤れんがの${I(`壁`,`かべ`)}<span class="m"></span></small>`)),K.say(s?`水に ${I(`駅`,`えき`)}が うつってる！<br>きれいだね。`:`あの人、${I(`駅`,`えき`)}に くわしそう！<br>話を 聞いてみよう。`),!ee){let e=document.createElement(`div`);e.className=`help`,e.innerHTML=`<span><kbd>W A S D</kbd>歩く</span><span><kbd>ドラッグ</kbd>見回す</span><span><kbd>クリック</kbd>そこまで歩く</span>`,K.root.append(e)}let rt=u||g?2:1,Y=!1,it=new Set,X=document.createElement(`div`);X.className=`act`,K.root.append(X);let at=(e,t,n,r)=>{Y=!0,W.on=!1,X.innerHTML=``,K.say(null);let i=0,a=()=>{if(i>=t.length){K.talk(null),Y=!1,W.on=!0,r?.();return}let[o,s=[[`つぎへ`,``,a]]]=t[i++];[...K.talk(e,o,s,n).querySelectorAll(`button`)].forEach((e,t)=>e.onclick=s[t][2]??a)};a()},ot=(e,t)=>{it.has(e)||(it.add(e),K.set({leaves:++rt})),K.say(t)},st={misaki:{label:`話す`,r:2.9,at:()=>V.misaki.root.position,go(){V.misaki.talking=1,at(`みさき（駅舎を守る人）`,[[`こんにちは。この赤い建物は、東京駅の 丸の内駅舎だよ。`],[`1914年に できたの。${I(`設計`,`せっけい`)}したのは、${I(`辰野金吾`,`たつのきんご`)}という人。`],[`${I(`戦争`,`せんそう`)}で こわれた${I(`屋根`,`やね`)}を、2012年に もとの${I(`形`,`かたち`)}に もどしたのよ。`],[`こわさずに、直して 使いつづける。それが わたしたちの 仕事だよ。`]],``,()=>{V.misaki.talking=0,K.set({met:1,next:4}),ot(`misaki`,`${I(`葉`,`は`)}が 1まい ふえたよ！<br>つぎは ${I(`新幹線`,`しんかんせん`)}に 乗ろう。`),ct=!0})}},traveler:{label:`話す`,r:2.9,at:()=>V.traveler.root.position,go(){V.traveler.talking=1;let e=()=>K.say(`あんない板を<br>見に 行ってみよう！`);at(`町の人のミッション`,[[`${I(`新幹線`,`しんかんせん`)}に ${I(`乗`,`の`)}りたいんだ。のりばは どこかな？`,[[`広場の 左`,`sub`,()=>{V.traveler.talking=0,K.talk(null),Y=!1,W.on=!0,e()}],[`中央口の 右`,`sub`,null]]],[`中央口を 入って 右だね。ありがとう！ 助かったよ。`]],`m`,()=>{V.traveler.talking=0,ot(`traveler`,`教えて あげられたね！<br>${I(`葉`,`は`)}が 1まい ふえたよ。`),nt.show=!1})}},wall:{label:`調べる`,r:17,at:()=>new y(9.6,0,1.4),go(){at(`発見ポイント`,[[`赤れんがの壁。れんがを ぴったり 積んだ、100年以上前の 建物です。`]],``,()=>{ot(`wall`,`よく 見つけたね！<br>${I(`葉`,`は`)}が 1まい ふえたよ。`),J&&(J.show=!1)})}}},ct=!1,lt=null,Z=new y,Q=new y,$=new y,ut=new y,dt=!1;return{view:tt,hud:K,walker:W,sora:G,P:V,resize(){},update(e,t=.016){W.update(t),Z.copy(T.position);for(let[t,n]of Object.entries(_))V[t].walk(e,n);if(!u&&!g&&!Y){let e=null,t=1e9;for(let[n,r]of Object.entries(st)){if(it.has(n)||n===`wall`&&!J)continue;let i=r.at(),a=Math.hypot(i.x-W.x,i.z-W.z);a<r.r&&a/r.r<t&&(e=n,t=a/r.r)}let n=e??(ct?`ride`:null);n!==lt&&(lt=n,X.innerHTML=n?`<button class="btn">${n===`ride`?`新幹線に 乗る`:st[n].label}</button>`:``,n&&(X.firstChild.onclick=()=>n===`ride`?o.next?.():(lt=null,st[n].go())))}else if(Y){let e=V.misaki.talking?V.misaki:V.traveler.talking?V.traveler:null;e&&W.turnTo(e.root.position.x,e.root.position.z,1-Math.exp(-t*5))}V.misaki.stand(e,Z.distanceTo(V.misaki.root.position)<9?Z:null),V.traveler.wave=!u&&!g?.9:0,V.traveler.stand(e,Z),V.grandma.stand(e,null);let n=Math.cos(W.yaw),r=Math.sin(W.yaw),i=u||g?[-1.2,-1.95]:te?[-1,-2.1]:[-1.32,-2.15];ut.set(W.x+i[0]*n-i[1]*r,u||g?1:.76,W.z+i[0]*r+i[1]*n),dt||=($.copy(ut),!0),$.lerp(ut,1-Math.exp(-t*4)),G.root.position.copy($);let a=Math.atan2(Z.x-$.x,Z.z-$.z);G.root.rotation.y=a+(u||g?.55:.22),G.point=u||g?0:1,G.side=`R`,G.smile=!u,G.update(e,{look:[u||g?.25:-.12,-.02]}),H&&(H.material.uniforms.time.value=e*.35),K.update(T,Q),K.bub&&(Q.set(.1,.98,0).multiplyScalar(G.root.scale.x).add($).project(T),K.placeSay((Q.x+1)/2*k.w,(1-Q.y)/2*k.h))},dispose(){K.dispose(),W.dispose(),tt.dispose()}}}export{L as townScene};