# Atomica Matematik Atölyesi: site taslağı

atomica.com.tr için statik HTML taslağı. Sarı işaretli `[...]` yerler Atomica'dan gelecek gerçek bilgiyle doldurulacak.

Yerelde açmak için:

```bash
python3 -m http.server 3210
```

Sonra http://127.0.0.1:3210 adresini açın.

- Ortak stil `css/site.css`, ortak betik `js/site.js`.
- Menü, sınav formu, bantlar ve alt bilgi yalnız `index.html` içinde `<!-- ORTAK:ad -->` işaretleri arasında düzenlenir; sonra `python3 ortak-esitle.py` bunları öteki sayfalara kopyalar.
- Başlık ya da açıklama değişince, yeni sayfa eklenince ya da site başka adrese taşınınca `python3 seo-uret.py` çalıştırılır: simgeleri, WhatsApp önizleme etiketlerini, `sitemap.xml` ve `robots.txt` dosyalarını yeniler. Adres betiğin başındaki `ADRES` satırındadır.
- Tasarım yönü ve kurallar: `YON.md`.
