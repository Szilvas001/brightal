import {CUT_STANDARDS} from './cut-standards.mjs';
import * as T from "three";
import { ConvexGeometry } from "three/addons/geometries/ConvexGeometry.js";

export const GEM_TONES = {
  ice: {
    color: "#ffffff",
    ior: 2.417,
    dispersion: 0.044,
    absorption: [0.008, 0.006, 0.003],
  },
  champagne: {
    color: "#e9bb78",
    ior: 2.417,
    dispersion: 0.044,
    absorption: [0.02, 0.17, 0.48],
  },
  blush: {
    color: "#f8a9c5",
    ior: 2.417,
    dispersion: 0.044,
    absorption: [0.015, 0.34, 0.14],
  },
  canary: {
    color: "#f8df73",
    ior: 2.417,
    dispersion: 0.044,
    absorption: [0.01, 0.04, 0.8],
  },
  sapphire: {
    color: "#396ebf",
    ior: 1.77,
    dispersion: 0.018,
    absorption: [1.2, 0.55, 0.035],
  },
  emeraldGreen: {
    color: "#299872",
    ior: 1.58,
    dispersion: 0.014,
    absorption: [0.95, 0.025, 0.5],
  },
  ruby: {
    color: "#b52a55",
    ior: 1.77,
    dispersion: 0.018,
    absorption: [0.02, 1.35, 0.8],
  },
};

