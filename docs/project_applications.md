# TEKNOFEST & Ar-Ge Projeleri Takım Başvuru Politikası

## 1. Genel Tanım ve Amaç

Bu doküman, IEEE TOGÜ ana sayfasında (`HomePage`) ve yönetici arayüzünde (`AdminPage`) yer alan **TEKNOFEST & Açık Kaynak Projelerimiz** (`ProjectsSection`) bölümündeki proje kartları ve bu kartlardaki etkileşim politikalarını tanımlar.

Kullanıcı talebi doğrultusunda, TEKNOFEST ve proje takımlarının alım ve başvuru süreçleri genel kulüp kaydından (`kulup.gop.edu.tr`) ayrı tutulmuş olup, kartlar üzerindeki **"Takıma Katıl"** butonu geçici olarak pasif (no-op) hale getirilmiştir. Butona basıldığında herhangi bir sayfaya veya harici portala yönlendirme yapılmaz.

---

## 2. Bileşen ve Buton Yapısı

### Dosya:
* `frontend/src/components/ProjectsSection.jsx`

### Uygulanan Davranış:
```jsx
<button 
  type="button"
  className="btn-secondary"
  style={{ fontSize: '0.78rem', padding: '0.4rem 0.85rem' }}
  onClick={(e) => {
    e.preventDefault();
  }}
>
  <span>Takıma Katıl</span>
</button>
```

### Parametreler & Props:
| Prop | Tip | Açıklama |
|---|---|---|
| `projects` | `Array` | Listelenen projeler (`title`, `summary`, `tech_stack`, `status`, `image_url`, `achievement`, `committee_code`). |
| `isAdmin` | `boolean` | Yönetici modunda proje ekleme, düzenleme ve silme butonlarının görünürlüğünü kontrol eder. |
| `onAddProject` | `function` | Yeni proje ekleme modalını açar. |
| `onEditProject` | `function` | Mevcut projeyi düzenleme modalını açar. |
| `onDeleteProject` | `function` | Projeyi silme işlemini yönetir. |

---

## 3. Güvenlik ve Uç Durumlar (Edge Cases)

* **İstenmeyen Yönlendirmelerin Engellenmesi:**
  `onClick` fonksiyonu içerisinde `e.preventDefault()` çağrılarak form tetiklenmesi veya URL hash/sayfa atlamaları tamamen engellenmiştir.
* **Genel Kulüp Modalı İzolasyonu:**
  `ProjectsSection` bileşeni içerisindeki butondan `onOpenApply` referansı kaldırılarak genel üyelik modalı ve kulüp yönlendirmesiyle bağı koparılmıştır.

