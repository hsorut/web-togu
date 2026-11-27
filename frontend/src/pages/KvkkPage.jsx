import React from 'react';

export default function KvkkPage() {
  return (
    <div className="member-dash" style={{ maxWidth: 820 }}>
      <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-main)', marginBottom: '1rem' }}>
        KVKK Aydınlatma Metni
      </h1>
      <div className="member-dash-box" style={{ lineHeight: 1.8, color: 'var(--text-muted)' }}>
        <p><strong>Veri Sorumlusu:</strong> IEEE TOGÜ Öğrenci Kolu (Tokat Gaziosmanpaşa Üniversitesi).</p>
        <p style={{ marginTop: '1rem' }}>
          6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında, üyelik başvurunuz sırasında
          paylaştığınız ad-soyad, e-posta, telefon, öğrenci numarası, bölüm ve fotoğraf gibi kişisel verileriniz;
          üyelik işlemlerinizin yürütülmesi, dijital üye kartınızın oluşturulması, etkinlik ve duyuruların
          iletilmesi ve komite organizasyonu amaçlarıyla işlenmektedir.
        </p>
        <p style={{ marginTop: '1rem' }}>
          Verileriniz, yalnızca bu amaçlarla ve yönetim kurulu yetkilileriyle sınırlı olarak işlenir; üçüncü
          taraflarla ticari amaçla paylaşılmaz. Geçerli dijital kartın QR bağlantısı açıldığında ad-soyad,
          kart numarası, son geçerlilik tarihi ve doğrulama sonucu gösterilir.
        </p>
        <p style={{ marginTop: '1rem' }}>
          KVKK’nın 11. maddesi uyarınca kişisel verilerinize erişme, düzeltme ve silinmesini talep etme
          haklarına sahipsiniz. Talepleriniz için kol yönetimi ile iletişime geçebilirsiniz.
        </p>
        <p style={{ marginTop: '1rem', fontSize: '0.82rem', color: 'var(--text-dim)' }}>
          Not: Bu metin bir taslaktır; yayına almadan önce kurumunuzun resmi KVKK politikasıyla güncelleyiniz.
        </p>
      </div>
    </div>
  );
}
