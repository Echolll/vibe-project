import React from 'react';
import './UserProfileCard.css';

function UserProfileCard({ profile, isMyProfile, rating, onEditClick, onDeleteClick, onVerifyClick, verifyingGosuslugi }) {
  if (!profile) return null;

  return (
    <div className="user-card">
      <div className="avatar">
        {profile.avatar ? (
          <img src={profile.avatar} alt="Аватар" className="avatar-image" />
        ) : (
          <div className="avatar-placeholder">{profile.username?.charAt(0).toUpperCase()}</div>
        )}
      </div>
      <h1 className="username">
        {profile.full_name || profile.username}
      </h1>
      <p className="email">{isMyProfile ? profile.email : '@' + profile.username}</p>
      
      {profile.is_verified ? (
        <div className="verified-badge" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
          background: '#dcfce7', color: '#15803d', padding: '6px 12px', 
          borderRadius: '20px', fontSize: '0.9rem', fontWeight: '500',
          margin: '10px auto', width: 'fit-content'
        }}>
          Аккаунт подтвержден через Госуслуги
        </div>
      ) : (
        <div className="verified-badge unverified" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
          background: '#fee2e2', color: '#ef4444', padding: '6px 12px', 
          borderRadius: '20px', fontSize: '0.9rem', fontWeight: '500',
          margin: '10px auto', width: 'fit-content'
        }}>
          Аккаунт не подтвержден
        </div>
      )}
      
      <div className="rating-block">
        <div className="stars">
          {'★'.repeat(Math.round(rating?.average_rating || 0))}
          {'☆'.repeat(5 - Math.round(rating?.average_rating || 0))}
        </div>
        <div className="rating-text">
          {rating?.average_rating ? rating.average_rating.toFixed(1) : 'Нет оценок'} 
          <span className="reviews-count"> ({rating?.reviews_count || 0} отзывов)</span>
        </div>
      </div>
      
      {profile.bio && (
        <div className="bio-block">
          <h3>О себе</h3>
          <p>{profile.bio}</p>
        </div>
      )}
      
      {isMyProfile && (
        <div className="user-card-actions">
          {!profile.is_verified && (
            <button 
              className="btn-gosuslugi" 
              onClick={onVerifyClick}
              disabled={verifyingGosuslugi}
              style={{
                width: '100%', padding: '0.75rem', background: '#f8fafc', 
                border: '1px solid #005bb9', color: '#005bb9', borderRadius: '8px', 
                fontWeight: '600', cursor: 'pointer', marginBottom: '8px', transition: 'all 0.2s'
              }}
            >
              {verifyingGosuslugi ? 'Ожидание ЕСИА...' : '🛡️ Подтвердить через Госуслуги'}
            </button>
          )}
          <button className="btn-edit" onClick={onEditClick}>
            Редактировать профиль
          </button>
          <button className="btn-delete" onClick={onDeleteClick}>
            Удалить аккаунт
          </button>
        </div>
      )}
    </div>
  );
}

export default UserProfileCard;
