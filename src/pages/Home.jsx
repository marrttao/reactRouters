import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main style={{padding:20}}>
      <h1>Путівник по країнах</h1>
      <p>Ласкаво просимо. Огляньте список країн:</p>
      <p>
        <Link to="/countries">Список країн</Link>
      </p>
    </main>
  );
}
