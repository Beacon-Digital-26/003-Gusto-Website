import type { Metadata } from "next";
import Link from "next/link";
import {
  Breadcrumbs,
  Faq,
  GuideHero,
  GuideSection,
  GuideStructuredData,
  ReviewList,
  ShopeeButton,
  SizeTable,
} from "../components/guide/GuideParts";
import { contact, guidePages, locations } from "../lib/site-data";

const path = guidePages.en;
const pageName = "Heavy Duty Garbage Bags in Malaysia";
const title = "Heavy Duty Garbage Bag Malaysia – 3-Layer, Holds 35KG";
const description =
  "Gusto Pro heavy duty garbage bags: 3-layer film, holds up to 35KG, water resistant and leak-proof. Sizes S to XXL with prices, a size guide and where to buy in Malaysia.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: path,
    languages: {
      "en-MY": guidePages.en,
      "ms-MY": guidePages.ms,
    },
  },
  openGraph: {
    type: "article",
    locale: "en_MY",
    url: path,
    title: `${title} | Gusto Pro`,
    description,
    // A page-level openGraph replaces the layout's, so the share image
    // (app/opengraph-image.tsx) has to be named again here.
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Gusto Pro heavy duty garbage bags" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Gusto Pro`,
    description,
    images: ["/opengraph-image"],
  },
};

