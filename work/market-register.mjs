// Model inventory. Row numbers are editable module indices, never street
// addresses. Keep unknown names empty. Use the gallery and camera order.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {storeWalk} from './market-doors.js';
const base='../outputs/';
const {street}=JSON.parse(readFileSync('modeldata.json','utf8'));
const cameras=JSON.parse(readFileSync(base+'北门小吃街视角.json','utf8')).filter(c=>c.kind==='店招');
const doors=storeWalk(street);
const east='https://qd.58.com/shangpu/89407795245532x.shtml';
const west='https://qd.58.com/shangpu/86699993793500x.shtml';
const canopy='https://www.douyin.com/video/7473361539278359865';
const entry='https://yyl.sdust.edu.cn/';
const headings=['模型街段','沿排方向','模型序号','门面或摊位','招牌辨认或品类','核对范围','模型面宽_米','模型中心X_米向东','模型中心Y_米向北','独立工程镜头','离线网页参数','资料链接','时间说明'];
const records=[],found=new Set();
function add(row,i,kind,name,width,a,x,z,note,url){
 const j=name?doors.findIndex(q=>q.name===name):-1;
 if(name){
    assert(j>=0&&!found.has(name),name);found.add(name);
    assert(cameras[j].name.includes(name)&&cameras[j].shop===j)
 }
 const tag=name?cameras[j].name.split(' ')[0]:'';
 const time=url===east?'页面更新于 2026-12-19，拍摄日未知':url===west?'页面更新于 2026-12-21，拍摄日未知':url===canopy?'图集发布于 2025-02-20，现状待核':'全景日期待核';
 const dir=Math.abs(Math.sin(a))>.707?(a>0?'由南到北':'由北到南'):(Math.cos(a)>0?'由西到东':'由东到西');
 records.push([row,dir,i+1,kind,name,note,width.toFixed(2),x.toFixed(2),(-z).toFixed(2),tag,name?'?shop='+j:'',url,time])
}
for(const row of new Set(street.bays.map(q=>q.row))){
 const isEast=row==='八号楼南面';
 for(const [i,q] of street.bays.filter(b=>b.row===row).entries()){
   let note=isEast?'组照可见相对次序，面宽按窗柱与照片估算':'公寓侧实拍可见，不同街段间距为估算';
   if(!q.name)note='店招未辨清，分隔与配色为估算';
   if(q.name==='刘八两牛肉板面')note='首字较模糊，读法待核';
   if(q.name==='正新鸡排')note='照片可见，挂牌面宽 4 米，与模型可见宽度口径待核';
   add(isEast?row:'天和公寓沿街',i,'固定店面',q.name,q.width,q.a,...q.xz,note,isEast?east:west)
 }
}
for(const q of street.kiosks){
 let url=q.row==='北段条纹棚'?canopy:q.row.startsWith('巷中')?west:['冰糖葫芦转角','渭河路北侧摊','八号楼西墙蓝黄亭'].includes(q.row)?east:entry;
 for(let i=0;i<q.n;i++){
    const w=q.width/q.n,u=(i+.5)*w,name=q.titles[i]||'';
    const note=!name?'无可确认摊名，数量和位置为估算':q.row==='冰糖葫芦转角'?'黄底摊牌及挡墩可见，仅标品类，位置为估算':q.row==='北段条纹棚'?'图集可见店招或品类，所在街段及现状待核':'公寓侧实拍可见相对方向，具体摊位编号为估算';
    add(q.row,i,'摊位',name,w,q.a,q.start[0]+u*Math.cos(q.a),q.start[1]-u*Math.sin(q.a),note,url)
 }
}
assert.equal(records.length,110);
assert.equal(found.size,doors.length);
assert.equal(found.size,cameras.length);
const quote=s=>'"'+String(s).replaceAll('"','""')+'"';
writeFileSync(base+'北门小吃街门面核对表.csv','\uFEFF'+[headings,...records].map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n');
console.log('Street register:',records.length,'modules and',found.size,'sign cameras')
