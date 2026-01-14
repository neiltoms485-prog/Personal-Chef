import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Card from '../components/Card';

export default function Contact() {
  return (
    <Layout title="Contact">
      <Card>
        <p style={{ marginBottom: 0 }}>
          Have a question or want to talk through your event? Reach out — or
          book a time on the calendar.
        </p>
      </Card>

      <Card>
        <h2>Quick Booking</h2>
        <p>
          The fastest way to get started is to book a time that works for you.
        </p>
        <Link
          to="/booking"
          style={{
            display: 'inline-block',
            padding: '10px 14px',
            borderRadius: 12,
            background: '#0b0b0c',
            color: '#fff',
            textDecoration: 'none',
            border: '1px solid rgba(255,255,255,0.18)',
          }}
        >
          Book a Time
        </Link>
      </Card>

      <Card>
        <h2>Contact Details</h2>
        <ul>
          <li>Email: (Placeholder)</li>
          <li>Phone: (Placeholder)</li>
          <li>Instagram: (Placeholder)</li>
        </ul>
      </Card>

      <Card>
        <h2>What to Include When You Reach Out</h2>
        <ul>
          <li>Date + time</li>
          <li>Location</li>
          <li>Number of guests</li>
          <li>Type of service (dinner / meal prep / event)</li>
          <li>Budget range</li>
          <li>Dietary needs</li>
        </ul>
      </Card>
    </Layout>
  );
}
