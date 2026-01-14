import { useMemo, useState } from 'react';
import Layout from '../components/Layout';
import { reviews } from '../data/reviews';

const serviceFilters = ['All', 'Private Dinner', 'Meal Prep', 'Event'] as const;
type ServiceFilter = (typeof serviceFilters)[number];

export default function Reviews() {
  const [filter, setFilter] = useState<ServiceFilter>('All');

  const featured = reviews.find((r) => r.featured);

  const others = useMemo(() => {
    const base = reviews.filter((r) => !r.featured);
    if (filter === 'All') return base;
    return base.filter((r) => r.serviceType === filter);
  }, [filter]);

  return (
    <Layout title="Client Reviews">
      <p>
        (Placeholder) Clients often mention professionalism, warmth, and how
        effortless the experience feels.
      </p>

      <h2>Featured Review</h2>
      {featured ? (
        <blockquote
          style={{
            margin: 0,
            padding: '12px 16px',
            borderLeft: '4px solid #ddd',
          }}
        >
          <p style={{ marginTop: 0 }}>“{featured.quote}”</p>
          <footer>
            — {featured.name} ({featured.serviceType})
          </footer>
        </blockquote>
      ) : (
        <p>No featured review set yet.</p>
      )}

      <h2 style={{ marginTop: 24 }}>More Reviews</h2>

      <div
        style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}
      >
        {serviceFilters.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            style={{
              border: '1px solid #ccc',
              padding: '6px 10px',
              cursor: 'pointer',
              background: filter === t ? '#eee' : '#fff',
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {others.length ? (
        <ul>
          {others.map((r) => (
            <li key={r.id}>
              “{r.quote}” — <strong>{r.name}</strong> ({r.serviceType})
            </li>
          ))}
        </ul>
      ) : (
        <p>No reviews match this filter yet.</p>
      )}
    </Layout>
  );
}
