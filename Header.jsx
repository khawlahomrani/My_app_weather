import React, { useState, useEffect } from 'react';
import'../style/Header.css';


const styleBizert = { color: 'red' };
const stylesousse = { color: 'green' };

const weather = { ville: 'Bizerte' };

function Header() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const dateStr = now.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
  const timeStr = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  return (
    <header className='header'>
      <h1>🌞 My Weather App</h1>
      <h3>
        {dateStr} — {timeStr}
      </h3>
      <h2 style={weather.ville === 'Bizerte' ? styleBizert : stylesousse}>
        
      </h2>
      
    </header>
  );
}

export default Header;