# IEEE TOGÜ Resmi İletişim, Sosyal Medya & Footer Navigasyon Mimarisi

## 1. Genel Tanım ve Amaç

Bu dokümantasyon, IEEE TOGÜ Öğrenci Kolu'nun resmi iletişim adreslerini, sosyal medya bağlantılarını ve bunların web platformu üzerindeki yerleşim ve tıklanabilirlik mimarisini (`Footer` bileşeni, React Router entegrasyonu ve sayfa içi scroll mekanizması) tanımlar.

Kullanılmayan/aktif olmayan hesaplar (YouTube ve Twitter / X) sistemden kaldırılmış; yerine kullanıcının onayladığı resmi Instagram, LinkedIn ve E-posta kanalları yerleştirilmiştir. Ayrıca altbilgi (Footer) içerisindeki tüm komite sayfaları, hızlı erişim bağlantıları ve iletişim öğeleri tam tıklanabilir hale getirilmiştir.

---

## 2. Doğrulanmış Resmi Hesap Bilgileri

| Platform / Kanal | Resmi Tanımlayıcı | Bağlantı URL'i | Yerleşim / Kullanım Alanı |
|---|---|---|---|
| **Instagram** | `ieee.togu` | `https://www.instagram.com/ieee.togu/` | Footer 1. Sütun (İkon), Footer 4. Sütun (İletişim & Konum), Ana Sayfa Tanıtım Kartı |
| **LinkedIn** | `IEEE TOGU Student Branch` | `https://www.linkedin.com/company/ieee-togu-student-branch/` | Footer 1. Sütun (İkon), Footer 4. Sütun (İletişim & Konum) |
| **Resmi E-posta** | `ieeetogu@gmail.com` | `mailto:ieeetogu@gmail.com` | Footer 1. Sütun (İkon), Footer 4. Sütun (İletişim & Konum) |
| **Yerleşke Adresi** | Tokat Gaziosmanpaşa Üniversitesi | Google Maps bağlantılı (`https://maps.google.com/?q=...`) | Footer 4. Sütun |

---

## 3. Footer Navigasyon & Tıklanabilirlik Mimarisi

### 3.1. Footer 1. Sütun (Sosyal Medya İkon Çubuğu - `.footer-social-row`)
* Aktif olmayan `Twitter (X)` ve `YouTube` ikon bağlantıları kaldırıldı.
* Sırasıyla yalnızca şu üç resmi kanal tanımlandı:
  1. **Instagram İkonu:** `https://www.instagram.com/ieee.togu/` (Yeni sekmede açılır, `rel="noopener noreferrer"`)
  2. **LinkedIn İkonu:** `https://www.linkedin.com/company/ieee-togu-student-branch/` (Yeni sekmede açılır, `rel="noopener noreferrer"`)
  3. **E-posta İkonu:** `mailto:ieeetogu@gmail.com` (Kullanıcının varsayılan posta istemcisini açar)

### 3.2. Footer 2. Sütun (Komitelerimiz)
* Statik hash linkleri (`#komiteler`) yerine React Router `<Link>` bileşenleri entegre edildi.
* Tıklandığında ilgili komitenin bağımsız detay sayfasına doğrudan geçiş yapılır:
  * CS: `/komiteler/cs`
  * PES: `/komiteler/pes`
  * RAS: `/komiteler/ras`
  * ComSoc: `/komiteler/comsoc`
  * EMBS: `/komiteler/embs`
  * WIE: `/komiteler/wie`
  * ENTR: `/komiteler/entr`
  * Tanıtım & Tasarım: `/komiteler/tt`
* Sayfa geçişinde görünümün otomatik olarak en üste kaydırılması sağlandı.

### 3.3. Footer 3. Sütun (Hızlı Erişim)
* **Anasayfa:** `<Link to="/">` ile anasayfaya yönlendirir ve sayfa başına kaydırır.
* **Etkinlik Takvimi & TEKNOFEST Projelerimiz:** Doğrudan ilgili ID alanlarına (`#etkinlikler`, `#projeler`) yumuşak geçiş (`smooth scroll`) yapar.
* **Yönetim Kurulumuz:** `<Link to="/ekibimiz">` ile bağımsız ekip sayfasına yönlendirir.
* **TOGÜ Resmi Sitesi & IEEE Global Portal:** Resmi kurumsal dış bağlantılar olarak yeni sekmede açılır.
* **Üyelik Başvurusu:** Sayfa kayması olmadan doğrudan `onOpenApply` başvuru modalını tetikler.

### 3.4. Footer 4. Sütun (İletişim & Konum - `.footer-contact-link`)
* Yalnızca metin değil; ikon, boşluklar ve metni kapsayan satırın tamamı tıklanabilir `<a>` bağlantısına dönüştürüldü.
* **Adres Satırı:** Tıklandığında üniversite kampüsünü Google Haritalar'da açar.
* **E-posta:** `mailto:ieeetogu@gmail.com` bağlantısı ile e-posta penceresini tetikler.
* **Instagram & LinkedIn:** Resmi profillere yeni sekmede yönlendirir.
* CSS hover efektleri ile imleç (`cursor: pointer`), renk dönüşümü ve hafif yatay kayma (`translateX`) mikro etkileşimleri uygulandı.

---

## 4. Uç Durumlar ve Hata Yönetimi (Edge Cases)

* **SPA Sayfa Değişiminde Sayfa Başı Konumlandırması (`ScrollToTop`):**
  Altbilgiden (Footer) bir komite sayfasına tıklandığında sayfanın alt kısımda kalmasını engellemek için `App.jsx` seviyesinde `useLocation` tabanlı otomatik tepeye kaydırma dinleyicisi eklendi.
* **Büyük/Küçük Harf Uyuşmazlığı (Case Sensitivity):**
  `CommitteeDetailPage.jsx` içerisinde komite kodları aramasında büyük/küçük harf duyarsız eşleştirme yapılarak (`comsoc`, `ComSoc`, `COMSOC`) yönlendirme hatalarının önüne geçildi.
* **Bağlantı Güvenliği:**
  Dış bağlantılara yönlendirilen tüm `<a>` etiketlerinde `target="_blank"` ve `rel="noopener noreferrer"` güvenlik öznitelikleri zorunlu kılındı.
