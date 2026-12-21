import {
  contact,
  images,
  locations,
  openingHours,
  products,
  site,
} from "../lib/site-data";

export const absolute = (path: string) => new URL(path, site.url).toString();

export const organizationId = `${site.url}/#organization`;
export const websiteId = `${site.url}/#website`;

function postalAddress(location: (typeof locations)[number]) {
  return {
    "@type": "PostalAddress",
    streetAddress: location.streetAddress,
    addressLocality: location.locality,
    postalCode: location.postalCode,
    addressRegion: "Kedah",
    addressCountry: "MY",
  };
}

const [headquarters, ...branches] = locations;

// The Gusto Pro sizes with their Shopee prices. Shared by the home page and
// the guide pages, so every page describes the products the same way.
export const productGroupJsonLd = {
  "@type": "ProductGroup",
  "@id": `${site.url}/#products`,
  name: "Gusto Pro Heavy Duty Garbage Bag",
  description:
    "3-layer co-extruded heavy duty garbage bag (plastik sampah). Holds up to 35KG, water resistant and leak-proof.",
  url: `${site.url}/#products`,
  image: absolute(images.heroProduct),
  brand: { "@type": "Brand", name: site.name },
  manufacturer: { "@id": organizationId },
  variesBy: "https://schema.org/size",
  hasVariant: products.map((product) => ({
    "@type": "Product",
    name: `Gusto Pro Heavy Duty Garbage Bag - Size ${product.size} (${product.dimensions})`,
    size: product.size,
    description: `Size ${product.size}, ${product.dimensions}, ${product.bagsPerRoll} bags per roll.`,
    ...(product.image && { image: absolute(product.image) }),
    brand: { "@type": "Brand", name: site.name },
    ...(product.price !== undefined && {
      offers: {
        "@type": "Offer",
        url: site.shopeeProductUrl,
        price: product.price.toFixed(2),
        priceCurrency: "MYR",
        availability: product.inStock === false ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        seller: { "@id": organizationId },
      },
    }),
  })),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.company,
      alternateName: site.name,
      url: site.url,
      logo: absolute(images.logo),
      email: contact.email,
      telephone: contact.phones.map((phone) => phone.href.replace("tel:", "")),
      address: postalAddress(headquarters),
      brand: { "@type": "Brand", name: site.name },
      sameAs: [site.shopeeUrl, site.instagramUrl],
      contactPoint: contact.phones.map((phone) => ({
        "@type": "ContactPoint",
        telephone: phone.href.replace("tel:", ""),
        contactType: "customer service",
        areaServed: "MY",
        availableLanguage: ["en", "ms"],
      })),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en-MY",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${site.url}/#headquarters`,
      name: `${site.company} (Headquarters & Warehouse)`,
      url: site.url,
      image: absolute(images.aboutRolls),
      telephone: contact.phones[0].href.replace("tel:", ""),
      email: contact.email,
      address: postalAddress(headquarters),
      parentOrganization: { "@id": organizationId },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: openingHours.days,
          opens: openingHours.opens,
          closes: openingHours.closes,
        },
      ],
    },
    ...branches.map((branch) => ({
      "@type": "LocalBusiness",
      name: `${site.company} (${branch.branch})`,
      url: site.url,
      image: absolute(images.aboutRolls),
      telephone: contact.phones[0].href.replace("tel:", ""),
      address: postalAddress(branch),
      parentOrganization: { "@id": organizationId },
    })),
    productGroupJsonLd,
  ],
};

/** Writes any schema.org object as a JSON-LD script tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function StructuredData() {
  return <JsonLd data={jsonLd} />;
}
