import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getEvents } from '../services/api';
import Header from '../components/Header';
import EventCard from '../components/EventCard';
import EventDetailModal from '../components/EventDetailModal';
import './EventsPage.css';
function EventsPage() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedEventId, setSelectedEventId] = useState(null);

  useEffect(() => {
    const load = async () => {
      const data = await getEvents();
      setEvents(data);
      setLoading(false);
    };
    load();
  }, []);

  const filteredEvents = events.filter(event =>
    event.title?.toLowerCase().includes(search.toLowerCase()) ||
    event.location?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="loading">Загрузка...</div>;

  return (
    <div className="events-page">
      <Header />

      <div className="events-hero">
        <h1>Активности</h1>
        <p>Найдите ваше следующее приключение и познакомьтесь с удивительными людьми</p>
      </div>

      <div className="events-container">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Поиск активностей, мест..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="results-header">
          <span>Найдено {filteredEvents.length} активностей</span>
        </div>

        <div className="events-grid">
          {filteredEvents.map(event => (
            <EventCard key={event.id} event={event} onClick={setSelectedEventId} />
          ))}
        </div>
      </div>
      
      {selectedEventId && (
        <EventDetailModal 
          eventId={selectedEventId} 
          onClose={() => setSelectedEventId(null)} 
        />
      )}
    </div>
  );
}

export default EventsPage;