/**
 * @OnlyCurrentDoc
 *
 * Atomica web sitesindeki formları bu E-Tablo'ya yazar ve mailla haber verir.
 * Kurulum: KURULUM.md. Kod değişince: Dağıt > Dağıtımları yönet > Düzenle > Yeni sürüm.
 */

// Yeni başvuru haberi kime gitsin? Birden fazlaysa virgülle ayırın. Boşsa tablonun sahibine gider.
const BILDIRIM_MAIL = '';

const VELI_DURUM = ['Yeni', 'Arandı', 'Sınav planlandı', 'Sınav yapıldı', 'Kayıt oldu', 'Kayıt olmadı'];
const GENEL_DURUM = ['Yeni', 'Arandı', 'Kapandı'];

// Her form türü ayrı sayfa. alanlar: [siteden gelen ad, sütun başlığı]
const FORMLAR = {
  sinav_formu: { sayfa: 'Seviye tespit', durumlar: VELI_DURUM, alanlar: [['ad', 'Veli'], ['telefon', 'Telefon'], ['yer', 'İl ve ilçe'], ['sinif', 'Sınıf'], ['zorlanilan', 'Zorlandığı konular'], ['beklenti', 'Beklentisi'], ['sinav_yeri', 'Sınav yeri']] },
  yer_istegi: { sayfa: 'Nerede açılsın', durumlar: GENEL_DURUM, alanlar: [['ad', 'Ad soyad'], ['telefon', 'Telefon'], ['yer', 'İl ve ilçe'], ['kim', 'Kim'], ['sinif', 'Çocuğun sınıfı']] },
  acma_formu: { sayfa: 'Atölye açma', durumlar: GENEL_DURUM, alanlar: [['ad', 'Ad soyad'], ['telefon', 'Telefon'], ['eposta', 'E-posta'], ['kurum', 'Kurum'], ['gorev', 'Görevi'], ['yer', 'İl ve ilçe'], ['acilacak_yer', 'Nerede açmak istiyor']] },
  egitim_formu: { sayfa: 'Öğretmen eğitimi', durumlar: GENEL_DURUM, alanlar: [['ad', 'Ad soyad'], ['telefon', 'Telefon'], ['kurum', 'Kurum'], ['egitim', 'İstediği eğitim'], ['ogretmen_sayisi', 'Öğretmen sayısı']] },
  iletisim_formu: { sayfa: 'İletişim', durumlar: GENEL_DURUM, alanlar: [['ad', 'Ad soyad'], ['telefon', 'Telefon'], ['konu', 'Konu'], ['mesaj', 'Mesaj']] },
};
const YER_SAYIMI = 'En çok istenen yerler';

/** Bir kez elle çalıştırılır: sayfaları, başlıkları ve durum listelerini kurar. Var olan kayıtlara dokunmaz. */
function kur() {
  ScriptApp.requireAllScopes(ScriptApp.AuthMode.FULL); // eksik izin varsa hepsini şimdi sorar
  const tablo = SpreadsheetApp.getActiveSpreadsheet();
  tablo.setSpreadsheetTimeZone('Europe/Istanbul');
  Object.keys(FORMLAR).forEach(k => sayfaAl(tablo, FORMLAR[k]));
  yerleriSay(tablo);
}

/** Tablo her açıldığında yer sayımı yenilenir (satır silinmiş ya da düzeltilmiş olabilir). */
function onOpen() { yerleriSay(SpreadsheetApp.getActiveSpreadsheet()); }

/** Adres tarayıcıda açılınca görünür: kurulumun çalıştığını gösterir. */
function doGet() { return ContentService.createTextOutput('Atomica başvuru formu çalışıyor.'); }

function doPost(e) {
  try {
    const ham = (e && e.postData && e.postData.contents) || '';
    if (!ham || ham.length > 10000) return yanit(false);
    const veri = JSON.parse(ham);
    if (!Object.prototype.hasOwnProperty.call(FORMLAR, veri.kaynak) || veri.izin !== true) return yanit(false);
    if (veri.web) return yanit(true); // tuzak alanı yalnız robotlar doldurur; kaydedilmez
    const form = FORMLAR[veri.kaynak];
    const degerler = form.alanlar.map(([ad]) => String(veri[ad] == null ? '' : veri[ad]).trim().slice(0, ad === 'mesaj' ? 3000 : 300));
    const al = ad => { const i = form.alanlar.findIndex(a => a[0] === ad); return i < 0 ? '' : degerler[i]; };
    const rakam = al('telefon').replace(/\D/g, '').length;
    if (!al('ad') || (veri.kaynak === 'yer_istegi' ? !al('yer') || (rakam > 0 && rakam < 10) : rakam < 10)) return yanit(false);

    const kilit = LockService.getScriptLock();
    kilit.waitLock(8000);
    try {
      if (cokSik()) return yanit(false);
      const tablo = SpreadsheetApp.getActiveSpreadsheet(), sayfa = sayfaAl(tablo, form), simdi = new Date();
      const satir = [simdi].concat(degerler.map(duzMetin), ['Onayladı', 'Yeni', '']);
      const alan = sayfa.getRange(sayfa.getLastRow() + 1, 1, 1, satir.length);
      alan.setNumberFormats([['dd.MM.yyyy HH:mm'].concat(satir.slice(1).map(() => '@'))]);
      alan.setValues([satir]);
      SpreadsheetApp.flush();
      if (veri.kaynak === 'yer_istegi') sessiz(() => yerleriSay(tablo));
    } finally { kilit.releaseLock(); }
    // Kayıt tamam; mail gitmezse başvuru yine kayıtlı kalır
    sessiz(() => haberVer(form, degerler));
    return yanit(true);
  } catch (hata) {
    console.error(hata);
    return yanit(false);
  }
}

