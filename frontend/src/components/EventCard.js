import React from 'react';
import { Link } from 'react-router-dom';
import './EventCard.css';

function EventCard({ event, variant = 'normal', onClick }) {
  const dateStr = event.date?.split('T')[0] || '';
  
  if (variant === 'mini') {
    return (
      <div onClick={() => onClick && onClick(event.id)} className="event-card-mini" style={{ cursor: 'pointer' }}>
        <h4>{event.title}</h4>
        <div className="event-meta">
          <span>📅 {dateStr}</span>
        </div>
      </div>
    );
  }

  return (
    <div onClick={() => onClick && onClick(event.id)} className="event-card" style={{ cursor: 'pointer' }}>
      <div className="event-card-image">
        <div className="event-card-placeholder">🎉</div>
      </div>
      <div className="event-card-content">
        <h3>{event.title}</h3>
        <p className="event-description">
          {event.description?.substring(0, 100) || 'Описание отсутствует'}
          {event.description?.length > 100 ? '...' : ''}
        </p>
        <div className="event-meta">
          <span>📅 {dateStr}</span>
          <span>📍 {event.location || 'Место не указано'}</span>
        </div>
      </div>
    </div>
  );
}

export default EventCard;
