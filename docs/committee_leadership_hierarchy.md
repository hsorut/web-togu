# Komite Liderlikleri Ünvan Hiyerarşisi ve Yan Yana Görünüm Mimarisi

## 1. Genel Tanım ve Amaç
IEEE TOGÜ bünyesindeki 8 aktif komitede (`CS`, `PES`, `RAS`, `ComSoc`, `EMBS`, `WIE`, `ENTR`, `TT`) görev alan ekip üyelerinin kurumsal hiyerarşi standartlarına uygun olarak soldan sağa **yan yana** ve **ünvan önceliğine göre** sıralanması sağlanmıştır.

Sıralama kuralı:
1. **Komite Koordinatörü** (Öncelik Derecesi: 1)
2. **Komite Başkanı / Chair / Direktör** (Öncelik Derecesi: 2)
3. **Komite Başkan Yardımcısı / Vice Chair** (Öncelik Derecesi: 3)
4. **Diğer Komite Görevlileri & Üyeler** (Öncelik Derecesi: 4+)

---

## 2. Sıralama Algoritması (`getCommitteeRoleRank`)

Frontend bileşenlerinde (`frontend/src/pages/CommitteeDetailPage.jsx` ve `frontend/src/components/TeamSection.jsx`):

```typescript
function getCommitteeRoleRank(role: string): number {
  const normalized = (role || '').toLowerCase();
  
  // 1. Komite Koordinatörü
  if (normalized.includes('koordinatör') || normalized.includes('coordinator')) {
    return 1;
  }
  // 3. Başkan Yardımcısı (Başkan kelimesinden ÖNCE kontrol edilmelidir)
  if (
    normalized.includes('başkan yardımcısı') ||
    normalized.includes('baskan yardimcisi') ||
    normalized.includes('vice chair') ||
    normalized.includes('yardımcı') ||
    normalized.includes('yardimci') ||
    normalized.includes('vice')
  ) {
    return 3;
  }
  // 2. Komite Başkanı / Chair / Kreatif Direktör
  if (
    normalized.includes('başkan') ||
    normalized.includes('baskan') ||
    normalized.includes('chair') ||
    normalized.includes('direktör') ||
    normalized.includes('direktor')
  ) {
    return 2;
  }
  // 4. Diğer Roller
  return 4;
}
```

### Parametreler
- `role` (`string`, zorunlu): Ekip üyesine ait ünvan metni (Örn: `"Komite Koordinatörü"`, `"Komite Başkanı (Chair)"`, `"Başkan Yardımcısı (Vice Chair)"`).

### Dönüş Değeri
- `number`: Öncelik ağırlığı (`1`, `2`, `3`, `4`). Küçük değer daha solda (önce) yer alır.

---

## 3. SQL Düzeyinde Hiyerarşi Sıralaması

`backend/src/controllers/teamController.js` içerisindeki `getTeam` uç noktasında:

```sql
ORDER BY 
  CASE 
    WHEN committee_code IS NOT NULL AND (role ILIKE '%koordinatör%' OR role ILIKE '%coordinator%') THEN 1
    WHEN committee_code IS NOT NULL AND (role ILIKE '%başkan yardımcısı%' OR role ILIKE '%baskan yardimcisi%' OR role ILIKE '%vice%') THEN 3
    WHEN committee_code IS NOT NULL AND (role ILIKE '%başkan%' OR role ILIKE '%baskan%' OR role ILIKE '%chair%' OR role ILIKE '%direktör%' OR role ILIKE '%direktor%') THEN 2
    ELSE 4
  END ASC,
  display_order ASC, 
  id ASC
```

---

## 4. CSS Grid ve Yan Yana Düzen Mimarisi

`frontend/src/index.css` dosyasında `.committee-team-grid`:

```css
.committee-team-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.75rem;
  align-items: stretch;
}

@media (max-width: 960px) {
  .committee-team-grid {
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  }
}

@media (max-width: 600px) {
  .committee-team-grid {
    grid-template-columns: 1fr;
  }
}
```

Kartlar `display: flex; flex-direction: column; justify-content: space-between; height: 100%;` ile dikeyde eşit hizalanır.

---

## 5. Uç Durumlar & Hata Yönetimi (Edge Cases & Exception Handling)

1. **Boş / Null Rol Değeri (`role = null` veya `""`):**
   - Sıralama fonksiyonu varsayılan olarak `4` döndürür ve hata fırlatmaz (`(role || '').toLowerCase()`).
2. **"Başkan Yardımcısı" vs "Başkan" Çakışması:**
   - `"Başkan Yardımcısı"` metni içerisinde `"Başkan"` alt dizesi de bulunduğu için, kontrol mekanizmasında Başkan Yardımcısı şartı veya hariç tutma filtresi Başkan şartından önce değerlendirilir.
3. **Veritabanı Çevrimdışı / İlk Yükleme Durumu:**
   - `COMMITTEE_EXTENDED_DATA` içindeki statik yedek veri seti birebir bu hiyerarşiyle tanımlanmıştır. API yanıt vermese dahi arayüz doğru sırada açılır.
4. **Yeni / Özel Rol Eklenmesi:**
   - Admin paneli üzerinden eklenen özel bir rol (Örn: "AR-GE Sorumlusu"), `rank = 4` alarak ana 3 liderin sağında yan yana dizilir.

