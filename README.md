# Kartvizit Sepeti Font Aracı

Müşterinin kendi firma adını ve ismini yazıp kartvizit oranında önizlemeyle font seçebildiği, tek dosyalık, bağımlılıksız bir web aracı.

[Canlı kullanım: kartvizitsepeti.com.tr/kartvizit-fontlari](https://www.kartvizitsepeti.com.tr/kartvizit-fontlari)

## Neler yapar?

- **61 font**, dört kategoride: el yazısı, düz (sans serif), tırnaklı (serif), logo & başlık
- Her font, müşterinin yazdığı **firma adı, ad soyad ve unvan** ile kartvizit oranında önizlenir
- **Açık / koyu zemin** önizlemesi
- **14 hazır font eşleşmesi** (başlık + metin fontu), sektör önerileriyle
- Birden fazla seçim ve her seçimin altına **not**
- Seçimleri **WhatsApp'tan gönderme**, **metin olarak kopyalama** ve **PDF olarak kaydetme**
- Seçimler ve yazılan metin **tarayıcıda saklanır** (localStorage); sunucuya veri gitmez
- Fontlar görünür oldukça **tek tek yüklenir** (sayfa hızlı açılır)

## Türkçe karakter testi

Listedeki her font Google Fonts'tan yüklenip `ğ ş ı İ` glifleri için tek tek test edildi. `latin-ext` alt kümesi olmayan (Satisfy, Tangerine, Cookie, Prata, Orbitron) ve alt kümesi olduğu hâlde `ğ`/`ş` glifi eksik çıkan (Lato, Fredoka, Lilita One, Mrs Saint Delafield) fontlar listeye alınmadı.

## Kendi sitenize ekleme

```html
<div data-font-araci></div>
<script>
  window.KFA_AYAR = {
    whatsapp: "905xxxxxxxxx",
    firma: "Firma Adınız",
    altBilgi: "siteniz.com · 0 5xx xxx xx xx",
    enFazla: 12
  };
</script>
<script src="https://cdn.jsdelivr.net/gh/msarikayapro/kartvizitsepeti-font-araci@1.0.0/dist/kfa.min.js" defer></script>
```

Araç `[data-font-araci]` (ya da `.stil-ks-font-yer`) öğesinin yerine yerleşir.

## Dosyalar

| Dosya | Açıklama |
|---|---|
| `src/app.js` | Uygulama kodu |
| `src/data.js` | Font ve eşleşme listesi (`window.KFA_D`) |
| `src/style.css` | Stil (tüm sınıflar `.kfa` ile başlar) |
| `dist/kfa.min.js` | Stil + veri + uygulama, tek dosya |
| `index.html` | Demo sayfası |

Font eklemek için `src/data.js` dosyasında ilgili kategoriye adını yazın (Google Fonts'taki adıyla). Eşleşme biçimi: `"Ad|Sektör önerisi|Başlık fontu|Metin fontu"`.

## Notlar

- Fontlar `fonts.googleapis.com` üzerinden yüklenir; bu sırada ziyaretçinin IP adresi Google'a iletilir. Gizlilik politikanızda belirtmeniz önerilir.
- Tüm fontlar Google Fonts'ta ücretsiz ve ticari kullanıma açık lisanslarla (OFL / Apache 2.0) yayınlanır.
- Kardeş araç: [Kartvizit Sepeti Renk Aracı](https://github.com/msarikayapro/kartvizitsepeti-renk-araci)

## Lisans

MIT — ayrıntılar için [LICENSE](LICENSE).

---

*English:* A dependency-free, single-file font picker for print customers: type your company name, preview 61 Turkish-ready Google Fonts on a business-card canvas, pick fonts or pairings, add notes, share via WhatsApp or save as PDF. MIT licensed.
