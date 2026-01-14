import { useMemo, useState } from 'react';
import Layout from '../components/Layout';
import { menus } from '../data/menus';

const types = ['All', 'Dinner', 'Brunch', 'Event', 'Meal Prep'] as const;
type MenuTypeFilter = (typeof types)[number];

export default function Menus() {
  const [filter, setFilter] = useState<MenuTypeFilter>('All');

  const currentMenu = menus.find((m) => m.current);

  const pastMenus = useMemo(() => {
    const base = menus.filter((m) => !m.current);
    if (filter === 'All') return base;
    return base.filter((m) => m.type === filter);
  }, [filter]);

  return (
    <Layout title="Menus">
      <p>
        (Placeholder) Menus are customized to your event, preferences, and
        dietary needs.
      </p>

      <h2>Current Menu</h2>
      {currentMenu ? (
        <>
          <h3 style={{ marginBottom: 6 }}>
            {currentMenu.title}
            {currentMenu.season ? ` — ${currentMenu.season}` : ''} (
            {currentMenu.type})
          </h3>
          <ul>
            {currentMenu.items.map((item, idx) => (
              <li key={idx}>
                <strong>{item.name}</strong>
                {item.description ? ` — ${item.description}` : ''}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p>No current menu set yet.</p>
      )}

      <h2 style={{ marginTop: 28 }}>Past Menus</h2>

      <div
        style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}
      >
        {types.map((t) => (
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

      {pastMenus.length ? (
        <ul>
          {pastMenus.map((m) => (
            <li key={m.id}>
              <strong>{m.title}</strong>
              {m.season ? ` — ${m.season}` : ''} ({m.type}) • {m.items.length}{' '}
              items
            </li>
          ))}
        </ul>
      ) : (
        <p>No past menus match this filter yet.</p>
      )}
    </Layout>
  );
}