function yanit(tamam) {
  return ContentService.createTextOutput(JSON.stringify({ tamam })).setMimeType(ContentService.MimeType.JSON);
}
function sessiz(is) { try { is(); } catch (hata) { console.error(hata); } }

/** Formül gibi başlayan yazılar formül olarak çalışmasın. */
function duzMetin(v) { return /^[=+\-@\t\r']/.test(v) ? "'" + v : v; }

/** 10 dakikada 60'tan fazla kayıt gelirse durdurur; site o sırada WhatsApp'a yönlendirir. */
function cokSik() {
  const onbellek = CacheService.getScriptCache(), anahtar = 'sayac-' + Math.floor(Date.now() / 600000);
  const n = Number(onbellek.get(anahtar) || 0);
  if (n >= 60) return true;
  onbellek.put(anahtar, String(n + 1), 900);
  return false;
}

function sayfaAl(tablo, form) {
  const var_ = tablo.getSheetByName(form.sayfa);
  if (var_) return var_;
  const sayfa = tablo.insertSheet(form.sayfa);
  const baslik = ['Tarih'].concat(form.alanlar.map(a => a[1]), ['KVKK onayı', 'Durum', 'Not']);
  sayfa.getRange(1, 1, 1, baslik.length).setValues([baslik]).setFontWeight('bold').setBackground('#0a1042').setFontColor('#ffffff');
  sayfa.setFrozenRows(1);
  sayfa.setColumnWidths(1, baslik.length, 150);
  sayfa.getRange(2, baslik.length - 1, sayfa.getMaxRows() - 1, 1)
    .setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(form.durumlar, true).build());
  return sayfa;
}

/** "Bursa, Nilüfer" ile "nilüfer / bursa" aynı yer sayılır. */
function yerleriSay(tablo) {
  const form = FORMLAR.yer_istegi, kaynak = tablo.getSheetByName(form.sayfa);
  if (!kaynak) return;
  const sutun = form.alanlar.findIndex(a => a[0] === 'yer') + 2, n = kaynak.getLastRow() - 1;
  const sayim = {};
  (n > 0 ? kaynak.getRange(2, sutun, n, 1).getValues() : []).forEach(([yer]) => {
    const anahtar = String(yer).toLocaleLowerCase('tr').split(/[\s,\/-]+/).filter(Boolean).sort().join(' ');
    if (!anahtar) return;
    if (!sayim[anahtar]) sayim[anahtar] = [String(yer), 0];
    sayim[anahtar][1]++;
  });
  const sayfa = tablo.getSheetByName(YER_SAYIMI) || tablo.insertSheet(YER_SAYIMI);
  const satirlar = [['Yer', 'İstek sayısı']].concat(Object.keys(sayim).map(k => [duzMetin(sayim[k][0]), sayim[k][1]]).sort((a, b) => b[1] - a[1]));
  sayfa.clearContents();
  sayfa.getRange(1, 1, satirlar.length, 2).setValues(satirlar);
  sayfa.getRange(1, 1, 1, 2).setFontWeight('bold');
  sayfa.setFrozenRows(1);
}

function haberVer(form, degerler) {
  const alici = BILDIRIM_MAIL || Session.getEffectiveUser().getEmail();
  if (!alici || MailApp.getRemainingDailyQuota() < 1) return;
  const satirlar = form.alanlar.map((a, i) => degerler[i] && a[1] + ': ' + degerler[i]).filter(Boolean);
  MailApp.sendEmail({
    to: alici, name: 'Atomica web sitesi',
    subject: 'Yeni başvuru (' + form.sayfa + '): ' + degerler[0].replace(/\s+/g, ' ').slice(0, 80),
    body: satirlar.join('\n') + '\n\nTablo: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
  });
}
