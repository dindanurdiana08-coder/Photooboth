'use strict';
// Tambahkan file milikmu di sini, mis. backgrounds:['assets/bg.png']. Frame: PNG transparan.
const CONFIG={backgrounds:["assets/backgrounds/bagroundjeans.png", "assets/backgrounds/bagroundlove.jpg", "assets/backgrounds/bagroundpiring.jpg", "assets/backgrounds/bagroundsapi.jpg", "assets/backgrounds/bagroundspider.png", "assets/backgrounds/bagroundspiderr.jpg", "assets/backgrounds/bagroundtoys.png"],
 // Frame khusus. x,y = TITIK TENGAH slot dalam piksel gambar frame; rotate dalam derajat.
 frames:[{src:'assets/frames/frame.png',count:3,w:1152,h:2048,slots:[
  {x:564,y:324,width:432,height:444,rotate:-13.4},
  {x:828,y:873,width:416,height:427,rotate:19.2},
  {x:601,y:1472,width:436,height:447,rotate:-12.6}]}],
 stickers:["assets/filters/srickercinema.png", "assets/filters/sticker2027.jpg", "assets/filters/stickerjerapah.jpg", "assets/filters/stickerkacamata.jpg", "assets/filters/stickerkertas.png", "assets/filters/stickerkucing1.png", "assets/filters/stickerkucing2.png", "assets/filters/stickerpita.png", "assets/filters/stickerrobekan2.png", "assets/filters/stickerscene.png", "assets/filters/stickerstar.png", "assets/filters/stickertopi.png"],

 colors:['#FFFFFF','#111111','#F5E9D7','#6B4A3A','#F8E5E8','#D99AAA','#C93B3B','#E98A45','#F4D872','#A9C3A0','#A9C7E8','#C5B3E0'],
 gradients:[['#F8E5E8','#FFF8F5'],['#E9BFCB','#F5E9D7'],['#C5B3E0','#F8E5E8'],['#A9C7E8','#FFF8F5']]};
const $=s=>document.querySelector(s),wait=ms=>new Promise(r=>setTimeout(r,ms));
const el=(tag,text,fn)=>{const e=document.createElement(tag);e.textContent=text;if(fn)e.onclick=fn;return e};
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});

/* Bahasa */
const EN={'Jepret':'Snap','Hangat':'Warm','Terang':'Bright','Asli':'Original','Cerah':'Vivid','Sejuk':'Cool','Lembut':'Soft','Pudar':'Faded','Jadul':'Retro','Hitam Putih':'B&W','Kertas':'Paper','Warna':'Color','Bingkai':'Frame','Tanggal':'Date','Unduh GIF':'Download GIF','Geser kolase atau tarik titik sudutnya.':'Drag the collage or pull its corners.',
'Foto ini tidak punya rekaman live. Ambil ulang dengan kamera.':'No live recording for these photos. Retake with the camera.','GIF gagal dibuat. PNG tetap bisa disimpan.':'GIF failed. You can still save the PNG.','Tanpa frame gambar':'No image frame','Jumlah foto':'Number of photos','Mulai':'Start','Kolase':'Collage','Dari Galeri':'From Gallery','Buat Acara':'Create Event','Pengaturan':'Settings','Riwayat':'History',
'Foto berikutnya':'Next photo','Batal':'Cancel','Pilih foto terbaik':'Pick your best photos','Foto ulang':'Retake','Lanjut edit':'Edit','Keluar':'Exit','Selesai':'Done',
'Ukuran':'Size','Putar':'Rotate','Duplikat':'Duplicate','Ke depan':'Forward','Ke belakang':'Backward','Hapus':'Delete','Ukuran kertas':'Paper size','Warna & gradasi':'Colors & backgrounds','Bingkai foto':'Photo frame','Hiasan':'Decorations','Teks':'Text','Tambah Teks':'Add Text',
'Unduh PNG':'Download PNG','Unduh JPG':'Download JPG','Unduh video':'Download video','Foto lagi':'Take more','Kembali ke awal':'Home','Tersimpan di perangkat ini saja.':'Saved on this device only.','Kembali':'Back','Tutup':'Close','Simpan':'Save',
'Nama acara':'Event name','Warna frame':'Frame color','Nama acara tercetak di foto. Tautan dan QR untuk tamu belum tersedia.':'The event name is printed on photos. Guest links and QR are not available yet.','Buka Acara':'Open Event',
'3 detik':'3 sec','5 detik':'5 sec','10 detik':'10 sec','Ide pose':'Pose ideas','Sembunyikan':'Hide','Tampilkan':'Show','Lampu layar':'Screen light','Mati':'Off','Berkedip':'Flash','Terus menyala':'Always on','Lensa':'Lens','Biasa':'Normal','Kamera':'Camera','Depan':'Front','Belakang':'Back','Foto cadangan':'Extra shots','Otomatis':'Auto','Ketuk untuk lanjut':'Tap to continue','Rekam gerakan':'Record motion','Nyala':'On','Hasil seperti cermin':'Mirrored result','Suara hitung mundur':'Countdown sound',
'Sudut kotak':'Square corners','Sudut bulat':'Round corners','Tanpa':'None','Tipis':'Thin','Tebal':'Thick','Putus-putus':'Dashed','Persegi 1:1':'Square 1:1','pita':'ribbon','bunga':'flower','hati':'heart','Miring':'Italic','Tebalkan':'Bold','Garis putih':'White outline','Garis hitam':'Black outline','Bayangan':'Shadow',
'dari':'of','dipilih':'selected','Foto':'Photo','Membuka kamera…':'Opening camera…','Kamera tidak bisa dibuka. Izinkan akses kamera dan buka lewat HTTPS.':'Cannot open the camera. Allow camera access and use HTTPS.','File tidak bisa dibaca:':'Cannot read file:','Riwayat gagal disimpan (penyimpanan penuh atau mode privat). Unduh hasilmu sekarang.':'Could not save to history. Download your result now.','Belum ada foto. Mulai sesi pertamamu ♡':'No photos yet. Start your first session ♡','Hapus foto ini?':'Delete this photo?',
'Senyum manis ♡':'Sweet smile ♡','Peace ✌️':'Peace ✌️','Bentuk hati dengan tangan':'Hand heart','Pipi gembung':'Puffy cheeks','Kedip satu mata':'Wink','Tangan di dagu':'Hand on chin','Ketawa lepas':'Big laugh','Gaya candid':'Candid'};
let lang='id';try{lang=localStorage.getItem('dysnapLang')||'id'}catch{}
const t=s=>lang==='en'&&EN[s]||s;
let nodes;
function applyLang(){if(!nodes){nodes=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let n;n=w.nextNode();)if(EN[n.data.trim()])nodes.push([n,n.data])}
 nodes.forEach(([n,o])=>n.data=o.replace(o.trim(),()=>t(o.trim())));document.documentElement.lang=lang;$('#lang').textContent=lang==='id'?'EN':'ID'}

