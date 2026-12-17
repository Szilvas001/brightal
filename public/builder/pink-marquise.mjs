// Photo-calibrated pink marquise halo. All coordinates in mm, not generic
// radial halo spacing. Absolute dimensions and rear basket are estimates;
// the source photograph does not establish a manufacturing scan.
import * as T from 'three';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {gemGeometry, gemstoneMaterial} from './optics.mjs';
import {getKernel} from './kernel.mjs';
import {SCENE} from './design-rules.mjs';

export const PINK_MARQUISE_STYLE='pinkmarquise';
export const PINK_MARQUISE_SPEC=Object.freeze({
  length:11.6,width:6.0,depth:3.7,haloDiameter:2.4,
  nominalCenterCarat:1.5,nominalHaloCarat:.66,centerColor:"#C9848C",
  bandMin:1.2,bandMax:2.3,bandThickness:1.6,
  // North/south tips and three mirrored pair positions on each end.
  // The coordinates follow the photographed, pointed silhouette.
  halo:[[0,7.018],[0,-7.018],...[[1.988,5.596],[3.335,3.556],[4.039,1.215]]
    .flatMap(([x,z])=>[[-x,-z],[x,-z],[-x,z],[x,z]])]
});
const {length,width,depth,haloDiameter,bandMin,bandMax,bandThickness,halo}=PINK_MARQUISE_SPEC;

