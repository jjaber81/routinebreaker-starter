export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{fontFamily:'Inter, system-ui, Arial', maxWidth: 960, margin: '0 auto', padding: 24}}>
        <header style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 16}}>
          <strong>RoutineBreaker</strong>
          <nav style={{display:'flex', gap: 12}}>
            <a href="/">Home</a>
            <a href="/discover">Discover</a>
            <a href="/match">Match</a>
            <a href="/itinerary">Itinerary</a>
            <a href="/profile">Profile</a>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
