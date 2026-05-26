import HomeClientOrchestrator from './HomeClientOrchestrator';
import ScrollReveal from './ScrollReveal';

async function getPageData() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
    const [homeRes, villaRes, surroundingsRes, activitiesRes] = await Promise.all([
      fetch(`${apiUrl}/api/v2/pages/?type=home.HomePage&fields=*`, { cache: 'no-store' }),
      fetch(`${apiUrl}/api/v2/pages/?type=home.ExploreVillaPage&fields=*`, { cache: 'no-store' }),
      fetch(`${apiUrl}/api/v2/pages/?type=home.SurroundingsPage&fields=*`, { cache: 'no-store' }),
      fetch(`${apiUrl}/api/v2/pages/?type=home.ActivitiesPage&fields=*`, { cache: 'no-store' })
    ]);

    const [home, villa, surroundings, activities] = await Promise.all([
      homeRes.json(), villaRes.json(), surroundingsRes.json(), activitiesRes.json()
    ]);

    return {
      home: home.items?.[0] ?? null,
      villa: villa.items?.[0] ?? null,
      surroundings: surroundings.items?.[0] ?? null,
      activities: activities.items?.[0] ?? null
    };
  } catch (error) {
    console.error('Failed to fetch page data:', error);
    return { home: null, villa: null, surroundings: null, activities: null };
  }
}

export default async function HomePage() {
  const data = await getPageData();
  const page = data.home;
  const villaData = data.villa;
  const surroundingsData = data.surroundings;
  const activitiesData = data.activities;

  if (!page) {
    return <div>Failed to load homepage content. Please ensure Wagtail is running and migrations are applied.</div>;
  }

  return (
    <main className="landing-page" id="top">
      <ScrollReveal />
      
      <HomeClientOrchestrator
        page={page}
        villaData={villaData}
        surroundingsData={surroundingsData}
        activitiesData={activitiesData}
      />

      <ScrollReveal />
    </main>
  );
}
