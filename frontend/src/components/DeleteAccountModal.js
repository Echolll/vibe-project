import React from 'react';

function DeleteAccountModal({ isOpen, onClose, password, setPassword, onDelete, submitting }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h3>Удаление аккаунта</h3>
        <p style={{ color: '#ef4444' }}>Вы уверены, что хотите навсегда удалить свой аккаунт? Это действие нельзя отменить.</p>
        
        <div className="form-group">
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#475569' }}>Введите пароль для подтверждения:</label>
          <input 
            type="password" 
            value={password} 
            onChange={e => setPassword(e.target.value)}
            className="modal-input"
            placeholder="Ваш текущий пароль"
          />
        </div>

        <div className="modal-actions">
          <button className="btn-delete" onClick={onDelete} disabled={submitting || !password} style={{ marginTop: 0 }}>
            {submitting ? 'Удаление...' : 'Да, удалить навсегда'}
          </button>
          <button className="btn-edit" style={{ marginTop: 0 }} onClick={onClose} disabled={submitting}>
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteAccountModal;
