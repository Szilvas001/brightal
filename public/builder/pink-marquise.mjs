// Rózsa Navette (pink marquise halo): a fixed design, the V7 workshop model.
// All coordinates in mm. Requires goldsmith review (actual stone, seats,
// local walls, casting and polishing allowance).
import * as T from 'three';
import {ConvexGeometry} from 'three/addons/geometries/ConvexGeometry.js';
import {gemstoneMaterial} from './optics.mjs';
import {SCENE} from './design-rules.mjs';

export const PINK_MARQUISE_STYLE='pinkmarquise';
export const PINK_MARQUISE_SPEC=Object.freeze({
  length:11.6,width:6.0,depth:3.69,haloDiameter:2.0,
  nominalCenterCarat:1.5,nominalHaloCarat:.42,centerColor:"#C9848C",
  bandMin:1.2,bandMax:2.3,bandThickness:1.6,
  // North/south tips and three mirrored pair positions on each end.
  // The coordinates follow the photographed, pointed silhouette.
  halo:[[0,7.018],[0,-7.018],...[[1.988,5.596],[3.335,3.556],[4.039,1.215]]
    .flatMap(([x,z])=>[[-x,-z],[x,-z],[-x,z],[x,z]])]
});
const {bandMax,bandThickness}=PINK_MARQUISE_SPEC;

// The finished V7 model (BRIGHTAL_Pink_Marquise_Halo_v7_workshop): the exact
// workshop mesh in millimetres, EU 54 — one closed metal body (cathedral
// shoulders), the 11.6 x 6.0 mm pink marquise and fourteen 2.0 mm white rounds.
// Packed by part into assets/pink-marquise-v7.bin: [u32 header length][JSON
// header][float32 vertices][uint32 faces].
const ASSET='./assets/pink-marquise-v7.bin';
let mesh=null;
function parse(buffer){
  const view=new DataView(buffer),n=view.getUint32(0,true);
  const header=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,n)));
  let offset=4+n;const parts=header.parts.map(p=>{const v=new Float32Array(buffer,offset,p.v*3);offset+=p.v*12;return {...p,vertices:v};});
  for(const p of parts){p.faces=new Uint32Array(buffer,offset,p.f*3);offset+=p.f*12;}
  return parts;
}
// In Node (server, tests, checks) the asset is read on first use; in the
// browser the worker loads it before building.
function loadSync(){
  if(mesh)return mesh;
  const fs=globalThis.process?.getBuiltinModule?.('node:fs');
  if(!fs)return null;
  const file=fs.readFileSync(new URL(ASSET,import.meta.url));
  return mesh=parse(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength));
}
export async function loadPinkMarquise(){
  if(mesh||loadSync())return mesh;
  const response=await fetch(new URL(ASSET,import.meta.url));
  if(!response.ok)throw Error('PINK_MARQUISE_ASSET_'+response.status);
  return mesh=parse(await response.arrayBuffer());
}
export const PINK_MARQUISE_SIZE=54;
export function buildPinkMarquise(s,environment,metalColors){
  const group=new T.Group(),gems=[],contacts=[],mountings=[];
  const metal=new T.MeshPhysicalMaterial({color:metalColors[s.metal],metalness:1,roughness:s.finish==='polished'?.105:s.finish==='satin'?.29:.4});
  const inner=PINK_MARQUISE_SIZE/(2*Math.PI), radius=inner+bandThickness/2;
  const parts=loadSync()||mesh;
  if(parts){
    for(const part of parts){
      const geo=new T.BufferGeometry();
      if(part.name.startsWith('gemstone')){
        // A faceted stone: centred on its own origin so its shader planes are local.
        const c=new T.Vector3(),pts=[];
        for(let i=0;i<part.v;i++){const p=new T.Vector3(part.vertices[i*3],part.vertices[i*3+1],part.vertices[i*3+2]);pts.push(p);c.add(p);}
        c.divideScalar(part.v);
        const hero=part.name==='gemstone_1',tone=hero?'blush':'ice';
        // Modelled in the units of the shop's unit cuts (as the shader's
        // colour depth expects): 1 = half the width of a round, length/3.3 for the marquise.
        const zs=pts.map(p=>p.z),xs=pts.map(p=>p.x),k=hero?(Math.max(...zs)-Math.min(...zs))/3.3:(Math.max(...xs)-Math.min(...xs))/2;
        const local=new ConvexGeometry(pts.map(p=>p.clone().sub(c).divideScalar(k)));
        const planes=planesOf(local);
        const material=gemstoneMaterial(planes,environment,tone,s.color,s.light,s.fire);
        if(hero)material.uniforms.absorption.value.set(.025,.88,.68); // stronger purplish pink, 2PP photo reference
        const o=new T.Mesh(local,material);o.scale.setScalar(k*SCENE);o.position.copy(c).multiplyScalar(SCENE);
        Object.assign(o.userData,{gem:true,hero,shape:hero?'marquise':'round',tone,...(hero?{displayColor:PINK_MARQUISE_SPEC.centerColor}:{melee:'halo'})});
        group.add(o);gems.push(o);
        continue;
      }
      geo.setAttribute('position',new T.Float32BufferAttribute(part.vertices,3));geo.setIndex(new T.Uint32BufferAttribute(part.faces,1));
      geo.computeVertexNormals();
      const o=new T.Mesh(geo,metal);o.scale.setScalar(SCENE);o.userData.role='shank';o.userData.host=true;o.userData.workshopMesh='v7';group.add(o);
    }
    // The hero stone first, as in every other design.
    gems.sort((a,b)=>Number(b.userData.hero)-Number(a.userData.hero));
  }
  group.updateMatrixWorld(true);
  return {group,gems,metal,contacts,mountings,radius:radius*SCENE,width:bandMax*SCENE};
}
function planesOf(geometry){
  const pos=geometry.attributes.position,normal=geometry.attributes.normal,planes=[];
  for(let i=0;i<pos.count;i+=3){
    const n=new T.Vector3().fromBufferAttribute(normal,i),p=new T.Vector3().fromBufferAttribute(pos,i),plane=new T.Vector4(n.x,n.y,n.z,n.dot(p));
    if(!planes.some(q=>Math.abs(q.x-plane.x)+Math.abs(q.y-plane.y)+Math.abs(q.z-plane.z)+Math.abs(q.w-plane.w)<1e-4))planes.push(plane);
  }
  return planes;
}
