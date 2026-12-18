/* =====================================================================
   Amara — WebGL scene.
   - A holographic robot (imported glTF, skinned + animated) drawn with a
     custom GLSL shader: fresnel rim, scanlines, a sweep band and a noise
     dissolve with a glowing edge.
   - A GPU particle system that rebuilds itself as imported models
     (sampled from their surfaces) and as the logo (imported from SVG).
     Morph progress is a single uniform tweened by GSAP.
   - Post: bloom (night), then chromatic aberration driven by scroll
     velocity, vignette and film grain.
   ===================================================================== */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const root = document.documentElement;
const gsap = window.gsap;
const ST = window.ScrollTrigger;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = matchMedia('(max-width: 860px), (pointer: coarse)').matches;
const COUNT = mobile ? 12000 : 26000;
const emit = (name, detail) => document.dispatchEvent(new CustomEvent(name, { detail }));

/* Each project model and why it was chosen lives in app.js. Files are assets/models/<name>.glb;
   a host can point them elsewhere with window.AMARA_MODELS = { name: url }.
   Sizes are the target extent in scene units. */
const MODELS = {
  lantern: { size: 3.0 },
  watch:   { size: 2.9, rot: [0.1, 0.3, 0] },
  flower:  { size: 2.7 },
  camera:  { size: 3.0, rot: [0, -0.6, 0] },
  helmet:  { size: 2.6, rot: [0, -0.3, 0] }
};
const modelUrl = name => (window.AMARA_MODELS && window.AMARA_MODELS[name]) || `assets/models/${name}.glb`;

