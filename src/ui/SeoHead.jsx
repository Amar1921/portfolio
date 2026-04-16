import {Helmet} from 'react-helmet-async';

const SeoHead = ({
  title = 'Amar Syll — Développeur Full Stack Symfony/React | Grenoble',
  description = 'Développeur Full Stack freelance basé à Grenoble. Spécialisé Symfony, React et PHP. Disponible pour missions freelance et opportunités CDI.',
  canonical = 'https://amarsyll.pro',
  ogImage = 'https://amarsyll.pro/og-image.jpg',
}) => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Amar Syll',
    url: 'https://amarsyll.pro',
    jobTitle: 'Développeur Full Stack',
    description:
      'Développeur Full Stack Symfony/React disponible pour missions freelance et CDI à Grenoble.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Grenoble',
      addressRegion: 'Auvergne-Rhône-Alpes',
      addressCountry: 'FR',
    },
    knowsAbout: [
      'Symfony',
      'React',
      'PHP',
      'Node.js',
      'JavaScript',
      'TypeScript',
      'MySQL',
      'Redux',
      'Tailwind CSS',
      'REST API',
      'JWT',
      'Apache',
      'Linux',
    ],
    sameAs: [
      'https://github.com/Amar1921/',
      'https://www.linkedin.com/in/amar-syll-20b595198/',
    ],
  };

  return (
    <Helmet>
      {/* Titre & description */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonical} />

      {/* Open Graph (LinkedIn, WhatsApp, Facebook) */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:site_name" content="Amar Syll — Portfolio" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD données structurées */}
      <script type="application/ld+json">
        {JSON.stringify(jsonLd)}
      </script>
    </Helmet>
  );
};

export default SeoHead;