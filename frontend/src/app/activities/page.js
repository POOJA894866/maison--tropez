
import ActivitiesSection from '../ActivitiesSection';
import ScrollReveal from '../ScrollReveal';

async function getActivitiesData() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'}/api/v2/pages/?type=home.ActivitiesPage&fields=*`,
      { cache: 'no-store' }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.items?.[0] ?? null;
  } catch (error) {
    console.error('Failed to fetch activities data:', error);
    return null;
  }
}

export const metadata = {
  title: 'Activities | Maison Tropez',
  description: 'Plan your stay around the Riviera calendar.',
};

export default async function ActivitiesPage() {
  const cmsData = await getActivitiesData();
  
  return (
    <main>
      <ScrollReveal />
      <ActivitiesSection cmsData={cmsData} />
    </main>
  );
}