/* ---------------- GLSL: 3D simplex noise (Ashima Arts, MIT) ---------------- */
const NOISE = /* glsl */`
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

/* ---------------- Renderer ---------------- */
const canvas = document.getElementById('gl');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  if (!renderer.getContext()) throw new Error('no context');
} catch (e) {
  root.classList.add('no-gl');
  emit('amara:ready');
  throw e;
}
const DPR = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2);
renderer.setPixelRatio(DPR);
renderer.setSize(innerWidth, innerHeight, false);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 0, 8);
const stage = new THREE.Group();
scene.add(stage);

const COL = {
  white: new THREE.Color('#F9FAFB'), cold: new THREE.Color('#7DE2DF'),
  laguna: new THREE.Color('#35ACBE'), knight: new THREE.Color('#1A1D2E')
};
const shared = { uTime: { value: 0 }, uDay: { value: root.dataset.theme === 'day' ? 1 : 0 } };

/* ---------------- Particles ---------------- */
const toArr = new Float32Array(COUNT * 3);
const fromArr = new Float32Array(COUNT * 3);
const randArr = new Float32Array(COUNT);
const toN = new Float32Array(COUNT * 3);
const fromN = new Float32Array(COUNT * 3);
for (let i = 0; i < COUNT; i++) {
  const r = 6 * Math.cbrt(Math.random()), t = Math.random() * Math.PI * 2, u = Math.acos(2 * Math.random() - 1);
  toArr[i * 3] = fromArr[i * 3] = r * Math.sin(u) * Math.cos(t);
  toArr[i * 3 + 1] = fromArr[i * 3 + 1] = r * Math.sin(u) * Math.sin(t);
  toArr[i * 3 + 2] = fromArr[i * 3 + 2] = r * Math.cos(u);
  randArr[i] = Math.random();
  toN[i * 3 + 2] = fromN[i * 3 + 2] = 1;
}
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(toArr, 3));
pGeo.setAttribute('aFrom', new THREE.BufferAttribute(fromArr, 3));
pGeo.setAttribute('aRand', new THREE.BufferAttribute(randArr, 1));
pGeo.setAttribute('aNormal', new THREE.BufferAttribute(toN, 3));
pGeo.setAttribute('aFromN', new THREE.BufferAttribute(fromN, 3));

const pMat = new THREE.ShaderMaterial({
  uniforms: {
    ...shared,
    uProgress: { value: 1 }, uSize: { value: mobile ? 34 : 28 }, uPixelRatio: { value: DPR },
    uNoise: { value: 0.05 }, uAlpha: { value: 0 },
    uMouse: { value: new THREE.Vector3(99, 99, 99) }, uMouseStrength: { value: 0 },
    uC1: { value: COL.cold }, uC2: { value: COL.laguna }, uC3: { value: COL.white }, uInk: { value: COL.knight }
  },
  vertexShader: /* glsl */`
    uniform float uTime, uProgress, uSize, uPixelRatio, uNoise, uMouseStrength;
    uniform vec3 uMouse;
    attribute vec3 aFrom;
    attribute vec3 aNormal;
    attribute vec3 aFromN;
    attribute float aRand;
    varying float vRand;
    varying float vGlow;
    varying float vShade;
    ${NOISE}
    void main() {
      vec3 p = mix(aFrom, position, uProgress);
      float burst = 4.0 * uProgress * (1.0 - uProgress);          // peaks mid-morph
      vec3 q = p * 0.75 + vec3(uTime * 0.07);
      vec3 n = vec3(snoise(q), snoise(q + 17.13), snoise(q + 31.71));
      p += n * (uNoise + burst * 0.85) * (0.35 + aRand * 0.65);
      // cursor pushes particles away
      vec3 d = p - uMouse;
      float f = smoothstep(0.9, 0.0, length(d)) * uMouseStrength;
      p += normalize(d + 1e-4) * f * 0.55;
      vGlow = f + burst * 0.6;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * mv;
      gl_PointSize = uSize * (0.35 + aRand * 0.9) * (1.0 + vGlow * 0.6) * uPixelRatio / -mv.z;
      vRand = aRand;
      // Light the cloud like a surface: rim + key light from the sampled normals.
      vec3 vn = normalize(normalMatrix * normalize(mix(aFromN, aNormal, uProgress) + 1e-5));
      vec3 V = normalize(-mv.xyz);
      float rim = pow(1.0 - abs(dot(vn, V)), 2.0);
      float key = max(dot(vn, normalize(vec3(-0.35, 0.55, 0.75))), 0.0);
      vShade = mix(0.12 + 0.6 * key + 0.95 * rim, 0.8, burst);
    }`,
  fragmentShader: /* glsl */`
    uniform float uAlpha, uDay;
    uniform vec3 uC1, uC2, uC3, uInk;
    varying float vRand;
    varying float vGlow;
    varying float vShade;
    void main() {
      vec2 c = gl_PointCoord - 0.5;
      float r = length(c);
      if (r > 0.5) discard;
      float a = pow(smoothstep(0.5, 0.0, r), 1.7);
      vec3 night = mix(uC1, uC2, smoothstep(0.2, 0.9, vRand));
      if (vRand > 0.95) night = uC3;
      night += uC3 * vGlow * 0.5;
      vec3 day = mix(uInk, uC2, step(0.62, vRand));
      night *= 0.35 + vShade;
      vec3 col = mix(night, day, uDay);
      float alpha = a * uAlpha * mix(0.75 * (0.3 + vShade), 0.9 * (0.35 + 0.65 * vShade), uDay);
      gl_FragColor = vec4(col, alpha);
    }`,
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
});
const points = new THREE.Points(pGeo, pMat);
points.frustumCulled = false;
stage.add(points);

/* Background dust for depth */
const DUST = mobile ? 600 : 1400;
const dGeo = new THREE.BufferGeometry();
const dPos = new Float32Array(DUST * 3);
for (let i = 0; i < DUST; i++) { dPos[i * 3] = (Math.random() - 0.5) * 22; dPos[i * 3 + 1] = (Math.random() - 0.5) * 13; dPos[i * 3 + 2] = -Math.random() * 10 + 1.5; }
dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
const dMat = new THREE.ShaderMaterial({
  uniforms: { ...shared, uPixelRatio: { value: DPR }, uC: { value: COL.cold }, uInk: { value: COL.knight } },
  vertexShader: /* glsl */`
    uniform float uTime, uPixelRatio;
    varying float vA;
    void main() {
      vec3 p = position;
      p.y += sin(uTime * 0.2 + position.x) * 0.25;
      p.x += cos(uTime * 0.15 + position.z) * 0.25;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * mv;
      gl_PointSize = 10.0 * uPixelRatio / -mv.z;
      vA = 0.25 + 0.25 * sin(uTime + position.x * 3.0);
    }`,
  fragmentShader: /* glsl */`
    uniform vec3 uC, uInk; uniform float uDay; varying float vA;
    void main() { float r = length(gl_PointCoord - 0.5); if (r > 0.5) discard;
      gl_FragColor = vec4(mix(uC, uInk, uDay), smoothstep(0.5, 0.0, r) * vA * mix(1.0, 0.5, uDay)); }`,
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
});
const dust = new THREE.Points(dGeo, dMat);
dust.frustumCulled = false;
scene.add(dust);

/* ---------------- Hologram material (skinned + morph aware) ---------------- */
const holoMat = new THREE.ShaderMaterial({
  uniforms: { ...shared, uDissolve: { value: 0 }, uAlpha: { value: 1 }, uC1: { value: COL.cold }, uC2: { value: COL.laguna }, uInk: { value: COL.knight }, uW: { value: COL.white } },
  vertexShader: /* glsl */`
    #include <common>
    #include <morphtarget_pars_vertex>
    #include <skinning_pars_vertex>
    varying vec3 vN;
    varying vec3 vV;
    varying vec3 vW;
    void main() {
      #include <morphinstance_vertex>
      #include <beginnormal_vertex>
      #include <morphnormal_vertex>
      #include <skinbase_vertex>
      #include <skinnormal_vertex>
      #include <defaultnormal_vertex>
      #include <begin_vertex>
      #include <morphtarget_vertex>
      #include <skinning_vertex>
      #include <project_vertex>
      vN = normalize(transformedNormal);
      vV = -mvPosition.xyz;
      vW = (modelMatrix * vec4(transformed, 1.0)).xyz;
    }`,
  fragmentShader: /* glsl */`
    uniform float uTime, uDissolve, uDay, uAlpha;
    uniform vec3 uC1, uC2, uInk, uW;
    varying vec3 vN;
    varying vec3 vV;
    varying vec3 vW;
    ${NOISE}
    void main() {
      float n = snoise(vW * 1.7 + vec3(0.0, uTime * 0.06, 0.0)) * 0.5 + 0.5;
      float th = uDissolve * 1.2 - 0.1;
      if (n < th) discard;
      float edge = (1.0 - smoothstep(0.0, 0.08, n - th)) * step(0.001, uDissolve);
      vec3 N = normalize(vN), V = normalize(vV);
      float fres = pow(1.0 - abs(dot(N, V)), 2.0);
      // Night: a quiet hologram. Fine scanlines and one slow sweep, no flicker.
      float scan = pow(0.5 + 0.5 * sin(vW.y * 90.0 - uTime * 2.0), 14.0);
      float sweep = fract(vW.y * 0.3 - uTime * 0.08);
      float band = smoothstep(0.0, 0.02, sweep) * (1.0 - smoothstep(0.02, 0.07, sweep));
      vec3 night = uC2 * 0.14 + uC1 * fres * 1.1 + uC1 * scan * 0.08 + uC1 * band * 0.35 + uW * edge * 1.4;
      float nightA = 0.08 + fres * 0.85 + scan * 0.05 + band * 0.2 + edge;
      // Day: white ceramic, like a product shot. Soft key light, sky fill, a Laguna rim.
      vec3 L = normalize(vec3(-0.4, 0.7, 0.6));
      float key = max(dot(N, L), 0.0);
      float sky = 0.5 + 0.5 * N.y;
      float spec = pow(max(dot(N, normalize(L + V)), 0.0), 48.0);
      vec3 ceramic = uW * (0.46 + 0.36 * key + 0.16 * sky);
      ceramic = mix(ceramic, uC2 * 0.9, (1.0 - key) * 0.12);   // cool tint in the shadows
      ceramic = mix(ceramic, uC2, fres * 0.45) + spec * 0.35 + uC2 * edge * 1.2;
      gl_FragColor = vec4(mix(night, ceramic, uDay), mix(nightA, 1.0, uDay) * uAlpha);
    }`,
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.FrontSide
});

/* ---------------- Post-processing ---------------- */
const composer = new EffectComposer(renderer);
composer.setPixelRatio(DPR);
composer.setSize(innerWidth, innerHeight);
composer.addPass(new RenderPass(scene, camera));
const bloomScale = mobile ? 0.5 : 1;   // half-resolution bloom on phones
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth * bloomScale, innerHeight * bloomScale), mobile ? 0.4 : 0.7, 0.6, 0.1); 
composer.addPass(bloom);
const fx = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: shared.uTime, uDay: shared.uDay, uVel: { value: 0 }, uRes: { value: new THREE.Vector2(innerWidth, innerHeight) } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform float uTime, uDay, uVel; uniform vec2 uRes; varying vec2 vUv;
    void main() {
      vec2 c = vUv - 0.5;
      vec2 off = c * (0.0005 + uVel * 0.008);
      vec4 base = texture2D(tDiffuse, vUv);
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, base.g, texture2D(tDiffuse, vUv - off).b);
      col *= mix(1.0 - dot(c, c) * 0.3, 1.0, uDay);
      gl_FragColor = vec4(col, base.a);
    }`
});
composer.addPass(fx);
composer.addPass(new OutputPass());

