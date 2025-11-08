'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';

type Card = { id: string; name: string; interests: string[] };
export default function Match() {
  const [cards, setCards] = useState<Card[]>([]);
  useEffect(() => {
    axios.get('http://localhost:4000/matches/candidates?mode=friends')
      .then(r => setCards(r.data.items))
      .catch(()=> setCards([]));
  }, []);

  return (
    <main>
      <h1>People you might like</h1>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:16}}>
        {cards.map(c => (
          <div key={c.id} style={{border:'1px solid #ddd', borderRadius:12, padding:12}}>
            <h3>{c.name}</h3>
            <p>{c.interests.join(', ')}</p>
            <button onClick={()=>alert('Pretend swipe right!')}>👍</button>
            <button onClick={()=>alert('Pretend swipe left!')}>👎</button>
          </div>
        ))}
      </div>
    </main>
  );
}
