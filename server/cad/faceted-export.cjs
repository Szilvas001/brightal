'use strict';
// Faceted CAD: transfer the exact validated designer mesh, not a second
// parametric approximation. STEP uses planar polygon faces, not NURBS.
const {zipSync,strToU8}=require('fflate');
function parseObj(obj){
 const vertices=[],parts=[];let part;
 for(const line of obj.split('\n')){
  const [cmd,...args]=line.trim().split(/\s+/);
  if(cmd==='o'){part={name:args.join(' '),vertices:[],triangles:[],indices:new Map()};parts.push(part);}
  else if(cmd==='v'){const v=args.map(Number);if(v.length!==3||!v.every(Number.isFinite))throw Error('INVALID_OBJ_VERTEX');vertices.push(v);}
  else if(cmd==='f'){
   if(!part||args.length!==3)throw Error('INVALID_OBJ_FACE');
   const face=args.map(a=>{const i=Number(a.split('/')[0])-1;if(!vertices[i])throw Error('INVALID_OBJ_INDEX');
    // Match the single-precision positions used by validated STL connectivity.
    const key=vertices[i].map(Math.fround).join(',');
    if(!part.indices.has(key)){part.indices.set(key,part.vertices.length);part.vertices.push(vertices[i]);}
    return part.indices.get(key);
   });
   if(new Set(face).size!==3)throw Error('INVALID_OBJ_TRIANGLE');part.triangles.push(face);
  }
 }
 if(parts.length!==16||parts.filter(p=>p.name==='BRIGHTAL_metal').length!==1)throw Error('INVALID_REFERENCE_ASSEMBLY');
 for(const p of parts){
  const edges=new Map();
  for(const [a,b,c] of p.triangles)for(const [x,y] of [[a,b],[b,c],[c,a]]){
   const key=[Math.min(x,y),Math.max(x,y)].join(':');const e=edges.get(key)||[0,0];e[0]++;e[1]+=x<y?1:-1;edges.set(key,e);
  }
  if(!p.triangles.length||[...edges.values()].some(([count,dir])=>count!==2||dir!==0))throw Error('CAD_MESH_NOT_CLOSED:'+p.name);
 }
 return parts;
}
const materialIndex=p=>p.name==='BRIGHTAL_metal'?0:p.name==='gemstone_1'?1:2;
const humanName=p=>['Gold setting','Pink marquise diamond','White diamond '+p.name.split('_').at(-1)][materialIndex(p)];
const metalColor={yellow14:'F2D69B',yellow18:'F5CD83',white14:'E8E7E3',white18:'EEEAE3',rose14:'F1C5AD',rose18:'EEB397'};
const colours=metal=>[metalColor[metal]||metalColor.yellow14,'F8A9C5','FFFFFF'];
const real=n=>{const s=Number(n).toFixed(6).replace(/0+$/,'');return s.endsWith('.')?s+'0':s;};
function step(parts){
 const lines=[];let id=0;const add=s=>{lines.push('#'+(++id)+'='+s+';');return '#'+id;};
 const app=add("APPLICATION_CONTEXT('configuration controlled 3d designs of mechanical parts and assemblies')");
 add("APPLICATION_PROTOCOL_DEFINITION('international standard','config_control_design',1994,"+app+")");
 const pc=add("MECHANICAL_CONTEXT('',"+app+",'mechanical')");
 const product=add("PRODUCT('BRIGHTAL-PINK-MARQUISE','Pink Marquise Halo','Photo-calibrated faceted CAD',("+pc+"))");
 const formation=add("PRODUCT_DEFINITION_FORMATION_WITH_SPECIFIED_SOURCE('','',"+product+",.NOT_KNOWN.)");
 const defCtx=add("PRODUCT_DEFINITION_CONTEXT('part definition',"+app+",'design')");
 const def=add("PRODUCT_DEFINITION('design','',"+formation+","+defCtx+")");
 const shape=add("PRODUCT_DEFINITION_SHAPE('','',"+def+")");
 const mm=add("(LENGTH_UNIT() NAMED_UNIT(*) SI_UNIT(.MILLI.,.METRE.))");
 const rad=add("(NAMED_UNIT(*) PLANE_ANGLE_UNIT() SI_UNIT($,.RADIAN.))");
 const sr=add("(NAMED_UNIT(*) SI_UNIT($,.STERADIAN.) SOLID_ANGLE_UNIT())");
 const tol=add("UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(0.000001),"+mm+",'distance_accuracy_value','')");
 const ctx=add("(GEOMETRIC_REPRESENTATION_CONTEXT(3) GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT(("+tol+")) GLOBAL_UNIT_ASSIGNED_CONTEXT(("+mm+","+rad+","+sr+")) REPRESENTATION_CONTEXT('','3D'))");
 const origin=add("CARTESIAN_POINT('',(0.,0.,0.))"),z=add("DIRECTION('',(0.,0.,1.))"),x=add("DIRECTION('',(1.,0.,0.))");
 const axis=add("AXIS2_PLACEMENT_3D('',"+origin+","+z+","+x+")");
 const bodies=parts.map(p=>{
  const points=p.vertices.map(v=>add("CARTESIAN_POINT('',("+v.map(real).join(',')+"))"));
  const faces=p.triangles.map(tri=>{const loop=add("POLY_LOOP('',("+tri.map(i=>points[i]).join(',')+"))");const bound=add("FACE_OUTER_BOUND('',"+loop+",.T.)");return add("FACE('',("+bound+"))");});
  const shell=add("CLOSED_SHELL('',("+faces.join(',')+"))");
  return add("FACETED_BREP('"+humanName(p)+"',"+shell+")");
 });
 const repr=add("FACETED_BREP_SHAPE_REPRESENTATION('',("+[axis,...bodies].join(',')+"),"+ctx+")");
 add("SHAPE_DEFINITION_REPRESENTATION("+shape+","+repr+")");
 return "ISO-10303-21;\nHEADER;\nFILE_DESCRIPTION(('Photo-calibrated faceted CAD, millimetres'),'2;1');\nFILE_NAME('ring.step','" + new Date().toISOString().slice(0,19) + "',('BRIGHTAL'),('BRIGHTAL'),'BRIGHTAL','BRIGHTAL','');\nFILE_SCHEMA(('CONFIG_CONTROL_DESIGN'));\nENDSEC;\nDATA;\n"+lines.join('\n')+"\nENDSEC;\nEND-ISO-10303-21;\n";
}
function threeMf(parts,metal){
 const colors=colours(metal);
 const model='<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources><basematerials id="1">'+colors.map((c,i)=>'<base name="'+['Gold','Pink diamond','White diamond'][i]+'" displaycolor="#'+c+'FF"/>').join('')+'</basematerials>'+parts.map((p,i)=>'<object id="'+(i+2)+'" type="model" name="'+humanName(p)+'" pid="1" pindex="'+materialIndex(p)+'"><mesh><vertices>'+p.vertices.map(([x,y,z])=>'<vertex x="'+x+'" y="'+y+'" z="'+z+'"/>').join('')+'</vertices><triangles>'+p.triangles.map(([a,b,c])=>'<triangle v1="'+a+'" v2="'+b+'" v3="'+c+'"/>').join('')+'</triangles></mesh></object>').join('')+'</resources><build>'+parts.map((_,i)=>'<item objectid="'+(i+2)+'"/>').join('')+'</build></model>';
 return zipSync({'[Content_Types].xml':strToU8('<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'),'_rels/.rels':strToU8('<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'),'3D/3dmodel.model':strToU8(model)},{level:3});
}
function colorObj(obj,metal){
 const names=['gold_setting','pink_diamond','white_diamond'],colors=colours(metal);
 const mtl=colors.map((hex,i)=>'newmtl '+names[i]+'\nKd '+[0,2,4].map(n=>(parseInt(hex.slice(n,n+2),16)/255).toFixed(6)).join(' ')+'\nKs 0.9 0.9 0.9\nNs 150\n').join('\n');
 return {obj:'mtllib ring-materials.mtl\n'+obj.replace(/^o (.+)$/gm,(_,name)=>'o '+name+'\nusemtl '+names[materialIndex({name})]),mtl};
}
function facetedExports(obj,metal){
 const parts=parseObj(obj),colored=colorObj(obj,metal);
 return {step:step(parts),threeMf:threeMf(parts,metal),...colored};
}
module.exports={facetedExports,parseObj};
