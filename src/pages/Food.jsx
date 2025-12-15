import React from 'react';
import { useParams } from 'react-router-dom';
import { countries } from '../data';

export default function Food() {
  const { id } = useParams();
  const country = countries.find((c) => c.id === id);
  if (!country) return <p>Страви недоступні.</p>;
  return (
    <div>
      <h3>Популярні страви в {country.name}</h3>
      <ul>
        {country.food.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
    </div>
  );
}
