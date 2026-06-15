import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getEventById, joinEvent, leaveEvent, getUserEventStatus, getUserProfile, deleteEvent } from '../services/api';
import './EventDetailModal.css';

function EventDetailModal({ eventId, onClose }) {
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [userStatus, setUserStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [creatorName, setCreatorName] = useState('');
  const [creatorVerified, setCreatorVerified] = useState(false);
  const [showDeletePrompt, setShowDeletePrompt] = useState(false);

  const isOrganizer = currentUserId && event?.creator_id === parseInt(currentUserId);

  const loadData = async () => {
    try {
      setLoading(true);
      const [eventData, statusData] = await Promise.all([
        getEventById(eventId),
        getUserEventStatus(eventId),
      ]);
      setEvent(eventData);
      setUserStatus(statusData.status);
      
      // Загружаем инфу об организаторе
      try {
        const creatorData = await getUserProfile(eventData.creator_id);
        setCreatorName(creatorData.full_name || creatorData.username);
        setCreatorVerified(creatorData.is_verified);
      } catch (err) {
        setCreatorName(`Пользователь #${eventData.creator_id}`);
      }
      
      // Пробуем получить ID текущего пользователя из токена
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const payload = JSON.parse(atob(token.split('.')[1]));
          setCurrentUserId(payload.sub);
        }
      } catch (e) {
        console.log('Не удалось получить ID пользователя из токена');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (eventId) {
      loadData();
    }
  }, [eventId]);

  const handleJoin = async () => {
    setActionLoading(true);
    try {
      await joinEvent(eventId);
      await loadData();
    } catch (err) {
      alert(err.response?.data?.detail || 'Ошибка при подаче заявки');
    } finally {
      setActionLoading(false);
    }
  };

  const handleLeave = async () => {
    setActionLoading(true);
    try {
      await leaveEvent(eventId);
      await loadData();
    } catch (err) {
      alert(err.response?.data?.detail || 'Ошибка при отмене');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteEvent = async () => {
    setActionLoading(true);
    try {
      await deleteEvent(eventId);
      onClose();
      // Можно было бы обновить родительский список, но пока просто закроем модалку
      window.location.reload(); 
    } catch (err) {
      alert(err.response?.data?.detail || 'Ошибка при удалении события');
    } finally {
      setActionLoading(false);
    }
  };

  // Закрытие по Escape
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!eventId) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content event-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>

        {loading ? (
          <div className="loading">Загрузка...</div>
        ) : !event ? (
          <div className="loading">Событие не найдено</div>
        ) : (
          <div className="detail-page-modal">
            <h1 className="detail-title-modal">{event.title}</h1>
            
            <div className="detail-content-modal">
              {/* Левая колонка — описание */}
              <div className="detail-main-modal">
                <div className="cover-image">
                  <div className="cover-placeholder">🎉</div>
                </div>
                <h2>Об этой активности</h2>
                <p className="description">{event.description || 'Описание отсутствует'}</p>
              </div>

              {/* Правая колонка — детали и управление */}
              <div className="detail-sidebar-modal">
                <div className="info-card">
                  <h3>Детали</h3>
                  <div className="info-row">
                    <span className="info-label">📅 Дата</span>
                    <span className="info-value">{new Date(event.date).toLocaleDateString('ru-RU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">⏰ Время</span>
                    <span className="info-value">{new Date(event.date).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">📍 Место</span>
                    <span className="info-value">{event.location || 'Не указано'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">👤 Организатор</span>
                    <span className="info-value">
                      <Link to={currentUserId && event.creator_id === parseInt(currentUserId) ? "/profile" : `/users/${event.creator_id}`} style={{color: '#6366f1', textDecoration: 'none', fontWeight: 600}}>
                        {creatorName || 'Загрузка...'}
                        {creatorVerified && <span title="Профиль подтвержден через Госуслуги" style={{marginLeft: '4px', color: '#3b82f6'}}>✅</span>}
                        {currentUserId && event.creator_id === parseInt(currentUserId) && ' (Вы)'}
                      </Link>
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">👥 Участники</span>
                    <span className="info-value">{event.confirmed_participants_count || 0} из {event.max_participants || '∞'} записалось</span>
                  </div>
                </div>

                {/* Прогресс-бар мест */}
                {event.max_participants && (
                  <div className="progress-section">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${((event.confirmed_participants_count || 0) / event.max_participants) * 100}%` }} />
                    </div>
                    <p className="progress-text">
                      {event.confirmed_participants_count || 0} из {event.max_participants} мест заполнено
                    </p>
                  </div>
                )}

                {/* Кнопки действия */}
                <div className="action-buttons">
                  {!userStatus && !isOrganizer && (
                    <button
                      onClick={handleJoin}
                      disabled={actionLoading || (event.max_participants && (event.confirmed_participants_count || 0) >= event.max_participants)}
                      className={`btn-action btn-join ${(event.max_participants && (event.confirmed_participants_count || 0) >= event.max_participants) ? 'disabled' : ''}`}
                    >
                      {(event.max_participants && (event.confirmed_participants_count || 0) >= event.max_participants) ? '❌ Мест нет' : '🔘 Присоединиться'}
                    </button>
                  )}

                  {userStatus === 'pending' && (
                    <>
                      <button disabled className="btn-action btn-pending">⏳ Ожидаем ответа</button>
                      <button onClick={handleLeave} disabled={actionLoading} className="btn-action btn-cancel">Отменить заявку</button>
                    </>
                  )}

                  {userStatus === 'accepted' && (
                    <>
                      <button disabled className="btn-action btn-accepted">✅ Вы участвуете</button>
                      <button onClick={handleLeave} disabled={actionLoading} className="btn-action btn-leave">Покинуть событие</button>
                    </>
                  )}

                  {userStatus === 'rejected' && (
                    <button disabled className="btn-action btn-rejected">
                      ❌ Заявка отклонена
                    </button>
                  )}

                  {/* Ссылки для организатора */}
                  {currentUserId && event.creator_id === parseInt(currentUserId) && (
                    <>
                      <button onClick={() => navigate(`/events/${eventId}/manage`)} className="btn-action btn-manage">
                        🛠 Управлять участниками
                      </button>
                      <button onClick={() => setShowDeletePrompt(true)} disabled={actionLoading} className="btn-action btn-delete-event">
                        🗑 Удалить событие
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Модальное окно удаления события (вложенное) */}
      {showDeletePrompt && (
        <div className="modal-overlay" style={{ zIndex: 1002 }} onClick={() => setShowDeletePrompt(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3>Удаление активности</h3>
            <p style={{ color: '#ef4444' }}>Вы уверены, что хотите удалить это событие? Все заявки и участники будут также удалены безвозвратно.</p>
            
            <div className="modal-actions" style={{ marginTop: '24px' }}>
              <button className="btn-delete" onClick={handleDeleteEvent} disabled={actionLoading} style={{ marginTop: 0, flex: 1 }}>
                {actionLoading ? 'Удаление...' : 'Да, удалить'}
              </button>
              <button className="btn-edit" onClick={() => setShowDeletePrompt(false)} disabled={actionLoading} style={{ marginTop: 0, flex: 1 }}>
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EventDetailModal;
