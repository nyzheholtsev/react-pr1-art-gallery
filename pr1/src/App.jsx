import React, { useState } from 'react';
import Header from './components/Header';
import EventList from './components/EventList';
import './App.css';

const initialExhibitions = [
  { id: 1, title: 'Арт-хаос', description: 'Експозиція сучасного абстрактного мистецтва, що досліджує межі форми.', date: '12 Квітня, 18:00', organizer: 'Галерея Авангард' },
  { id: 2, title: 'Цифровий вимір', description: 'Інтерактивна виставка NFT та VR проектів від молодих митців.', date: '15 Квітня, 12:00', organizer: 'Kyiv Art Space' },
  { id: 3, title: 'Тіні минулого', description: 'Скульптурні рефлексії на історичні події та їх вплив на сьогодення.', date: '20 Квітня, 16:00', organizer: 'Мистецький Арсенал' },
  { id: 4, title: 'Світло і колір', description: 'Мультимедійна гра світла в цифровому просторі та аудіовізуальні інсталяції.', date: '25 Квітня, 19:00', organizer: 'PinchukArtCentre' },
  { id: 5, title: 'Міський пейзаж', description: 'Живописний погляд на ритм та естетику сучасного мегаполіса.', date: '02 Травня, 10:00', organizer: 'Галерея Лавра' },
  { id: 6, title: 'Еко-арт', description: 'Твори мистецтва, створені виключно зі вторинної сировини та пластику.', date: '10 Травня, 11:00', organizer: 'Green Gallery' }
];

export default function App() {
  const [events] = useState(initialExhibitions);
  const [searchQuery, setSearchQuery] = useState('');
  const [interestingIds, setInterestingIds] = useState(() => {
    try {
      const saved = localStorage.getItem('art_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const toggleInteresting = (id) => {
    setInterestingIds((prev) => {
      const updated = prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id];
      try {
        localStorage.setItem('art_wishlist', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  const filteredEvents = events.filter(event => 
    event.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app-main">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <div className="container">
        <EventList events={filteredEvents} interestingIds={interestingIds} onToggle={toggleInteresting} />
      </div>
    </div>
  );
}