/* Pengaturan */
const OPTS={timer:['Timer',{3:'3 detik',5:'5 detik',10:'10 detik'}],pose:['Ide pose',{0:'Sembunyikan',1:'Tampilkan'}],
 lamp:['Lampu layar',{off:'Mati',warm:'Hangat',on:'Terang'}],lens:['Lensa',{normal:'Biasa',fish:'Fish eye'}],
 cam:['Kamera',{user:'Depan',environment:'Belakang'}],extra:['Foto cadangan',{0:'Mati',2:'+2',4:'+4'}],
 next:['Foto berikutnya',{auto:'Otomatis',tap:'Ketuk untuk lanjut'}],rec:['Rekam gerakan',{0:'Mati',1:'Nyala'}],
 mirror:['Hasil seperti cermin',{0:'Mati',1:'Nyala'}],sound:['Suara hitung mundur',{0:'Mati',1:'Nyala'}]};
let S={timer:'3',pose:'1',lamp:'off',lens:'normal',cam:'user',extra:'0',next:'auto',rec:'0',mirror:'1',sound:'1'};
try{Object.assign(S,JSON.parse(localStorage.getItem('dysnap')))}catch{}
if(S.lamp==='blink')S.lamp='off';
for(const[k,[name,o]]of Object.entries(OPTS)){const l=el('label',name),s=el('select','');s.id='set-'+k;
 for(const[v,t]of Object.entries(o))s.add(new Option(t,v));s.value=S[k];
 s.onchange=()=>{S[k]=s.value;try{localStorage.setItem('dysnap',JSON.stringify(S))}catch{}};l.append(s);$('#settings').append(l)}

/* Navigasi & logo partikel */
let count=4,ev=null,shots=[],photos=[],picked=[],video=null,anim=0;
function show(id){document.querySelectorAll('.screen').forEach(s=>s.hidden=s.id!==id);scrollTo(0,0);
 cancelAnimationFrame(anim);if(id==='home'){ev=null;logo()}}
function logo(){const c=$('#logo'),w=c.clientWidth,h=150,d=Math.min(devicePixelRatio,2),x=c.getContext('2d');
 c.width=w*d;c.height=h*d;const o=canvas(w,h),q=o.getContext('2d',{willReadFrequently:true});
 q.font=`700 ${Math.min(w/3.6,108)}px "Cormorant Garamond",serif`;q.textAlign='center';q.textBaseline='middle';q.fillText('DysNap',w/2,h/2);
 const data=q.getImageData(0,0,w,h).data,p=[];
 for(let j=0;j<h;j+=3)for(let i=0;i<w;i+=3)if(data[(j*w+i)*4+3]>120)p.push({x:Math.random()*w,y:Math.random()*h,tx:i,ty:j,f:Math.random()*6});
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 (function draw(t=0){x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
  p.forEach((a,i)=>{a.x+=(a.tx-a.x)*(still?1:.08);a.y+=(a.ty-a.y)*(still?1:.08);x.fillStyle=i%3?'#C47F93':'#D99AAA';
   x.fillRect(a.x+(still?0:Math.sin(t/500+a.f)*.6),a.y,2.6,2.6)});
  if(!still)anim=requestAnimationFrame(draw)})()}

/* Kamera */
let run=0,stream,recorder,clip,audio,resume;
const view=$('#view'),vx=view.getContext('2d',{willReadFrequently:true}),work=canvas(1,1),wx=work.getContext('2d',{willReadFrequently:true});
let map,mapKey,zoom=1,retaking=null;const raw=canvas(1,1),rx=raw.getContext('2d');
/* Filter: [saturasi, kontras, terang, R, G, B] */
const FILTERS={'Asli':[1,1,0,1,1,1],'Cerah':[1.1,1.05,18,1,1,1],'Hangat':[1.05,1,4,1.1,1.02,.9],'Sejuk':[1,1,4,.92,1,1.12],'Lembut':[.92,.9,16,1.03,1,1],'Pudar':[.65,.82,22,1,1,1],'Film':[.9,1.12,4,1.06,1,.92],'Jadul':[.25,.95,10,1.15,1,.8],'Hitam Putih':[0,1,0,1,1,1],'Noir':[0,1.45,-12,1,1,1],'Pop':[1.5,1.18,4,1,1,1]};
function tint(x,w,h,name){if(!FILTERS[name]||name==='Asli')return;const[s,c,a,...m]=FILTERS[name],img=x.getImageData(0,0,w,h),d=img.data;
 for(let i=0;i<d.length;i+=4){const l=.3*d[i]+.59*d[i+1]+.11*d[i+2];for(let k=0;k<3;k++)d[i+k]=((l+(d[i+k]-l)*s)*m[k]-128)*c+128+a}x.putImageData(img,0,0)}
