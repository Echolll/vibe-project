import React from 'react';

function EditProfileModal({ isOpen, onClose, editForm, setEditForm, onSave, submitting }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content edit-profile-modal" onClick={e => e.stopPropagation()}>
        <h3>Настройки профиля</h3>
        <p>Здесь вы можете изменить свою личную информацию.</p>
        
        <div className="edit-form-grid">
          <div className="form-group">
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#475569' }}>Логин (username)</label>
            <input 
              type="text" 
              value={editForm.username} 
              onChange={e => setEditForm({...editForm, username: e.target.value})}
              className="modal-input"
              placeholder="ivan_ivanov"
            />
          </div>
          <div className="form-group">
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#475569' }}>Email</label>
            <input 
              type="email" 
              value={editForm.email} 
              onChange={e => setEditForm({...editForm, email: e.target.value})}
              className="modal-input"
              placeholder="ivan@example.com"
            />
          </div>
          <div className="form-group full-width">
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#475569' }}>Имя и Фамилия</label>
            <input 
              type="text" 
              value={editForm.full_name} 
              onChange={e => setEditForm({...editForm, full_name: e.target.value})}
              className="modal-input"
              placeholder="Иван Иванов"
            />
          </div>
          <div className="form-group full-width">
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#475569' }}>Ссылка на фото (Аватар)</label>
            <input 
              type="url" 
              value={editForm.avatar} 
              onChange={e => setEditForm({...editForm, avatar: e.target.value})}
              className="modal-input"
              placeholder="https://example.com/photo.jpg"
            />
          </div>
          <div className="form-group full-width">
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#475569' }}>О себе</label>
            <textarea 
              value={editForm.bio} 
              onChange={e => setEditForm({...editForm, bio: e.target.value})}
              className="modal-input"
              placeholder="Расскажите о своих увлечениях..."
              style={{ minHeight: '60px', resize: 'vertical' }}
            />
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn-submit" onClick={onSave} disabled={submitting}>
            {submitting ? 'Сохранение...' : 'Сохранить изменения'}
          </button>
          <button className="btn-edit" style={{ marginTop: 0 }} onClick={onClose} disabled={submitting}>
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditProfileModal;
