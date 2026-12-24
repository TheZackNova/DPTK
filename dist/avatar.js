// DPTK avatar.js 1.0.0
(() => {
const W=window.parent,D=W.document;
const style=D.createElement('style');style.textContent=".dp-art-view{color:#f7dfad;background:#182524;border:1px solid #b9986c;padding:12px;width:min(470px,90vw);max-height:92vh;margin:auto}.dp-art-view::backdrop{background:#091011c9}.dp-art-view>img{display:block;width:100%;height:min(62vh,620px);object-fit:contain;margin:8px auto}.dp-art-view div{display:flex;align-items:center;justify-content:space-evenly;gap:7px}.dp-art-view button,.dp-face{cursor:pointer;background:#2e3e38;color:#efd59b;border:1px solid #ab946d;padding:5px}.dp-face{float:left;margin-right:6px;border-radius:50%;padding:0;width:32px;height:32px;overflow:hidden}.dp-face img{width:100%;height:100%;object-fit:cover;object-position:50% 23%}[data-gallery]{cursor:pointer}[data-original-name]{object-position:50% 23%}\n";D.head.append(style);window.addEventListener('pagehide',()=>style.remove(),{once:true});
function installGallery(doc,host,openInParent){
  const drawer=doc.createElement('dialog');drawer.className='dp-art-view';drawer.setAttribute('aria-label','Ảnh đại diện nhân vật');
  const picture=doc.createElement('img'),caption=doc.createElement('strong'),close=doc.createElement('button');
  close.type='button';close.textContent='Đóng';close.onclick=()=>drawer.close();
  const bar=doc.createElement('div');bar.append(close);drawer.append(caption,picture,bar);
  function showName(name){
    caption.textContent=name;picture.alt=name+'Ảnh đại diện';picture.src=host.portraitUrl(name);
    if(!drawer.isConnected)doc.body.append(drawer);
    if(!drawer.open)drawer.showModal();
  }
  if(!openInParent)host.showPortrait=showName;
  function show(e){
    if(e.type==='keydown'&&!['Enter',' '].includes(e.key))return;
    const el=e.composedPath().find(n=>n?.dataset?.gallery);
    if(!el||!host.portraitList(el.dataset.gallery).length)return;
    e.preventDefault();e.stopPropagation();(openInParent||showName)(el.dataset.gallery);
  }
  doc.addEventListener('click',show,true);doc.addEventListener('keydown',show,true);
  return ()=>{doc.removeEventListener('click',show,true);doc.removeEventListener('keydown',show,true);drawer.remove();};
}
const host={}, portraitAssets={"base":"https://cdn.jsdelivr.net/gh/Jzilan/OOO@8f02eec4bb2a43661583cdbbd199a966c8cacff8/doupo/","characters":{"Vân Vận":["avatars/云韵.webp"],"Tiểu Y Tiên":["avatars/小医仙.webp"],"Mỹ Đỗ Toa":["avatars/美杜莎.webp"],"Mộ Thanh Loan":["avatars/慕青鸾.webp"],"Tào Dĩnh":["avatars/曹颖.webp"],"Nguyệt Nhi":["avatars/月儿.webp"],"Nguyệt Mị":["avatars/月媚.webp"],"Liễu Phi Nhi":["avatars/柳菲儿.webp"],"Hổ Gia":["avatars/琥嘉.webp"],"Tử Nghiên":["avatars/紫妍.webp"],"Nạp Lan Yên Nhiên":["avatars/纳兰嫣然.webp"],"Nhược Lâm":["avatars/若琳.webp"],"Tiêu Ngọc":["avatars/萧玉.webp"],"Tiêu Huân Nhi":["avatars/萧薰儿.webp"],"Nhã Phi":["avatars/雅妃.webp"],"Thanh Lân":["avatars/青鳞.webp"],"Đan Thần":["avatars/丹晨.webp"],"Đạo sư Lăng":["avatars/凌导师.webp"],"Phượng Thanh Nhi":["avatars/凤清儿.webp"],"Hoàng Hiên":["avatars/凰轩.webp"],"Đường Hỏa Nhi":["avatars/唐火儿.webp"],"Liễu Phi":["avatars/柳菲.webp"],"Hân Lam":["avatars/欣蓝.webp"],"La Tiểu Yêu":["avatars/罗小夭.webp"],"Phi Nhi":["avatars/菲儿.webp"],"Tiêu Tiêu":["avatars/萧潇.webp"],"Vân Sơn":["avatars/云山.webp"],"Tu La":["avatars/修罗.webp"],"Cổ Hà":["avatars/古河.webp"],"Địa Ma lão tổ":["avatars/地魔老祖.webp"],"Thiên Hỏa Tôn Giả":["avatars/天火尊者.webp"],"Mộ Cốt lão nhân":["avatars/慕骨老人.webp"],"Trích Tinh Tôn Giả":["avatars/摘星尊者.webp"],"Hải Ba Đông":["avatars/海波东.webp"],"Dược Lão":["avatars/药老.webp"],"Tiêu Viêm":["avatars/萧炎.webp"],"Tiêu Huyền":["avatars/萧玄.webp"],"Huyết Đao Thánh Giả":["avatars/血刀圣者.webp"],"Hồn Thiên Đế":["avatars/魂天帝.webp"],"Hoa Ngọc":["avatars/花玉.webp"],"Mễ Đặc Nhĩ·Đằng Sơn":["avatars/米特尔·腾山.webp"],"Thống lĩnh Hắc Yên Quân":["avatars/黑湮军统领.webp"]},"aliases":{"Thải Lân (Mỹ Đỗ Toa)":"Mỹ Đỗ Toa","Nữ vương Mỹ Đỗ Toa":"Mỹ Đỗ Toa","Thải Lân":"Mỹ Đỗ Toa","Tiêu Huân Nhi (Huân Nhi)":"Tiêu Huân Nhi","Tiêu Huân Nhi":"Tiêu Huân Nhi","Huân Nhi":"Tiêu Huân Nhi","Huân Nhi":"Tiêu Huân Nhi","Cổ Huân Nhi":"Tiêu Huân Nhi","Tử Nghiên":"Tử Nghiên","Dược Trần":"Dược Lão","Dược Tôn Giả":"Dược Lão","Băng Hoàng":"Hải Ba Đông","Thiên Hỏa Tôn Giả":"Thiên Hỏa Tôn Giả","Diệu Thiên Hỏa":"Thiên Hỏa Tôn Giả","Diệu lão tiên sinh":"Thiên Hỏa Tôn Giả","Đằng Sơn":"Mễ Đặc Nhĩ·Đằng Sơn"}};
const portraitName=name=>{
  const clean=String(name||'').normalize('NFC').replace(/[\u200B-\u200D\uFEFF]/gu,'').replace(/\s+/gu,' ').trim();
  return portraitAssets.aliases[clean]||clean;
};
host.portraitNames=Object.keys(portraitAssets.characters);
host.portraitAliases=portraitAssets.aliases;
host.portraitName=portraitName;
host.portraitList=name=>portraitAssets.characters[portraitName(name)]||[];
host.portraitUrl=name=>{
  const file=host.portraitList(name)[0];
  return file?portraitAssets.base+file:'';
};
W.__doupoArt=host;
const disposeViewer=installGallery(D,host);
W.dispatchEvent(new W.Event('doupo-art'));
window.addEventListener('pagehide',()=>{
  disposeViewer();
  if(W.__doupoArt===host){delete W.__doupoArt;W.dispatchEvent(new W.Event('doupo-art'));}
},{once:true});

})();
// DPTK het file