/* ---------------- Sampling helpers ---------------- */
// World-space copy of a mesh's surface, with skinned meshes posed by their current skeleton.
function worldGeometry(mesh) {
  const src = mesh.geometry.attributes.position;
  const out = new Float32Array(src.count * 3);
  const v = new THREE.Vector3();
  for (let i = 0; i < src.count; i++) {
    v.fromBufferAttribute(src, i);
    if (mesh.isSkinnedMesh) mesh.applyBoneTransform(i, v);
    v.applyMatrix4(mesh.matrixWorld);
    out[i * 3] = v.x; out[i * 3 + 1] = v.y; out[i * 3 + 2] = v.z;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(out, 3));
  if (mesh.geometry.index) g.setIndex(mesh.geometry.index);
  g.computeVertexNormals();
  return g;
}
function sampleObject(object, count) {
  object.updateMatrixWorld(true);
  const parts = [];
  object.traverse(o => { if (o.isMesh && o.geometry?.attributes?.position) parts.push(o); });
  const samplers = parts.map(m => {
    const mesh = new THREE.Mesh(worldGeometry(m));
    const s = new MeshSurfaceSampler(mesh).build();
    return { s, area: s.distribution ? s.distribution[s.distribution.length - 1] : 1 };
  }).filter(x => x.area > 0);
  const total = samplers.reduce((a, b) => a + b.area, 0);
  const out = new Float32Array(count * 3), nor = new Float32Array(count * 3);
  const p = new THREE.Vector3(), q = new THREE.Vector3();
  let k = 0;
  samplers.forEach((x, idx) => {
    const n = idx === samplers.length - 1 ? count - k : Math.round(count * x.area / total);
    for (let i = 0; i < n && k < count; i++, k++) {
      x.s.sample(p, q);
      out[k * 3] = p.x; out[k * 3 + 1] = p.y; out[k * 3 + 2] = p.z;
      nor[k * 3] = q.x; nor[k * 3 + 1] = q.y; nor[k * 3 + 2] = q.z;
    }
  });
  return { p: out, n: nor };
}
// Centre a point cloud and scale it so its largest side equals `size`. Returns the transform too.
function normalize(arr, size, byHeight) {
  const box = new THREE.Box3();
  const v = new THREE.Vector3();
  for (let i = 0; i < arr.length; i += 3) box.expandByPoint(v.set(arr[i], arr[i + 1], arr[i + 2]));
  const c = box.getCenter(new THREE.Vector3()), s3 = box.getSize(new THREE.Vector3());
  const s = size / (byHeight ? s3.y : Math.max(s3.x, s3.y, s3.z));
  for (let i = 0; i < arr.length; i += 3) { arr[i] = (arr[i] - c.x) * s; arr[i + 1] = (arr[i + 1] - c.y) * s; arr[i + 2] = (arr[i + 2] - c.z) * s; }
  return { center: c, scale: s };
}
// Shuffle so each particle travels to a random spot of the next shape: morphs swirl instead of sliding.
function shuffle(t) {
  const n = t.p.length / 3;
  for (let i = n - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    for (const arr of [t.p, t.n]) for (let a = 0; a < 3; a++) { const x = arr[i * 3 + a]; arr[i * 3 + a] = arr[j * 3 + a]; arr[j * 3 + a] = x; }
  }
  return t;
}

