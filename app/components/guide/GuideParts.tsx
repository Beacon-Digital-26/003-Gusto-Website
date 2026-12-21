import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon, StarIcon } from "../Icons";
import { ImageSlot } from "../ImageSlot";
import {
  JsonLd,
  absolute,
  productGroupJsonLd,
  websiteId,
} from "../StructuredData";
import { images, products, site, testimonials } from "../../lib/site-data";

// Building blocks shared by the English and Malay guide pages. All facts
// (sizes, prices, stock, reviews) come from lib/site-data.ts.

/** "19 x 22 inch" -> "48 x 56 cm" (rounded to the nearest cm). */
export function inchesToCm(dimensions: string) {
  const [width, length] = dimensions
    .replace(/inch/i, "")
    .split("x")
    .map((value) => Math.round(Number.parseFloat(value) * 2.54));
  return `${width} x ${length} cm`;
}

export function GuideHero({
  eyebrow,
  title,
  intro,
  languageLink,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  languageLink: ReactNode;
  imageAlt: string;
}) {
  return (
    <section className="bg-gusto-orange-dark px-6 pb-16 pt-10 text-white sm:px-8 sm:pb-20 lg:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="font-wide text-xs font-semibold uppercase tracking-[0.16em] sm:text-sm">
            {eyebrow}
          </p>
          <h1 className="font-display mt-4 text-3xl leading-[1.05] uppercase min-[420px]:text-4xl sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed sm:text-lg">
            {intro}
          </div>
          <p className="mt-6 text-sm">{languageLink}</p>
        </div>
        <ImageSlot
          src={images.aboutRolls}
          alt={imageAlt}
          label="Gusto Pro rolls"
          // The photo is portrait inside a 4:3 box, so it fills about half the box width.
          sizes="(min-width: 1152px) 240px, (min-width: 768px) 21vw, 46vw"
          preload
          className="aspect-[4/3] w-full"
        />
      </div>
    </section>
  );
}

export function Breadcrumbs({
  label,
  homeLabel,
  current,
}: {
  label: string;
  homeLabel: string;
  current: string;
}) {
  return (
    <nav aria-label={label} className="mx-auto max-w-6xl px-6 pt-6 text-xs text-gusto-slate/80 sm:px-8 lg:px-10">
      <ol className="flex flex-wrap gap-2">
        <li>
          <Link href="/" className="underline-offset-4 hover:text-gusto-orange-dark hover:underline">
            {homeLabel}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="font-semibold text-gusto-slate">
          {current}
        </li>
      </ol>
    </nav>
  );
}

