import React from 'react';
import EventCard from './EventCard';

const EventList = ({ events, interestingIds, onToggle }) => {
  return (
    <div className="grid">
      {events.map(event => (
        <EventCard 
          key={event.id} 
          event={event}
          isInteresting={interestingIds.includes(event.id)}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
};

export default EventList;