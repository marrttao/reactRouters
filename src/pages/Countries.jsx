import React from 'react';
import { Link } from 'react-router-dom';
import { countries } from '../data';

export default function Countries() {
  return (
    <main style={{padding:20}}>
      <h2>Список країн</h2>
      <ul>
        {countries.map((c) => (
          <li key={c.id}>
            <Link to={`/countries/${c.id}`}>{c.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