const cache=new WeakMap;
function filtered(p,name){let m=cache.get(p);if(!m)cache.set(p,m={});if(!m[name]){const c=canvas(p.width,p.height),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(p,0,0);tint(x,c.width,c.height,name);m[name]=c}return m[name]}
function grab(max){const k=Math.min(1,max/raw.width),c=canvas(raw.width*k,raw.height*k),x=c.getContext('2d');
 if(S.cam==='user'&&S.mirror!=='1'){x.translate(c.width,0);x.scale(-1,1)}x.drawImage(raw,0,0,c.width,c.height);return c}
function drawGrid(){const g=$('#grid');if(g.hidden||g.width===view.width&&g.height===view.height)return;g.width=view.width;g.height=view.height;const x=g.getContext('2d');x.fillStyle='#fffc';for(const i of[1,2]){x.fillRect(g.width*i/3,0,2,g.height);x.fillRect(0,g.height*i/3,g.width,2)}}
function frame(){compose();drawGrid();if(raw.width!==view.width||raw.height!==view.height){raw.width=view.width;raw.height=view.height}rx.drawImage(view,0,0);tint(vx,view.width,view.height,S.filter)}
function compose(){const v=$('#video');if(!v.videoWidth)return;const fish=S.lens==='fish',w=fish?640:S.filter==='Asli'?v.videoWidth:Math.min(960,v.videoWidth),h=Math.round(w*v.videoHeight/v.videoWidth);
 if(view.width!==w||view.height!==h){view.width=work.width=w;view.height=work.height=h}
 wx.save();if(S.cam==='user'){wx.translate(w,0);wx.scale(-1,1)}const sw=v.videoWidth/zoom,sh=v.videoHeight/zoom;wx.drawImage(v,(v.videoWidth-sw)/2,(v.videoHeight-sh)/2,sw,sh,0,0,w,h);wx.restore();
 if(!fish)return vx.drawImage(work,0,0);
 if(mapKey!==w+'x'+h){mapKey=w+'x'+h;map=new Uint32Array(w*h);const cx=w/2,cy=h/2,R=Math.hypot(cx,cy);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=x-cx,dy=y-cy,k=.55+.45*(dx*dx+dy*dy)/(R*R);map[y*w+x]=Math.min(h-1,Math.max(0,cy+dy*k|0))*w+Math.min(w-1,Math.max(0,cx+dx*k|0))}}
 const src=new Uint32Array(wx.getImageData(0,0,w,h).data.buffer),out=vx.createImageData(w,h),o=new Uint32Array(out.data.buffer);
 for(let i=0;i<o.length;i++)o[i]=src[map[i]];vx.putImageData(out,0,0)}
function beep(f=660,t=.12){if(S.sound!=='1'||!audio)return;const o=audio.createOscillator(),g=audio.createGain();g.gain.value=.15;o.frequency.value=f;o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+t)}
function stopCam(){stream?.getTracks().forEach(t=>t.stop());stream=null;clearInterval(video);$('#camera').classList.remove('on','warm')}
const lampClass=()=>{$('#camera').classList.toggle('on',S.lamp==='on');$('#camera').classList.toggle('warm',S.lamp==='warm')};
const leave=()=>{if(retaking===null)return show('home');retaking=null;show('editor');ui()};
const POSES=['Senyum manis ♡','Peace ✌️','Bentuk hati dengan tangan','Pipi gembung','Kedip satu mata','Tangan di dagu','Ketawa lepas','Gaya candid'];
async function session(one=null){const me=++run;retaking=one;const got=[];if(one===null){shots=[];clip=null}audio||=new(window.AudioContext||window.webkitAudioContext)();audio.resume();
 show('camera');$('#progress').textContent=t('Membuka kamera…');$('#count').textContent=$('#pose').textContent='';$('#next').hidden=true;view.width=view.width;
 try{const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:S.cam,width:{ideal:1280},height:{ideal:960}}});
  if(me!==run)return s.getTracks().forEach(t=>t.stop());stream=s;$('#video').srcObject=s;await $('#video').play()}
 catch(e){if(me!==run)return;stopCam();alert(t('Kamera tidak bisa dibuka. Izinkan akses kamera dan buka lewat HTTPS.')+' ('+e.name+')');return leave()}
 video=setInterval(frame,50);await wait(700);if(me!==run)return;frame();lampClass();
 const total=one===null?count+ +S.extra:1;
 for(let i=0;i<total;i++){$('#progress').textContent=`${t('Foto')} ${i+1}/${total}`;
  if(!i||S.next==='tap'){$('#next').textContent=t(i?'Foto berikutnya':'Jepret');$('#next').hidden=false;await new Promise(ok=>resume=ok);$('#next').hidden=true;if(me!==run)return}
  if(!i&&one===null&&S.rec==='1'&&window.MediaRecorder&&view.captureStream){const parts=[];recorder=new MediaRecorder(view.captureStream(20));
   recorder.ondataavailable=e=>parts.push(e.data);const r=recorder;clip=new Promise(ok=>r.onstop=()=>ok(new Blob(parts,{type:r.mimeType})));r.start()}
  $('#pose').textContent=S.pose==='1'?t(POSES[i%POSES.length]):'';
  const live=[];
  for(let n=+S.timer;n;n--){$('#count').textContent=n;beep();if(n>1)await wait(1000);else for(let k=0;k<8;k++){await wait(150);if(me!==run)return;live.push(grab(480))}if(me!==run)return}
  $('#count').textContent='';$('#flash').classList.add('go');await wait(150);if(me!==run)return;
  frame();const c=grab(1280);c.live=live;got.push(c);beep(1200,.08);await wait(120);$('#flash').classList.remove('go');await wait(700);if(me!==run)return}
 if(recorder?.state==='recording')recorder.stop();stopCam();
 if(one!==null){photos[one]=got[0];return leave()}shots=got;picker()}
