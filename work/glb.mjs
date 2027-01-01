import {batches,bytes,instances} from './mesh.mjs';
import {addViews} from './viewpoints.mjs';
const pad=n=>(n+3)&~3;
export function encode(viewer,cameras,hall=null,finalize=null){
  const gl={asset:{version:'2.0',generator:'SDUST Qingdao · Campus Walk',copyright:'Map features © OpenStreetMap contributors (ODbL 1.0) · https://www.openstreetmap.org/copyright · Mapzen Terrain Tiles · global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey · CMAB (Zhang, Zhao & Long, 2025) doi:10.6084/m9.figshare.27992417, CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ · cropped, reprojected and simplified for context'},scene:0,scenes:[{name:'山东科技大学 · 青岛校区',nodes:[]}],nodes:[],meshes:[],materials:[],bufferViews:[],accessors:[],images:[],textures:[],samplers:[{wrapS:10497,wrapT:10497,magFilter:9729,minFilter:9987}],buffers:[]};
  let chunks=[],off=0,materials=new Map(),images=new Map(),trees=new Map(),groupNodes=new Map();
  function view(array,target){
    const buf=Buffer.from(array.buffer,array.byteOffset,array.byteLength),idx=gl.bufferViews.length;
    gl.bufferViews.push({buffer:0,byteOffset:off,byteLength:buf.length,target});
    chunks.push(buf);if(buf.length%4)chunks.push(Buffer.alloc(pad(buf.length)-buf.length));
    off+=pad(buf.length);return idx;
  }
  function acc(array,type,k,ct=5126,norm=false,minmax=false){
    let a={bufferView:view(array,k===1?34963:34962),componentType:ct,type,count:array.length/k};
    if(norm)a.normalized=true;
    if(minmax){a.min=Array(k).fill(Infinity);a.max=Array(k).fill(-Infinity);
      for(let i=0;i<array.length;i++){if(!Number.isFinite(array[i]))throw new Error('Invalid model vertex '+i);const j=i%k;
      a.min[j]=Math.min(array[i],a.min[j]);a.max[j]=Math.max(array[i],a.max[j])}}
    return gl.accessors.push(a)-1;
  }
  function material(tex,kind){
    const bronze=kind.startsWith('proto_bronze');
    const shelter=kind.endsWith('／点支玻璃雨篷');
    const enamel=kind==='proto_yanHips'?'砚湖 · 琉璃瓦':kind==='proto_yanPosts'?'砚湖 · 朱漆':kind.endsWith('汀步 · 不锈钢扶手')?'砚湖 · 不锈钢':null;
    const inside=kind.startsWith('图书馆室内／')?kind.split('／').at(-1):hall?.components[kind]?.[0];
    const street=kind.startsWith('北门小吃街／')||kind.startsWith('proto_street');
    const glazing=kind.includes('镀膜玻璃'),key=street?(kind.endsWith('渭河路过街地道')?'地道 · ':'北街 · ')+(glazing?'镀膜玻璃':tex||'建筑'):inside?'室内 · '+inside+(tex?' · '+tex:''):shelter?'点支玻璃雨篷':glazing?'镀膜玻璃':bronze?'名人园 · 铸铜':enamel||tex;
    if(materials.has(key))return materials.get(key);
    let mat={name:tex||'建筑与景观',doubleSided:true,pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:tex==='湖水'?.32:.87}};
    if(tex){
      if(!bytes.has(tex))throw new Error('Missing material “'+tex+'” in '+kind);
      const {data,mask}=bytes.get(tex);
      // A single identical atlas may feed unlit signs, LED walls and books.
      // Its pixels should be stored and decoded only once per export.
      if(!images.has(tex)){
        const img=gl.images.push({name:tex,mimeType:'image/png',bufferView:view(data)})-1;
        images.set(tex,gl.textures.push({source:img,sampler:0})-1);
      }
      mat.pbrMetallicRoughness.baseColorTexture={index:images.get(tex)};
      if(mask){mat.alphaMode='MASK';mat.alphaCutoff=.38}
    }
    if(street&&!viewer)mat.name=key.replace('北街 · 北街 · ','北街 · ');
    if(street&&tex==='北街 · 顶灯')mat.emissiveFactor=[1,.92,.81];
    if(street&&tex?.startsWith('标识_北街')){
      mat.emissiveTexture=mat.pbrMetallicRoughness.baseColorTexture;
      mat.emissiveFactor=[.235,.213,.183]
    }
    if(inside){
      mat.name=key;
      mat.extras={inside};
      const p=mat.pbrMetallicRoughness;
      if(inside==='清玻璃'){mat.alphaMode='BLEND';Object.assign(p,{baseColorFactor:[1,1,1,.19],roughnessFactor:.09,metallicFactor:.16})}
      if(inside==='磨砂隔板'||inside==='茶色玻璃'){
        const opal=inside==='磨砂隔板';
        mat.alphaMode='BLEND';Object.assign(p,{baseColorFactor:[1,1,1,opal?.82:.46],roughnessFactor:opal?.66:.12,metallicFactor:.08})
      }
      if(inside==='照明'){
        mat.emissiveFactor=p.baseColorTexture?[.29,.29,.29]:[.73,.72,.68];
        if(p.baseColorTexture)mat.emissiveTexture={index:p.baseColorTexture.index};
        p.roughnessFactor=p.baseColorTexture?.84:.34
      }
      if(inside==='阅读灯'){mat.emissiveFactor=[.079,.077,.074];p.roughnessFactor=.54}
      if(inside==='窗景'){mat.emissiveFactor=[.28,.36,.42]}
      if(inside==='木皮'||inside==='木地板')p.roughnessFactor=.48;
      if(inside==='抛光砖'||inside==='米黄石材')p.roughnessFactor=.247;
      if(inside==='卫生陶瓷')Object.assign(p,{roughnessFactor:.169,metallicFactor:.038});
      if(inside==='墙面瓷砖')p.roughnessFactor=.267;
      if(inside==='银镜玻璃')Object.assign(p,{metallicFactor:.927,roughnessFactor:.068});
      if(inside==='黑镜钢')Object.assign(p,{metallicFactor:.69,roughnessFactor:.135});
      if(inside==='深啡洞石')p.roughnessFactor=.264;
      if(inside==='电梯门钢')Object.assign(p,{metallicFactor:.732,roughnessFactor:.217});
      if(inside==='红木漆'||inside==='栗木端板')p.roughnessFactor=inside==='红木漆'?.254:.412;
      if(inside==='拉丝钢'){p.metallicFactor=.53;p.roughnessFactor=.319}
    }
    if(shelter){mat.name=key;mat.alphaMode='BLEND';Object.assign(mat.pbrMetallicRoughness,{baseColorFactor:[1,1,1,.396],metallicFactor:.162,roughnessFactor:.168})}
    if(bronze){mat.name=key;mat.pbrMetallicRoughness.metallicFactor=.56;mat.pbrMetallicRoughness.roughnessFactor=.522}
    if(enamel){
      const steel=enamel.endsWith('不锈钢');
      mat.name=enamel;
      Object.assign(mat.pbrMetallicRoughness,{metallicFactor:steel?.83:.031,roughnessFactor:steel?.234:.386})
    }
    if(glazing){mat.name=street&&!viewer?'北街 · 镀膜玻璃':'镀膜玻璃';mat.pbrMetallicRoughness.metallicFactor=.48;mat.pbrMetallicRoughness.roughnessFactor=.17}
    const i=gl.materials.push(mat)-1;materials.set(key,i);return i;
  }
  let total=0;
  for(const [key,b] of batches){
    if(!b.idx.length)continue;
    const n=b.p.length/3,small=n<65535;total+=b.idx.length/3;
    let attr={POSITION:acc(new Float32Array(b.p),'VEC3',3,5126,false,true),
      NORMAL:acc(new Float32Array(b.n),'VEC3',3),COLOR_0:acc(new Uint8Array(b.c),'VEC4',4,5121,true)};
    if(b.tex)attr.TEXCOORD_0=acc(new Float32Array(b.uv),'VEC2',2);
    const prim={attributes:attr,indices:acc(small?new Uint16Array(b.idx):new Uint32Array(b.idx),'SCALAR',1,small?5123:5125),material:material(b.tex,b.name)};
    const mesh=gl.meshes.push({name:b.name,primitives:[prim]})-1;
    if(b.name.startsWith('proto_')){
      trees.set(b.name,mesh);
      if(viewer)gl.scenes[0].nodes.push(gl.nodes.push({mesh,name:b.name,extras:{proto:b.name}})-1);
    }else{
      let cat=b.name.split('／')[0];
      if(!groupNodes.has(cat)){const node={name:cat,children:[]};groupNodes.set(cat,node);gl.scenes[0].nodes.push(gl.nodes.push(node)-1)}
      groupNodes.get(cat).children.push(gl.nodes.push({mesh,name:b.name+(b.tex?' · '+b.tex:''),extras:{kind:b.name,tex:b.tex||''}})-1);
    }
  }
  if(!viewer){
    addViews(gl,cameras);
    const forest={name:'绿化与设施',children:[]};gl.scenes[0].nodes.push(gl.nodes.push(forest)-1);
    let part=0;
    for(const [name,x,y,z,s,a,sy] of instances){
      if(!trees.has(name))throw Error('no mesh '+name);
      const node={mesh:trees.get(name),translation:[x,y,z],rotation:[0,Math.sin(a/2),0,Math.cos(a/2)],scale:[s,sy,s]};
      if(hall&&name.startsWith("proto_lib")){
        const [floor,id]=hall.fittings[part++];
        if(name!==id)throw Error("Interior placement mismatch");
        node.extras={floor};
      }
      forest.children.push(gl.nodes.push(node)-1);
    }
  }
  gl.buffers.push({byteLength:off});
  if(finalize)finalize(gl);
  let str=Buffer.from(JSON.stringify(gl)),js=Buffer.alloc(pad(str.length),32);str.copy(js);
  const header=Buffer.alloc(20);header.write('glTF');header.writeUInt32LE(2,4);header.writeUInt32LE(28+js.length+off,8);header.writeUInt32LE(js.length,12);header.write('JSON',16);
  const bin=Buffer.alloc(8);bin.writeUInt32LE(off,0);bin.write('BIN\0',4);
  console.log({viewer,triangles:total,instances:instances.length,meshes:gl.meshes.length,MB:((28+js.length+off)/1048576).toFixed(2)});
  return Buffer.concat([header,js,bin,...chunks]);
}
