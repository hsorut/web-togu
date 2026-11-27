# Ekibimiz Sayfası Mimarisi ve Sponsorluk Bloğu Kaldırılması

## 1. Genel Tanım ve Sayfa Yapısı
`frontend/src/pages/TeamPage.jsx` sayfası, IEEE TOGÜ bünyesindeki tüm yönetim ve idari kadroyu listeleyen ana kurumsal sayfadır. Sayfa şu 5 ana hiyerarşik bölümden oluşmaktadır:
1. **Yönetim Kurulu (Executive Board):** Yönetim Kurulu Başkanı, Başkan Yardımcısı, Genel Sekreter, Sayman.
2. **Denetim Kurulu (Audit Committee):** Denetim Kurulu Başkanı ve Kurul Üyeleri.
3. **Akademik Danışmanlar (Faculty Advisors):** Kulüp Danışmanı / Öğretim Üyesi kadrosu.
4. **Koordinatörlükler (Coordinators):** Sponsorluk & Dış İlişkiler, Etkinlik & Operasyon, İnsan Kaynakları Koordinatörleri.
5. **İdari Kurul (Administrative Board):** 8 aktif komitenin başkanları.

---

## 2. Yapılan Değişiklikler

### Sponsorluk Çağrısı Bloğunun Kaldırılması
- **Önceki Durum:** Koordinatörlükler listesinin hemen altında (satır 233-261 aralığında) "Kulübümüze & Etkinliklerimize Sponsor Olmak İster misiniz?" başlıklı, `mailto:sponsorluk@ieeetogu.com` bağlantısına yönlendiren harici bir sponsorluk kutusu bulunmaktaydı.
- **Uygulanan İşlem:** Kullanıcı talebi doğrultusunda ilgili sponsorluk çağrısı kutusu JSX bileşeninden tamamen kaldırılmıştır.
- **Sonuç:** Koordinatörler bölümü doğrudan komite başkanları (İdari Kurul) bölümüne bağlanarak daha sade, kurumsal ve kulüp içi odaklı bir tasarım elde edilmiştir.

---

## 3. Parametreler ve Bileşen Arayüzü

### `TeamMemberCard`
- **Girdi:** `member: { id: string, name: string, role: string, department: string, email: string, linkedin_url: string, image_url: string }`
- **İşlev:** Üyenin profil fotoğrafını, ünvanını, bölümünü ve sosyal medya / iletişim bağlantılarını kart görünümünde sunar.
- **Hata Yönetimi:** Profil fotoğrafı bulunmadığında veya URL geçersiz olduğunda `fallback` görseli ve initials avatarı devreye girer.