function picker(){show('pick');picked=shots.slice(0,count);drawPick()}
function drawPick(){$('#pickInfo').textContent=`${picked.length} ${t('dari')} ${count} ${t('dipilih')}`;$('#toEdit').disabled=picked.length!==count;$('#retake').hidden=!!shots.fromFile;
 $('#thumbs').replaceChildren(...shots.map(c=>{const b=el('button','',()=>{const i=picked.indexOf(c);if(i>=0)picked.splice(i,1);else if(picked.length<count)picked.push(c);drawPick()}),t=canvas(c.width,c.height);
  t.getContext('2d').drawImage(filtered(c,S.filter),0,0);b.append(t);const n=picked.indexOf(c);if(n>=0){b.className='on';b.append(el('b',n+1))}return b}))}

/* Galeri & kolase */
let fileMode;
const load=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src});
async function fromFiles(files){const out=[];for(const f of files){const u=URL.createObjectURL(f);
  try{const i=await load(u),k=Math.min(1,1600/Math.max(i.width,i.height)),c=canvas(i.width*k,i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);out.push(c)}
  catch{alert(t('File tidak bisa dibaca:')+' '+f.name)}URL.revokeObjectURL(u)}
 if(!out.length)return;clip=null;shots=out;shots.fromFile=true;
 if(fileMode==='collage'){count=Math.min(out.length,6);photos=out.slice(0,6);edit()}
 else{count=Math.min(count,out.length);picker()}}

/* Editor */
const sheet=$('#sheet'),base={paper:'strip',bg:'#F8E5E8',round:1,frame:'none',overlay:'',stickers:[],filter:'Asli',date:true,box:{x:0,y:0,k:1}};
let tab='Kertas',mode='strip',fi=null,area=null;
let D,hist,at,sel=-1,boxes=[];const imgs={};
const draft={font:'Poppins',color:'#493A40',b:false,i:false,outline:'',shadow:false};
const fontOf=(s,z)=>`${s.i?'italic ':''}${s.b?700:400} ${z}px "${s.font}",sans-serif`;
const loadFont=s=>document.fonts.load(fontOf(s,40),s.text||'Aa').catch(()=>{});
const svg=b=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">${b}</svg>`);
const ART={
 pita:svg('<path fill="#D99AAA" d="M50 45C30 15 5 20 8 45s25 20 42 5c17 15 39 20 42-5S70 15 50 45zM47 52L28 90l14-6 8 9 3-40zm6 0l19 38-14-6-8 9z"/>'),
 bunga:svg('<g fill="#E9BFCB"><circle cx="50" cy="24" r="21"/><circle cx="75" cy="43" r="21"/><circle cx="65" cy="73" r="21"/><circle cx="35" cy="73" r="21"/><circle cx="25" cy="43" r="21"/></g><circle cx="50" cy="51" r="14" fill="#FFF3B8"/>'),
 hati:svg('<path fill="#D99AAA" d="M50 88C-20 45 20-5 50 27 80-5 120 45 50 88z"/>')};