/* ---------------- Morphing ---------------- */
const targets = {};
const morph = { p: 1 };
let current = 'scatter', wanted = 'robot';
function morphTo(name) {
  wanted = name;
  if (!targets[name]) { if (MODELS[name]) loadModel(name); return; }
  if (name === current) return;
  const e = morph.p;
  for (let i = 0; i < COUNT * 3; i++) { fromArr[i] += (toArr[i] - fromArr[i]) * e; fromN[i] += (toN[i] - fromN[i]) * e; }
  toArr.set(targets[name].p);
  toN.set(targets[name].n);
  for (const k of ['aFrom', 'position', 'aNormal', 'aFromN']) pGeo.attributes[k].needsUpdate = true;
  current = name;
  morph.p = 0;
  if (gsap && !reduced) { gsap.killTweensOf(morph); gsap.to(morph, { p: 1, duration: 2.0, ease: 'expo.inOut' }); }
  else morph.p = 1;
}

const gltfLoader = new GLTFLoader();
const loading = {};
function loadModel(name) {
  if (loading[name]) return loading[name];
  const cfg = MODELS[name];
  loading[name] = gltfLoader.loadAsync(modelUrl(name)).then(gltf => {
    const obj = gltf.scene;
    if (cfg.rot) obj.rotation.set(...cfg.rot);
    const t = sampleObject(obj, COUNT);
    normalize(t.p, cfg.size);
    targets[name] = shuffle(t);
    if (wanted === name) morphTo(name);
  }).catch(err => console.warn('model failed', name, err));
  return loading[name];
}

