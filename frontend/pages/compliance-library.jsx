import dynamic from 'next/dynamic';
import Head from 'next/head';

const ComplianceLibraryPage = dynamic(
  () => import('../src/pages/ComplianceLibraryPage'),
  { ssr: false }
);

export default function Page() {
  return (
    <>
      <Head>
        <title>Compliance Library | FMCSA Document Systems for Motor Carriers | LaunchPath</title>
        <meta name="description" content="Self-guided compliance packets, checklists, and document bundles for owner-operators and small motor carriers." />
        <meta property="og:title" content="Compliance Library | FMCSA Document Systems for Motor Carriers | LaunchPath" />
        <meta property="og:description" content="Self-guided compliance packets, checklists, and document bundles for owner-operators and small motor carriers." />
        <meta property="og:url" content="https://launchpathedu.com/compliance-library" />
        <meta property="og:image" content="https://launchpathedu.com/og-launchpath.png" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Compliance Library | FMCSA Document Systems for Motor Carriers | LaunchPath" />
        <meta name="twitter:description" content="Self-guided compliance packets, checklists, and document bundles for owner-operators and small motor carriers." />
        <meta name="twitter:image" content="https://launchpathedu.com/og-launchpath.png" />
      </Head>
      <ComplianceLibraryPage />
    </>
  );
}
