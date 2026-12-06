import { Router, raw } from 'express';
import { query } from '../config/db.js';
import { getCommittees, getCommitteeByCode, updateCommittee } from '../controllers/committeeController.js';
import { getEvents, createEvent, updateEvent, deleteEvent } from '../controllers/eventController.js';
import { getProjects, createProject, updateProject, deleteProject } from '../controllers/projectController.js';
import { getTeam, createTeamMember, updateTeamMember, deleteTeamMember } from '../controllers/teamController.js';
import { submitApplication, getApplications, deleteApplication } from '../controllers/applicationController.js';
import { getSlides, createSlide, updateSlide, deleteSlide } from '../controllers/slideController.js';
import { getSiteImage, uploadImage } from '../controllers/uploadController.js';
import {
  registerMember, loginMember, getMe, updateMe, getMemberSession, verifyMemberEmail, resendMemberVerification,
  requestPasswordReset, resetMemberPassword
} from '../controllers/memberController.js';
import {
  listMembers, approveMember, rejectMember, updateMember, deactivateMember, deleteMember,
  updateAdministrativeBoard, updateMemberPermissions, listMemberActions
} from '../controllers/memberAdminController.js';
import { verifyMembership } from '../controllers/verifyController.js';
import { clearMemberSession, optionalMemberAuth, requireMemberAuth, requirePermissions } from '../middlewares/memberAuth.js';
import { getMemberPhoto, saveMemberPhoto, removeMemberPhoto } from '../controllers/memberPhotoController.js';
import {
  getBenefitLogo, getManagedBenefitLogo, listManagedBenefits, listMemberBenefits,
  readBenefitId, requireBenefitAccess, saveBenefit
} from '../controllers/memberBenefitController.js';

const router = Router();
const manageContent = [requireMemberAuth, requirePermissions('manage_content')];
const manageReviews = [requireMemberAuth, requirePermissions('review_members')];
const assignPositions = [requireMemberAuth, requirePermissions('assign_positions')];
const presidentOnly = [requireMemberAuth, requirePermissions()];

// Limits count requests per client IP over 10 minutes. Campus Wi-Fi and mobile carriers put many students behind
// one public address, so they are sized for a full lecture hall signing up at once. Password guessing against a
// single account is limited separately in services/loginThrottle.js.
const LIMITS = { register: 300, login: 600, verifyEmail: 600, forgotPassword: 100, resetPassword: 100, applications: 60 };

function limitAttempts(maximum) {
  const active = new Map();
  const duration = 10 * 60 * 1000;
  const timer = setInterval(() => {
    for (const [key, value] of active) if (value.until <= Date.now()) active.delete(key);
  }, duration);
  timer.unref();
  return (req, res, next) => {
    const now = Date.now();
    const existing = active.get(req.ip);
    const attempt = existing && existing.until > now ? existing : { count: 0, until: now + duration };
    active.set(req.ip, attempt);
    if (++attempt.count <= maximum) return next();
    res.set('Retry-After', String(Math.ceil((attempt.until - now) / 1000)));
    return res.status(429).json({ success: false, message: 'Çok fazla istek gönderildi. Biraz sonra tekrar deneyiniz.' });
  };
}

// Liveness: the process answers. It does not touch the database, so a database restart never restarts the app.
router.get('/live', (req, res) => res.set('Cache-Control', 'no-store').json({ status: 'alive' }));

