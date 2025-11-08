import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app = express();
app.use(cors());
app.use(express.json());
const prisma = new PrismaClient();

app.get('/health', (_req,res)=> res.json({ ok: true }));

app.get('/recommendations', async (req, res) => {
  res.json({
    items: [
      { id: 'evt_1', title: 'Pottery & Sip Class', when: 'Sat 6:00 PM', where: 'Art House', distanceKm: 1.2 },
      { id: 'evt_2', title: 'Sunset Hike', when: 'Sun 5:30 PM', where: 'Green Ridge', distanceKm: 4.8 },
      { id: 'evt_3', title: 'Indie Movie Night', when: 'Fri 8:00 PM', where: 'Downtown Cinema', distanceKm: 2.1 }
    ]
  });
});

app.get('/matches/candidates', async (req, res) => {
  res.json({
    items: [
      { id: 'u_1', name: 'Alex', interests: ['hiking','movies','coffee'] },
      { id: 'u_2', name: 'Sam', interests: ['board games','art','pizza'] },
      { id: 'u_3', name: 'Jordan', interests: ['running','tech talks'] }
    ]
  });
});

app.post('/itinerary/build', async (req, res) => {
  const { activityId, hours } = req.body||{};
  res.json({
    activityId, hours,
    stops: [
      { kind: 'event', title: 'Main activity', time: '18:00' },
      { kind: 'food', title: 'Nearby dinner (Italian)', time: '19:45' },
      { kind: 'movie', title: 'Indie movie', time: '21:00' },
      { kind: 'transit', title: 'Ride home (Uber/Lyft)', time: '23:00' }
    ]
  });
});
// --- Simple mock auth (DO NOT USE IN PROD) ---
app.post('/auth/login', async (req, res) => {
  const { username, password } = req.body || {};
  // Demo credentials — replace with real user lookup + hashed passwords.
  if (username === 'admin' && password === 'pass123') {
    return res.json({
      ok: true,
      token: 'demo-token-abc123',
      user: { id: 'u_admin', name: 'Admin User' }
    });
  }
  return res.status(401).json({ ok: false, error: 'Invalid credentials' });
});

const port = Number(process.env.PORT||4000);
app.listen(port, ()=> console.log(`API running on http://localhost:${port}`));
