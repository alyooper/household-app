import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function Dashboard() {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPeople() {
      const { data, error } = await supabase.from('people').select('name, color');
      if (error) {
        setError(error.message);
      } else {
        setPeople(data);
      }
      setLoading(false);
    }
    fetchPeople();
  }, []);

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p>Welcome to your household dashboard.</p>
      {loading && <p>Loading people...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && (
        <ul>
          {people.map((person) => (
            <li key={person.name} style={{ color: person.color }}>
              {person.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
