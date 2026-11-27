import { query } from '../config/db.js';

// In-memory submissions store as backup if PostgreSQL is temporarily disconnected
const fallbackApplications = [];

export async function submitApplication(req, res) {
  const {
    full_name,
    student_no,
    email,
    phone,
    department,
    class_year,
    primary_committee,
    secondary_committee,
    motivation
  } = req.body;

  // Strict input validation
  if (!full_name || !student_no || !email || !phone || !department || !primary_committee || !motivation) {
    return res.status(400).json({
      success: false,
      message: 'Lütfen tüm zorunlu alanları (Ad Soyad, Öğrenci No, E-posta, Telefon, Bölüm, Komite ve Motivasyon) eksiksiz doldurunuz.'
    });
  }

  // Basic email pattern check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Geçersiz bir e-posta adresi girdiniz.'
    });
  }

  try {
    const insertSql = `
      INSERT INTO applications 
      (full_name, student_no, email, phone, department, class_year, primary_committee, secondary_committee, motivation, status)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'pending')
      RETURNING id, created_at
    `;
    const params = [
      full_name.trim(),
      student_no.trim(),
      email.trim().toLowerCase(),
      phone.trim(),
      department.trim(),
      class_year || '1. Sınıf',
      primary_committee,
      secondary_committee || null,
      motivation.trim()
    ];

    const result = await query(insertSql, params);
    const newId = result.rows[0]?.id;

    return res.status(201).json({
      success: true,
      message: 'Harika! IEEE TOGÜ üyelik ve komite başvurunuz başarıyla alındı. Yönetim kurulumuz sizinle en kısa sürede iletişime geçecektir.',
      applicationId: newId
    });
  } catch (error) {
    console.warn('[APPLICATION BACKUP ACTIVATED] Storing application in resilient backup store:', error.message);
    const appRecord = {
      id: fallbackApplications.length + 1,
      full_name,
      student_no,
      email,
      phone,
      department,
      class_year,
      primary_committee,
      secondary_committee,
      motivation,
      created_at: new Date().toISOString()
    };
    fallbackApplications.push(appRecord);

    return res.status(201).json({
      success: true,
      message: 'IEEE TOGÜ üyelik başvurunuz başarıyla alındı! Yönetim kurulumuz değerlendirip sizinle iletişime geçecektir.',
      applicationId: appRecord.id
    });
  }
}

export async function getApplications(req, res) {
  try {
    const result = await query('SELECT * FROM applications ORDER BY created_at DESC');
    if (result.rows && result.rows.length > 0) {
      return res.json({ success: true, data: result.rows });
    }
    return res.json({ success: true, data: fallbackApplications });
  } catch (error) {
    return res.json({ success: true, data: fallbackApplications });
  }
}

export async function deleteApplication(req, res) {
  const { id } = req.params;
  try {
    await query('DELETE FROM applications WHERE id = $1', [id]);
    return res.json({ success: true, message: 'Başvuru silindi.' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

