export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Austin STEM Center",
    description:
      "The Austin STEM Center offers hands-on STEM education, workforce training, and community innovation through field trips, summer camps, pre-apprenticeship programs, and professional development.",
    url: "https://www.austinstemcenter.org",
    address: {
      "@type": "PostalAddress",
      streetAddress: "7600 Metropolis Dr.",
      addressLocality: "Austin",
      addressRegion: "TX",
      postalCode: "78744",
      addressCountry: "US",
    },
    telephone: "(512) 766-0838",
    sameAs: [
      "https://facebook.com/austinstemcenter",
      "https://instagram.com/austinstemcenter",
      "https://twitter.com/austinstemcenter",
      "https://youtube.com/@austinstemcenter",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
