import Layout from '../components/Layout';
import Card from '../components/Card';

export default function Booking() {
  // Later: replace this with Hunter’s real scheduling link.
  // Examples:
  // Calendly: "https://calendly.com/USERNAME/consultation"
  // Google appointment schedules: a Google booking page link
  const SCHEDULER_URL = 'https://calendly.com/';

  return (
    <Layout title="Book a Time">
      <Card>
        <p style={{ marginBottom: 0 }}>
          Choose a time that works for you. After booking, you’ll receive
          confirmation details.
        </p>
      </Card>

      <Card>
        <h2>Schedule</h2>

        <div
          style={{
            width: '100%',
            height: 700,
            borderRadius: 14,
            overflow: 'hidden',
            border: '1px solid rgba(0,0,0,0.08)',
          }}
        >
          <iframe
            title="Booking Scheduler"
            src={SCHEDULER_URL}
            style={{ width: '100%', height: '100%', border: 0 }}
            allow="camera; microphone; fullscreen; payment"
          />
        </div>

        <p
          style={{
            marginTop: 12,
            marginBottom: 0,
            fontSize: 14,
            opacity: 0.75,
          }}
        >
          If the scheduler doesn’t load, open it directly:{' '}
          <a href={SCHEDULER_URL} target="_blank" rel="noreferrer">
            {SCHEDULER_URL}
          </a>
        </p>
      </Card>
    </Layout>
  );
}
