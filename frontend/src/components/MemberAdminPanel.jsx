import React, { useEffect, useState } from 'react';
import { X, Users } from 'lucide-react';
import {
  fetchMembersApi, approveMemberApi, rejectMemberApi, deactivateMemberApi, updateMemberApi, deleteMemberApi,
  updateAdministrativeBoardApi, updateMemberPermissionsApi, fetchMemberActionsApi,
} from '../services/api';

const TITLES = ['Üye', 'Koordinatör', 'Başkan', 'Başkan Yardımcısı', 'Danışman', 'Genel Sekreter', 'Sayman'];
const MAX_VISIBLE = 100;
const STATUS = { all: 'Tümü', beklemede: 'Doğrulama bekleyen', aktif: 'Aktif', reddedildi: 'Reddedildi', pasif: 'Pasif' };
const PERMISSIONS = {
  assign_positions: 'İdari Kurul görevi ata',
  review_members: 'Üyelik durumunu yönet',
  manage_content: 'Site içeriğini düzenle',
};
const ACTIONS = {
  approve_member: 'Üyeliği etkinleştirdi', reject_member: 'Başvuruyu reddetti',
  deactivate_member: 'Üyeliği pasife aldı', delete_member: 'Üye kaydını sildi',
  assign_positions: 'Görev bilgilerini kaydetti', change_permissions: 'Yönetim yetkilerini değiştirdi',
  add_to_board: 'İdari Kurula ekledi', remove_from_board: 'İdari Kuruldan çıkardı',
  appoint_president: 'Başkan hesabı atandı',
};

