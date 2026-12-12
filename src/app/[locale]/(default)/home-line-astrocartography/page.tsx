import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCanonicalUrl } from "@/lib/utils";
import { getHomeLinePage } from "@/services/page";
import FeatureWhatTwo from "@/components/blocks/feature-what-two";
import Feature3 from "@/components/blocks/feature3";
import Feature from "@/components/blocks/feature";
import FAQ from "@/components/blocks/faq";
import CTA from "@/components/blocks/cta";
import GuideHero from "@/components/blocks/guide-hero";
import GuideUserPaths from "@/components/blocks/guide-user-paths";
import MiniaturaAIGenerator from "@/components/blocks/miniatur-ai-generator/loadable";

export const dynamic = "force-static";
export const revalidate = 604800;
export const dynamicParams = false;

const PATH = "/home-line-astrocartography";

export async function generateStaticParams() {
  return [{ locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") {
    notFound();
  }

  const page = await getHomeLinePage(locale);
  const { title, description, keywords } = page.metadata;
  const canonicalUrl = getCanonicalUrl("en", PATH);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: canonicalUrl,
        "x-default": canonicalUrl,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: canonicalUrl,
      siteName: "Astrocarto.org",
      images: [
        {
          url: "/imgs/features/planetary-lines-meaning-map.webp",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/imgs/features/planetary-lines-meaning-map.webp"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function HomeLineAstrocartographyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en") {
    notFound();
  }

  const page = await getHomeLinePage(locale);
  const h1Title =
    page.heading?.title ||
    "Home Line Astrology: Find Your IC Line & Most Grounding Cities";
  const guideHero = page.guideHero;
  const canonicalUrl = getCanonicalUrl("en", PATH);

  return (
    <>
      <GuideHero
        badge={guideHero?.badge ?? "Home Line & IC Guide"}
        badgeIcon="RiHomeHeartLine"
        title={h1Title}
        description={page.intentAnchor?.text}
        overviewTitle={guideHero?.overviewTitle ?? "Find Where You Feel Grounded"}
        overviewEyebrow={guideHero?.overviewEyebrow}
        overviewIcon="RiHomeHeartLine"
        overviewItems={
          guideHero?.overviewItems ?? [
            { label: "Core angle", value: "IC (Imum Coeli / 4th-house roots & belonging)" },
            { label: "Start with", value: "Birth date, exact time & birthplace" },
            { label: "Influence orb", value: "Strongest within 100–300 miles of an IC line" },
            { label: "Next step", value: "Check your 4th house in a relocation chart" },
          ]
        }
        actions={
          guideHero?.actions ?? [
            {
              title: "Find Your Free Home Line Map",
              url: "#generator",
              icon: "RiHomeHeartLine",
            },
            {
              title: "Check One City's 4th House",
              url: "/relocation-chart-calculator",
              icon: "RiPieChartLine",
              variant: "secondary",
            },
          ]
        }
        links={page.internalLinks?.items}
      />

      <section className="border-b border-white/10 bg-background">
        <div className="container max-w-3xl px-4 pt-12 text-center lg:pt-16">
          <p className="text-base leading-8 text-muted-foreground">
            {page.generatorNote}
          </p>
        </div>
        <MiniaturaAIGenerator />
      </section>

      {page.methodTable && (
        <section className="border-b border-white/10 bg-background py-16 lg:py-20">
          <div className="container max-w-6xl px-4">
            <h2 className="text-balance text-3xl font-bold text-white lg:text-4xl">
              {page.methodTable.title}
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">
              {page.methodTable.description}
            </p>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead className="bg-white/[0.04] text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      {page.methodTable.columns.method}
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      {page.methodTable.columns.question}
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      {page.methodTable.columns.output}
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      {page.methodTable.columns.offered}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {page.methodTable.rows.map((row) => (
                    <tr key={row.method} className="border-t border-white/10 align-top">
                      <th scope="row" className="px-4 py-4 font-semibold text-white">
                        {row.method}
                      </th>
                      <td className="px-4 py-4 leading-6 font-medium text-primary">
                        {row.question}
                      </td>
                      <td className="px-4 py-4 leading-6 text-muted-foreground">
                        {row.output}
                      </td>
                      <td className="px-4 py-4 leading-6 text-muted-foreground">
                        {row.offered}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {page.userPaths && <GuideUserPaths section={page.userPaths} />}
      {page.introduce && <FeatureWhatTwo section={page.introduce} />}
      {page.feature && <Feature section={page.feature} />}
      {page.usage && <Feature3 section={page.usage} />}
      {page.faq && <FAQ section={page.faq} />}
      {page.cta && <CTA section={page.cta} />}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: h1Title,
            description: page.metadata.description,
            url: canonicalUrl,
            inLanguage: "en",
            datePublished: "2026-12-12",
            dateModified: "2026-12-12",
            image: `${getCanonicalUrl("en", "/").replace(/\/$/, "")}/imgs/features/planetary-lines-meaning-map.webp`,
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": canonicalUrl,
            },
            author: {
              "@type": "Organization",
              name: "Astrocarto.org",
              url: getCanonicalUrl("en", "/"),
            },
            publisher: {
              "@type": "Organization",
              name: "Astrocarto.org",
              url: getCanonicalUrl("en", "/"),
            },
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: page.schemaLabels?.breadcrumbHome || "Home",
                item: getCanonicalUrl("en", "/"),
              },
              {
                "@type": "ListItem",
                position: 2,
                name: page.schemaLabels?.breadcrumbCurrent || h1Title,
                item: canonicalUrl,
              },
            ],
          }),
        }}
      />

      {page.faq?.items && page.faq.items.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: page.faq.items.map((item) => ({
                "@type": "Question",
                name: item.title,
                acceptedAnswer: { "@type": "Answer", text: item.description },
              })),
            }),
          }}
        />
      )}
    </>
  );
}
