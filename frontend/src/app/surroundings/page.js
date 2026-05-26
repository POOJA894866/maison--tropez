import ScrollReveal from '../ScrollReveal';

import SurroundingsContent from '../SurroundingsContent';

async function getSurroundingsData() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'}/api/v2/pages/?type=home.SurroundingsPage&fields=*`,
      { cache: 'no-store' }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.items?.[0] ?? null;
  } catch (error) {
    console.error('Failed to fetch surroundings data:', error);
    return null;
  }
}

export const metadata = {
  title: 'Surroundings | Maison Tropez',
  description: 'Explore the area around Maison Tropez.',
};

export default async function SurroundingsPage() {
  const cmsData = await getSurroundingsData();

  return (
    <main>
      <ScrollReveal />
      <SurroundingsContent
        cmsData={cmsData}
      />
      {/* Force Refresh: 2026-05-13T08:55:00 */}
    </main>
  );
}