/* Logo: imported from the SVG file. The legs are extruded; the O becomes a real 3D orbit. */
async function buildLogo() {
  const data = await new SVGLoader().loadAsync('assets/logo-mark.svg');
  const group = new THREE.Group();
  data.paths.forEach(path => {
    const fill = path.userData?.style?.fill;
    if (!fill || fill === 'none') return;
    SVGLoader.createShapes(path).forEach(shape => {
      const g = new THREE.ExtrudeGeometry(shape, { depth: 12, bevelEnabled: false });
      g.translate(-50, -50, -6);
      group.add(new THREE.Mesh(g));
    });
  });
  group.scale.set(1, -1, 1);
  const legsN = Math.round(COUNT * 0.68), orbitN = COUNT - legsN;
  const legs = sampleObject(group, legsN);
  const out = new Float32Array(COUNT * 3), nor = new Float32Array(COUNT * 3);
  out.set(legs.p); nor.set(legs.n);
  const tilt = Math.asin(11 / 40), spin = THREE.MathUtils.degToRad(12);
  for (let i = 0; i < orbitN; i++) {
    const th = Math.random() * Math.PI * 2, rr = 40 + (Math.random() - 0.5) * 6, w = (Math.random() - 0.5) * 3;
    let x = rr * Math.cos(th), y = w, z = rr * Math.sin(th);
    const y1 = y * Math.cos(tilt) - z * Math.sin(tilt), z1 = y * Math.sin(tilt) + z * Math.cos(tilt);
    const x2 = x * Math.cos(spin) - y1 * Math.sin(spin), y2 = x * Math.sin(spin) + y1 * Math.cos(spin);
    const k = (legsN + i) * 3;
    out[k] = x2; out[k + 1] = y2 - 10; out[k + 2] = z1;
    const len = Math.hypot(x2, y2, z1) || 1;
    nor[k] = x2 / len; nor[k + 1] = y2 / len; nor[k + 2] = z1 / len;
  }
  normalize(out, 3.1);
  targets.logo = shuffle({ p: out, n: nor });
  if (wanted === 'logo') morphTo('logo');
}

/* ---------------- Robot ---------------- */
let robot = null, robotHolder = new THREE.Group(), mixer = null, actions = {}, head = null, headRest = null;
const faces = [];
stage.add(robotHolder);