// Circular-arc marquise outline instead of an elongated oval.
function lens(shape,a){
  const z=Math.sin(a), h=length/2,w=width/2,R=(h*h+w*w)/(2*w);
  return [Math.sign(Math.cos(a))*(Math.sqrt(R*R-(z*h)**2)-(R-w))/h*1.65,z*1.65];
}
export function buildPinkMarquise(s,environment,metalColors){
  const group=new T.Group(),gems=[],contacts=[],mountings=[];
  const metal=new T.MeshPhysicalMaterial({color:metalColors[s.metal],metalness:1,roughness:s.finish==='polished'?.105:s.finish==='satin'?.29:.4});
  const inner=s.size/(2*Math.PI), radius=inner+bandThickness/2;
  const centreY=inner+bandThickness+depth*.72+.70, haloY=centreY-.24;
  const {Manifold}=getKernel();
  function mesh(geo,mat,role,host=false){
    const o=new T.Mesh(geo,mat);o.scale.setScalar(SCENE);
    o.userData.role=role;if(host)o.userData.host=true;group.add(o);return o;
  }
  function solidMesh(solid,role,host=true){
    const data=solid.getMesh(),xyz=[];
    for(let i=0;i<data.vertProperties.length;i+=data.numProp)xyz.push(...data.vertProperties.slice(i,i+3));
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(Array.from(data.triVerts));geo.computeVertexNormals();
    return mesh(geo,metal,role,host);
  }
  function capsule(a,b,r,role='seat-stock',endR=r){
    const owned=[],own=o=>(owned.push(o),o);
    try{
      const first=own(own(Manifold.sphere(r,24)).translate(a)),last=own(own(Manifold.sphere(endR,24)).translate(b));
      return solidMesh(own(Manifold.hull([first,last])),role);
    }finally{owned.reverse().forEach(x=>x.delete());}
  }
  function torus(x,y,z,r,wire,role='seat-stock'){
    const geo=new T.TorusGeometry(r,wire,16,48);geo.rotateX(Math.PI/2);geo.translate(x,y,z);return mesh(geo,metal,role,true);
  }
  // Continuous oval/D-profile band: narrows at the head and widens at the
  // palm. Its true inner circumference is unchanged by the taper.
  {
    const xyz=[],idx=[],u=192,v=32;
    for(let i=0;i<=u;i++){
      const a=i/u*Math.PI*2, taper=Math.exp(-((Math.atan2(Math.sin(a),Math.cos(a))/.65)**2));
      const half=(bandMax-(bandMax-bandMin)*taper)/2;
      for(let j=0;j<=v;j++){
        const b=j/v*Math.PI*2,r=radius+bandThickness/2*Math.cos(b);
        xyz.push(Math.sin(a)*r,Math.cos(a)*r,half*Math.sin(b));
        if(i<u&&j<v){const k=i*(v+1)+j;idx.push(k,k+1,k+v+1,k+1,k+v+2,k+v+1);}
      }
    }
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(idx);
    const welded=mergeVertices(geo,1e-5);geo.dispose();welded.computeVertexNormals();mesh(welded,metal,'shank',true);
  }
  function stone(shape,x,y,z,tone,hero){
    const {geometry,planes}=gemGeometry(shape,hero?lens:undefined);
    const scale=hero?length/3.3:haloDiameter/2;
    const material=gemstoneMaterial(planes,environment,tone,s.color,s.light,s.fire);
    if(hero)material.uniforms.absorption.value.set(.025,.88,.68); // stronger purplish pink, 2PP photo reference
    const o=new T.Mesh(geometry,material);
    o.scale.setScalar(scale*SCENE);o.position.set(x*SCENE,y*SCENE,z*SCENE);
    Object.assign(o.userData,{gem:true,hero,shape,tone,...(hero?{displayColor:PINK_MARQUISE_SPEC.centerColor}:{melee:'halo'})});group.add(o);gems.push(o);return o;
  }
  stone('marquise',0,centreY,0,'blush',true);
  // Individual open basket seats. The outer round bead and the two inner
  // beads form a petal-like outline. Cast seat stock is subsequently cut
  // against the actual faceted stones by the shared manufacturing kernel.
  const sorted=[...halo].sort((a,b)=>Math.atan2(a[1],a[0])-Math.atan2(b[1],b[0]));
  for(let i=0;i<sorted.length;i++){
    const [x,z]=sorted[i], [nx,nz]=sorted[(i+1)%sorted.length];
    stone('round',x,haloY,z,'ice',false);
    torus(x,haloY-.47,z,.92,.30);
    // Join neighbouring baskets below their pavilions, not across the crowns.
    capsule([x,haloY-.76,z],[nx,haloY-.76,nz],.30,'halo-gallery');
    const outward=Math.atan2(z/1.65,x);
    for(const angle of [outward,outward+2*Math.PI/3,outward-2*Math.PI/3]){
      const dx=Math.cos(angle),dz=Math.sin(angle);
      capsule([x+dx*.94,haloY-.54,z+dz*.94],[x+dx*1.13,haloY+.13,z+dz*1.13],.29,'halo-prong',.25);
    }
  }
  // The centre's gallery follows the lens at depth; six fastening locations:
  // four rounded side claws and two V-shaped protector claws at the tips.
  const galleryY=centreY-1.75,outlineAt=a=>lens('marquise',a).map(n=>n*length/3.3);
  // Continuous inner halo seat immediately below the girdles: fills the
  // sightline through the narrow centre/halo seam with real cast gold,
  // while all fifteen gemstone seats remain cut by the main kernel.
  const seamY=centreY-.52;
  const seam=Array.from({length:16},(_,i)=>outlineAt(i*2*Math.PI/16));
  for(let i=0;i<seam.length;i++){
    const [x,z]=seam[i],[nx,nz]=seam[(i+1)%seam.length];
    capsule([x,seamY,z],[nx,seamY,nz],.34,'inner-halo-seat');
  }
  for(const [x,z] of sorted){
    // Connect each white basket to the closest point on the actual
    // polygonal marquise girdle, then carve the two stone seats.
    let nearest=null,distance=Infinity;
    for(let i=0;i<seam.length;i++){
      const [a,b]=seam[i],[c,d]=seam[(i+1)%seam.length],dx=c-a,dz=d-b;
      const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));
      const q=[a+t*dx,b+t*dz],dist=Math.hypot(x-q[0],z-q[1]);
      if(dist<distance){nearest=q;distance=dist;}
    }
    const [a,b]=nearest,k=.48/distance;
    capsule([a,seamY,b],[a+(x-a)*k,seamY,b+(z-b)*k],.30,'inner-seat-bridge');
  }
  const pts=Array.from({length:24},(_,i)=>outlineAt(i*2*Math.PI/24).map(v=>v*.60));
  for(let i=0;i<pts.length;i++){
    const [x,z]=pts[i],[nx,nz]=pts[(i+1)%pts.length];
    capsule([x,galleryY,z],[nx,galleryY,nz],.35,'centre-gallery');
  }
  for(const a of [Math.PI/4,-Math.PI/4,3*Math.PI/4,-3*Math.PI/4]){
    const [x,z]=outlineAt(a),d=Math.hypot(x,z),dx=x/d,dz=z/d;
    capsule([x*.60,galleryY,z*.60],[x+dx*.13,centreY+.22,z+dz*.13],.43,'centre-prong',.33);
  }
  for(const sign of [-1,1]){
    capsule([0,galleryY,sign*length*.30],[0,centreY+.15,sign*(length/2+.18)],.43,'tip-protector',.30);
    for(const side of [-1,1])
      capsule([0,centreY-.2,sign*(length/2+.18)],[side*.40,centreY+.31,sign*(length/2-.44)],.30,'tip-protector',.27);
  }
  // Gallery/rib joints and rising cathedral arms genuinely connect to the
  // shank. The lower structure is a reconstruction, not original CAD.
  for(const sx of [-1,1])for(const sz of [-1,1]){
    capsule([sx*1.25,galleryY,sz*2.15],[sx*3.335,haloY-.76,sz*3.556],.40,'basket-rib');
    capsule([sx*3.4,Math.sqrt(radius*radius-3.4*3.4),sz*.24],[sx*3.335,haloY-.76,sz*1.215],.48,'cathedral');
    capsule([sx*3.335,haloY-.76,sz*1.215],[sx*4.039,haloY-.76,sz*1.215],.40,'cathedral');
  }
  capsule([0,radius,0],[0,galleryY,0],.54,'head-base');
  for(const side of [-1,1])capsule([0,galleryY,0],[side*1.6,galleryY,0],.40,'centre-gallery');
  group.updateMatrixWorld(true);
  return {group,gems,metal,contacts,mountings,radius:radius*SCENE,width:bandMax*SCENE};
}
