/*! Kartvizit Sepeti Font Aracı v1.0.1 · MIT Lisansı · kartvizitsepeti.com.tr */
(function(){
var A=window.KFA_AYAR||{},K='kfa-v1',WA=A.whatsapp||'905510208951',MAX=A.enFazla||12,FIRMA=A.firma||'Kartvizit Sepeti',ALT=A.altBilgi||'kartvizitsepeti.com.tr · WhatsApp 0 551 020 89 51';
var GF='https://fonts.googleapis.com/css2?family=',YUK={};
function ready(f){document.readyState!='loading'?f():document.addEventListener('DOMContentLoaded',f)}
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function url(f,k){return GF+encodeURIComponent(f)+(k=='sans'||k=='serif'?':wght@400;700':'')+'&display=swap'}
function yukle(f,k){if(YUK[f])return;YUK[f]=1;var l=document.createElement('link');l.rel='stylesheet';l.href=url(f,k);document.head.appendChild(l)}
ready(function(){
var yer=document.querySelector(A.secici||'.stil-ks-font-yer,[data-font-araci]'),D=window.KFA_D;if(!yer||!D)return;
var R=document.createElement('div');R.className='kfa';yer.parentNode.replaceChild(R,yer);
var S;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}S=S||{};S.i=S.i||[];S.m=S.m||{};S.ad=S.ad||'';S.not=S.not||'';
function kaydet(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
var KAT={},F=[];D.k.forEach(function(k){KAT[k[0]]=k[1];k[2].split(';').forEach(function(f){F.push({f:f,k:k[0]})})});
function kat(f){for(var i=0;i<F.length;i++)if(F[i].f==f)return F[i].k;return'sans'}
var E=D.e.map(function(x){x=x.split('|');return{ad:x[0],ip:x[1],b:x[2],m:x[3]}});
var PH={firma:'Özgür Çiçekçilik',isim:'Şükrü Gündoğdu',unvan:'Kurucu · İstanbul'};
function m(k){return(S.m[k]||'').trim()||PH[k]}
R.innerHTML='<div class="kfa-giris"><label>Firma adı<input data-m="firma" placeholder="'+PH.firma+'"></label><label>Ad soyad<input data-m="isim" placeholder="'+PH.isim+'"></label><label>Unvan / bilgi<input data-m="unvan" placeholder="'+PH.unvan+'"></label><div class="kfa-zemin"><button data-z="0" class="on">Açık zemin</button><button data-z="1">Koyu zemin</button></div></div>'+
'<div class="kfa-sek"><button data-s="f" class="on">Fontlar</button><button data-s="e">Hazır eşleşmeler</button></div>'+
'<div class="kfa-ana"><div class="kfa-sol"><div class="kfa-pan" data-p="f"><div class="kfa-filtre"><div class="kfa-chip"></div><input class="kfa-ara" type="search" placeholder="Font ara…"></div><div class="kfa-grid"></div></div>'+
'<div class="kfa-pan" data-p="e" hidden><p class="kfa-acik">Başlık için bir font, yazılar için ikinci bir font: birlikte iyi duran hazır ikililer.</p><div class="kfa-egrid"></div></div></div>'+
'<aside class="kfa-sag"><h3>Seçimlerim <span class="kfa-say"></span></h3><div class="kfa-liste"></div>'+
'<input class="kfa-ad" placeholder="Adınız / firma adınız"><textarea class="kfa-gnot" rows="2" placeholder="Genel not (ör. firma adı bu fontla, bilgiler sade olsun)"></textarea>'+
'<div class="kfa-btns"><button class="kfa-wa">WhatsApp\'tan gönder</button><button class="kfa-pdf">PDF olarak kaydet</button><button class="kfa-kop">Metni kopyala</button><button class="kfa-sil">Temizle</button></div>'+
'<p class="kfa-uyari">Tüm fontlar ücretsiz ve ticari kullanıma açıktır (Google Fonts) ve Türkçe karakterleri (ğ, ş, ı, İ) destekler.</p></aside></div>'+
'<p class="kfa-lis">Kartvizit Sepeti Font Aracı · <a href="https://github.com/msarikayapro/kartvizitsepeti-font-araci" target="_blank" rel="noopener">açık kaynak (MIT)</a> · seçimleriniz yalnızca bu cihazda saklanır</p><button class="kfa-git">Seçimlerim (<b>0</b>)</button>';
function $(s){return R.querySelector(s)}
var fk='hepsi',ara='';
$('.kfa-chip').innerHTML='<button data-k="hepsi" class="on">Tümü</button>'+D.k.map(function(k){return'<button data-k="'+k[0]+'">'+k[1]+'</button>'}).join('');
R.querySelectorAll('.kfa-giris input').forEach(function(i){i.value=S.m[i.getAttribute('data-m')]||''});
function onz(b,mt){return'<span class="kfa-onz"><span class="kfa-t1" style="font-family:\''+b+'\'">'+esc(m('firma'))+'</span><span class="kfa-t2" style="font-family:\''+mt+'\'">'+esc(m('isim'))+'</span><span class="kfa-t3" style="font-family:\''+mt+'\'">'+esc(m('unvan'))+'</span></span>'}
function varF(f){for(var i=0;i<S.i.length;i++)if(!S.i[i].e&&S.i[i].f[0]==f)return i;return-1}
function varE(ad){for(var i=0;i<S.i.length;i++)if(S.i[i].e&&S.i[i].ad==ad)return i;return-1}
function ekle(o){if(S.i.length>=MAX){alert('En fazla '+MAX+' seçim ekleyebilirsiniz.');return}S.i.push(o)}
var io='IntersectionObserver'in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var b=e.target;(b.getAttribute('data-y')||'').split('|').forEach(function(f){if(f)yukle(f,kat(f))});io.unobserve(b)}})},{rootMargin:'300px'}):null;
function izle(sel){R.querySelectorAll(sel).forEach(function(b){if(io)io.observe(b);else(b.getAttribute('data-y')||'').split('|').forEach(function(f){yukle(f,kat(f))})})}
function grid(){var q=ara.toLowerCase();$('.kfa-grid').innerHTML=F.filter(function(x){return(fk=='hepsi'||x.k==fk)&&(!q||x.f.toLowerCase().indexOf(q)>-1)}).map(function(x){return'<button class="kfa-kart k-'+x.k+(varF(x.f)>-1?' on':'')+'" data-f="'+esc(x.f)+'" data-y="'+esc(x.f)+'">'+onz(x.f,x.f)+'<span class="kfa-ad1"><b>'+esc(x.f)+'</b><small>'+KAT[x.k]+'</small></span></button>'}).join('')||'<p class="kfa-bos">Bu aramaya uygun font bulunamadı.</p>';izle('.kfa-grid .kfa-kart')}
function egrid(){$('.kfa-egrid').innerHTML=E.map(function(e,i){return'<button class="kfa-kart kfa-es'+(varE(e.ad)>-1?' on':'')+'" data-i="'+i+'" data-y="'+esc(e.b+'|'+e.m)+'">'+onz(e.b,e.m)+'<span class="kfa-ad1"><b>'+esc(e.ad)+'</b><small>'+esc(e.b)+' + '+esc(e.m)+' · '+esc(e.ip)+'</small></span></button>'}).join('');izle('.kfa-egrid .kfa-kart')}
function liste(){$('.kfa-say').textContent=S.i.length?'('+S.i.length+')':'';$('.kfa-git b').textContent=S.i.length;
$('.kfa-liste').innerHTML=S.i.length?S.i.map(function(o,i){return'<div class="kfa-it"><div class="kfa-itp">'+onz(o.f[0],o.f[1]||o.f[0])+'</div><b>'+(o.e?'Eşleşme: '+esc(o.ad):esc(o.f[0]))+'</b><small>'+(o.e?'Başlık: '+esc(o.f[0])+' · Metin: '+esc(o.f[1]):KAT[kat(o.f[0])])+'</small><textarea data-i="'+i+'" rows="2" placeholder="Not: bu fontu nerede kullanalım? (firma adı, isim, bilgiler…)">'+esc(o.not)+'</textarea><button class="kfa-x" data-i="'+i+'" aria-label="Kaldır">×</button></div>'}).join(''):'<p class="kfa-bos">Henüz seçim yok. Fontlara ya da eşleşmelere dokunarak ekleyin.</p>';
S.i.forEach(function(o){o.f.forEach(function(f){yukle(f,kat(f))})})}
function metinGuncelle(){['firma','isim','unvan'].forEach(function(k,j){var t=m(k);R.querySelectorAll('.kfa-t'+(j+1)).forEach(function(s){s.textContent=t})})}
function hepsi(){grid();egrid();liste();kaydet()}
function zemin(z){R.classList.toggle('koyu',!!z);R.querySelectorAll('.kfa-zemin button').forEach(function(b){b.classList.toggle('on',+b.getAttribute('data-z')==+!!z)})}
zemin(S.z);
R.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!R.contains(b))return;var i;
if(b.parentNode.classList.contains('kfa-sek')){R.querySelectorAll('.kfa-sek button').forEach(function(x){x.classList.toggle('on',x==b)});R.querySelectorAll('.kfa-pan').forEach(function(p){p.hidden=p.getAttribute('data-p')!=b.getAttribute('data-s')})}
else if(b.parentNode.classList.contains('kfa-zemin')){S.z=+b.getAttribute('data-z');zemin(S.z);kaydet()}
else if(b.parentNode.classList.contains('kfa-chip')){fk=b.getAttribute('data-k');R.querySelectorAll('.kfa-chip button').forEach(function(x){x.classList.toggle('on',x==b)});grid()}
else if(b.classList.contains('kfa-es')){var x=E[b.getAttribute('data-i')];i=varE(x.ad);i>-1?S.i.splice(i,1):ekle({e:1,ad:x.ad,f:[x.b,x.m],not:''});hepsi()}
else if(b.classList.contains('kfa-kart')){var f=b.getAttribute('data-f');i=varF(f);i>-1?S.i.splice(i,1):ekle({ad:f,f:[f],not:''});hepsi()}
else if(b.classList.contains('kfa-x')){S.i.splice(+b.getAttribute('data-i'),1);hepsi()}
else if(b.classList.contains('kfa-sil')){if(S.i.length&&confirm('Tüm seçimler silinsin mi?')){S.i=[];hepsi()}}
else if(b.classList.contains('kfa-git')){$('.kfa-sag').scrollIntoView({behavior:'smooth'})}
else if(/kfa-(wa|kop|pdf)/.test(b.className)){if(!S.i.length){alert('Önce en az bir font ya da eşleşme seçin.');return}
if(b.classList.contains('kfa-wa'))window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(metin()),'_blank');else if(b.classList.contains('kfa-kop'))kopya(b);else pdf()}});
R.addEventListener('input',function(e){var t=e.target,k=t.getAttribute('data-m');if(k){S.m[k]=t.value;metinGuncelle();kaydet()}else if(t.matches('.kfa-liste textarea')){S.i[+t.getAttribute('data-i')].not=t.value;kaydet()}else if(t.matches('.kfa-ad')){S.ad=t.value;kaydet()}else if(t.matches('.kfa-gnot')){S.not=t.value;kaydet()}else if(t.matches('.kfa-ara')){ara=t.value.trim();grid()}});
$('.kfa-ad').value=S.ad;$('.kfa-gnot').value=S.not;
function metin(){var t=['Merhabalar, '+FIRMA+' font aracından seçtiğim fontlar:',''];S.i.forEach(function(o,i){t.push((i+1)+') '+(o.e?'Eşleşme: '+o.ad+' — başlık: '+o.f[0]+', metin: '+o.f[1]:o.f[0]+' ('+KAT[kat(o.f[0])]+')'));if(o.not)t.push('   Not: '+o.not)});var yz=['firma','isim','unvan'].map(function(x){return(S.m[x]||'').trim()}).filter(Boolean);if(yz.length)t.push('','Kartta yazacak: '+yz.join(' / '));if(S.not)t.push('','Genel not: '+S.not);if(S.ad)t.push('','İsim / firma: '+S.ad);return t.join('\n')}
function kopya(b){var t=metin(),ok=function(){b.textContent='Kopyalandı ✓';setTimeout(function(){b.textContent='Metni kopyala'},1800)};if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,function(){eski(t);ok()});else{eski(t);ok()}}
function eski(t){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()}
function pdf(){var fs={};S.i.forEach(function(o){o.f.forEach(function(f){fs[f]=1})});var links=Object.keys(fs).map(function(f){return'<link rel="stylesheet" href="'+url(f,kat(f)).replace(/&/g,'&amp;')+'">'}).join(''),
h='<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Font seçimlerim - '+esc(FIRMA)+'</title>'+links+'<style>*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:Arial,sans-serif;color:#222;margin:28px}h1{font-size:22px;margin:0 0 4px}.m{color:#666;font-size:13px;margin:0 0 18px}.i{display:flex;gap:16px;align-items:center;border:1px solid #ddd;border-radius:8px;padding:12px;margin-bottom:10px;page-break-inside:avoid}.k{width:255px;height:165px;flex-shrink:0;border:1px solid #ccc;border-radius:6px;padding:16px;display:flex;flex-direction:column;justify-content:center;background:'+(S.z?'#1e2023;color:#fff':'#fff')+'}.k1{font-size:24px;line-height:1.15;margin-bottom:8px}.k2{font-size:15px}.k3{font-size:12px;opacity:.75}b{display:block;font-size:15px}small{color:#555;font-size:12px;display:block;margin-top:3px}p.n{margin:6px 0 0;font-size:13px;background:#fff6ec;padding:6px 8px;border-radius:5px}.f{margin-top:20px;font-size:12px;color:#666;border-top:1px solid #ddd;padding-top:10px}.ipucu{background:#e8f5e9;padding:10px;border-radius:6px;font-size:13px;margin-bottom:14px}@media print{.ipucu{display:none}}</style></head><body><p class="ipucu">Açılan yazdırma penceresinde hedef olarak <b>“PDF olarak kaydet”</b> seçin, kaydettiğiniz dosyayı WhatsApp\'tan bize gönderin.</p><h1>Font seçimlerim</h1><p class="m">'+new Date().toLocaleDateString('tr-TR')+(S.ad?' · '+esc(S.ad):'')+'</p>'+
S.i.map(function(o,i){var b=o.f[0],mt=o.f[1]||b;return'<div class="i"><div class="k"><div class="k1" style="font-family:\''+b+'\'">'+esc(m('firma'))+'</div><div class="k2" style="font-family:\''+mt+'\'">'+esc(m('isim'))+'</div><div class="k3" style="font-family:\''+mt+'\'">'+esc(m('unvan'))+'</div></div><div><b>'+(i+1)+'. '+(o.e?'Eşleşme: '+esc(o.ad):esc(b))+'</b><small>'+(o.e?'Başlık: '+esc(b)+' · Metin: '+esc(mt):KAT[kat(b)])+'</small>'+(o.not?'<p class="n">'+esc(o.not)+'</p>':'')+'</div></div>'}).join('')+
(S.not?'<p class="n"><b>Genel not</b>'+esc(S.not)+'</p>':'')+'<p class="f">'+esc(FIRMA)+' · '+esc(ALT)+'<br>Fontlar Google Fonts kaynaklıdır; ücretsiz ve ticari kullanıma açıktır.</p></body></html>';
var w=window.open('','_blank');if(!w){alert('Açılır pencere engellendi. Lütfen bu site için açılır pencerelere izin verin.');return}w.document.open();w.document.write(h);w.document.close();var bas=function(){if(bas.ok)return;bas.ok=1;w.focus();w.print()};try{w.document.fonts.ready.then(function(){setTimeout(bas,300)})}catch(e){}setTimeout(bas,3000)}
hepsi()})})();
