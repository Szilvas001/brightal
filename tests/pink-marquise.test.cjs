const test=require('node:test'),assert=require('node:assert/strict');
const {unzipSync}=require('fflate');
test('Rózsa Navette is the fixed V7 workshop model: one metal body, a pink marquise and fourteen 2 mm white diamonds',async()=>{
 const {initKernel}=await import('../public/builder/kernel.mjs');await initKernel();
 const {stylePreset,PRESETS}=await import('../public/builder/catalog.mjs');
 const {normalize}=await import('../public/builder/state.mjs');
 const {buildRing}=await import('../public/builder/model.mjs');
 const {inspectDesign}=await import('../public/builder/geometry-rules.mjs');
 const {PINK_MARQUISE_SPEC}=await import('../public/builder/pink-marquise.mjs');
 const {Box3,Vector3,Raycaster}=await import('three');
 const c=stylePreset('pinkmarquise');assert.equal(PRESETS.filter(p=>p.config.style===c.style).length,1);
 assert.equal(c.metal,'yellow14');assert.equal(c.shape,'marquise');assert.equal(c.gemTone,'blush');assert.equal(c.prongs,6);
 assert.equal(normalize({...c,shape:'round',gemTone:'ice',sideTone:'ruby',prongs:4}).gemTone,'blush');
 const m=buildRing(c,null);assert.equal(m.gems.length,15);
 assert.equal(m.gems[0].userData.displayColor,'#C9848C');
 assert.equal(m.gems.filter(g=>g.userData.hero).length,1);
 assert.equal(m.gems.filter(g=>g.userData.tone==='ice'&&g.userData.shape==='round').length,14);
 const dim=new Box3().setFromObject(m.gems[0]).getSize(new Vector3()).divideScalar(.8);
 assert.ok(Math.abs(dim.z-PINK_MARQUISE_SPEC.length)<1e-3);assert.ok(Math.abs(dim.x-PINK_MARQUISE_SPEC.width)<1e-3);
 // The white stones are the V7 2.0 mm rounds, the metal the V7 volume (validation.json: 244.86 mm³), sized EU 54.
 for(const g of m.gems.slice(1)){const d=new Box3().setFromObject(g).getSize(new Vector3()).divideScalar(.8);assert.ok(Math.abs(d.x-2)<1e-3&&Math.abs(d.z-2)<1e-3);}
 assert.equal(normalize({...c,size:60}).size,54);
 const result=inspectDesign(c,{keepModel:true});assert.equal(result.valid,true,JSON.stringify(result.violations));
 assert.equal(result.metrics.stones,15);assert.ok(result.metrics.minimumWallMm>=1);assert.ok(Math.abs(result.metrics.metalVolumeMm3-244.86)<.5);
 // Check the finished metal closes the direct top sightline at each of
 // the fourteen closest projected centre/halo gaps (rather than merely
 // concealing it with an image or shader).
 const p=PINK_MARQUISE_SPEC,h=p.length/2,w=p.width/2,R=(h*h+w*w)/(2*w);
 const poly=Array.from({length:16},(_,i)=>{const a=i*2*Math.PI/16,z=Math.sin(a);return [Math.sign(Math.cos(a))*(Math.sqrt(R*R-(z*h)**2)-(R-w)),h*z];});
 const metal=[];result.model.group.updateMatrixWorld(true);result.model.group.traverse(o=>{if(o.isMesh&&!o.userData.gem)metal.push(o);});
 for(const [x,z] of p.halo){
  let best=Infinity,near;
  for(let i=0;i<poly.length;i++){const [a,b]=poly[i],[c,d]=poly[(i+1)%poly.length],dx=c-a,dz=d-b,t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz))),q=[a+t*dx,b+t*dz],dis=Math.hypot(x-q[0],z-q[1]);if(dis<best){best=dis;near=q;}}
  const gap=best-p.haloDiameter/2;assert.ok(gap>=.01,'halo stone clear of the centre stone');
  const k=gap/2/best,point=new Vector3((near[0]+(x-near[0])*k)*.8,40,(near[1]+(z-near[1])*k)*.8);
  assert.ok(new Raycaster(point,new Vector3(0,-1,0)).intersectObjects(metal,false).length,'gap not backed by metal');
 }
 result.model.group.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});
 m.group.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});
});
test('admin workshop package retains the exact closed mesh, separate stones and coloured 3MF',async()=>{
 const {parseDesign,makePackage}=require('../server/designs');
 const design=await parseDesign(JSON.stringify({version:3,design:{style:'pinkmarquise',metal:'yellow14'},name:'Pink Marquise Halo'}));
 const zip=unzipSync(await makePackage({design,requestNumber:'TEST',createdAt:'2026-12-17'}));
 for(const name of ['ring.step','ring.3mf','ring-metal-mm.stl','ring-stones-mm.stl','ring-concept.obj','ring-materials.mtl'])assert.ok(zip[name]?.length,name);
 const manifest=JSON.parse(Buffer.from(zip['design.json']).toString());assert.equal(manifest.engineering.assemblyValidation.valid,true);
 assert.equal(manifest.meshParts.filter(p=>p.kind==='gemstone').length,15);
 const obj=Buffer.from(zip['ring-concept.obj']).toString(),step=Buffer.from(zip['ring.step']).toString();
 assert.equal((step.match(/=FACETED_BREP\(/g)||[]).length,16);assert.ok(step.endsWith('END-ISO-10303-21;\n'));
 assert.match(obj,/usemtl pink_diamond/);assert.match(obj,/usemtl white_diamond/);
 const threeMf=Buffer.from(unzipSync(zip['ring.3mf'])['3D/3dmodel.model']).toString();
 assert.equal((threeMf.match(/<object id=/g)||[]).length,16);assert.match(threeMf,/#C9848CFF/);assert.match(threeMf,/#F2D69BFF/);
});
