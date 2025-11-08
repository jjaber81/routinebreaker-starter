'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';

type Activity = { id: string; title: string; when: string; where: string; distanceKm: number };

export default function Discover() {
  const [items, setItems] = useState<Activity[]>([]);
  useEffect(() => {
    axios.get('http://localhost:4000/recommendations?lat=47.61&lng=-122.33')
      .then(r => setItems(r.data.items))
      .catch(() => setItems([]));
  }, []);

  return (
    <main>
      <h1>Nearby routine breakers</h1>
      <ul style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:16}}>
        {items.map(x => (
          <li key={x.id} style={{border:'1px solid #ddd', borderRadius:12, padding:12}}>
            <h3>{x.title}</h3>
            <p>{x.when} • {x.where}</p>
            <p>{x.distanceKm.toFixed(1)} km away</p>
            <a href={`/itinerary?activity=${encodeURIComponent(x.id)}`}>Build itinerary</a>
          </li>
        ))}
      </ul>
    </main>
  );
}
