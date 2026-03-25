import React from 'react';

const EventCard = ({ event, isInteresting, onToggle }) => {
  return (
    <div className="card">
      <div className="card-meta">{event.date}</div>
      <h2 className="card-title">{event.title}</h2>
      <p className="card-desc">{event.description}</p>
      
      <div className="card-footer">
        <span className="organizer">{event.organizer}</span>
        <button 
          className={`btn ${isInteresting ? 'btn-active' : ''}`}
          onClick={() => onToggle(event.id)}
        >
          {isInteresting ? 'Збережено' : 'Цікаво'}
        </button>
      </div>
    </div>
  );
};

export default EventCard;