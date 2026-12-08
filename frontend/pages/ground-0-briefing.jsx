import Head from 'next/head';
import SelfGuidedStart from '../src/components/home/SelfGuidedStart';

export default function Page() {
  const title = 'Start Here | LaunchPath Self-Guided Resources';
  const description = 'One-on-one briefing bookings are paused. Start with the free readiness check or explore self-guided carrier compliance resources.';
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <link rel="canonical" href="https://launchpathedu.com/ground-0-briefing" />
      </Head>
      <SelfGuidedStart formerBriefing />
    </>
  );
}
