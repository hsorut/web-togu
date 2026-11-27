# IEEE TOGÜ Etkinlik Kayıt Modalı (Event Registration Modal) Mimarisi

## 1. Genel Tanım ve Amaç

Web platformunun ana sayfasında (`HomePage`), yönetici modunda (`AdminPage`) ve komite detay sayfalarında (`CommitteeDetailPage`) yer alan etkinlik kartlarındaki **"Etkinliğe Kaydol"** butonuna basıldığında açılan yönlendirme ve bilgilendirme modalıdır.

Bu pencere, kulübün üyelik kayıt modalı (`ApplicationModal`) ile aynı kurumsal tasarım, cam efektli kart stili ve dikkat çekici uyarı kutusunu sunarken; kullanıcıyı doğrudan üniversitenin resmi etkinlik kayıt alt sayfasına yönlendirir.

---

## 2. Bileşen Özellikleri ve Parametreleri

### Dosya Konumu:
* `frontend/src/components/EventRegistrationModal.jsx`

### Parametreler (Props):
| Parametre | Tip | Zorunlu | Açıklama |
|---|---|---|---|
| `isOpen` | `boolean` | Evet | Modalın açık/kapalı olma durumunu yönetir. `false` ise bileşen `null` döndürür. |
| `onClose` | `function` | Evet | Modal kapatıldığında (vazgeç butonu, dış arka plan tıklaması veya 'X' ikonu) çağrılan callback. |
| `event` | `object \| null` | Hayır | Kaydolunmak istenen etkinlik nesnesi (`id`, `title`, `category`, `location`, `date_time`). Başlık ve detay bilgisini modal üzerinde gösterir. |

---

## 3. Giriş ve Yönlendirme Politikası

### 3.1. Hedef Sayfa:
* **Resmi URL:** `https://kulup.gop.edu.tr/etkinlikler`
* **Açılış Modu:** Yeni sekme (`target="_blank"`, `rel="noopener noreferrer"`).
* **Aksiyon:** Butona basıldığında yeni sekmede etkinlik sayfası açılır ve mevcut modal otomatik olarak kapanır.

### 3.2. Kritik Giriş Uyarısı (e-Devlet Uyarısı):
Üniversite kulüp portalındaki teknik oturum sınırlandırması sebebiyle kullanıcıya açık ve kalın harflerle şu uyarı gösterilir:
> **Önemli Giriş Uyarısı**  
> **Kulüp sayfasına e-Devlet ile giriş yap kısmını kullanmadan giriş yapınız.**  
> Mail adresiniz ve şifresi ile giriş yapınız.

---

## 4. Kullanılan Sayfalar ve Tetikleme Akışı

1. **`frontend/src/App.jsx`:**
   * Global `eventModalOpen` ve `selectedEvent` state'i barındırır.
   * `handleOpenEventRegister(event)` fonksiyonunu alt bileşenlere `onOpenEventRegister` prop'u olarak iletir.
   * Sayfa genelinde tek bir `EventRegistrationModal` render ederek bellek ve DOM tüketimini optimize eder.
2. **`frontend/src/components/EventsSection.jsx`:**
   * Etkinlik kartı altındaki buton metni **"Etkinliğe Kaydol"** olarak güncellenmiştir.
   * Butona tıklandığında `onRegister(evt)` tetiklenir ve bu modal açılır.
3. **`frontend/src/pages/CommitteeDetailPage.jsx`:**
   * Komite detay sayfasında listelenen etkinlik kartlarının altına da **"Etkinliğe Kaydol"** butonu eklenmiştir.

---

## 5. Uç Durumlar ve Hata Yönetimi (Edge Cases)

* **Etkinlik Seçilmeden Açılma Durumu (`event = null`):**
  Modal çökmez; genel etkinlik kayıt başlığı ve uyarı kutusu gösterilmeye devam eder.
* **Mobil Uyumluluk:**
  Modal pencereleri mobil ekranlarda alttan açılan çekmece (bottom-sheet) formatında tam ekran sınırlarına oturur ve yatay taşma yapmaz.
* **Arka Plan Tıklaması:**
  `modal-dialog` üzerinde `e.stopPropagation()` kullanılarak içerik alanına tıklandığında modalın yanlışlıkla kapanması önlenmiştir.