// Readiness: the database is reachable and the schema is in place.
router.get('/health', async (req, res) => {
  res.set('Cache-Control', 'no-store');
  try {
    await query(`SELECT 'members'::regclass, 'member_email_verifications'::regclass, 'member_password_resets'::regclass,
      'member_management_log'::regclass, 'member_photos'::regclass, 'member_benefits'::regclass, 'site_images'::regclass`);
  } catch {
    return res.status(503).json({ status: 'unavailable', database: 'unavailable' });
  }
  res.json({
    status: 'healthy',
    system: 'IEEE TOGU Official API Service',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Committees (CS, PES, RAS, ComSoc, EMBS, WIE, ENTR, TT)
router.get('/committees', getCommittees);
router.get('/committees/:code', getCommitteeByCode);
router.put('/committees/:code', manageContent, updateCommittee);

// Events
router.get('/events', getEvents);
router.post('/events', manageContent, createEvent);
router.put('/events/:id', manageContent, updateEvent);
router.delete('/events/:id', manageContent, deleteEvent);

// Projects (Teknofest, Ar-Ge)
router.get('/projects', getProjects);
router.post('/projects', manageContent, createProject);
router.put('/projects/:id', manageContent, updateProject);
router.delete('/projects/:id', manageContent, deleteProject);

// Team Members (YK, İK, Danışman, Komite Ekipleri)
router.get('/team', getTeam);
router.post('/team', manageContent, createTeamMember);
router.put('/team/:id', manageContent, updateTeamMember);
router.delete('/team/:id', manageContent, deleteTeamMember);

// Banner Slides (Kayan Manşet)
router.get('/slides', getSlides);
router.post('/slides', manageContent, createSlide);
router.put('/slides/:id', manageContent, updateSlide);
router.delete('/slides/:id', manageContent, deleteSlide);

// Membership Applications (Bize Katıl)
router.post('/applications', limitAttempts(LIMITS.applications), submitApplication);
router.get('/applications', manageContent, getApplications);
router.delete('/applications/:id', manageContent, deleteApplication);

// Image Upload (Authenticated)
router.post('/upload', manageContent, uploadImage);
router.get('/images/:imageId', getSiteImage);

// ===================== ÜYELİK SİSTEMİ =====================
router.post('/members/register', limitAttempts(LIMITS.register), registerMember);
router.post('/members/login', limitAttempts(LIMITS.login), loginMember);
router.post('/members/logout', clearMemberSession);
router.get('/members/session', requireMemberAuth, getMemberSession);
router.post('/members/verify-email', limitAttempts(LIMITS.verifyEmail), optionalMemberAuth, verifyMemberEmail);
router.post('/members/resend-verification', requireMemberAuth, resendMemberVerification);
router.post('/members/forgot-password', limitAttempts(LIMITS.forgotPassword), requestPasswordReset);
router.post('/members/reset-password', limitAttempts(LIMITS.resetPassword), resetMemberPassword);
router.get('/members/me', requireMemberAuth, getMe);
router.put('/members/me', requireMemberAuth, updateMe);
router.get('/members/me/photo', requireMemberAuth, getMemberPhoto);
router.put('/members/me/photo', requireMemberAuth, raw({ type: 'image/png', limit: '160kb', inflate: false }), saveMemberPhoto);
router.delete('/members/me/photo', requireMemberAuth, removeMemberPhoto);

router.param('benefitId', readBenefitId);
router.get('/members/benefits', requireMemberAuth, requireBenefitAccess, listMemberBenefits);
router.get('/members/benefits/:benefitId/logo', requireMemberAuth, requireBenefitAccess, getBenefitLogo);
router.get('/admin/benefits', manageContent, listManagedBenefits);
router.get('/admin/benefits/:benefitId/logo', manageContent, getManagedBenefitLogo);
router.post('/admin/benefits', manageContent, saveBenefit);
router.put('/admin/benefits/:benefitId', manageContent, saveBenefit);

// Üyelik kartı doğrulama (herkese açık — QR / indirimli mekânlar)
router.get('/verify/:token', verifyMembership);

router.get('/members', requireMemberAuth, requirePermissions('review_members', 'assign_positions'), listMembers);
router.get('/members/history', presidentOnly, listMemberActions);
router.put('/members/:id/approve', manageReviews, approveMember);
router.put('/members/:id/reject', manageReviews, rejectMember);
router.put('/members/:id/deactivate', manageReviews, deactivateMember);
router.put('/members/:id', assignPositions, updateMember);
router.put('/members/:id/board', presidentOnly, updateAdministrativeBoard);
router.put('/members/:id/permissions', presidentOnly, updateMemberPermissions);
router.delete('/members/:id', presidentOnly, deleteMember);

export default router;