const src=s=>ART[s]||(CONFIG.stickers.includes(s)||CONFIG.backgrounds.includes(s)||CONFIG.frames.some(f=>f.src===s)?s:null);
async function need(s){if(src(s)&&!imgs[s])try{imgs[s]=await load(src(s))}catch{}}
function cover(x,i,a,b,w,h){const k=Math.max(w/i.width,h/i.height);x.drawImage(i,(i.width-w/k)/2,(i.height-h/k)/2,w/k,h/k,a,b,w,h)}
function render(mark=true,idx=fi){const n=photos.length,fr=CONFIG.frames.find(f=>f.src===D.overlay&&f.count===n&&imgs[f.src]),P=fr?[fr.w,fr.h]:{strip:[600,n*405+(n+1)*24+170],story:[1080,1920],post:[1080,1350],square:[1080,1080]}[D.paper],[W,H]=P;
 sheet.width=W;sheet.height=H;const x=sheet.getContext('2d');
 if(Array.isArray(D.bg)){const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,D.bg[0]);g.addColorStop(1,D.bg[1]);x.fillStyle=g}else x.fillStyle=D.bg[0]==='#'?D.bg:'#F8E5E8';
 x.fillRect(0,0,W,H);if(imgs[D.bg])cover(x,imgs[D.bg],0,0,W,H);
 if(fr)x.drawImage(imgs[fr.src],0,0,W,H);
 const cols=D.paper==='strip'||n<3?1:2,rows=Math.ceil(n/cols),gap=24,foot=170,cw=(W-gap*(cols+1))/cols,ch=(H-foot-gap*(rows+1))/rows;
 const bw=W-gap*2,bh=H-foot-gap,cx=W/2,cy=gap+bh/2,B=D.box;area=fr?null:{x:cx+B.x*W,y:cy+B.y*H,w:bw*B.k,h:bh*B.k};
 x.save();if(!fr){x.translate(area.x,area.y);x.scale(B.k,B.k);x.translate(-cx,-cy)}
 photos.forEach((o,i)=>{const p=filtered(idx!==null&&o.live?.length?o.live[Math.min(idx,o.live.length-1)]:o,D.filter);if(fr){const q=fr.slots[i];x.save();x.translate(q.x,q.y);x.rotate(q.rotate*Math.PI/180);cover(x,p,-q.width/2,-q.height/2,q.width,q.height);x.restore();return}
  const r=i/cols|0,a=gap+(i%cols)*(cw+gap)+(i===n-1&&n%cols?(cw+gap)/2:0),b=gap+r*(ch+gap);
  x.save();x.beginPath();const q=D.round?28:0;x.moveTo(a+q,b);x.arcTo(a+cw,b,a+cw,b+ch,q);x.arcTo(a+cw,b+ch,a,b+ch,q);x.arcTo(a,b+ch,a,b,q);x.arcTo(a,b,a+cw,b,q);x.closePath();
  x.save();x.clip();cover(x,p,a,b,cw,ch);x.restore();
  if(D.frame!=='none'){x.strokeStyle=D.bg==='#FFFFFF'?'#D99AAA':'#FFFFFF';x.lineWidth=D.frame==='thick'?16:5;if(D.frame==='dash')x.setLineDash([18,12]);x.stroke()}x.restore()});
 x.restore();
 x.save();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='alphabetic';x.shadowColor='#000b';x.shadowBlur=8;x.shadowOffsetY=2;
 if(ev){x.font='700 48px "Cormorant Garamond",serif';x.fillText(ev.name,W/2,H-90,W-40)}
 if(D.date){x.font='500 20px Nunito,sans-serif';x.fillText(new Date().toLocaleDateString('id-ID',{day:'2-digit',month:'2-digit',year:'numeric'}),W/2,H-56)}
 x.font='700 28px Nunito,sans-serif';x.fillText('by.DysNap',W/2,H-24);x.restore();
 boxes=D.stickers.map((s,i)=>{let w=s.s*W,h=w;x.save();x.translate(s.x*W,s.y*H);x.rotate(s.r*Math.PI/180);
  if(s.text!==undefined){const z=w;x.font=fontOf(s,z);x.textAlign='center';x.textBaseline='middle';w=x.measureText(s.text).width+z*.3;h=z*1.3;
   if(s.shadow){x.shadowColor='#0008';x.shadowBlur=z*.12;x.shadowOffsetY=z*.06}
   if(s.outline){x.lineJoin='round';x.lineWidth=z*.14;x.strokeStyle=s.outline;x.strokeText(s.text,0,0);x.shadowColor='transparent'}
   x.fillStyle=s.color;x.fillText(s.text,0,0);x.shadowColor='transparent'}
  else if(imgs[s.t]){h=w*imgs[s.t].height/imgs[s.t].width;x.drawImage(imgs[s.t],-w/2,-h/2,w,h)}
  else{x.fillStyle='#D99AAA';x.font=w*.85+'px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(s.t,0,0)}
  if(mark&&i===sel){x.strokeStyle='#D99AAA';x.lineWidth=4;x.setLineDash([10,8]);x.strokeRect(-w/2,-h/2,w,h)}x.restore();return[w,h]});
 if(mark&&tab==='Foto'&&area){const{x:a,y:b,w,h}=area;x.save();x.strokeStyle='#D99AAA';x.fillStyle='#fff';x.lineWidth=4;x.strokeRect(a-w/2,b-h/2,w,h);
  for(const i of[-1,1])for(const j of[-1,1]){x.beginPath();x.arc(a+i*w/2,b+j*h/2,16,0,7);x.fill();x.stroke()}
  x.setLineDash([12,10]);x.beginPath();if(!D.box.x){x.moveTo(W/2,0);x.lineTo(W/2,H)}if(!D.box.y){x.moveTo(0,b);x.lineTo(W,b)}x.stroke();x.restore()}}
function ui(){special.forEach(b=>b.hidden=+b.dataset.count!==photos.length);noFrame.hidden=special.every(b=>b.hidden);
 const s=D.stickers[sel];$('#sel').hidden=!s;if(s){$('#size').value=s.s*100;$('#rot').value=s.r}
 const q=s?.text!==undefined?s:draft;
 $('#dateBtn').classList.toggle('on',D.date);$('#shotRow').replaceChildren(...photos.map((p,i)=>{const b=el('button','',()=>session(i)),c=canvas(72,72);cover(c.getContext('2d'),p,0,0,72,72);b.className='tile';b.title='↻ '+(i+1);b.append(c);return b}));
 $('#undo').disabled=!at;$('#redo').disabled=at===hist.length-1;
 document.querySelectorAll('[data-k]').forEach(b=>b.classList.toggle('on',b.dataset.v===JSON.stringify(D[b.dataset.k])));
 document.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.v===JSON.stringify(q[b.dataset.t])));render()}
