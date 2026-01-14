import Layout from '../components/Layout';
import Card from '../components/Card';

export default function Services() {
  return (
    <Layout title="Services">
      <Card>
        <p>
          (Placeholder) A short intro paragraph describing what Hunter offers
          and the kind of clients he works with.
        </p>
      </Card>

      <Card>
        <h2>What’s Offered</h2>
        <ul>
          <li>Private dinners</li>
          <li>Meal prep / weekly plans</li>
          <li>Events & parties</li>
          <li>Special diets & custom requests</li>
        </ul>
      </Card>

      <Card>
        <h2>How It Works</h2>
        <ol>
          <li>Consultation</li>
          <li>Menu planning</li>
          <li>Shopping & prep</li>
          <li>Cook + serve</li>
          <li>Clean up</li>
        </ol>
      </Card>

      <Card>
        <h2>Service Area</h2>
        <p>(Placeholder) City/region and travel notes.</p>
      </Card>
    </Layout>
  );
}