export function GuideSection({
  id,
  title,
  children,
  shaded,
}: {
  id?: string;
  title: string;
  children: ReactNode;
  shaded?: boolean;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-28 px-6 py-14 sm:px-8 sm:py-16 lg:px-10 ${shaded ? "bg-slate-50" : "bg-white"}`}
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="font-display text-3xl leading-tight text-gusto-orange-dark uppercase sm:text-4xl">
          {title}
        </h2>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-gusto-slate">
          {children}
        </div>
      </div>
    </section>
  );
}

type SizeTableCopy = {
  caption: string;
  size: string;
  bagSize: string;
  perRoll: string;
  price: string;
  buy: string;
  buyLabel: (size: string) => string;
  bags: (count: number) => string;
  soldOut: string;
  note: string;
  // Word for "inch" in this language.
  inch: string;
};

export function SizeTable({ copy }: { copy: SizeTableCopy }) {
  return (
    <div>
      <div className="overflow-x-auto rounded-2xl border border-gusto-navy/10">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">{copy.caption}</caption>
          <thead className="bg-gusto-navy text-white">
            <tr>
              <th scope="col" className="px-2 py-3 font-semibold sm:px-4">{copy.size}</th>
              <th scope="col" className="px-2 py-3 font-semibold sm:px-4">{copy.bagSize}</th>
              <th scope="col" className="hidden px-4 py-3 font-semibold sm:table-cell">{copy.perRoll}</th>
              <th scope="col" className="px-2 py-3 font-semibold sm:px-4">{copy.price}</th>
              <th scope="col" className="px-2 py-3 font-semibold sm:px-4">
                <span className="sr-only">{copy.buy}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.size} className="border-t border-gusto-navy/10 odd:bg-white even:bg-slate-50">
                <th scope="row" className="px-2 py-3 text-base font-extrabold sm:px-4">
                  {product.size}
                  {/* Phones have no "per roll" column, so show it here. */}
                  <span className="block text-xs font-normal sm:hidden">
                    {copy.bags(product.bagsPerRoll)}
                  </span>
                </th>
                <td className="whitespace-nowrap px-2 py-3 sm:px-4">
                  {product.dimensions.replace("inch", copy.inch)}
                  <span className="block text-xs text-gusto-slate/80">
                    {inchesToCm(product.dimensions)}
                  </span>
                </td>
                <td className="hidden px-4 py-3 sm:table-cell">{copy.bags(product.bagsPerRoll)}</td>
                <td className="px-2 py-3 sm:px-4">
                  <span className="whitespace-nowrap">
                    {product.price !== undefined ? `RM ${product.price.toFixed(2)}` : "-"}
                  </span>
                  {product.inStock === false && (
                    <span className="block text-xs text-gusto-slate/80">{copy.soldOut}</span>
                  )}
                </td>
                <td className="px-2 py-3 text-right sm:px-4">
                  <a
                    href={site.shopeeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={copy.buyLabel(product.size)}
                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-gusto-orange-dark px-3 py-2 font-wide sm:px-4 text-xs font-semibold uppercase text-white transition hover:-translate-y-0.5 hover:bg-[#a63a00]"
                  >
                    {copy.buy}
                    <ArrowRightIcon className="size-3.5" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-gusto-slate/80">{copy.note}</p>
    </div>
  );
}

export function ReviewList({
  ids,
  starsLabel,
  formatRole = (role) => role,
}: {
  ids: string[];
  starsLabel: string;
  // Lets the Malay page translate "Verified Shopee Buyer · Size XL".
  formatRole?: (role: string) => string;
}) {
  const picked = ids
    .map((id) => testimonials.find((review) => review.id === id))
    .filter((review) => review !== undefined);
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {picked.map((review) => (
        <li key={review.id} className="flex flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-[0_4px_24px_rgba(15,23,42,0.05)]">
          <div role="img" aria-label={starsLabel} className="flex gap-0.5 text-gusto-orange">
            {Array.from({ length: 5 }, (_, index) => (
              <StarIcon key={index} className="size-3.5" />
            ))}
          </div>
          <blockquote className="mt-4 flex-1 text-sm italic leading-relaxed text-gusto-slate/90">
            &ldquo;{review.quote}&rdquo;
          </blockquote>
          <p className="mt-6 text-sm font-bold text-gusto-slate">{review.name}</p>
          <p className="text-[11px] text-gusto-slate/75">{formatRole(review.role)}</p>
        </li>
      ))}
    </ul>
  );
}

export function Faq({ items }: { items: { question: string; answer: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-gusto-navy/10 rounded-2xl border border-gusto-navy/10 bg-white">
      {items.map((item) => (
        <div key={item.question} className="p-5 sm:p-6">
          <dt className="text-lg font-bold text-gusto-navy">{item.question}</dt>
          <dd className="mt-2 leading-relaxed text-gusto-slate">{item.answer}</dd>
        </div>
      ))}
    </dl>
  );
}

// The visible text is the accessible name, so no aria-label here.
export function ShopeeButton({ children }: { children: ReactNode }) {
  return (
    <a
      href={site.shopeeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-gusto-orange-dark px-6 py-3 font-wide text-sm font-semibold uppercase text-white shadow-md shadow-orange-900/15 transition hover:-translate-y-0.5 hover:bg-[#a63a00]"
    >
      {children}
      <ArrowRightIcon className="size-4" />
    </a>
  );
}

/** WebPage + BreadcrumbList + the shared product data, for a guide page. */
export function GuideStructuredData({
  path,
  name,
  description,
  inLanguage,
  homeName,
}: {
  path: string;
  name: string;
  description: string;
  inLanguage: string;
  homeName: string;
}) {
  const url = absolute(path);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": `${url}#webpage`,
            url,
            name,
            description,
            inLanguage,
            isPartOf: { "@id": websiteId },
            about: { "@id": productGroupJsonLd["@id"] },
            primaryImageOfPage: absolute(images.aboutRolls),
            breadcrumb: { "@id": `${url}#breadcrumb` },
          },
          {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: [
              { "@type": "ListItem", position: 1, name: homeName, item: site.url },
              { "@type": "ListItem", position: 2, name, item: url },
            ],
          },
          productGroupJsonLd,
        ],
      }}
    />
  );
}
