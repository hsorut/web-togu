# IEEE TOGÜ Kurumsal Marka & Logo Varlıkları

## 1. Genel Tanım
Web platformunun sol üst başlık (Header / Navbar) alanında yer alan ortak kimlik amblemi, kullanıcının ilettiği resmi kurumsal logo görseli (`IEEE` + `Tokat Gaziosmanpaşa Üniversitesi 1992`) ile güncellenmiştir.

---

## 2. Dosya Konumları ve Varlık Özellikleri

* **Kaynak Görsel:** `frontend/src/assets/logo.jpg`
* **Format & Boyut:** JPEG, 1024x1024 (Orijinal en-boy oranı), 62.14 kB
* **Kullanılan Bileşen:** `frontend/src/components/LogoIeeeTogu.jsx`
* **Erişim Yeri:** `frontend/src/components/Header.jsx` (`.brand-identity`)

---

## 3. Bileşen Parametreleri & CSS Davranışı

```jsx
<LogoIeeeTogu height={48} theme={currentTheme} />
```

### Parametreler
- `height` (`number`, opsiyonel, varsayılan `48`): Logoyu çevreleyen kapsayıcının piksel cinsinden yüksekliği.
- `className` (`string`, opsiyonel): İlave CSS sınıfları.
- `theme` (`string`, opsiyonel, `'dark'` veya `'light'`): Aktif tema modu.

### Görsel Optimizasyonu & Kapsayıcı Özellikleri
- Kapsayıcı: `width: height * 2.15`, `background: #FFFFFF`, `border-radius: 6px`, `overflow: hidden`.
- Görsel: `object-fit: cover`, `object-position: center`.
- Bu yapı sayesinde 1024x1024 kare formatındaki resmi logo, hiçbir dış boşluk bozulması olmadan üst başlıktaki yerine tam oturur.

---

## 4. İstisnalar & Uç Durumlar (Edge Cases)
- **Tema Geçişleri (Karanlık / Aydınlık):** Beyaz kapsayıcı ve hafif gölge (`box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08)`) sayesinde logo her iki temada da yüksek kontrast ve kurumsal görünüm sunar.
- **Sayfa Düzeni Bütünlüğü:** Navbar yüksekliği (`height: 48px`) ve metin hizalamaları (`IEEE TOGÜ Student Branch · Tokat`) korunmuştur.

