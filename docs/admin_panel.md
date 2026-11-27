# IEEE TOGÜ Yönetim Paneli

## 1. Giriş ve yetkiler

Başkan ve yetkili üyeler aynı Üye Girişi ekranından kendi hesaplarıyla giriş yapar.
Üye Panelim içindeki Yönetim bölümünde hesaba tanımlanan araçlar görünür.
İçerik düzenleme izni olan hesaplar buradan mevcut içerik ekranına geçebilir.

## 2. Başkan ve İdari Kurul

Başkan, e-postasını doğrulamış ve aktif üyelik almış hesabıyla atanır.
Kurulum ve başkan devri komutu README'de yer alır. Başkan, başka bir aktif üyenin İdari Kurul kaydını
değiştirebilir veya görev atama, üyelik durumunu yönetme ve içerik düzenleme yetkilerini tek tek verebilir.
Görev atama izni olan üyeler İdari Kuruldaki diğer üyelerin komite görevlerini değiştirebilir.
Başkan üyelik işlemlerinin geçmişini panelde görebilir.

## 3. Komite Liderlikleri & Varsayılan Roller (Ünvan Hiyerarşisi & Yan Yana Sıralama)

Her bir komitede (`CS`, `PES`, `RAS`, `ComSoc`, `EMBS`, `WIE`, `ENTR`, `TT`) yönetim ekibi hem veritabanında hem de görsel arayüzde **yan yana (3 sütunlu grid)** ve katı bir **ünvan hiyerarşisi** ile sıralanır:
1. **Komite Koordinatörü** (display_order: 1)
2. **Komite Başkanı (Chair / Direktör)** (display_order: 2)
3. **Komite Başkan Yardımcısı (Vice Chair)** (display_order: 3)
4. Eklenen Diğer Özel Roller (display_order >= 4)

Her komite lideri ve üyesinde aşağıdaki alanlar mevcuttur:
* `full_name`: Ad ve soyad
* `role`: Görevi / Rolü (Örn: Komite Başkanı, Başkan Yardımcısı, Koordinatör veya özel rol)
* `committee_code`: Bağlı olduğu komitenin kodu (`CS`, `PES`, `RAS`, `ComSoc`, `EMBS`, `WIE`, `ENTR`, `TT`) veya `NULL` (Genel YK)
* `department`: Öğrencinin bölümü ve sınıfı
* `email`: Resmi komite/iletişim e-posta adresi (Aktif `mailto:` butonu)
* `linkedin_url`: LinkedIn profil bağlantısı (Aktif sosyal ikon butonu)
* `image_url`: Profil avatar görseli (Bilgisayardan dosya yükleme veya web URL desteği)

---

## 4. CRUD API Uç Noktaları

### 4.1. Ekip & Komite Rolleri Yönetimi (Team Members)

#### `GET /api/team`
* **Açıklama:** Ekip üyelerini listeler.
* **Opsiyonel Query Parametreleri:**
  * `committee_code` (string): Belirli bir komiteye ait üyeleri filtreler (Örn: `?committee_code=CS`).
* **Dönüş:** `200 OK` + Üye listesi dizisi.

#### `POST /api/team`
* **Açıklama:** Yeni bir ekip üyesi veya komiteye yeni bir rolde kişi ekler (`+ Yeni Rolde Biri Ekle`).
* **Parametreler:**
  * `full_name` (string, zorunlu): Ad Soyad
  * `role` (string, zorunlu): Görev veya özel rol tanımı
  * `committee_code` (string, opsiyonel): `CS`, `PES`, `RAS`, `ComSoc`, `EMBS`, `WIE`, `ENTR`, `TT` veya `null` (YK/Danışman)
  * `department` (string): Bölüm ve sınıf
  * `term` (string): Dönem (Varsayılan: `2025-2026`)
  * `email` (string): E-posta adresi
  * `linkedin_url` (string): LinkedIn profil URL'i
  * `image_url` (string): Profil fotoğrafı URL'i veya `/uploads/...` dosya yolu
  * `display_order` (integer): Sıralama ağırlığı
* **Dönüş:** `201 Created` + Eklenen üye nesnesi.

#### `PUT /api/team/:id`
* **Açıklama:** Var olan üyenin bilgilerini veya rolünü günceller (Düzenle butonu).
* **Parametreler:** `full_name`, `role`, `committee_code`, `department`, `term`, `email`, `linkedin_url`, `image_url`, `display_order`.
* **Dönüş:** `200 OK` + Güncellenen üye nesnesi.
* **Hatalar:** `404 Not Found` (Kayıt bulunamadığında).

#### `DELETE /api/team/:id`
* **Açıklama:** Ekip üyesini sistemden siler.
* **Dönüş:** `200 OK` + `{ "success": true, "message": "Ekip üyesi başarıyla silindi." }`.
* **Hatalar:** `404 Not Found`.

---

### 4.2. Bilgisayardan Görsel Yükleme (Local PC Image Upload)

