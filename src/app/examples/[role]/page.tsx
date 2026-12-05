import { notFound } from "next/navigation";
import { Metadata } from "next";
import { SEO_RESUME_EXAMPLES, getResumeExampleBySlug } from "@/data/seo-resume-examples";
import ExampleDetailClient from "@/components/ExampleDetailClient";

export async function generateStaticParams() {
  return SEO_RESUME_EXAMPLES.map((ex) => ({
    role: ex.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ role: string }>;
}): Promise<Metadata> {
  const { role } = await params;
  const example = getResumeExampleBySlug(role);
  if (!example) return { title: "Resume not found | LaunchPad AI PRO" };

  return {
    title: `${example.roleEn} — 95% ATS Resume Example | LaunchPad`,
    description: example.metaDescriptionEn,
    openGraph: {
      title: `${example.roleEn} — 95% ATS Resume Sample`,
      description: example.metaDescriptionEn,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${example.roleEn} — 95% ATS Resume Sample`,
      description: example.metaDescriptionEn,
    },
  };
}

export default async function ExampleDetailPage({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  const { role } = await params;
  const example = getResumeExampleBySlug(role);

  if (!example) {
    notFound();
  }

  return <ExampleDetailClient example={example} />;
}
