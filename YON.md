# Atomica ana sayfa taslağı: yön notu (9 Aralık 2026)

Kapsam: atomica.com.tr ana sayfası, statik HTML taslak. Mod: ikna (veli ve okul karar verir, harekete geçer).
Kitle: 9-12 yaş çocuğu olan veliler (akşam, telefonda, WhatsApp'tan gelen bağlantıyla) ve okul yöneticileri (gündüz, masaüstünde).

## Direction contract
THESIS: Atomica'nın logosundaki üç kol, Atomica'nın üç öğrenme yolu: masada (fiziksel atölye), ekranda (çevrimiçi atölye ve uygulama), herkese açık (matematikatolye.com, ücretsiz). Sayfa "biz neyiz" diye kart dizmez; logonun üçgenini açıp her kolu bir yola bağlar. Mathnasium'un iki yolu var, bizim üç.
OWN-WORLD: Atölyenin gerçek tabelaları: koyu lacivert zemin (#0f1757 ve logo laciverti #00156b), üstünde ince geometrik çizgiler (açı yayı, ızgara noktası). Logonun üç rengi üç yolu taşır: mor #6741a8 masada, mavi #0293c4 ekranda, amber #ffaa00 ücretsiz. Açık bölümler beyaz değil, lacivertten süzülmüş soğuk açık zemin (#f3f4fb). Yazı: Rubik (yuvarlak köşeli, logonun harflerine yakın), tek aile.
STORY: Veli ilk ekranda yeni atölyeyi ve en yakın atölyeyi bulma alanını görür; üç yolu anlar; ücretsiz değerlendirmeyi doldurur ya da önce matematikatolye.com'da oynar; WhatsApp grubuna katılır.
FIRST VIEWPORT: Üstte logo + menü (Ürünler, Atölyeler, Haberler, Blog, İletişim) + "Ücretsiz değerlendirme" düğmesi. Altında lacivert slider: solda başlık, kısa metin ve çalışan eylem (1. slaytta il/ilçe seçip atölye bulma), sağda gerçek atölye fotoğrafı. Slayt adları altta sekme olarak görünür, elle seçilir.
FORM: Lacivert tabela dünyası + logonun üçgeni bir etkileşim olarak (kola dokununca o yolun ürünleri açılır). seed: none (pinned): Eren'in brief'i slider'ı, ürünleri, değerlendirmeyi ve WhatsApp davetini sabitledi; renk ve logo Atomica markasıyla sabit.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Görsellerin kaynağı
- giris.webp, koridor-pano.webp: atölyenin gerçek fotoğrafları (public/atolye, ChatGPT'de düzeltilmiş).
- sinif-duzeni.webp: atölye sınıfı (public/atolye).
- atomica-hero-mj.webp: Midjourney ile üretilmiş (adı "mj"); gerçek atölye fotoğrafıyla değiştirilmeli.
- yol-*-yz.webp (Atomica yöntemi, "Bir kavram, beş yoldan"): ChatGPT ile üretildi, atölye fotoğrafı referans verildi. Kaynak PNG'ler img/kaynak/ (repoya girmez). Gerçek atölye fotoğraflarıyla değiştirilmeli.
- Oyun kapakları: matematikatolye.com'un kendi çizimleri (public/kapaklar).

## Uydurulmayanlar (Eren'den gelecek)
Yeni atölyenin adı ve yeri, atölye listesi (il/ilçe), WhatsApp grup bağlantısı, haber ve blog yazıları, form bilgilerinin gideceği yer, uygulamanın ekran görüntüsü. Sayfada köşeli parantezle işaretli.

## İç sayfaların dili (9 Aralık 2026, "yapay zekâ hissi" temizliği)
- Kart yığını yok: listeler çizgiyle ayrılmış satır (`.satirlar`), sıralı işler cetvel üstünde numara (`.adimlar`), "X yerine Y" karşılaştırmaları tablo (`.kiyas`).
- Renk yalnız üç yolu anlatır: mor masada, mavi ekranda, amber ücretsiz. Süs için gökkuşağı renk yok.
- Büyük yüzde kutuları yok; sonuçlar lacivert tabela bandında cümle olarak (`.tabela .cumleler`).
- Başlık üstünde küçük etiket, emoji ya da yazı karakteriyle ikon (★ → +) yok; ikonlar çizilmiş SVG.
- Açık bölümler kareli defter (noktalı zemin), vurgu bölümleri lacivert tabela. Gölgeli yuvarlak kutu yok.
