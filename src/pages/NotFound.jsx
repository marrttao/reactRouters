import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main style={{padding:20}}>
      <h2>404 — Сторінку не знайдено</h2>
      <p>
        <Link to="/">Повернутись на головну</Link>
      </p>
    </main>
  );
}
