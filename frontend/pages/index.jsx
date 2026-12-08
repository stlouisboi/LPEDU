import Head from 'next/head';
import HomePage from '../src/pages/HomePage';

const title = 'LaunchPath | Self-Guided New Entrant Audit Preparation';
const description = 'Find gaps, organize your carrier records, and prepare for your New Entrant Safety Audit with a free readiness check and self-guided resources.';
const site = 'https://launchpathedu.com';

export default function Page() {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={site} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={site} />
        <meta property="og:image" content={site + '/og-launchpath.png'} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
      </Head>
      <HomePage />
    </>
  );
}