export default function MemberAdminPanel({ onClose, committees, access }) {
  const [filter, setFilter] = useState('all');
  const [members, setMembers] = useState(null);
  const [audit, setAudit] = useState(null);
  const [draft, setDraft] = useState(null);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState('');
  const canAssign = access.permissions.includes('assign_positions');
  const canReview = access.permissions.includes('review_members');
  const president = access.is_president;

  useEffect(() => {
    let canceled = false;
    fetchMembersApi(filter).then(result => {
      if (canceled) return;
      setMembers(result.success ? result.data : []);
      if (!result.success) setNotice(result.message);
    });
    return () => { canceled = true; };
  }, [filter]);

  useEffect(() => {
    function escape(event) { if (event.key === 'Escape') onClose(); }
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [onClose]);

  async function mutate(request) {
    setBusy(true);
    const result = await request();
    setNotice(result.message);
    if (result.success) {
      setDraft(null);
      setAudit(null);
      const updated = await fetchMembersApi(filter);
      if (updated.success) setMembers(updated.data);
      else setNotice(updated.message);
    }
    setBusy(false);
  }

  async function openAudit() {
    const result = await fetchMemberActionsApi();
    if (result.success) setAudit(result.data);
    else setNotice(result.message);
  }

  function startEdit(member, type) {
    setDraft({
      member, type, permissions: member.permissions || [], committees: member.committees,
      ieee_official_no: member.ieee_official_no || '', is_board: member.is_board,
    });
  }

  function updateCommittee(code, title) {
    setDraft(current => ({
      ...current,
      committees: [...current.committees.filter(item => item.committee_code !== code),
        ...(title ? [{ committee_code: code, title }] : [])],
    }));
  }

  // With a couple of thousand members the list is searched by name, e-mail or card number and only the first
  // matches are drawn, so the dialog stays responsive on phones.
  const needle = search.trim().toLocaleLowerCase('tr-TR');
  const matches = members && needle
    ? members.filter(member => [member.full_name, member.email, member.membership_no]
      .some(value => value?.toLocaleLowerCase('tr-TR').includes(needle)))
    : members;
  const visible = matches ? matches.slice(0, MAX_VISIBLE) : null;

  return (
    <div className="ma-overlay" onClick={onClose}>
      <div className="ma-modal" role="dialog" aria-modal="true" aria-labelledby="member-management-heading"
        onClick={event => event.stopPropagation()}>
        <div className="ma-header">
          <h2 id="member-management-heading"><Users size={20} /> Üye ve görev yönetimi</h2>
          <button type="button" autoFocus className="ma-close" onClick={onClose} aria-label="Kapat"><X size={20} /></button>
        </div>
        {notice && <p className="member-dash-notice" role="status">{notice}</p>}
        <div className="ma-tabs">
          {Object.entries(STATUS).map(([value, label]) => (
            <button type="button" key={value} className={!audit && filter === value ? 'active' : ''}
              onClick={() => { setAudit(null); if (filter !== value) { setMembers(null); setFilter(value); } }}>
              {label}
            </button>
          ))}
          {president && <button type="button" onClick={openAudit} className={audit ? 'active' : ''}>İşlem geçmişi</button>}
        </div>
        {!audit && (
          <div className="ma-search">
            <input type="search" className="ma-input" aria-label="Üye ara" placeholder="Ad, e-posta veya üyelik no ile ara"
              value={search} onChange={event => setSearch(event.target.value)} />
            {matches && (
              <p className="ma-email" role="status">
                {matches.length > MAX_VISIBLE
                  ? `${matches.length} kayıt bulundu, ilk ${MAX_VISIBLE} gösteriliyor. Aramayı daraltın.`
                  : `${matches.length} kayıt`}
              </p>
            )}
          </div>
        )}
        <div className="ma-body">
          {audit ? (
            audit.length ? audit.map(event => (
              <div className="ma-row" key={event.id}>
                <div>
                  <strong>{ACTIONS[event.action] || event.action}</strong>
                  <p className="ma-email">{event.actor_name || 'Kurulum veya silinmiş hesap'} · {event.target_name || 'Silinmiş üye'}</p>
                </div>
                <span className="ma-email">{new Date(event.created_at).toLocaleString('tr-TR')}</span>
              </div>
            )) : <p className="ma-empty">Henüz işlem kaydı yok.</p>
          ) : visible === null ? <p className="ma-empty">Yükleniyor…</p> : visible.length === 0 ?
            <p className="ma-empty">Kayıt bulunamadı.</p> : visible.map(member => {
              const active = member.status === 'aktif' && member.not_expired;
              return (
                <div className="ma-row" key={member.id}>
                  <div className="ma-row-info">
                    <div className="ma-name">{member.full_name}</div>
                    <div className="ma-email">{member.email}{member.student_no && ' · ' + member.student_no}</div>
                    <div className="ma-chips">
                      <span className="ma-chip">{member.status === 'aktif' && !active ? 'Süresi doldu' : STATUS[member.status]}</span>
                      {member.is_president && <span className="ma-chip">Yönetim Kurulu Başkanı</span>}
                      {member.is_administrative_board && <span className="ma-chip">İdari Kurul</span>}
                      {member.committees.filter(item => item.title !== 'Üye').map(item => (
                        <span className="ma-chip" key={item.committee_code}>{item.committee_code} · {item.title}</span>
                      ))}
                    </div>
                    {member.motivation && <div className="ma-motivation">{member.motivation}</div>}
                  </div>
                  <div className="ma-actions">
                    {president && !member.is_president && (active || member.is_administrative_board) && (
                      <button type="button" className="ma-btn edit" disabled={busy}
                        onClick={() => mutate(() => updateAdministrativeBoardApi(member.id, !member.is_administrative_board))}>
                        {member.is_administrative_board ? 'Kuruldan çıkar' : 'İdari Kurula ekle'}
                      </button>
                    )}
                    {canAssign && active && (member.is_administrative_board || member.is_president) &&
                      (president || (!member.is_president && member.id !== access.id)) && (
                      <button type="button" className="ma-btn edit" disabled={busy} onClick={() => startEdit(member, 'positions')}>Görev ata</button>
                    )}
                    {president && active && !member.is_president && (
                      <button type="button" className="ma-btn edit" disabled={busy} onClick={() => startEdit(member, 'permissions')}>Yetkileri düzenle</button>
                    )}
                    {canReview && !member.is_president && member.status === 'beklemede' && (
                      <button type="button" className="ma-btn no" disabled={busy} onClick={() => {
                        const reason = window.prompt('Red gerekçesi (isteğe bağlı)', '');
                        if (reason !== null) mutate(() => rejectMemberApi(member.id, reason));
                      }}>Reddet</button>
                    )}
                    {canReview && !member.is_president && member.status === 'aktif' && (
                      <button type="button" className="ma-btn no" disabled={busy}
                        onClick={() => mutate(() => deactivateMemberApi(member.id))}>Pasife al</button>
                    )}
                    {canReview && !member.is_president && !active && member.status !== 'beklemede' && (
                      <button type="button" className="ma-btn ok" disabled={busy}
                        onClick={() => mutate(() => approveMemberApi(member.id))}>Yeniden etkinleştir</button>
                    )}
                    {president && !member.is_president && (
                      <button type="button" className="ma-btn del" disabled={busy} onClick={() => {
                        if (window.confirm('Bu üye kaydını kalıcı olarak silmek istiyor musunuz?')) mutate(() => deleteMemberApi(member.id));
                      }}>Sil</button>
                    )}
                  </div>
                </div>
              );
            })}
        </div>

        {draft && (
          <div className="ma-edit-overlay" onClick={() => setDraft(null)}>
            <div className="ma-edit" onClick={event => event.stopPropagation()}>
              <div className="ma-edit-head">
                <h3>{draft.member.full_name} · {draft.type === 'permissions' ? 'Yönetim yetkileri' : 'Görev atama'}</h3>
                <button type="button" className="ma-close" onClick={() => setDraft(null)} aria-label="Düzenlemeyi kapat"><X size={18} /></button>
              </div>
              {draft.type === 'permissions' ? Object.entries(PERMISSIONS).map(([permission, label]) => (
                <label className="ma-check-board" key={permission}>
                  <input type="checkbox" checked={draft.permissions.includes(permission)} onChange={event => {
                    const checked = event.target.checked;
                    setDraft(current => ({ ...current, permissions: checked
                      ? [...current.permissions, permission] : current.permissions.filter(value => value !== permission) }));
                  }} />
                  <span>{label}</span>
                </label>
              )) : <>
                <label className="ma-label">Komiteler ve görevler</label>
                <div className="ma-committee-list">
                  {committees.map(committee => (
                    <label className="ma-committee" key={committee.code}>
                      <span>{committee.code} · {committee.name}</span>
                      <select className="ma-input ma-title" aria-label={committee.code + ' görevi'}
                        value={draft.committees.find(item => item.committee_code === committee.code)?.title || ''}
                        onChange={event => updateCommittee(committee.code, event.target.value)}>
                        <option value="">Atama yok</option>
                        {TITLES.map(title => <option key={title}>{title}</option>)}
                      </select>
                    </label>
                  ))}
                </div>
                {president && <>
                <label className="ma-label">Resmi IEEE üyelik numarası
                  <input className="ma-input" value={draft.ieee_official_no} maxLength={50}
                    onChange={event => setDraft({ ...draft, ieee_official_no: event.target.value })} />
                </label>
                <label className="ma-check-board">
                  <input type="checkbox" checked={draft.is_board} onChange={event => setDraft({ ...draft, is_board: event.target.checked })} />
                  <span>Kartta Yönetim Kurulu rozeti göster</span>
                </label>
                </>}
              </>}
              <button type="button" className="ma-save" disabled={busy} onClick={() => mutate(() => (
                draft.type === 'permissions' ? updateMemberPermissionsApi(draft.member.id, draft.permissions) :
                  updateMemberApi(draft.member.id, {
                    committees: draft.committees, ieee_official_no: draft.ieee_official_no, is_board: draft.is_board,
                  })
              ))}>Kaydet</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
