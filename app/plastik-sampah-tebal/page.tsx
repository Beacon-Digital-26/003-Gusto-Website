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

// Malay version of the heavy duty guide (/heavy-duty-garbage-bag). Written in
// Bahasa Melayu, not translated word for word; have a Malay speaker check
// any change.
const path = guidePages.ms;
const pageName = "Plastik Sampah Tebal (Heavy Duty) di Malaysia";
const title = "Plastik Sampah Tebal Heavy Duty – 3 Lapisan, Tahan 35KG";
const description =
  "Plastik sampah tebal Gusto Pro: filem 3 lapisan, tahan sehingga 35KG, kalis air dan tidak bocor. Saiz S hingga XXL, harga, panduan saiz dan tempat membeli di Malaysia.";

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
    locale: "ms_MY",
    url: path,
    title: `${title} | Gusto Pro`,
    description,
    // A page-level openGraph replaces the layout's, so the share image
    // (app/opengraph-image.tsx) has to be named again here.
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Plastik sampah heavy duty Gusto Pro" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Gusto Pro`,
    description,
    images: ["/opengraph-image"],
  },
};

const malayRole = (role: string) =>
  role.replace("Verified Shopee Buyer", "Pembeli Shopee disahkan").replace("Size", "Saiz");

export default function PlastikSampahTebalPage() {
  return (
    <div lang="ms">
      <GuideStructuredData
        path={path}
        name={pageName}
        description={description}
        inLanguage="ms-MY"
        homeName="Laman Utama"
      />
      <Breadcrumbs label="Laluan halaman" homeLabel="Laman Utama" current="Plastik Sampah Tebal" />

      <GuideHero
        eyebrow="Panduan saiz & pembelian Gusto Pro"
        title={pageName}
        imageAlt="Gulungan plastik sampah heavy duty Gusto Pro, saiz S hingga XXL"
        intro={
          <>
            <p>
              Plastik sampah heavy duty perlu tahan sampah yang basah, berat dan
              tajam tanpa koyak atau bocor sebelum sampai ke tong sampah. Plastik
              sampah Gusto Pro menggunakan filem 3 lapisan dan boleh menampung
              sehingga 35KG, dalam lima saiz dari S hingga XXL.
            </p>
            <p>
              Halaman ini menerangkan apa yang menjadikan plastik sampah itu
              heavy duty, saiz yang sesuai dengan tong sampah anda, harga semasa
              dan tempat untuk membeli di Malaysia.
            </p>
          </>
        }
        languageLink={
          <Link
            href={guidePages.en}
            hrefLang="en-MY"
            lang="en"
            className="font-semibold underline underline-offset-4"
          >
            Read in English
          </Link>
        }
      />

      <GuideSection title="Apa yang menjadikan plastik sampah heavy duty?">
        <p>
          Banyak plastik sampah biasa hanya diperbuat daripada satu lapisan
          plastik nipis. Apabila plastik itu tercucuk, lubang kecil cepat
          menjadi koyakan yang panjang. Plastik sampah heavy duty dibuat supaya
          perkara ini tidak berlaku walaupun beg sudah penuh.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Filem 3 lapisan.</strong> Gusto Pro dihasilkan secara
            ko-penyemperitan (co-extrusion) dengan laminasi silang: tiga lapisan
            bekerja bersama untuk menghalang koyakan kecil daripada merebak ke
            tepi apabila terkena tekanan tajam.
          </li>
          <li>
            <strong>Tahan sehingga 35KG.</strong> Sesuai untuk sampah dapur dan
            sampah basah di rumah, serta untuk kedai, restoran dan pejabat.
          </li>
          <li>
            <strong>Kalis air dan tidak bocor.</strong> Cecair kekal di dalam
            beg, tidak menitis ke lantai atau ke dalam but kereta.
          </li>
          <li>
            <strong>Mampu milik.</strong> Lebih kuat daripada plastik sampah
            biasa, tanpa harga premium.
          </li>
        </ul>
      </GuideSection>

      <GuideSection id="saiz" title="Saiz dan harga Gusto Pro" shaded>
        <p>
          Kelima-lima saiz ialah plastik sampah hitam heavy duty dalam bentuk
          gulung. Harga ialah harga biasa satu gulung di kedai Shopee Gusto.
        </p>
        <SizeTable
          copy={{
            caption: "Saiz dan harga plastik sampah heavy duty Gusto Pro",
            size: "Saiz",
            bagSize: "Saiz beg",
            perRoll: "Satu gulung",
            price: "Harga",
            buy: "Beli",
            buyLabel: (size) => `Beli Gusto Pro saiz ${size} di Shopee`,
            bags: (count) => `${count} helai`,
            soldOut: "Habis stok di Shopee buat masa ini",
            inch: "inci",
            note: "Harga biasa satu gulung di Shopee. Harga promosi di Shopee mungkin lebih rendah; harga dalam troli anda ialah harga muktamad.",
          }}
        />
      </GuideSection>

      <GuideSection title="Cara memilih saiz yang betul">
        <p>
          Saiz beg ditulis sebagai lebar x panjang beg semasa rata. Untuk
          memastikan saiz itu muat dengan tong sampah anda, anda hanya perlukan
          pita ukur:
        </p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            Ukur keliling bibir atas tong sampah. Lebar beg (rata) x 2
            sepatutnya sekurang-kurangnya sama dengan ukuran ini, supaya beg
            boleh dibuka luas dan disarung pada bibir tong.
          </li>
          <li>
            Ukur tinggi tong sampah. Panjang beg sepatutnya tinggi tong ditambah
            kira-kira 10–15 cm, supaya hujung beg boleh dilipat ke luar bibir
            tong dan diikat apabila penuh.
          </li>
          <li>
            Jika tong anda di antara dua saiz, pilih saiz yang lebih besar. Beg
            yang terlalu kecil akan tertarik tegang dan lebih mudah koyak.
          </li>
        </ol>
        <p>
          Sebagai panduan awal: saiz S sesuai untuk tong kecil di bawah singki
          atau di bilik air, M dan L untuk tong sampah dapur harian, manakala XL
          dan XXL untuk tong besar di kedai, restoran, pejabat dan di luar rumah.
          Seorang pembeli di Shopee mendapati saiz M muat untuk tong sampah 20
          liter mereka.
        </p>
      </GuideSection>

      <GuideSection title="Kata pembeli" shaded>
        <p>Ulasan sebenar daripada pembeli yang disahkan di kedai Shopee Gusto.</p>
        <ReviewList
          ids={["16046000984", "7176332625", "98888464809"]}
          starsLabel="5 daripada 5 bintang"
          formatRole={malayRole}
        />
      </GuideSection>

      <GuideSection title="Di mana boleh membeli Gusto Pro di Malaysia">
        <p>
          Pesan dalam talian di Shopee dengan penghantaran ke seluruh Malaysia,
          atau kunjungi Heng Heng Plastic Trading, syarikat di sebalik Gusto
          Pro, di Kedah:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          {locations.map((location) => (
            <li key={location.branch}>
              <strong>
                {location.branch === "Headquarters" ? "Ibu pejabat" : location.branch}:
              </strong>{" "}
              {location.address.replace(/\n/g, " ")}
            </li>
          ))}
        </ul>
        <p>
          Hubungi atau WhatsApp {contact.phone}, atau e-mel{" "}
          <a
            href={`mailto:${contact.email}`}
            className="font-semibold text-gusto-orange-dark underline underline-offset-4"
          >
            {contact.email}
          </a>{" "}
          untuk sebarang pertanyaan.
        </p>
        <p className="pt-2">
          <ShopeeButton>
            Beli di Shopee
          </ShopeeButton>
        </p>
      </GuideSection>

      <GuideSection title="Soalan lazim tentang plastik sampah heavy duty" shaded>
        <Faq
          items={[
            {
              question: "Apakah jenis plastik sampah yang paling kuat?",
              answer:
                "Kekuatan bergantung pada cara filem plastik itu dibuat, bukan hanya pada ketebalannya. Beg yang dibuat daripada beberapa lapisan, seperti filem 3 lapisan Gusto Pro, lebih tahan tusukan dan menghalang koyakan daripada merebak berbanding satu lapisan nipis. Plastik sampah Gusto Pro tahan sehingga 35KG.",
            },
            {
              question: "Berapa tebal plastik sampah heavy duty?",
              answer:
                "Ketebalan plastik sampah diukur dalam mikron. Filem yang lebih tebal biasanya lebih kuat, tetapi bilangan lapisan juga penting: beg berlapis boleh lebih kuat daripada beg satu lapisan yang sama tebal. Untuk sampah yang berat atau tajam, pilih beg yang dijual sebagai heavy duty dan semak had beratnya.",
            },
            {
              question: "Adakah plastik sampah Gusto Pro tidak bocor?",
              answer:
                "Ya. Plastik sampah Gusto Pro kalis air dan tidak bocor, jadi sampah dapur yang basah kekal di dalam beg.",
            },
            {
              question: "Saiz mana untuk tong sampah besar?",
              answer:
                "Untuk tong besar di kedai, restoran, pejabat atau di luar rumah, mulakan dengan XL (32 x 39 inci) atau XXL (36 x 48 inci) dan semak saiznya dengan langkah mengukur di atas.",
            },
            {
              question: "Di mana boleh beli plastik sampah Gusto Pro?",
              answer: (
                <>
                  Di kedai Shopee Gusto, atau di Heng Heng Plastic Trading di
                  Alor Setar, Sungai Petani, Simpang Kuala, Simpang Empat dan
                  Tanah Merah (Kedah). Lihat semua saiz di{" "}
                  <Link
                    href="/#products"
                    className="font-semibold text-gusto-orange-dark underline underline-offset-4"
                  >
                    laman utama Gusto Pro
                  </Link>
                  .
                </>
              ),
            },
          ]}
        />
      </GuideSection>
    </div>
  );
}