// Outline is also used to place prongs and metal seats around the actual cut.
// Outline proportions follow the market reference (cut-standards.json):
// length / width of an ideal 1 ct stone of each cut.
const PEAR_X = 0.880, RADIANT_Z = 1.125, EMERALD_H = 1.4;
export function outline(shape, a) {
  let x = Math.cos(a),
    z = Math.sin(a);
  if(shape==='heart') {x=Math.sin(a)**3;z=(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16;}
  if (shape === "oval") z *= 1.35;
  if (shape === "marquise") {
    x = Math.sign(x) * 0.825 * (1 - Math.abs(z)**1.5);
    z *= 1.65;
  }
  if (shape === "pear") {
    x *= PEAR_X * (1 - 0.3 * z);
    z *= 1.42;
  }
  if (["princess", "cushion", "radiant"].includes(shape)) {
    const power = shape === "cushion" ? 0.5 : 0.24;
    x = Math.sign(x) * Math.pow(Math.abs(x), power) * 0.9;
    z =
      Math.sign(z) *
      Math.pow(Math.abs(z), power) *
      (shape === "radiant" ? RADIANT_Z : 0.9);
  }
  if (shape === "emerald" || shape === "asscher") {
    // Intersect the radial ray with a clipped rectangle (a true octagon).
    const height = shape === "emerald" ? EMERALD_H : 1;
    const t = Math.min(
      1 / Math.max(Math.abs(x), 0.0001),
      height / Math.max(Math.abs(z), 0.0001),
      (1 + height - 0.28) / Math.max(Math.abs(x) + Math.abs(z), 0.0001),
    );
    x *= t;
    z *= t;
  }
  return [x, z];
}

const halfWidthCache = new Map();
// Half-width of the unit outline (its x extent).
export function outlineHalfWidth(shape) {
  if (!halfWidthCache.has(shape)) halfWidthCache.set(shape, Math.max(...Array.from({length: 720}, (_, i) => Math.abs(outline(shape, i / 720 * Math.PI * 2)[0]))));
  return halfWidthCache.get(shape);
}
// The unit cut is 1.05 tall (crown .35 over the girdle, culet .70 under it).
export function depthFactor(shape) {
  const ref = CUT_STANDARDS[shape] || CUT_STANDARDS.round;
  return ref.depth / ref.width * 2 * outlineHalfWidth(shape) / 1.05;
}
// Outline scale (scene units) that gives the reference girdle width of the
// cut at this weight: width = width(1 ct) x cube root of the carat weight.
export function stoneScale(shape, carat) {
  const ref = CUT_STANDARDS[shape] || CUT_STANDARDS.round;
  return ref.width / 2 * 0.8 / outlineHalfWidth(shape) * Math.cbrt(carat);
}
export function gemGeometry(shape, outlineFn=outline) {
  const points = [];
  const ring = (count, r, y, offset = 0) => {
    for (let i = 0; i < count; i++) {
      const [x, z] = outlineFn(shape, (2 * Math.PI * (i + offset)) / count);
      points.push(new T.Vector3(x * r, y, z * r));
    }
  };
  if (shape === "emerald" || shape === "asscher") {
    const h = shape === "emerald" ? EMERALD_H : 1;
    const oct = [
      [-0.72, -h],
      [0.72, -h],
      [1, -h + 0.28],
      [1, h - 0.28],
      [0.72, h],
      [-0.72, h],
      [-1, h - 0.28],
      [-1, -h + 0.28],
    ];
    // Separate step-crown and pavilion planes, rather than a brilliant cut stretched into a rectangle.
    for (const [r, y] of [
      [0.52, 0.35],
      [0.8, 0.21],
      [1, 0.025],
      [1, -0.025],
      [0.72, -0.31],
      [0.35, -0.56],
      [0.03, -0.7],
    ])
      for (const [x, z] of oct) points.push(new T.Vector3(x * r, y, z * r));
  } else {
    ring(8, 0.53, 0.35);
    ring(8, 0.77, 0.235, 0.5);
    ring(16, 1, 0.018);
    ring(16, 1, -0.018);
    ring(8, 0.53, -0.4, 0.5);
    ring(8, 0.015, -0.7);
  }
  // Crown and pavilion follow the reference depth of the cut (depth % of width).
  const k = depthFactor(shape);
  for (const p of points) p.y *= k;
  let geometry = new ConvexGeometry(points);
  if(shape==='heart') {
    geometry.dispose();const xyz=[],idx=[],n=16;
    for(const [r,y] of [[.5,.35],[1,.018],[1,-.018],[.01,-.7]])for(let i=0;i<n;i++){const [x,z]=outline(shape,2*Math.PI*i/n);xyz.push(x*r,y*k,z*r);}
    for(let row=0;row<3;row++)for(let i=0;i<n;i++){const a=row*n+i,b=row*n+(i+1)%n,c=(row+1)*n+i,d=(row+1)*n+(i+1)%n;idx.push(a,c,b,b,c,d);}
    xyz.push(0,.35*k,0,0,-.7*k,0);for(let i=0;i<n;i++){idx.push(64,i,(i+1)%n);idx.push(65,48+(i+1)%n,48+i);}
    const base=new T.BufferGeometry();base.setAttribute('position',new T.Float32BufferAttribute(xyz,3));base.setIndex(idx);geometry=base.toNonIndexed();base.dispose();geometry.computeVertexNormals();
  }
  const pos = geometry.attributes.position,
    normal = geometry.attributes.normal,
    planes = [];
  for (let i = 0; i < pos.count; i += 3) {
    const n = new T.Vector3().fromBufferAttribute(normal, i),
      p = new T.Vector3().fromBufferAttribute(pos, i);
    const plane = new T.Vector4(n.x, n.y, n.z, n.dot(p));
    if (
      !planes.some(
        (q) =>
          Math.abs(q.x - plane.x) +
            Math.abs(q.y - plane.y) +
            Math.abs(q.z - plane.z) +
            Math.abs(q.w - plane.w) <
          0.0001,
      )
    )
      planes.push(plane);
  }
  if (planes.length > 128)
    throw new Error("Cut exceeds the optical shader plane budget");
  return { geometry, planes };
}

// Convex projection of the actual gem vertices, in millimetres. This also
// preserves asymmetric pear tips when the seat is extruded along the Y axis.
export function gemFootprint(geometry, scale) {
  const p=geometry.attributes.position, points=[];
  for(let i=0;i<p.count;i++) points.push([p.getX(i)*scale.x,p.getZ(i)*scale.z]);
  points.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  const unique=points.filter((p,i)=>!i||Math.abs(p[0]-points[i-1][0])+Math.abs(p[1]-points[i-1][1])>1e-8);
  const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  const half=values=>{const hull=[];for(const p of values){while(hull.length>1&&cross(hull.at(-2),hull.at(-1),p)<=1e-8)hull.pop();hull.push(p);}return hull.slice(0,-1);};
  return [...half(unique),...half([...unique].reverse())];
}

// Original HDR light rig: photographic softboxes plus small high-intensity sources.
// The same linear HDR texture illuminates metals and is traced inside gemstones.
export function createStudioEnvironment() {
  const width = 512,
    height = 256,
    pixels = new Float32Array(width * height * 4);
  const boxes = [
    // Broad neutral fill cards keep gold luminous without erasing the
    // dark/light reflection contrast that reveals polished curvature.
    [0.55, -0.15, 0.65, 0.6, 0.85],
    [-2.9, -0.5, 0.42, 0.5, 0.7],
    [-2.2, 0.78, 0.3, 0.3, 12],
    [-0.4, 0.42, 0.065, 0.38, 18],
    [1.45, 0.62, 0.24, 0.2, 9],
    [2.5, -0.2, 0.025, 0.38, 6],
    [-1.1, -0.45, 0.18, 0.1, 4],
  ];
  const stars = [
    [-2.65, 0.28],
    [-1.75, 1.1],
    [-0.8, 0.9],
    [0.4, 0.3],
    [1.95, 0.15],
    [2.75, 0.82],
  ];
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const az = (x / width) * Math.PI * 2 - Math.PI,
        el = (y / height) * Math.PI - Math.PI / 2;
      const base = 0.14 + Math.max(0, Math.sin(el)) * 0.32;
      let r = base,
        g = base * 1.025,
        b = base * 1.06;
      for (const [a, e, w, h, power] of boxes) {
        const dx = Math.min(Math.abs(az - a), 2 * Math.PI - Math.abs(az - a));
        const fall = Math.exp(-Math.pow(dx / w, 8) - Math.pow((el - e) / h, 8));
        r += fall * power;
        g += fall * power * 0.985;
        b += fall * power * 0.96;
      }
      for (const [a, e] of stars) {
        const dx = Math.min(Math.abs(az - a), 2 * Math.PI - Math.abs(az - a));
        const fall = Math.exp(-(dx * dx + (el - e) * (el - e)) / 0.00055) * 38;
        r += fall;
        g += fall;
        b += fall;
      }
      const i = (y * width + x) * 4;
      pixels[i] = r;
      pixels[i + 1] = g;
      pixels[i + 2] = b;
      pixels[i + 3] = 1;
    }
  const texture = new T.DataTexture(
    pixels,
    width,
    height,
    T.RGBAFormat,
    T.FloatType,
  );
  texture.mapping = T.EquirectangularReflectionMapping;
  texture.minFilter = T.LinearFilter;
  texture.magFilter = T.LinearFilter;
  texture.wrapS = T.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

const vertex = `varying vec3 localPosition; varying vec3 localNormal; uniform vec3 localEye;
void main(){localPosition=position;localNormal=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const fragment = `precision highp float;
varying vec3 localPosition; varying vec3 localNormal;
uniform vec4 planes[128];uniform int count;uniform vec3 localEye;uniform mat3 worldRotation;
uniform sampler2D environment;uniform vec3 absorption;uniform float ior;uniform float dispersion;uniform float lightAngle;uniform float lightPower;
vec3 radiance(vec3 d){
 d=normalize(worldRotation*d);float a=atan(d.z,d.x)+lightAngle;
 vec2 uv=vec2(a/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);
 return texture2D(environment,uv).rgb*lightPower;
}
float fresnel(float c,float eta){float r=(eta-1.)/(eta+1.);r*=r;return r+(1.-r)*pow(1.-clamp(c,0.,1.),5.);}
void main(){
 vec3 n=normalize(localNormal),incident=normalize(localPosition-localEye);
 float f=fresnel(dot(-incident,n),ior);
 vec3 total=radiance(reflect(incident,n))*f;
 vec3 ray=refract(incident,n,1./ior),pos=localPosition+ray*.0004;
 vec3 throughput=vec3(1.-f);
 for(int bounce=0;bounce<7;bounce++){
  float nearest=10000.;vec3 normal=n;
  for(int i=0;i<128;i++){if(i>=count)break;float denom=dot(planes[i].xyz,ray);
   if(denom>.00001){float t=(planes[i].w-dot(planes[i].xyz,pos))/denom;if(t>.0001&&t<nearest){nearest=t;normal=planes[i].xyz;}}}
  if(nearest>9000.)break;
  pos+=ray*nearest;throughput*=exp(-absorption*nearest);
  vec3 outGreen=refract(ray,-normal,ior);
  if(dot(outGreen,outGreen)>.001){
   vec3 outRed=refract(ray,-normal,ior-dispersion*.45),outBlue=refract(ray,-normal,ior+dispersion*.55);
   float fr=fresnel(abs(dot(ray,normal)),ior);
   vec3 spectrum=vec3(radiance(length(outRed)>.01?outRed:outGreen).r,radiance(outGreen).g,radiance(length(outBlue)>.01?outBlue:outGreen).b);
   total+=throughput*spectrum*(1.-fr);throughput*=fr;
  }
  ray=reflect(ray,normal);pos+=ray*.0004;
 }
 total+=throughput*radiance(ray)*.12;
 gl_FragColor=vec4(total,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;

export function gemstoneMaterial(
  planes,
  environment,
  tone = "ice",
  color = "F",
  light = "studio",
  fire = 1,
) {
  const data = GEM_TONES[tone] || GEM_TONES.ice,
    list = planes.slice();
  while (list.length < 128) list.push(new T.Vector4());
  const absorption = new T.Vector3(...data.absorption);
  if (tone === "ice")
    absorption.add(
      new T.Vector3(
        0,
        (color.charCodeAt(0) - 68) * 0.003,
        (color.charCodeAt(0) - 68) * 0.012,
      ),
    );
  return new T.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: {
      planes: { value: list },
      count: { value: planes.length },
      localEye: { value: new T.Vector3() },
      worldRotation: { value: new T.Matrix3() },
      environment: { value: environment },
      absorption: { value: absorption },
      ior: { value: data.ior },
      dispersion: { value: data.dispersion * fire },
      lightAngle: {
        value: light === "evening" ? 0.7 : light === "daylight" ? -0.5 : 0,
      },
      lightPower: { value: light === "evening" ? 1.2 : 1 },
    },
  });
}
