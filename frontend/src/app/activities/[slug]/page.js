import Link from 'next/link';
import ScrollReveal from '../../ScrollReveal';
import ActivityDetailContent from '../../ActivityDetailContent';

async function getActivityData(slug) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'}/api/v2/pages/?type=home.ActivitiesPage&fields=*`,
      { cache: 'no-store' }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const activitiesPage = data.items?.[0];
    if (!activitiesPage) return null;

    const activity = activitiesPage.activities.find(a => 
      a.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') === slug
    );
    
    return { activity };
  } catch (error) {
    console.error('Failed to fetch activity detail:', error);
    return null;
  }
}

export default async function ActivityDetailPage({ params }) {
  const { slug } = await params;
  const data = await getActivityData(slug);
  
  if (!data || !data.activity) {
    return (
      <div style={{ padding: '100px', textAlign: 'center' }}>
        <h1>Activity not found</h1>
        <Link href="/activities">Back to Activities</Link>
      </div>
    );
  }

  return (
    <main style={{ backgroundColor: '#fff', overflowX: 'hidden' }}>
      <ScrollReveal />
      <ActivityDetailContent activity={data.activity} />
    </main>
  );
}
