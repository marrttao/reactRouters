import React from 'react';
import { useParams, Link, Outlet, useNavigate } from 'react-router-dom';
import { countries } from '../data';

export default function CountryProfile() {
  const { id } = useParams();
  const country = countries.find((c) => c.id === id);
  const navigate = useNavigate();

  if (!country) {
    return (
      <main style={{padding:20}}>
        <h2>Країну не знайдено</h2>
        <p>
          <Link to="/countries">Повернутись до списку країн</Link>
        </p>
      </main>
    );
  }

  return (
    <main style={{padding:20}}>
      <button onClick={() => navigate(-1)}>Назад</button>
      <h2>{country.name}</h2>
      <p>{country.description}</p>

      <nav>
        <Link to={`info`}>Info</Link> | <Link to={`food`}>Food</Link>
      </nav>

      <section style={{marginTop:12}}>
        <Outlet />
      </section>
    </main>
  );
}
