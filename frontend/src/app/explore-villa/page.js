import ExploreVillaSection from '../ExploreVillaSection';
import ScrollReveal from '../ScrollReveal';

async function getVillaData() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'}/api/v2/pages/?type=home.ExploreVillaPage&fields=*`,
      { cache: 'no-store' }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.items?.[0] ?? null;
  } catch (error) {
    console.error('Failed to fetch villa data:', error);
    return null;
  }
}

export const metadata = {
  title: 'Explore Villa | Maison Tropez',
  description: 'A detailed look inside Maison Tropez.',
};

export default async function ExploreVillaPage() {
  const cmsData = await getVillaData();
  
  return (
    <main>
      <ScrollReveal />
      <ExploreVillaSection cmsData={cmsData} />
    </main>
  );
}
