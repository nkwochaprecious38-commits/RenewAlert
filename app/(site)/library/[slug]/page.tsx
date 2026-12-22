import { notFound } from "next/navigation";
import { Cta } from "@/components/site/blocks";
import { Doc } from "@/components/site/simple";
import { ARTICLES } from "@/content/library";

export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  return { title: a?.title, description: a?.summary };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) notFound();
  return <><Doc title={a.title} updated={a.summary} sections={a.sections} /><Cta /></>;
}