export default function HeavyDutyGarbageBagPage() {
  return (
    <>
      <GuideStructuredData
        path={path}
        name={pageName}
        description={description}
        inLanguage="en-MY"
        homeName="Home"
      />
      <Breadcrumbs label="Breadcrumb" homeLabel="Home" current="Heavy Duty Garbage Bags" />

      <GuideHero
        eyebrow="Gusto Pro size & buying guide"
        title={pageName}
        intro={
          <>
            <p>
              A heavy duty garbage bag has to carry wet, heavy and sharp rubbish
              without splitting or leaking on the way to the bin. Gusto Pro
              bags use a 3-layer film and hold up to 35KG, in five sizes from S
              to XXL.
            </p>
            <p>
              This page explains what makes a bag heavy duty, which size fits
              your bin, the current prices and where to buy in Malaysia.
            </p>
          </>
        }
        imageAlt="Gusto Pro heavy duty garbage bag rolls in sizes S to XXL"
        languageLink={
          <Link
            href={guidePages.ms}
            hrefLang="ms-MY"
            lang="ms"
            className="font-semibold underline underline-offset-4"
          >
            Baca dalam Bahasa Melayu
          </Link>
        }
      />

      <GuideSection title="What makes a garbage bag heavy duty?">
        <p>
          Many ordinary rubbish bags are a single thin layer of
          plastic. Once the
          film is punctured, a small hole quickly runs into a long tear. A heavy
          duty bag is built so that does not happen when the bag is full.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>3-layer film.</strong> Gusto Pro is made by co-extrusion
            with cross-lamination: three layers work together, which stops a
            small split from spreading sideways under sharp stress.
          </li>
          <li>
            <strong>Holds up to 35KG.</strong> Enough for kitchen and wet waste at home,
            and for shops, restaurants and offices.
          </li>
          <li>
            <strong>Water resistant and leak-proof.</strong> Liquids stay in
            the bag instead of dripping on the floor or in the car boot.
          </li>
          <li>
            <strong>Affordable.</strong> Stronger than standard bags, without
            the premium price.
          </li>
        </ul>
      </GuideSection>

      <GuideSection id="sizes" title="Gusto Pro sizes and prices" shaded>
        <p>
          All five sizes are black heavy duty garbage bags on a roll. Prices are
          the regular price per roll on the Gusto Shopee shop.
        </p>
        <SizeTable
          copy={{
            caption: "Gusto Pro heavy duty garbage bag sizes and prices",
            size: "Size",
            bagSize: "Bag size",
            perRoll: "Per roll",
            price: "Price",
            buy: "Buy",
            buyLabel: (size) => `Buy Gusto Pro size ${size} on Shopee`,
            bags: (count) => `${count} bags`,
            soldOut: "Sold out on Shopee for now",
            inch: "inch",
            note: "Regular Shopee price per roll. Promotions on Shopee may be lower; the price in your cart is the final price.",
          }}
        />
      </GuideSection>

      <GuideSection title="How to choose the right size">
        <p>
          Bag sizes are given as the flat width x length of the bag. To check if
          a size fits your bin, you only need a measuring tape:
        </p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            Measure around the top rim of your bin. The bag&apos;s flat width
            x 2 should be at least this number, so the bag opens wide enough to
            go over the rim.
          </li>
          <li>
            Measure the height of the bin. The bag&apos;s length should be the
            bin height plus about 10–15 cm, so you can fold the top over the
            rim and tie it when full.
          </li>
          <li>
            If you are between two sizes, choose the bigger one. A bag that is
            too small gets stretched and is more likely to tear.
          </li>
        </ol>
        <p>
          As a rough start: S suits small bins under the sink or in the
          bathroom, M and L suit everyday kitchen bins, and XL and XXL suit big
          bins for shops, restaurants, offices and outdoor use. One Shopee buyer
          found size M fits their 20 litre dustbin.
        </p>
      </GuideSection>

      <GuideSection title="What buyers say" shaded>
        <p>Real reviews from verified buyers on the Gusto Shopee shop.</p>
        <ReviewList
          ids={["107053580684", "15399500538", "12567765154"]}
          starsLabel="5 out of 5 stars"
        />
      </GuideSection>

      <GuideSection title="Where to buy Gusto Pro in Malaysia">
        <p>
          Order online on Shopee with delivery across Malaysia, or visit Heng
          Heng Plastic Trading, the company behind Gusto Pro, in Kedah:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          {locations.map((location) => (
            <li key={location.branch}>
              <strong>{location.branch}:</strong>{" "}
              {location.address.replace(/\n/g, " ")}
            </li>
          ))}
        </ul>
        <p>
          Phone or WhatsApp {contact.phone}, or email{" "}
          <a
            href={`mailto:${contact.email}`}
            className="font-semibold text-gusto-orange-dark underline underline-offset-4"
          >
            {contact.email}
          </a>{" "}
          for enquiries.
        </p>
        <p className="pt-2">
          <ShopeeButton>
            Shop on Shopee
          </ShopeeButton>
        </p>
      </GuideSection>

      <GuideSection title="Heavy duty garbage bag questions" shaded>
        <Faq
          items={[
            {
              question: "What is the strongest type of garbage bag?",
              answer:
                "Strength depends on how the plastic film is made, not only on how thick it looks. Bags made from several layers, like the 3-layer co-extruded film in Gusto Pro, resist punctures and stop tears from spreading better than a single thin layer. Gusto Pro bags hold up to 35KG.",
            },
            {
              question: "How thick is a heavy duty garbage bag?",
              answer:
                "Bag thickness is measured in microns. Thicker film is usually stronger, but layering matters too: a multi-layer bag can be stronger than a single-layer bag of the same thickness. For heavy or sharp rubbish, choose a bag sold as heavy duty and check the maximum load.",
            },
            {
              question: "Are Gusto Pro bags leak-proof?",
              answer:
                "Yes. Gusto Pro bags are water resistant and leak-proof, so wet kitchen waste stays inside the bag.",
            },
            {
              question: "Which size should I buy for a big bin?",
              answer:
                "For large bins at shops, restaurants, offices or outdoors, start with XL (32 x 39 inch) or XXL (36 x 48 inch) and check the fit with the measuring steps above.",
            },
            {
              question: "Where can I buy Gusto Pro garbage bags?",
              answer: (
                <>
                  On the Gusto Shopee shop, or at Heng Heng Plastic Trading in
                  Alor Setar, Sungai Petani, Simpang Kuala, Simpang Empat and
                  Tanah Merah (Kedah). See all sizes on the{" "}
                  <Link
                    href="/#products"
                    className="font-semibold text-gusto-orange-dark underline underline-offset-4"
                  >
                    Gusto Pro home page
                  </Link>
                  .
                </>
              ),
            },
          ]}
        />
      </GuideSection>
    </>
  );
}