function commit(){const j=JSON.stringify(D);if(j!==hist[at]){hist.splice(++at);hist.push(j)}ui()}
function choice(box,k,v,label){const b=el('button',label,async()=>{await need(v);if(typeof v==='string'&&v.startsWith('assets/')&&!imgs[v])return;D[k]=v;if(k!=='overlay')D.overlay='';commit()});b.dataset.k=k;b.dataset.v=JSON.stringify(v);$(box).append(b);return b}
for(const[v,t]of[['strip','Strip'],['story','Story 9:16'],['post','Post 4:5'],['square','Persegi 1:1']])choice('#papers','paper',v,t);
for(const c of[...CONFIG.colors,...CONFIG.gradients]){const b=choice('#colors','bg',c,'');b.className='swatch';b.style.background=Array.isArray(c)?`linear-gradient(135deg,${c})`:c;b.ariaLabel='Warna '+c}
function thumb(b,path){const name=path.split('/').pop(),i=new Image;b.className='tile';b.title=i.alt=name;i.onerror=()=>{b.textContent=name;b.classList.add('missing')};i.src=path;b.replaceChildren(i)}
CONFIG.backgrounds.forEach(v=>thumb(choice('#bgs','bg',v,''),v));
const names=Object.keys(FILTERS);S.filter=FILTERS[S.filter]?S.filter:'Asli';
const keep=()=>{try{localStorage.setItem('dysnap',JSON.stringify(S))}catch{}};
names.forEach(n=>{choice('#efilters','filter',n,n);const b=el('button',n,()=>{S.filter=n;keep();[...$('#cfilters').children].forEach(c=>c.classList.toggle('on',c===b))});if(n===S.filter)b.className='on';$('#cfilters').append(b)});
for(const[id,k]of[['#ctimer','timer'],['#clamp','lamp']]){const e=$(id),o=$('#set-'+k);e.innerHTML=o.innerHTML;e.value=S[k];e.onchange=()=>{S[k]=o.value=e.value;keep();lampClass()};o.addEventListener('change',()=>e.value=o.value)}
$('#zoom').oninput=e=>zoom=+e.target.value;
$('#gridBtn').onclick=()=>{const g=$('#grid');g.hidden=!g.hidden;$('#gridBtn').classList.toggle('on',!g.hidden);g.width=0;drawGrid()};
for(const n of['Kertas','Warna','Background','Bingkai','Sticker','Teks','Filter','Foto']){const b=el('button',n,()=>{tab=n;sel=-1;document.querySelectorAll('[data-tab]').forEach(p=>p.hidden=p.dataset.tab!==n);[...$('#tabs').children].forEach(c=>c.classList.toggle('on',c===b));if(D)ui()});$('#tabs').append(b)}
for(const[m,label]of[['strip','Foto strip'],['live','Live strip'],['boom','Boomerang']]){const b=el('button',label,()=>{mode=m;[...$('#modes').children].forEach(c=>c.classList.toggle('on',c===b));if(m!=='strip'&&!photos.some(p=>p.live))alert(t('Foto ini tidak punya rekaman live. Ambil ulang dengan kamera.'))});if(m==='strip')b.className='on';$('#modes').append(b)}
const SEQ={live:[0,1,2,3,4,5,6,7],boom:[0,1,2,3,4,5,6,7,6,5,4,3,2,1]};let step=0;
setInterval(()=>{if($('#editor').hidden||drag||!photos.some(p=>p.live))return;if(mode==='strip'){if(fi!==null){fi=null;render()}return}fi=SEQ[mode][step++%SEQ[mode].length];render()},180);
$('#dateBtn').onclick=()=>{D.date=!D.date;commit()};
$('#tabs').firstChild.click();
choice('#shapes','round',0,'Sudut kotak');choice('#shapes','round',1,'Sudut bulat');
for(const[v,t]of[['none','Tanpa'],['thin','Tipis'],['thick','Tebal'],['dash','Putus-putus']])choice('#frames','frame',v,t);
const special=CONFIG.frames.map(f=>{const b=choice('#frames','overlay',f.src,'');thumb(b,f.src);b.dataset.count=f.count;return b});
const noFrame=choice('#frames','overlay','','Tanpa frame gambar');
for(const k of[...Object.keys(ART),...CONFIG.stickers,'⭐','🍒','🦋','✨','🎀','🌸','💗']){const file=CONFIG.stickers.includes(k),b=el('button',k,async()=>{await need(k);if(file&&!imgs[k])return;D.stickers.push({t:k,x:.5,y:.4,s:file?.3:.18,r:0});sel=D.stickers.length-1;commit()});if(file)thumb(b,k);$('#stickers').append(b)}
/* Teks */
const target=()=>D.stickers[sel]?.text!==undefined?D.stickers[sel]:draft;
async function setText(k,v){const q=target();q[k]=v;await loadFont(q);commit()}
function opt(box,k,v,label){const b=el('button',label,()=>setText(k,typeof v==='boolean'?!target()[k]:k==='outline'&&target()[k]===v?'':v));b.dataset.t=k;b.dataset.v=JSON.stringify(v);$(box).append(b);return b}
for(const f of['Poppins','Quicksand','Fredoka','Baloo 2','Playfair Display','Dancing Script','Caveat','Great Vibes'])opt('#fonts','font',f,f).style.fontFamily=`"${f}"`;
for(const c of['#493A40','#D99AAA','#E9BFCB','#F8E5E8','#FFF8F5','#F5E9D7','#FFFFFF','#111111','#F06292','#C93B3B','#6B4A3A','#3F6FB5','#8E6BBF','#5E8C61','#F4D03F']){const b=opt('#tcolors','color',c,'');b.className='swatch';b.style.background=c;b.ariaLabel=c}
opt('#tstyle','b',true,'Tebalkan');opt('#tstyle','i',true,'Miring');opt('#tstyle','outline','#FFFFFF','Garis putih');opt('#tstyle','outline','#111111','Garis hitam');opt('#tstyle','shadow',true,'Bayangan');
$('#tpick').onchange=e=>setText('color',e.target.value);
$('#addText').onclick=async()=>{const text=$('#txt').value.trim();if(!text)return $('#txt').focus();const q={...target(),text,x:.5,y:.5,s:.08,r:0};delete q.t;await loadFont(q);D.stickers.push(q);sel=D.stickers.length-1;commit()};
$('#txt').oninput=async e=>{const q=D.stickers[sel];if(q?.text===undefined||!e.target.value.trim())return;q.text=e.target.value;await loadFont(q);render()};
$('#txt').onchange=()=>commit();
$('#dup').onclick=()=>{const q=D.stickers[sel];D.stickers.push({...q,x:Math.min(1,q.x+.05),y:Math.min(1,q.y+.03)});sel=D.stickers.length-1;commit()};
function edit(){D=structuredClone(base);D.filter=S.filter;fi=null;if(ev)D.bg=ev.color;hist=[JSON.stringify(D)];at=0;sel=-1;show('editor');ui()}
function travel(n){at+=n;D=JSON.parse(hist[at]);sel=-1;ui()}
$('#undo').onclick=()=>travel(-1);$('#redo').onclick=()=>travel(1);
$('#reset').onclick=()=>{D=structuredClone(base);if(ev)D.bg=ev.color;sel=-1;commit()};
let drag;
const point=e=>{const r=sheet.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
sheet.onpointerdown=e=>{const[a,b]=point(e),W=sheet.width,H=sheet.height;
 if(tab==='Foto'&&area){const dx=a*W-area.x,dy=b*H-area.y,corner=Math.abs(Math.abs(dx)-area.w/2)<50&&Math.abs(Math.abs(dy)-area.h/2)<50;
  if(corner||Math.abs(dx)<area.w/2&&Math.abs(dy)<area.h/2){drag={box:{...D.box},a,b,corner,cx:area.x,cy:area.y,d:Math.hypot(dx,dy)};sheet.setPointerCapture(e.pointerId)}return}
sel=D.stickers.findLastIndex((s,i)=>{const dx=(a-s.x)*W,dy=(b-s.y)*H,r=-s.r*Math.PI/180;return Math.abs(dx*Math.cos(r)-dy*Math.sin(r))<=Math.max(boxes[i][0]/2,30)&&Math.abs(dx*Math.sin(r)+dy*Math.cos(r))<=Math.max(boxes[i][1]/2,30)});
 if(D.stickers[sel]?.text!==undefined)$('#txt').value=D.stickers[sel].text;
 const s=D.stickers[sel];if(s){drag=[s.x-a,s.y-b];sheet.setPointerCapture(e.pointerId)}ui()};
sheet.onpointermove=e=>{if(!drag)return;const[a,b]=point(e);
 if(drag.box){const B=D.box,o=drag.box;if(drag.corner)B.k=Math.min(2,Math.max(.3,o.k*Math.hypot(a*sheet.width-drag.cx,b*sheet.height-drag.cy)/drag.d));
  else{const x=o.x+a-drag.a,y=o.y+b-drag.b;B.x=Math.abs(x)<.02?0:x;B.y=Math.abs(y)<.015?0:y}return render()}
 const s=D.stickers[sel];s.x=Math.min(1,Math.max(0,a+drag[0]));s.y=Math.min(1,Math.max(0,b+drag[1]));render()};
sheet.onpointerup=sheet.onpointercancel=()=>{if(drag){drag=null;commit()}};
for(const[id,k,f]of[['#size','s',.01],['#rot','r',1]]){$(id).oninput=e=>{D.stickers[sel][k]=e.target.value*f;render()};$(id).onchange=commit}
const move=front=>{const[s]=D.stickers.splice(sel,1);front?D.stickers.push(s):D.stickers.unshift(s);sel=front?D.stickers.length-1:0;commit()};
$('#front').onclick=()=>move(true);$('#back').onclick=()=>move(false);$('#del').onclick=()=>{D.stickers.splice(sel,1);sel=-1;commit()};

/* Hasil & riwayat (IndexedDB). Untuk sinkron cloud, unggah blob di dalam save(). */
let result,urls=[],current;
function db(mode,fn){return new Promise((ok,no)=>{const o=indexedDB.open('dysnap',1);o.onupgradeneeded=()=>o.result.createObjectStore('strips',{keyPath:'id'});o.onerror=()=>no(o.error);
 o.onsuccess=()=>{const t=o.result.transaction('strips',mode),r=fn(t.objectStore('strips'));t.oncomplete=()=>{o.result.close();ok(r.result)};t.onabort=()=>no(t.error)}})}
const save=png=>db('readwrite',s=>s.put({id:Date.now(),png}));
function download(blob,ext){const a=el('a','');a.href=URL.createObjectURL(blob);a.download=`DysNap-${new Date().toLocaleDateString('sv')}.${ext}`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
async function jpg(png){const u=URL.createObjectURL(png),i=await load(u),c=canvas(i.width,i.height);c.getContext('2d').drawImage(i,0,0);URL.revokeObjectURL(u);c.toBlob(b=>download(b,'jpg'),'image/jpeg',.95)}
let gifBlob;
async function makeGif(){const seq=SEQ[mode],w=360;let g,buf,h;const pal=[];for(let r=0;r<6;r++)for(let q=0;q<7;q++)for(let b=0;b<6;b++)pal.push(r*51<<16|Math.round(q*42.5)<<8|b*51);while(pal.length<256)pal.push(0);
 const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
 for(const i of seq){render(false,i);if(!g){h=Math.round(sheet.height*w/sheet.width);buf=new Uint8Array(w*h*seq.length*2+1e4);g=new GifWriter(buf,w,h,{loop:0,palette:pal})}
  const c=canvas(w,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(sheet,0,0,w,h);const d=x.getImageData(0,0,w,h).data,px=new Uint8Array(w*h);
  for(let p=0;p<px.length;p++){const n=bayer[(p/w&3)*4+(p%w&3)]/16-.47,f=(v,l)=>Math.max(0,Math.min(l,Math.round(v/255*l+n)));px[p]=f(d[p*4],5)*42+f(d[p*4+1],6)*6+f(d[p*4+2],5)}
  g.addFrame(0,0,w,h,px,{delay:18});await wait(0)}
 return new Blob([buf.subarray(0,g.end())],{type:'image/gif'})}
$('#done').onclick=async()=>{$('#done').disabled=true;await Promise.all(D.stickers.filter(s=>s.text!==undefined).map(loadFont));gifBlob=null;
 if(mode!=='strip')try{gifBlob=await makeGif()}catch(e){console.error(e);alert(t('GIF gagal dibuat. PNG tetap bisa disimpan.'))}
 render(false,null);sheet.toBlob(async b=>{$('#done').disabled=false;result=b;URL.revokeObjectURL($('#final').src);$('#final').src=URL.createObjectURL(gifBlob||b);$('#gif').hidden=!gifBlob;$('#vid').hidden=!clip;show('result');
 try{await save(b)}catch{alert(t('Riwayat gagal disimpan (penyimpanan penuh atau mode privat). Unduh hasilmu sekarang.'))}},'image/png')};
$('#gif').onclick=()=>download(gifBlob,'gif');
$('#print').onclick=async()=>{const url=URL.createObjectURL(result),img=await load(url),four=$('#psize').value==='4',two=four&&img.width/img.height<.45;
 let css=$('#pageCss');if(!css){css=el('style','');css.id='pageCss';document.head.append(css)}
 css.textContent=`@page{size:${four?4:2}in 6in;margin:0}@media print{.page{width:${four?4:2}in}}`;
 $('#printArea').replaceChildren(...Array.from({length:+$('#copies').value},()=>{const p=el('div','');p.className='page';for(let i=0;i<(two?2:1);i++)p.append(img.cloneNode());return p}));
 await Promise.all([...$('#printArea').querySelectorAll('img')].map(i=>i.decode().catch(()=>{})));window.print()};
$('#png').onclick=()=>download(result,'png');$('#jpg').onclick=()=>jpg(result);
$('#vid').onclick=async()=>{const v=await clip;download(v,v.type.includes('mp4')?'mp4':'webm')};
async function gallery(){show('history');let all=[];try{all=await db('readonly',s=>s.getAll())}catch{}
 urls.forEach(URL.revokeObjectURL);urls=[];
 $('#list').replaceChildren(...all.reverse().map(r=>{const b=el('button','',()=>{current=r;$('#hImg').src=b.firstChild.src;$('#viewer').showModal()}),i=el('img','');i.src=URL.createObjectURL(r.png);urls.push(i.src);i.alt=new Date(r.id).toLocaleString(lang);b.append(i);return b}));
 if(!all.length)$('#list').textContent=t('Belum ada foto. Mulai sesi pertamamu ♡')}
$('#hPng').onclick=()=>download(current.png,'png');$('#hJpg').onclick=()=>jpg(current.png);
$('#hDel').onclick=async()=>{if(confirm(t('Hapus foto ini?'))){await db('readwrite',s=>s.delete(current.id));$('#viewer').close();gallery()}};

/* Tombol umum */
$('#lang').onclick=()=>{lang=lang==='id'?'en':'id';try{localStorage.setItem('dysnapLang',lang)}catch{}applyLang()};
for(const n of[1,2,3,4,6]){const b=el('button',n,()=>{count=n;[...$('#counts').children].forEach(c=>c.classList.toggle('on',c===b))});$('#counts').append(b)}
let chosen=4;$('#counts').children[3].click();
$('#counts').onclick=()=>chosen=count;
const begin=()=>{count=chosen;session()};
$('#start').onclick=$('#again').onclick=$('#retake').onclick=()=>begin();
$('#next').onclick=()=>resume();
$('#cancel').onclick=()=>{run++;resume?.();if(recorder?.state==='recording')recorder.stop();stopCam();$('#next').hidden=true;$('#flash').classList.remove('go');leave()};
$('#toEdit').onclick=()=>{photos=[...picked];edit()};
for(const[id,mode]of[['#gallery','pick'],['#collage','collage']])$(id).onclick=()=>{fileMode=mode;count=chosen;$('#file').value='';$('#file').click()};
$('#file').onchange=e=>fromFiles([...e.target.files]);
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>b.dataset.go==='history'?gallery():(count=chosen,show('home')));
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>$('#'+b.dataset.open).showModal());
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('#evStart').onclick=()=>{const name=$('#evName').value.trim();if(!name)return $('#evName').focus();$('#eventDlg').close();ev={name,color:$('#evColor').value};begin()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!$('#camera').hidden)$('#cancel').click()});
applyLang();
document.fonts.load('700 100px "Cormorant Garamond"').finally(()=>show('home'));
