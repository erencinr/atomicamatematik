# Formları Google E-Tablo'ya bağlama

Bir kez yapılır, yaklaşık 5 dakika. Atomica'nın Google hesabıyla girin: tablo ve bildirim mailleri o hesaba ait olur.

1. https://sheets.new adresini açın, tabloya "Atomica başvurular" adını verin.
2. Üst menüden **Uzantılar > Apps Script**'i açın. Oradaki hazır kodu silin, `basvurular.gs` dosyasının tamamını yapıştırın, kaydedin.
3. Mail başka adrese gitsin isterseniz `BILDIRIM_MAIL = ''` satırında tırnakların arasına yazın. Boş kalırsa tablonun sahibine gider.
4. Üstteki listeden **kur** işlevini seçip **Çalıştır**'a basın. Google izin ister. "Google bu uygulamayı doğrulamadı" uyarısı çıkarsa bu, script'i kendiniz yazdığınız içindir: **Gelişmiş > ... adlı projeye git > İzin ver**. Tabloda sayfalar oluşur.
5. **Dağıt > Yeni dağıtım**, tür olarak **Web uygulaması**:
   - Şu kullanıcı olarak yürüt: **Ben**
   - Erişimi olanlar: **Herkes** ("Google hesabı olan herkes" değil)
6. **Dağıt**'a basın, `/exec` ile biten adresi kopyalayın. Tarayıcıda açınca "Atomica başvuru formu çalışıyor." yazmalı.
7. Adres `js/site.js` içindeki `KAYIT_ADRESI` satırına yazılır.

## Sonra

- Sayfa adlarını ve sütun sırasını değiştirmeyin. Durum ve Not sütunları ekip içindir, istediğiniz gibi doldurun. Satır silinebilir.
- Excel olarak indirme: **Dosya > İndir > Microsoft Excel**.
- Tabloda velilerin telefonları var: **Paylaş**'ta yalnız gereken kişiler olsun, "bağlantıya sahip olan herkes" açılmasın.
- Kod değişirse: **Dağıt > Dağıtımları yönet > Düzenle > Sürüm: Yeni sürüm**. Adres aynı kalır.
- 10 dakikada 60'tan fazla başvuru gelirse kayıt durur, site WhatsApp'a yönlendirir.
