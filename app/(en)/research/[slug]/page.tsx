import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StudyPageView } from "@/components/pages/study";
import { pageMetadata } from "@/lib/seo";
import { siteProfile } from "@/lib/site";
import { getStudyPage, studyPages } from "@/lib/studies";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return studyPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getStudyPage((await params).slug);
  if (!page) return {};
  return pageMetadata({
    title: `${page.seoTitle} | ${siteProfile.shortName}`,
    absoluteTitle: true,
    description: page.description,
    path: `/research/${page.slug}`,
  });
}

export default async function Page({ params }: Props) {
  const page = getStudyPage((await params).slug);
  if (!page) notFound();
  return <StudyPageView page={page} />;
}
