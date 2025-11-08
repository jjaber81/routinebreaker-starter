'use client';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import axios from 'axios';

type Stop = { kind: 'event'|'food'|'movie'|'store'|'transit', title: string, time: string };
export default function Itinerary() {
  const params = useSearchParams();
  const activity = params.get('activity') || 'demo-1';
  const [stops, setStops] = useState<Stop[]>([]);

  useEffect(() => {
    axios.post('http://localhost:4000/itinerary/build', { activityId: activity, hours: 4 })
      .then(r => setStops(r.data.stops))
      .catch(()=> setStops([]));
  }, [activity]);

  return (
    <main>
      <h1>Itinerary</h1>
      <ol>
        {stops.map((s,i)=>(
          <li key={i} style={{marginBottom:8}}>
            <strong>{s.time}</strong> — {s.title} <em>({s.kind})</em>
          </li>
        ))}
      </ol>
      <button onClick={()=>alert('Deep link to Uber/Lyft would open here')}>Request Ride</button>
    </main>
  );
}