#### `POST /api/upload`
* **Açıklama:** Kullanıcının bilgisayarından seçtiği görsel dosyasını base64 formatında alıp sunucuda `/uploads/` dizinine kaydeder ve erişilebilir statik web URL'ini döner.
* **Parametreler:**
  ```json
  {
    "image": "data:image/jpeg;base64,... (Zorunlu)",
    "filename": "orijinal_dosya_adi.jpg (Opsiyonel)"
  }
  ```
* **Dönüş:** `201 Created`
  ```json
  {
    "success": true,
    "url": "/uploads/member_1793359999_1234.jpg",
    "filename": "member_1793359999_1234.jpg",
    "message": "Görsel başarıyla yüklendi."
  }
  ```
* **Hata Yönetimi & Fallback:**
  * Sunucu hatası durumunda istemci çökmez, görsel doğrudan `DataURL` formatında forma bağlanır.
  * PostgreSQL `image_url` sütunları `TEXT` tipine geçirilerek uzun DataURL stringlerinin ve derin bağlantıların kesilme riski sıfırlanmıştır.

---

### 4.3. Etkinlik Yönetimi (Events)

#### `POST /api/events`
* **Parametreler:** `committee_code`, `title` (zorunlu), `description` (zorunlu), `date_time`, `location`, `category`, `registration_url`, `image_url`.
* **Dönüş:** `201 Created` + Eklenen etkinlik.

#### `PUT /api/events/:id`
* **Açıklama:** Var olan etkinliğin başlık, açıklama, tarih, mekan, kategori veya görselini günceller (Admin paneli etkinlik kartındaki "Düzenle" butonu).
* **Parametreler:** `committee_code`, `title`, `description`, `date_time`, `location`, `category`, `registration_url`, `image_url`, `status`, `is_featured`.
* **Dönüş:** `200 OK` + Güncellenen etkinlik nesnesi.
* **Hatalar:** `404 Not Found`.

#### `DELETE /api/events/:id`
* **Dönüş:** `200 OK` + Silindi mesajı.

---

### 4.4. Proje Yönetimi (Projects)

#### `POST /api/projects`
* **Parametreler:** `committee_code`, `title` (zorunlu), `summary` (zorunlu), `tech_stack`, `achievement`, `status`, `image_url`.
* **Dönüş:** `201 Created` + Eklenen proje.

#### `PUT /api/projects/:id`
* **Açıklama:** Var olan projenin bilgilerini günceller (Admin paneli proje kartındaki "Düzenle" butonu).
* **Parametreler:** `committee_code`, `title`, `summary`, `tech_stack`, `achievement`, `status`, `image_url`, `github_url`, `demo_url`.
* **Dönüş:** `200 OK` + Güncellenen proje nesnesi.
* **Hatalar:** `404 Not Found`.

#### `DELETE /api/projects/:id`
* **Dönüş:** `200 OK` + Silindi mesajı.

---

### 4.5. Başvuru Yönetimi (Applications)

#### `GET /api/applications`
* **Dönüş:** Öğrenci başvurularının listesi (`full_name`, `student_no`, `email`, `phone`, `department`, `class_year`, `primary_committee`, `motivation`, `created_at`).

#### `DELETE /api/applications/:id`
* **Dönüş:** `200 OK` + Silindi mesajı.

---

### 4.6. Komite Bilgileri Yönetimi (Committees)

#### `PUT /api/committees/:code`
* **Açıklama:** Belirtilen komitenin sloganını, detaylı açıklamasını, iletişim e-postasını veya rengini günceller (Komite detay sayfasındaki "Komiteyi Düzenle" butonu).
* **Parametreler:** `name`, `tagline` (veya `short_desc`), `about_text` (veya `full_desc`), `focus_areas`, `color_hex`, `contact_email`, `instagram_handle`.
* **Dönüş:** `200 OK` + Güncellenen komite nesnesi.
* **Hatalar:** `404 Not Found`.

---

### 4.7. Manşet / Banner Slider Yönetimi (Slides)

#### `GET /api/slides`
* **Açıklama:** Aktif ana sayfa manşetlerini sıralı liste halinde döndürür.
* **Dönüş:** `200 OK` + Manşetler dizisi (`id`, `title`, `subtitle`, `badge`, `image`, `button_text`, `button_action`, `link`, `display_order`).

#### `POST /api/slides`
* **Açıklama:** Yeni manşet ekler (Admin modunda banner üzerindeki "+ Yeni Manşet Ekle" butonu).
* **Parametreler:** `title` (zorunlu), `subtitle` (zorunlu), `image` (zorunlu), `badge`, `button_text`, `button_action`, `link`, `display_order`.
* **Dönüş:** `201 Created` + Eklenen manşet nesnesi.

#### `PUT /api/slides/:id`
* **Açıklama:** Seçili manşeti günceller (Admin modunda banner üzerindeki "Bu Manşeti Düzenle" butonu).
* **Parametreler:** `title`, `subtitle`, `image`, `badge`, `button_text`, `button_action`, `link`, `display_order`.
* **Dönüş:** `200 OK` + Güncellenen manşet nesnesi.

#### `DELETE /api/slides/:id`
* **Açıklama:** Manşeti siler (Admin modunda banner üzerindeki "Sil" butonu).
* **Dönüş:** `200 OK` + Silindi mesajı.
