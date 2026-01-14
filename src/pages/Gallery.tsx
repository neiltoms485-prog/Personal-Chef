import Layout from '../components/Layout';

export default function Gallery() {
  return (
    <Layout title="Gallery">
      <p>
        (Placeholder) A short line: “A look at the food, events, and
        experience.”
      </p>

      <h2>Categories</h2>
      <ul>
        <li>Plating</li>
        <li>Private Dinners</li>
        <li>Events</li>
        <li>Behind the Scenes</li>
      </ul>

      <h2 style={{ marginTop: 24 }}>Photo Grid</h2>
      <p>(Placeholder) Later this becomes a clickable grid.</p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 10,
          marginTop: 12,
        }}
      >
        <div style={{ border: '1px solid #ddd', padding: 18 }}>Photo 1</div>
        <div style={{ border: '1px solid #ddd', padding: 18 }}>Photo 2</div>
        <div style={{ border: '1px solid #ddd', padding: 18 }}>Photo 3</div>
        <div style={{ border: '1px solid #ddd', padding: 18 }}>Photo 4</div>
        <div style={{ border: '1px solid #ddd', padding: 18 }}>Photo 5</div>
        <div style={{ border: '1px solid #ddd', padding: 18 }}>Photo 6</div>
      </div>
    </Layout>
  );
}