/* Soft contact shadow under the robot (a glow at night). */
const shadowMat = new THREE.ShaderMaterial({
  uniforms: { uAlpha: { value: 0 }, uDay: shared.uDay, uC: { value: COL.laguna }, uInk: { value: COL.knight } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform float uAlpha, uDay; uniform vec3 uC, uInk; varying vec2 vUv;
    void main(){ float d = length((vUv - 0.5) * 2.0); float a = smoothstep(1.0, 0.0, d); a *= a;
      gl_FragColor = vec4(mix(uC, uInk, uDay), a * uAlpha * mix(0.45, 0.2, uDay)); }`,
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
});
const contactShadow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), shadowMat);
contactShadow.rotation.x = -Math.PI / 2;
contactShadow.position.y = -1.64;
contactShadow.scale.set(1, 0.55, 1);
robotHolder.add(contactShadow);
async function loadRobot() {
  const gltf = await gltfLoader.loadAsync(modelUrl('robot'), xhr => {
    if (xhr.total) emit('amara:progress', { ratio: 0.15 + 0.8 * xhr.loaded / xhr.total });
  });
  robot = gltf.scene;
  robot.traverse(o => { if (o.isMesh) { o.material = holoMat; o.frustumCulled = false; } });
  mixer = new THREE.AnimationMixer(robot);
  gltf.animations.forEach(c => { actions[c.name] = mixer.clipAction(c); });
  actions.Idle?.play();
  if (actions.Wave) { actions.Wave.setLoop(THREE.LoopOnce, 1); actions.Wave.clampWhenFinished = true; }
  mixer.addEventListener('finished', e => {
    if (e.action === actions.Wave) { actions.Idle.reset().fadeIn(0.5).play(); actions.Wave.fadeOut(0.5); }
  });
  mixer.update(0.5);
  head = robot.getObjectByName('Head');
  headRest = head ? head.quaternion.clone() : null;
  robot.traverse(o => { if (o.morphTargetDictionary && 'Surprised' in o.morphTargetDictionary) faces.push(o); });
  // Particles are sampled from the idle pose so the hologram and the particles line up.
  const t = sampleObject(robot, COUNT);
  const { center, scale } = normalize(t.p, 3.3, true);
  targets.robot = shuffle(t);
  robot.scale.setScalar(scale);
  robot.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
  robotHolder.add(robot);
  if (wanted === 'robot') morphTo('robot');
}
let waving = false;
function wave() {
  if (!actions.Wave || state.dissolve > 0.6 || waving) return;
  waving = true;
  actions.Wave.reset().fadeIn(0.35).play();
  actions.Idle.fadeOut(0.35);
  setTimeout(() => { waving = false; }, 2200);
}
function expression(name, amount = 1) {
  faces.forEach(m => {
    const i = m.morphTargetDictionary[name];
    if (i === undefined || !gsap) return;
    const box = { v: m.morphTargetInfluences[i] };
    gsap.timeline().to(box, { v: amount, duration: 0.25, ease: 'power2.out', onUpdate: () => { m.morphTargetInfluences[i] = box.v; } })
      .to(box, { v: 0, duration: 0.7, ease: 'power2.inOut', delay: 0.9, onUpdate: () => { m.morphTargetInfluences[i] = box.v; } });
  });
}
function poke() { if (state.dissolve > 0.5) return; expression('Surprised', 0.9); wave(); }
document.addEventListener('amara:wave', wave);
document.addEventListener('amara:poke', poke);
// Entrance: the robot materialises (reverse dissolve), then waves.
let introDone = false;
function intro() {
  if (introDone) return;
  introDone = true;
  if (gsap && !reduced) gsap.to(state, { reveal: 0, duration: 1.6, ease: 'power2.out', onComplete: () => setTimeout(poke, 150) });
  else state.reveal = 0;
}
document.addEventListener('amara:intro', intro);
setTimeout(intro, 4000);

/* ---------------- Layout + state ---------------- */
const state = { dissolve: 1, reveal: 1, hero: 0, contact: 0, layout: 'hero', vel: 0, caseOpen: false };
const place = { x: 0, y: 0, s: 1, a: 1 };
function viewWidth() { return 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect; }
// The hero robot fits the .hero-stage box in the page, so it never covers the text.
function stageLayout() {
  const el = document.querySelector('.hero-stage');
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return null;
  const top = r.top + (window.scrollY || 0);
  const vh = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), vw = vh * camera.aspect;
  const cx = r.left + r.width / 2, cy = top + r.height / 2;
  const s = Math.min((r.height / innerHeight) * vh * 0.94 / 3.45, (r.width / innerWidth) * vw * 0.95 / 2.9);
  return { x: (cx / innerWidth - 0.5) * vw, y: -(cy / innerHeight - 0.5) * vh + 0.06 * s, s, a: 1 };
}
function layoutFor(name) {
  if (name === 'hero') { const st = stageLayout(); if (st) return st; }
  if (mobile) return { hero: { x: 0, y: 0.74, s: 0.55, a: 0.8 }, case: { x: 0, y: 0.9, s: 0.62, a: 0.85 } }[name] || { x: 0, y: 0.2, s: 0.75, a: 0.2 };
  const vw = viewWidth();
  return {
    hero: { x: vw * 0.2, y: -0.05, s: 1, a: 1 },
    work: { x: vw * 0.27, y: 0, s: 0.95, a: 1 },
    about: { x: vw * 0.25, y: 0.05, s: 1, a: 0.9 },
    contact: { x: vw * 0.31, y: -0.1, s: 0.82, a: 1 },
    case: { x: vw * 0.22, y: 0.25, s: 1.05, a: 1 }
  }[name] || { x: 0, y: 0, s: 1, a: 1 };
}
function setLayout(name) {
  state.layout = name;
  state.caseOpen = name === 'case';
  const t = layoutFor(name);
  if (gsap && !reduced) gsap.to(place, { ...t, duration: 1.6, ease: 'expo.inOut', overwrite: true });
  else Object.assign(place, t);
}
document.addEventListener('amara:shape', e => { const d = e.detail || {}; if (d.layout) setLayout(d.layout); if (d.shape) morphTo(d.shape); });

// Scroll: the hologram dissolves into particles leaving the hero, and reassembles at contact.
if (ST) {
  ST.create({ trigger: '.hero', start: 'top top', end: 'bottom top', onUpdate: s => { state.hero = s.progress; } });
  ST.create({ trigger: '#contact', start: 'top 80%', end: 'top 15%', onUpdate: s => { state.contact = s.progress; } });
  ST.create({ onUpdate: s => { state.vel = Math.min(1, Math.abs(s.getVelocity()) / 4000); } });
} else {
  addEventListener('scroll', () => {
    state.hero = Math.min(1, scrollY / innerHeight);
    const c = document.getElementById('contact').getBoundingClientRect();
    state.contact = Math.min(1, Math.max(0, (innerHeight * 0.8 - c.top) / (innerHeight * 0.65)));
  }, { passive: true });
}

/* ---------------- Pointer ---------------- */
const pointer = new THREE.Vector2(), pointerS = new THREE.Vector2();
let pointerActive = false;
addEventListener('pointermove', e => {
  pointer.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  pointerActive = e.pointerType === 'mouse';
}, { passive: true });
document.addEventListener('pointerleave', () => { pointerActive = false; });
const look = { x: 0, y: 0, tx: 0, ty: 0 };
let lastLook = -1e9, touchHold = 0;
addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse' || e.buttons) { look.tx = pointer.x; look.ty = pointer.y; lastLook = performance.now(); }
}, { passive: true });
addEventListener('pointerdown', e => {
  pointer.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  look.tx = pointer.x; look.ty = pointer.y; lastLook = performance.now();
}, { passive: true });
addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') touchHold = performance.now() + 1200; }, { passive: true });
const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), hit = new THREE.Vector3();

/* ---------------- Theme ---------------- */
function applyTheme() {
  const day = root.dataset.theme === 'day';
  // Background as scene.background (not the clear colour) so the composer keeps it in linear space.
  scene.background = (day ? COL.white : COL.knight).clone();
  bloom.enabled = !day;
  const blend = day ? THREE.NormalBlending : THREE.AdditiveBlending;
  [pMat, dMat, holoMat, shadowMat].forEach(m => { m.blending = blend; m.needsUpdate = true; });
  holoMat.depthWrite = day;
  if (gsap) gsap.to(shared.uDay, { value: day ? 1 : 0, duration: 0.6 }); else shared.uDay.value = day ? 1 : 0;
}
new MutationObserver(applyTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
applyTheme();

/* ---------------- Resize ---------------- */
function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight, false);
  composer.setSize(innerWidth, innerHeight);
  bloom.setSize(innerWidth * bloomScale, innerHeight * bloomScale);
  fx.uniforms.uRes.value.set(innerWidth, innerHeight);
  const t = layoutFor(state.layout); Object.assign(place, t);
}
addEventListener('resize', resize);

/* ---------------- Loop ---------------- */
const clock = new THREE.Clock();
let spinAngle = 0, rotY = 0;
const SPIN = new Set(['lantern', 'watch', 'flower', 'camera', 'helmet']);
function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (!reduced) shared.uTime.value += dt;
  pointerS.lerp(pointer, 0.06);

  // Dissolve amount: 0 = solid hologram, 1 = all particles.
  const contact = mobile ? 0 : state.contact;
  const target = state.caseOpen || !robot ? 1 : Math.max(state.reveal, Math.min(1, state.hero * 1.3) * (1 - contact));
  state.dissolve += (target - state.dissolve) * (reduced ? 1 : 0.12);
  holoMat.uniforms.uDissolve.value = state.dissolve;
  holoMat.uniforms.uAlpha.value = place.a;
  robotHolder.visible = state.dissolve < 0.995;
  shadowMat.uniforms.uAlpha.value = (1 - THREE.MathUtils.smoothstep(state.dissolve, 0.0, 0.6)) * place.a;
  const partVis = THREE.MathUtils.smoothstep(state.dissolve, 0.02, 0.5);
  pMat.uniforms.uAlpha.value = partVis * place.a;
  pMat.uniforms.uProgress.value = morph.p;
  pMat.uniforms.uNoise.value = reduced ? 0 : 0.045 + state.vel * 0.25;
  fx.uniforms.uVel.value += (state.vel - fx.uniforms.uVel.value) * 0.1;
  state.vel *= 0.95;

  // Stage placement (tweened by GSAP on layout change).
  stage.position.set(place.x, place.y, 0);
  stage.scale.setScalar(place.s);

  // Rotation: models spin slowly, the robot and logo face the cursor.
  let goal;
  if (SPIN.has(current) && !reduced) { spinAngle += dt * 0.28; goal = spinAngle + pointerS.x * 0.5; }
  else {
    goal = pointerS.x * 0.35;
    spinAngle = rotY;
    goal += Math.PI * 2 * Math.round((rotY - goal) / (Math.PI * 2));
  }
  rotY += (goal - rotY) * 0.06;
  points.rotation.y = rotY;
  points.rotation.x = -pointerS.y * 0.12;
  // Where the robot looks: the cursor or a finger; after a while, slow idle glances.
  const now = performance.now();
  if (now - lastLook > 3500 && now > touchHold) {
    const t = shared.uTime.value;
    look.tx = Math.sin(t * 0.35) * 0.45 + Math.sin(t * 0.13) * 0.2;
    look.ty = Math.sin(t * 0.27 + 1.3) * 0.18;
  } else if (now > touchHold && !pointerActive && now - lastLook > 1200) { look.tx *= 0.98; look.ty *= 0.98; }
  const k = 1 - Math.exp(-dt * (reduced ? 30 : 4.5));
  look.x += (look.tx - look.x) * k;
  look.y += (look.ty - look.y) * k;
  // Account for where the robot stands on screen, so it looks at the pointer, not past it.
  const sx = stage.position.x / (viewWidth() / 2);
  const yaw = THREE.MathUtils.clamp((look.x - sx) * 0.55, -0.6, 0.6);
  const pitch = THREE.MathUtils.clamp(-look.y * 0.28, -0.3, 0.3);
  robotHolder.rotation.y += (yaw * 0.45 - robotHolder.rotation.y) * k;

  if (mixer) {
    if (head && headRest) head.quaternion.copy(headRest);   // reset first: nothing accumulates
    mixer.update(reduced ? 0 : dt);
    if (head && !reduced) { head.rotateY(yaw * 0.9); head.rotateX(pitch); }
  }

  // Cursor in the particles' own space, for the repulsion field.
  ray.setFromCamera(pointerS, camera);
  plane.constant = -stage.position.z;
  if (ray.ray.intersectPlane(plane, hit)) pMat.uniforms.uMouse.value.copy(points.worldToLocal(hit.clone()));
  const ms = pMat.uniforms.uMouseStrength;
  ms.value += ((pointerActive && !reduced ? 1 : 0) - ms.value) * 0.08;

  camera.position.x += (pointerS.x * 0.35 - camera.position.x) * 0.05;
  camera.position.y += (pointerS.y * 0.22 - camera.position.y) * 0.05;
  camera.lookAt(0, 0, 0);

  composer.render(dt);
}

/* ---------------- Boot ---------------- */
emit('amara:progress', { ratio: 0.08 });
setLayout('hero');
place.x = layoutFor('hero').x; place.y = layoutFor('hero').y;
buildLogo().catch(err => console.warn('logo failed', err));
loadRobot()
  .catch(err => { console.warn('robot failed', err); wanted = 'logo'; morphTo('logo'); })
  .finally(() => {
    if (gsap) gsap.ticker.add(frame); else renderer.setAnimationLoop(frame);
    requestAnimationFrame(() => { root.classList.add('gl-ready'); emit('amara:progress', { ratio: 1 }); emit('amara:ready'); });
    // Warm the project models once Work comes within reach, so hovers feel instant.
    // Phones wait for that; desktops also start after a few idle seconds. Save-Data skips the warm-up.
    let warmed = false;
    const warm = () => {
      if (warmed || navigator.connection?.saveData) return;
      warmed = true;
      const queue = Object.keys(MODELS);
      const next = () => { const n = queue.shift(); if (n) loadModel(n).finally(() => setTimeout(next, 120)); };
      next();
    };
    document.addEventListener('amara:preload', warm);
    if (window.__amaraPreload) warm();
    if (!mobile) setTimeout(warm, 6000);
  });
window.amaraScene = { morphTo, setLayout, targets };
if (location.search.includes("debug")) {
  window.__dbg = { renderer, composer, scene, fx, bloom, pMat, dMat, holoMat, dust, points };
  window.amaraScene.sampleFor = (obj, size) => { const t = sampleObject(obj, COUNT); normalize(t.p, size); return shuffle(t); };
}
